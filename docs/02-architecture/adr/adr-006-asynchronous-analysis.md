# ADR-006: Implement Asynchronous Analysis via RabbitMQ

## Status
Accepted

## Context
Speech-to-text and LLM evaluation can take $5 \le t \le 60$ seconds. Holding an HTTP request open blocks server resources and risks client timeouts ($L_{req} \gg L_{proc}$).

## Decision
We will decouple the API request from processing using RabbitMQ. The API returns a `QUEUED` status immediately, and a background worker processes the job.

## Alternatives
- **Synchronous HTTP:** The API waits for the AI service to finish.
- **In-process Background Tasks:** Using Node.js `setImmediate` or Python `asyncio` tasks.

## Consequences
- **Pros:** Improves API resilience. Workers can be scaled independently of the API.
- **Cons:** Introduces eventual consistency. Requires handling idempotency, retries, and dead-letter queues.

## Revisit Conditions
If future real-time streaming requirements (e.g., live conversation) replace batch analysis, requiring WebSockets instead.
