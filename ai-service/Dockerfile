FROM python:3.11-slim

WORKDIR /app

# Force Python to run in unbuffered mode (fixes missing logs in Docker)
ENV PYTHONUNBUFFERED=1

# Install dependencies
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# Copy source code
COPY src/ ./src/

EXPOSE 8000

CMD ["python", "src/main.py"]
