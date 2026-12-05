Create a professional and concise **System Architecture Document** for the Chubb QA Assessment application.

### Architecture Deliverable Requirements

Include a clear, short architecture diagram that shows the major application components and how they communicate.

See the repository's existing `ARCHITECTURE.md` and `architecture-diagram.excalidraw` for the source diagram.

The architecture diagram must:
- Show the frontend UI (Next.js).
- Show the BFF Service (Spring Boot).
- Show the Claims Service (Spring Boot).
- Show the supporting infrastructure components: PostgreSQL, Redis, Kafka, Zookeeper, Keycloak, and Kafka UI.
- Label all components clearly.
- Show the communication flow between components using directional arrows.
- Label the connections with protocols, APIs, or purposes where applicable (for example, HTTP/REST, authentication, database access, caching, and event messaging).
- Clearly distinguish application services from infrastructure components.
- Keep the diagram simple, readable, and suitable for a QA assessment deliverable.

### Additional Content
Below the diagram, provide:
1. A brief description of each major component.
2. A short explanation of the main request flow from the UI to the backend.
3. A short explanation of the authentication flow using Keycloak.
4. A brief explanation of how Kafka is used for asynchronous communication, if applicable.

Use a clean professional layout. Do not invent architecture details that are not confirmed by the project configuration or source code. Mark any unverified connections as assumptions.

Suggested filename: Chubb_QA_Assessment_System_Architecture.pdf

The diagram should reflect your actual project setup: Next.js UI, Spring Boot BFF and Claims services, plus the Docker-based infrastructure.