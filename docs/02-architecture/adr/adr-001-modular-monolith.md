
---

### 📝 Part 2: Architecture Decision Records (ADRs)

Create the following 7 files inside `docs/02-architecture/adr/`.

#### 📄 File 5: `adr-001-modular-monolith.md`
```markdown
# ADR-001: Adopt a Modular Monolith Architecture

## Status
Accepted

## Context
The system requires distributed-systems learning (async processing, queues) but starting with full microservices introduces premature operational complexity, network latency, and distributed data consistency issues.

## Decision
We will build the Node.js backend as a modular monolith, with strictly defined internal boundaries (Auth, Sessions, Recordings, Reports). The Python AI service will remain a separate, independently deployable container.

## Alternatives
- **Microservices:** Extracting every domain into a separate service.
- **Monolithic AI:** Running Python ML models directly inside the Node.js process via child processes.

## Consequences
- **Pros:** In-memory function calls ($O(1)$ latency) instead of network RPC calls. Simplified local development and database transactions.
- **Cons:** Requires strict discipline to prevent module coupling. Deployment of the entire backend is required for any single module change.

## Revisit Conditions
When independent scaling of specific business domains (e.g., Authentication vs. Sessions) becomes a proven bottleneck, or when team size exceeds $\approx 10$ engineers.