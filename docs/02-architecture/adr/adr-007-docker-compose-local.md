# ADR-007: Use Docker Compose for Local Development

## Status
Accepted

## Context
The system has multiple infrastructure dependencies (PostgreSQL, MinIO, RabbitMQ, Ollama). Developers need a consistent, reproducible local environment where $E_{dev} \approx E_{prod}$.

## Decision
We will use Docker Compose to orchestrate all infrastructure and application containers locally.

## Alternatives
- **Local Installations:** Installing Postgres, RabbitMQ, etc., directly on the host OS.
- **Kubernetes (Minikube/K3s):** Too complex for local development iteration.

## Consequences
- **Pros:** Zero "works on my machine" issues. Easy onboarding for new developers.
- **Cons:** Docker consumes significant RAM/CPU on the host machine. Not suitable for production high-availability orchestration.

## Revisit Conditions
When deploying to production, where a container orchestrator (Kubernetes, ECS) is required for resilience.