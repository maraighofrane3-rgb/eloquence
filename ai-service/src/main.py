import os
import json
import pika
import uvicorn
import traceback
from fastapi import FastAPI
from minio import Minio
from dotenv import load_dotenv

load_dotenv()

app = FastAPI(title="Eloquence AI Service")

# Initialize MinIO Client
minio_client = Minio(
    os.getenv("MINIO_ENDPOINT", "minio:9000"),
    access_key=os.getenv("MINIO_ACCESS_KEY", "minioadmin"),
    secret_key=os.getenv("MINIO_SECRET_KEY", "minioadmin"),
    secure=False
)

@app.get("/health")
def health_check():
    return {"status": "ok", "service": "ai-worker"}

def process_analysis_job(ch, method, properties, body):
    job_data = json.loads(body)
    job_id = job_data.get("jobId")
    storage_key = job_data.get("storageKey")
    
    print(f"[Worker] Received job: {job_id}")
    print(f"[Worker] Downloading audio from MinIO: {storage_key}")
    
    # TODO Phase 7: Run Whisper STT and LLM
    
    print(f"[Worker] Job {job_id} completed successfully (Stub)")
    ch.basic_ack(delivery_tag=method.delivery_tag)

def start_rabbitmq_consumer():
    try:
        rabbit_url = os.getenv("RABBITMQ_URL", "amqp://guest:guest@rabbitmq:5672")
        print(f"[RabbitMQ] Connecting to {rabbit_url}...")
        
        connection = pika.BlockingConnection(pika.URLParameters(rabbit_url))
        channel = connection.channel()
        
        channel.queue_declare(queue='analysis_queue', durable=True)
        channel.basic_qos(prefetch_count=1)
        channel.basic_consume(queue='analysis_queue', on_message_callback=process_analysis_job)
        
        print("[RabbitMQ] Waiting for messages. To exit press CTRL+C")
        channel.start_consuming()
    except Exception as e:
        print(f"[RabbitMQ] Consumer thread failed to start: {e}")
        traceback.print_exc()

if __name__ == "__main__":
    import threading
    
    consumer_thread = threading.Thread(target=start_rabbitmq_consumer, daemon=True)
    consumer_thread.start()
    
    uvicorn.run(app, host="0.0.0.0", port=8000)
