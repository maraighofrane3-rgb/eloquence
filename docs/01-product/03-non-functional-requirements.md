# 3. Non-Functional Requirements

This document defines the quality attributes and engineering constraints of the system.

## 3.1 Performance
| ID | Requirement | Target Metric |
| :--- | :--- | :--- |
| **NFR-001** | Standard API responses (e.g., fetching session list) SHALL be fast. | $P_{95} \le 500\text{ ms}$ |
| **NFR-002** | Session history loading SHALL be efficient under normal load. | $P_{95} \le 2\text{ s}$ |
| **NFR-004** | AI processing SHALL NOT block standard HTTP API requests. | Asynchronous execution |

## 3.2 Scalability & Reliability
- **Horizontal Scaling:** API instances and AI workers SHALL be independently scalable.
- **Fault Tolerance:** Temporary AI service failures $\implies$ job retries, NOT data loss.
- **Idempotency:** $\forall \text{job } j$, processing $j$ multiple times SHALL NOT create duplicate reports.

## 3.3 Security & Privacy
- **Authentication:** Passwords SHALL be hashed using a modern adaptive algorithm (e.g., Argon2id).
- **Authorization:** Broken Object Level Authorization (BOLA) SHALL be prevented via strict server-side ownership checks.
- **Data Minimization:** Sensitive transcripts SHALL NOT be written to standard application logs.
- **Storage:** Audio files SHALL be stored in a private bucket, accessible only via short-lived, signed URLs.

## 3.4 Maintainability & Observability
- **Logging:** All requests SHALL be tagged with a unique `trace_id` for distributed tracing.
- **Metrics:** The system SHALL expose metrics for API latency, queue depth, and AI job failure rates.
- **Testing:** Core business logic SHALL have $\ge 80\%$ unit test coverage.