# ADR-002: Use Node.js and Express for the Main Backend

## Status
Accepted

## Context
The backend must handle high-concurrency I/O operations (API requests, queue publishing, file streaming) and serve a React frontend.

## Decision
We will use Node.js with Express and TypeScript for the main application backend.

## Alternatives
- **Python (Django/FastAPI):** Excellent for AI, but less optimal for high-concurrency I/O compared to Node's event loop.
- **Go / Rust:** Superior performance, but steeper learning curve and smaller ecosystem for rapid MVP development.

## Consequences
- **Pros:** Node's event loop handles $N$ concurrent I/O connections efficiently. TypeScript allows type-sharing with the React frontend.
- **Cons:** Node is single-threaded; CPU-bound tasks (like audio processing) will block the event loop if not offloaded.

## Revisit Conditions
If the API layer becomes CPU-bound (e.g., heavy synchronous data transformations), requiring a shift to a multi-threaded language.