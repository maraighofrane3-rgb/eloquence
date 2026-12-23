import json
import logging
import os
import tempfile
import threading
import time
from contextlib import asynccontextmanager

import pika
import uvicorn
from dotenv import load_dotenv
from fastapi import FastAPI
from minio import Minio
from openai import OpenAI

load_dotenv()

logging.basicConfig(level=logging.INFO, format="%(asctime)s %(levelname)s %(message)s")
logger = logging.getLogger("ai-worker")

QUEUE_NAME = "analysis_queue"
BUCKET_NAME = os.getenv("MINIO_BUCKET", "eloquence-recordings")
STT_MODEL = os.getenv("GROQ_STT_MODEL", "whisper-large-v3")
LLM_MODEL = os.getenv("GROQ_LLM_MODEL", "openai/gpt-oss-120b")

# Client MinIO
minio_client = Minio(
    os.getenv("MINIO_ENDPOINT", "minio:9000"),
    access_key=os.getenv("MINIO_ACCESS_KEY", "minioadmin"),
    secret_key=os.getenv("MINIO_SECRET_KEY", "minioadmin"),
    secure=os.getenv("MINIO_SECURE", "false").lower() == "true",
)

# Client Groq (compatible OpenAI)
groq_client = OpenAI(
    api_key=os.getenv("GROQ_API_KEY"),
    base_url="https://api.groq.com/openai/v1",
)


def analyze_recording(storage_key):
    """Télécharge l'audio, le transcrit puis génère le feedback."""
    suffix = os.path.splitext(storage_key)[1] or ".webm"

    # Le dossier temporaire est supprimé même si le téléchargement échoue
    with tempfile.TemporaryDirectory() as tmp_dir:
        audio_path = os.path.join(tmp_dir, f"audio{suffix}")
        minio_client.fget_object(BUCKET_NAME, storage_key, audio_path)
        logger.info("Audio téléchargé : %s", storage_key)

        with open(audio_path, "rb") as audio_file:
            transcript = groq_client.audio.transcriptions.create(
                model=STT_MODEL,
                file=audio_file,
                response_format="text",
            )

    transcript = transcript.strip()
    if not transcript:
        raise ValueError("Transcription vide (audio silencieux ?)")
    logger.info("Transcription : %s", transcript)

    completion = groq_client.chat.completions.create(
        model=LLM_MODEL,
        messages=[
            {
                "role": "system",
                "content": (
                    "You are an expert public speaking coach. Analyze the following "
                    "transcript and provide 3 specific, actionable tips for improvement. "
                    "Keep it encouraging and concise. "
                    "Reply in the same language as the transcript."
                ),
            },
            {"role": "user", "content": transcript},
        ],
    )
    return transcript, completion.choices[0].message.content


def process_analysis_job(ch, method, properties, body):
    job_id = None
    try:
        # Dans le try : un message mal formé ne doit pas faire planter le consumer
        job_data = json.loads(body)
        job_id = job_data.get("jobId")
        storage_key = job_data.get("storageKey")
        if not storage_key:
            raise ValueError("Champ 'storageKey' manquant")

        logger.info("Traitement du job %s", job_id)
        transcript, feedback = analyze_recording(storage_key)
        logger.info("Feedback :\n%s", feedback)

        # TODO Phase 8 : enregistrer transcript et feedback dans PostgreSQL via l'API Node

        ch.basic_ack(delivery_tag=method.delivery_tag)
        logger.info("Job %s terminé", job_id)

    except Exception:
        logger.exception("Erreur sur le job %s", job_id)
        ch.basic_nack(delivery_tag=method.delivery_tag, requeue=False)


def start_rabbitmq_consumer():
    rabbit_url = os.getenv("RABBITMQ_URL", "amqp://guest:guest@rabbitmq:5672")

    while True:
        connection = None
        try:
            params = pika.URLParameters(rabbit_url)
            # Évite une coupure pendant un traitement long
            params.heartbeat = 600

            # L'URL n'est pas journalisée : elle contient le mot de passe
            logger.info("Connexion à RabbitMQ...")
            connection = pika.BlockingConnection(params)
            channel = connection.channel()
            channel.queue_declare(queue=QUEUE_NAME, durable=True)
            channel.basic_qos(prefetch_count=1)
            channel.basic_consume(queue=QUEUE_NAME, on_message_callback=process_analysis_job)

            logger.info("En attente de messages")
            channel.start_consuming()
        except Exception:
            logger.exception("Connexion RabbitMQ perdue, nouvel essai dans 5 secondes")
            time.sleep(5)
        finally:
            if connection and connection.is_open:
                connection.close()


@asynccontextmanager
async def lifespan(app: FastAPI):
    # Démarre le consumer avec "python main.py" comme avec "uvicorn main:app"
    threading.Thread(target=start_rabbitmq_consumer, daemon=True).start()
    yield


app = FastAPI(title="Eloquence AI Service", lifespan=lifespan)


@app.get("/health")
def health_check():
    return {"status": "ok", "service": "ai-worker"}


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)