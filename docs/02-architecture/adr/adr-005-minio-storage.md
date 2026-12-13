# ADR-005: Use MinIO for Audio Object Storage

## Status
Accepted

## Context
Audio files are large, unstructured binary objects. Storing them in PostgreSQL bloats the database, degrades backup performance, and violates the principle of separating structured data from unstructured blobs.

## Decision
We will use MinIO (S3-compatible object storage) for all audio recordings. PostgreSQL will only store the metadata and the `storage_key` reference.

## Alternatives
- **PostgreSQL Large Objects (BYTEA):** Keeps everything in one DB.
- **Local File System:** Simple, but fails in containerized/distributed environments.

## Consequences
- **Pros:** Cheap, infinitely scalable storage. Keeps the database lean.
- **Cons:** Requires managing signed URLs for secure playback and handling distributed transactions if a DB write fails after an S3 upload.

## Revisit Conditions
If moving to a managed cloud environment where native AWS S3 or GCS is more operationally efficient than self-hosting MinIO.