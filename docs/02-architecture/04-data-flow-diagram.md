
#### 📄 File 4: `docs/02-architecture/04-data-flow-diagram.md`
```markdown
# Data Flow Diagram: Asynchronous Analysis Pipeline

This diagram maps the exact data transformation and state transitions for the core analysis workflow.

```mermaid
sequenceDiagram
    participant U as User (Frontend)
    participant API as Node.js API
    participant DB as PostgreSQL
    participant Q as RabbitMQ
    participant W as Python AI Worker
    participant S as MinIO Storage
    participant LLM as Ollama (LLM)

    U->>API: POST /sessions/:id/recordings (Audio Blob)
    API->>S: Upload Audio File
    S-->>API: Return Storage Key
    API->>DB: INSERT Recording & AnalysisJob (status=QUEUED)
    API->>Q: Publish ANALYZE_RECORDING message
    API-->>U: 202 Accepted (Job ID)

    Q->>W: Consume Job Message
    W->>DB: UPDATE Job (status=PROCESSING)
    W->>S: Download Audio File
    W->>W: Run Speech-to-Text (Whisper)
    W->>LLM: POST /api/generate (Transcript + Rubric)
    LLM-->>W: Return Structured JSON Report
    W->>DB: INSERT Transcript & SpeakingReport
    W->>DB: UPDATE Job (status=COMPLETED)
    
    U->>API: GET /sessions/:id/report (Polling)
    API->>DB: SELECT Report & Job Status
    API-->>U: 200 OK (Report Data)