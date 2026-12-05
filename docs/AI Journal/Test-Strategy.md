# AI Prompt – Test Strategy Deliverable

Review the Chubb QA Assessment application in the project folder `Chubb_QA_Assessment_Starter_Completed`.

Create a professional and concise **Test Strategy Document** suitable for submission as a QA assessment deliverable.

The document must include the following sections:

## 1. Testing Scope

Clearly define:

- **In Scope:** Features, modules, and testing activities included in this assessment.
- **Out of Scope:** Features, systems, or testing activities that will not be covered during this assessment.

Consider the Next.js frontend, BFF Service, Claims Service, API functionality, authentication, UI validation, and relevant integration flows based on the actual project.

## 2. Risks

Identify the main QA risks associated with the application and assessment, such as:

- Authentication and authorization failures
- API integration failures
- UI validation issues
- Backend service availability
- Database or test data issues
- Environment and configuration problems
- Automation instability or test execution limitations

For each risk, provide a brief description and its potential impact. Include mitigation or prevention measures where appropriate.

Do not claim that a risk has occurred unless it has been observed.

## 3. Entry Criteria

Define the conditions that must be satisfied before testing begins, such as:

- Application environment is available.
- Required services are running.
- Test data and test accounts are available.
- Test cases are reviewed and ready.
- Required tools and automation framework are configured.
- Application build is accessible for testing.

## 4. Exit Criteria

Define the conditions for completing the testing phase, such as:

- Planned test cases have been executed or their status documented.
- Critical and high-priority test scenarios have been evaluated.
- Test results are recorded.
- Identified defects are documented with evidence.
- Blocked or failed tests are clearly reported.
- Outstanding risks and limitations are documented.
- A final test execution summary is prepared.

## 5. Test Approach

Briefly describe the testing methods to be used:

- Functional testing
- UI testing using Playwright
- API testing
- Integration testing
- Negative and validation testing
- Basic authentication and authorization checks
- Regression testing of relevant workflows

## 6. Test Environment and Tools

Document the actual environment and tools used in the project, including:

- Next.js UI
- Spring Boot BFF and Claims Services
- Docker and Docker Compose
- PostgreSQL, Redis, Kafka, and Keycloak, where relevant
- Playwright and TypeScript
- Browser and API testing tools

## Output Requirements

- Use clear professional QA terminology.
- Keep the document concise and assessment-focused.
- Use headings and tables where appropriate.
- Clearly separate confirmed project details from assumptions.
- Do not invent test execution results, defect counts, or completion status.
- Ensure the final document explicitly satisfies these assessment requirements:

  1. Risks listed
  2. Scope defined (In Scope / Out of Scope)
  3. Entry Criteria defined
  4. Exit Criteria defined

Save or present the final document as **Test_Strategy.md**