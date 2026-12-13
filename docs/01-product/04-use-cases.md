# 4. Detailed Use Cases

## UC-01: Register an Account
- **Actor:** Visitor
- **Precondition:** $\neg \text{HasAccount}(\text{email})$
- **Main Flow:**
  1. Visitor submits `{email, password}`.
  2. System validates format and checks uniqueness.
  3. System hashes password and creates user record in PostgreSQL.
  4. System returns success response.
- **Postcondition:** $\exists \text{User}(id, \text{email}, \text{password\_hash})$.
- **Alternative Flow:** If email exists, return `409 Conflict` with a generic message to prevent user enumeration.

## UC-02: Start and Record an Articulation Session
- **Actor:** Registered User
- **Precondition:** $\text{IsAuthenticated}(user) \land \text{HasMicrophonePermission}$
- **Main Flow:**
  1. User selects topic and duration $t$.
  2. Frontend initializes `MediaRecorder` and starts capturing audio chunks.
  3. User stops recording at $t_{current} \le t$.
  4. Frontend assembles chunks into a `Blob` and uploads to Backend.
  5. Backend validates file type/size, uploads to MinIO, and creates a `SpeakingSession` record.
- **Postcondition:** $\exists \text{Recording}(id, \text{session\_id}, \text{storage\_key}, \text{status} = \text{'UPLOADED'})$.

## UC-03: Analyze a Recording (Asynchronous)
- **Actor:** System (AI Worker)
- **Precondition:** $\exists \text{Recording}$ with $\text{status} = \text{'UPLOADED'}$.
- **Main Flow:**
  1. Backend publishes `ANALYZE_RECORDING` event to RabbitMQ.
  2. AI Worker consumes event, downloads audio from MinIO.
  3. Worker runs Speech-to-Text (Whisper) $\rightarrow$ generates transcript.
  4. Worker sends transcript + rubric to LLM $\rightarrow$ generates structured JSON report.
  5. Worker saves transcript and report to PostgreSQL, marks job as `COMPLETED`.
- **Postcondition:** $\exists \text{SpeakingReport}(\text{session\_id}) \land \text{AnalysisJob.status} = \text{'COMPLETED'}$.
- **Alternative Flow:** If LLM fails, increment `attempt_count`. If $\text{attempt\_count} > \text{max\_retries}$, move to Dead Letter Queue (DLQ) and mark job as `FAILED`.