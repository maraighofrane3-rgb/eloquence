
#### 📄 File 3: `docs/02-architecture/03-component-diagram.md`
```markdown
# Component Diagram (C4 Level 3 - Node.js API)

This diagram details the internal modular structure of the Node.js backend, demonstrating high cohesion and low coupling.

```mermaid
C4Component
  title Node.js API — Modules and Shared Dependencies

  Container_Boundary(api, "Node.js API") {
    Component(auth, "Auth Module", "Controller / Service / Repository", "Registration, login, and JWT/session management")
    Component(sessions, "Sessions Module", "Controller / Service / Repository", "Speaking session lifecycle and topics")
    Component(recordings, "Recordings Module", "Controller / Service / Repository", "Audio upload validation and MinIO integration")
    Component(reports, "Reports Module", "Controller / Service / Repository", "Analysis reports and job status retrieval")

    Component(middleware, "Shared Middleware", "Auth / Error Handling / Validation", "Common request handling across all routes")
    Component(infra, "Infrastructure Layer", "Database / Queue / Storage Clients", "Singleton clients for PostgreSQL, RabbitMQ, and MinIO")
  }

  Rel(auth, middleware, "Uses middleware")
  Rel(sessions, middleware, "Uses middleware")
  Rel(recordings, middleware, "Uses middleware")
  Rel(reports, middleware, "Uses middleware")

  Rel(auth, infra, "Uses clients")
  Rel(sessions, infra, "Uses clients")
  Rel(recordings, infra, "Uses clients")
  Rel(reports, infra, "Uses clients")

  UpdateElementStyle(auth, $fontColor="#1e3a8a", $bgColor="#eff6ff", $borderColor="#2563eb")
  UpdateElementStyle(sessions, $fontColor="#1e3a8a", $bgColor="#eff6ff", $borderColor="#2563eb")
  UpdateElementStyle(recordings, $fontColor="#1e3a8a", $bgColor="#eff6ff", $borderColor="#2563eb")
  UpdateElementStyle(reports, $fontColor="#1e3a8a", $bgColor="#eff6ff", $borderColor="#2563eb")
  UpdateElementStyle(middleware, $fontColor="#581c87", $bgColor="#faf5ff", $borderColor="#9333ea")
  UpdateElementStyle(infra, $fontColor="#134e4a", $bgColor="#f0fdfa", $borderColor="#0d9488")

  UpdateLayoutConfig($c4ShapeInRow="4", $c4BoundaryInRow="1")