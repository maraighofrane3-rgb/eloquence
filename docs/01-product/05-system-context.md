# 5. System Context and Boundaries

This document defines the boundary $\partial S$ of the Eloquence system and its interactions with external actors and systems.

## 5.1 System Boundary $\partial S$
The Eloquence Platform encompasses:
- React Frontend (Client-side)
- Node.js Backend API (Server-side)
- Python AI Service (Server-side)
- PostgreSQL Database (Infrastructure)
- MinIO Object Storage (Infrastructure)
- RabbitMQ Message Broker (Infrastructure)

## 5.2 External Actors and Systems
| Entity | Type | Interaction with Eloquence |
| :--- | :--- | :--- |
| **End User** | Human Actor | Initiates requests, provides audio input, consumes reports via browser. |
| **Browser Media API** | External System | Provides `getUserMedia()` and `MediaRecorder` for client-side audio capture. |
| **Ollama / Local LLM** | External System | Receives prompt + transcript, returns structured JSON evaluation. |
| **Whisper / faster-whisper** | External System | Receives audio bytes, returns text transcript with timestamps. |

## 5.3 Out of Scope for MVP ($\emptyset_{\text{MVP}}$)
The following are explicitly excluded from the initial build to maintain focus:
- Real-time streaming audio (WebRTC).
- Mobile native applications (iOS/Android).
- Payment processing and subscription management.
- Multi-tenant organization management.
- Public social sharing or community feeds.