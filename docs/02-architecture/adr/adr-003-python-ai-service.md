# ADR-003: Use Python for the AI Processing Service

## Status
Accepted

## Context
AI workflows (Whisper, audio feature extraction, RAG, LLM orchestration) require robust data science and machine learning libraries.

## Decision
We will use Python (FastAPI) for the AI service and background workers.

## Alternatives
- **Node.js for AI:** Using JavaScript-based ML libraries.
- **Java/Kotlin:** Using enterprise ML frameworks.

## Consequences
- **Pros:** Access to the best-in-class ML ecosystem (Hugging Face, Librosa, PyTorch). 
- **Cons:** Introduces a polyglot architecture, requiring HTTP/AMQP boundaries between Node and Python.

## Revisit Conditions
If a future stack shift allows a single language to handle both high-concurrency I/O and ML workloads efficiently.