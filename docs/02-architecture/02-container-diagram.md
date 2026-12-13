
#### 📄 File 2: `docs/02-architecture/02-container-diagram.md`
```markdown
# Container Diagram (C4 Level 2)

This diagram breaks down the Eloquence Platform into its major deployable runtime containers and their communication protocols.

```mermaid
C4Container
  title Eloquence — Application, AI Processing, and Storage

  Person(user, "User", "Interacts through a web browser")

  System_Boundary(eloquence, "Eloquence Platform") {
    Container(frontend, "React Frontend", "TypeScript, Vite", "User interface, state, and browser audio capture")
    Container(api, "Node.js API", "Express, TypeScript", "Modular monolith: authentication, business logic, and routing")
    Container(ai, "Python AI Service", "FastAPI, Celery / Workers", "Speech-to-text, audio features, and LLM evaluation")

    ContainerDb(db, "PostgreSQL", "PostgreSQL + pgvector", "Users, sessions, transcripts, reports, and embeddings")
    ContainerDb(storage, "MinIO", "S3-compatible object storage", "Secure storage for private audio recordings")
    ContainerQueue(queue, "RabbitMQ", "Message broker", "Asynchronous audio-analysis jobs")
  }

  System_Ext(ollama, "Ollama", "Local LLM server for evaluation and conversation")

  Rel(user, frontend, "Uses application", "HTTPS")
  Rel(frontend, api, "Calls API", "REST / JSON")
  Rel(api, db, "Reads and writes data", "SQL / TCP")
  Rel(api, storage, "Accesses audio recordings", "S3 API / TCP")
  Rel(api, queue, "Publishes analysis jobs", "AMQP / TCP")
  Rel(queue, ai, "Delivers analysis jobs", "AMQP / TCP")
  Rel(ai, storage, "Downloads audio", "S3 API / TCP")
  Rel(ai, db, "Reads data and saves results", "SQL / TCP")
  Rel(ai, ollama, "Requests model inference", "REST / HTTP")

  UpdateElementStyle(user, $fontColor="#ffffff", $bgColor="#334155", $borderColor="#1e293b")
  UpdateElementStyle(frontend, $fontColor="#1e3a8a", $bgColor="#eff6ff", $borderColor="#2563eb")
  UpdateElementStyle(api, $fontColor="#1e3a8a", $bgColor="#eff6ff", $borderColor="#2563eb")
  UpdateElementStyle(ai, $fontColor="#581c87", $bgColor="#faf5ff", $borderColor="#9333ea")
  UpdateElementStyle(db, $fontColor="#134e4a", $bgColor="#f0fdfa", $borderColor="#0d9488")
  UpdateElementStyle(storage, $fontColor="#134e4a", $bgColor="#f0fdfa", $borderColor="#0d9488")
  UpdateElementStyle(queue, $fontColor="#7c2d12", $bgColor="#fff7ed", $borderColor="#ea580c")
  UpdateElementStyle(ollama, $fontColor="#334155", $bgColor="#f1f5f9", $borderColor="#64748b")

  UpdateLayoutConfig($c4ShapeInRow="3", $c4BoundaryInRow="1")