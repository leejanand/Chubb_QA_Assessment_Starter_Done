# Chubb QA Assessment - Test Strategy

## Purpose

This document defines the testing scope, approach, risks, prerequisites, environment, and completion criteria for the Chubb QA Assessment application. It describes intended assessment coverage and does not report test execution results, defect counts, or a test status.

## 1. Testing Scope

### In Scope

| Area | Coverage |
|---|---|
| Next.js UI | Login, authentication, claims workflows, dashboard behavior, form validation, navigation, responsive behavior, and real-time updates |
| BFF Service | REST APIs, request forwarding, response aggregation, authentication enforcement, Redis usage, WebSocket behavior, and Kafka event consumption |
| Claims Service | Claims CRUD, user APIs, dashboard APIs, database operations, authorization, Redis caching, and Kafka event publishing |
| Authentication | Keycloak login, valid and invalid credentials, JWT validation, protected endpoints, role/permission boundaries, and session/token behavior |
| API testing | Positive and negative requests, required fields, input validation, status codes, response schemas, authorization, and error responses |
| Integration testing | UI to BFF to Claims to PostgreSQL flows; REST contracts; Kafka event flows; WebSocket updates |
| UI testing | Playwright end-to-end workflows and Vitest component/unit behavior |
| Backend testing | JUnit 5, Mockito, AssertJ, Spring test slices, Testcontainers, and available contract tests |
| Regression testing | High-priority login, claim creation/update/status, dashboard, authorization, and real-time update workflows |
| Negative and edge-case testing | Missing fields, malformed values, duplicate operations, unauthorized access, unavailable services, and event timing |

### Out of Scope

| Area | Reason |
|---|---|
| Production infrastructure and hosting | The repository provides a local Docker-based demonstration environment |
| Advanced penetration testing | Basic authentication and authorization checks will be performed; dedicated security testing is not included |
| Detailed performance, endurance, and capacity testing | The project provides only testing scaffolding for these activities |
| Production-scale resilience | Backup, disaster recovery, and multi-region failover are not implemented or configured as assessment targets |
| Third-party service certification | Keycloak, PostgreSQL, Redis, Kafka, and Docker behavior are consumed but are not fully re-certified |
| Accessibility certification | Basic keyboard and label checks may be performed, but formal WCAG conformance audit is excluded |

## 2. Risks

| Risk | Potential Impact | Mitigation / Prevention |
|---|---|---|
| Authentication or authorization failure | Unauthorized access, incorrect role behavior, or blocked valid users | Use Admin and Claimant accounts; test protected APIs and UI routes; verify JWT issuer and role mappings |
| BFF-to-Claims API integration failure | UI operations fail or return inconsistent data | Test BFF and Claims health endpoints; verify REST status, payloads, and contracts |
| Database or test-data contamination | False results, duplicate records, or inconsistent workflows | Use isolated test data; reset containers or volumes before a clean run; track created records |
| Keycloak configuration or token expiration | Login and protected requests fail intermittently | Verify realm import, issuer, JWK endpoint, account credentials, and token lifetime |
| Kafka event loss or duplicate delivery | Real-time UI updates are missed or duplicated | Test direct Kafka mode first; verify topic data and WebSocket messages; test only one event mode at a time |
| Debezium or CDC configuration issue | Database changes do not produce expected events | Treat CDC as optional; confirm connector status and runtime flags before CDC tests |
| Backend availability or startup race | Tests fail before services become healthy | Start infrastructure first; wait for health checks; use Compose diagnostics and restart dependencies |
| Docker resource or network limitations | Slow startup, container failures, or inaccessible services | Verify Docker Desktop resources; use the demo-network and inspect container logs |
| UI validation inconsistency | Invalid input reaches the API or valid input is rejected | Test frontend validation and backend rules separately; include malformed, missing, boundary, and formatted values |
| Automation instability | Flaky results and wasted execution time | Use explicit waits and stable locators; isolate test state; retry only when failure evidence supports it |
| Environment configuration mismatch | Browser, container, or API uses wrong endpoints or ports | Verify documented ports and environment variables; keep test configuration in versioned files |
| Existing test limitations | Some unit, integration, contract, or E2E scaffolding may be incomplete | Baseline existing suites first; record not-run areas and extend only under assessment scope |

## 3. Entry Criteria

Testing starts only when the following conditions are met:

- The application build or source revision assigned for testing is available.
- Docker Desktop is running and has sufficient resources.
- Infrastructure services start successfully:
  - PostgreSQL on port 5432
  - Redis on port 6379
  - Kafka on port 9092
  - Zookeeper on port 2181
  - Keycloak on port 8180
  - Kafka UI on port 9093
- Claims Service, BFF Service, and Next.js UI are running and healthy.
- Required accounts exist, including the Admin and Claimant test users.
- Test data or a clean reset process is available.
- UI is reachable at `http://localhost:3001`.
- BFF and Claims Swagger or health endpoints are reachable.
- Playwright, TypeScript, Java/Maven, Node.js, Vitest, JUnit, and required browser dependencies are configured.
- Planned test cases and API scenarios have been reviewed and are ready for execution.
- Defect logging location and evidence format are agreed.

## 4. Exit Criteria

Testing is complete when:

- Planned test cases have been executed or explicitly marked as blocked or not run.
- Critical and high-priority workflows have been evaluated.
- Functional, UI, API, integration, negative, authorization, and regression results are recorded.
- Passed, failed, blocked, and skipped outcomes are traceable to test cases.
- Defects contain reproduction steps, environment details, severity, priority, actual results, and expected results.
- Evidence such as screenshots, logs, API responses, or container logs is attached where required.
- Outstanding risks, limitations, and untested areas are documented.
- A final test execution summary is prepared.
- No unresolved critical or high-severity defect is omitted or unreported.

## 5. Test Approach

### Functional Testing

Exercise business workflows through the UI and APIs. Verify claim creation, retrieval, update, status change, dashboard data, user behavior, and role-based restrictions.

### UI Testing

Use Playwright for browser-based end-to-end flows and Vitest with Testing Library for component and unit behavior. Verify navigation, form labels, required fields, error messages, state changes, and real-time UI updates.

### API Testing

Test BFF and Claims REST endpoints through Swagger or API clients. Verify HTTP status codes, payload structure, validation behavior, authorization, response values, and error details.

### Integration Testing

Verify the UI → BFF → Claims → PostgreSQL flow. Where applicable, verify Redis caching, Kafka event delivery, WebSocket notifications, and optional Debezium CDC event delivery.

### Negative and Validation Testing

Cover malformed and missing input, boundary values, invalid credentials, unauthorized users, unsupported operations, unavailable dependencies, and duplicate or out-of-order actions.

### Authentication and Authorization

Verify Keycloak login and logout behavior, valid and invalid credentials, protected routes, JWT acceptance/rejection, role differences, and API-level authorization.

### Regression Testing

Run affected unit and UI suites after changes. Repeat high-priority end-to-end workflows for authentication, claim creation, claim update/status, dashboard, and real-time events.

### Contract and Existing Test Asset Usage

Use the available JUnit 5, Mockito, AssertJ, Spring, Testcontainers, Pact, Vitest, Testing Library, Playwright, and ArchUnit assets where relevant. Contract test scaffolding, E2E coverage, and integration setup should be treated as extendable assessment assets, not as proof of completed coverage.

## 6. Test Environment and Tools

| Component | Confirmed Tool / Technology |
|---|---|
| Frontend | Next.js 16, React 19, TypeScript |
| BFF | Spring Boot 4, Java 21 |
| Claims Service | Spring Boot 4, Java 21 |
| Database | PostgreSQL 15 |
| Cache | Redis 7 |
| Messaging | Apache Kafka 7.5.0 and Zookeeper |
| Authentication | Keycloak 26.5.2, OAuth2/OIDC |
| Optional CDC | Debezium 2.4 |
| Container environment | Docker Desktop 24 or later and Docker Compose |
| UI unit testing | Vitest and Testing Library |
| Browser and E2E testing | Playwright with TypeScript |
| Backend testing | JUnit 5, Mockito, AssertJ |
| Integration testing | Spring Test and Testcontainers |
| Contract testing | Pact consumer/provider dependencies |
| Architecture testing | ArchUnit |
| API documentation | BFF and Claims Swagger UI |
| Operational Kafka tools | Kafka UI |
| Browser/API testing tools | Chrome or Chromium, Swagger UI, and REST API clients |

### Project URLs

| Component | URL |
|---|---|
| Next.js UI | `http://localhost:3001` |
| BFF Swagger | `http://localhost:8090/swagger-ui.html` |
| Claims Swagger | `http://localhost:8080/swagger-ui.html` |
| Keycloak Admin | `http://localhost:8180` |
| Kafka UI | `http://localhost:9093` |

### Test Accounts

| Role | Username | Password |
|---|---|---|
| Admin | `admin@demo.com` | `Admin123!` |
| Claimant | `claimant@demo.com` | `Claimant123!` |

These credentials are confirmed demo credentials from the project documentation. They must not be reused for production environments.

## Confirmed Details and Assumptions

**Confirmed:** Application technologies, ports, Docker services, test users, test frameworks, direct Kafka mode, optional Debezium mode, and source test assets are documented in the repository.

**Assumption:** Browser and API test coverage will be applied against the local Docker environment. Production deployment, formal performance targets, formal security certification, and formal accessibility certification are not present and require separate scope decisions.
