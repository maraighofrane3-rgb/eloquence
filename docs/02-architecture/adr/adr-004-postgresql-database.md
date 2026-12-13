# ADR-004: Use PostgreSQL as the Primary Database

## Status
Accepted

## Context
The system requires strong consistency, relational integrity ($\forall \text{session } s, \exists \text{user } u \mid s.user\_id = u.id$), and eventual vector search capabilities for RAG.

## Decision
We will use PostgreSQL as the single source of truth, augmented with the `pgvector` extension for semantic search.

## Alternatives
- **MongoDB:** Flexible schema, but lacks strict relational integrity and ACID transactions for financial/audit-like data.
- **Dedicated Vector DB (Pinecone/Milvus):** Overkill for the initial RAG implementation.

## Consequences
- **Pros:** ACID compliance. Avoids the operational overhead of managing a separate vector database. 
- **Cons:** Requires careful indexing strategy to maintain $O(\log N)$ query performance as data grows.

## Revisit Conditions
If vector search latency or scale outgrows pgvector’s HNSW/IVFFlat capabilities.