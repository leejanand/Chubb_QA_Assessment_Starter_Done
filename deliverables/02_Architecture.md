# Chubb QA Assessment - System Architecture

**Insurance claims demo application | Docker Compose deployment**

## System Architecture Diagram

![System Architecture](ss-demo-app.png)

*For a readable diagram, use the landscape PDF deliverable. The diagram shows application services and infrastructure, with labels for protocols and purposes.*

## Major Components

### Next.js UI

The Next.js 16 and React 19 presentation tier, exposed on port 3001. It calls the BFF through generated HTTP clients and receives live claim updates through WebSocket.

### BFF Service

The Spring Boot 4 API gateway for the UI, exposed on port 8090. It proxies REST requests, validates OAuth2 JWTs, caches session-related state in Redis, consumes Kafka events, and pushes WebSocket updates.

### Claims Service

The Spring Boot 4 core claims domain, exposed on port 8080. It provides claims and user APIs, uses JPA and Liquibase with PostgreSQL, caches dashboard data in Redis, and publishes or consumes Kafka events.

## Infrastructure Components

- **PostgreSQL 15:** primary relational store for claims and users, port 5432.
- **Redis 7:** distributed application cache, port 6379.
- **Apache Kafka:** asynchronous claim-event transport, port 9092.
- **Zookeeper:** coordination service for the Kafka broker, port 2181.
- **Keycloak 26:** OAuth2/OIDC identity provider, port 8180.
- **Kafka UI:** operational Kafka browser, port 9093.
- **Debezium (optional):** PostgreSQL change-data-capture, port 8083.

## Main Request Flow

**Browser → Next.js UI → BFF Service → Claims Service → PostgreSQL**

The browser sends REST requests or establishes a WebSocket connection to the BFF. The BFF validates the request and forwards REST operations to the Claims Service. The Claims Service reads or writes PostgreSQL. Redis may provide cached application data. Keycloak is queried for OAuth2/JWT validation as configured.

## Authentication Flow

1. The browser starts an OAuth2/OIDC login flow and is redirected to Keycloak.
2. Keycloak authenticates the user and returns tokens to the Next.js application.
3. The UI sends the JWT on REST and WebSocket requests.
4. The BFF and Claims services validate the JWT using the configured issuer and JWK-set URI.
5. Authorized requests proceed to the target service or domain operation.

## Asynchronous Communication

The Claims Service publishes claim domain events directly to Kafka after writes. The BFF consumes these events and sends real-time notifications through WebSocket to the UI.

In optional CDC mode, Debezium reads PostgreSQL WAL changes and publishes database change events to Kafka. The application Compose file sets `APP_EVENTS_CDC_ENABLED=true`; whether direct publishing and CDC are both active should be verified against the runtime configuration before testing.

## Verified and Assumed Details

**Verified:** Docker network, service ports, PostgreSQL, Redis, Kafka, Zookeeper, Keycloak, Kafka UI, REST, WebSocket, JWT validation, and direct Kafka event handling are confirmed by repository configuration or source.

**Assumed/verify before use:** Debezium is optional and requires the CDC Compose configuration. The exact direct-publish versus CDC event mode depends on runtime flags. Redis is confirmed for application caching; more detailed session/token ownership should be confirmed in source.

## Sources

- `ARCHITECTURE.md`
- `architecture-diagram.excalidraw`
- `docker-compose.infra.yml`
- `docker-compose.apps.yml`
- `README.md`
- Backend source and configuration
