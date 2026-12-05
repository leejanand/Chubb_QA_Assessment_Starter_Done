# Deliverable Prompt: API Automation Tests

Act as a Senior API Automation Engineer with expertise in Playwright API testing, TypeScript, REST APIs, JSON Schema validation, and Spring Boot microservices.

I am working on the **Chubb Claims QA Assessment Starter Project**.

The project contains API test cases, OpenAPI specifications, and application services. Your task is to **review the provided API test cases and generate actual executable API automation scripts covering the major claims application API workflows**.

Do not provide only examples or explanations. Implement the API tests directly in the existing project.

## Step 1: Review API Test Cases and API Specifications

Before implementing tests:

1. Locate and read the provided API test cases.
2. Review the BFF and Claims Service API specifications.
3. Inspect the available API endpoints, HTTP methods, request payloads, response structures, and validations.
4. Identify the major API workflows.
5. Map each provided API test case to the correct endpoint and operation.
6. Identify authentication requirements and required headers.
7. Confirm the expected request and response schemas.

Use the provided API test cases as the primary source.

Do not invent endpoints, response fields, status codes, or business rules.

## Step 2: Generate Executable API Tests

Create API automation scripts based on the provided test cases.

Cover the major API workflows and include:

- Positive scenarios
- Negative scenarios
- Valid request payloads
- Invalid input scenarios
- Missing required input scenarios
- Invalid data types or formats, where applicable
- Boundary and business rule validations, where documented
- Authentication or authorization scenarios, where applicable

Ensure that the scripts execute against the actual application APIs.

## Step 3: Status Code Validation

Validate the expected HTTP status code for every API test.

Examples of status codes to validate, depending on the API specification:

- `200 OK`
- `201 Created`
- `204 No Content`
- `400 Bad Request`
- `401 Unauthorized`
- `403 Forbidden`
- `404 Not Found`
- `409 Conflict`
- `422 Unprocessable Entity`
- `500 Internal Server Error`

Do not assume these status codes apply to every endpoint. Use the actual API specification and provided test cases.

## Step 4: Response Field Validation

Validate the response body against the expected behavior.

Check:

- Required response fields
- Field names
- Data types
- Field values
- Nullability
- Nested objects
- Arrays and array elements
- Error response structure
- Business data returned by the API

Use assertions for every test.

Do not validate only the status code when the test case requires response body validation.

## Step 5: JSON Schema Validation

Implement JSON Schema validation for API responses.

Requirements:

- Create reusable JSON schemas for relevant API responses.
- Validate successful response schemas.
- Validate error response schemas where applicable.
- Verify required properties.
- Verify property types.
- Verify nested structures.
- Verify array structures.
- Verify additional properties according to the API contract.

Reuse the existing OpenAPI specification or schema definitions wherever possible.

Avoid duplicating schemas unnecessarily.

## Step 6: Request Validation Scenarios

Include the following validations where supported by the provided test cases:

### Valid Input
Verify that valid request data produces the expected response.

### Invalid Input
Verify that invalid values, formats, or data types are rejected correctly.

### Missing Input
Verify that missing mandatory fields or parameters produce the expected validation response.

### Boundary Input
Verify minimum, maximum, length, and range constraints when defined in the API specification.

### Error Handling
Verify that the API returns the documented error response structure and appropriate status code.

## Step 7: Playwright API Best Practices

Follow these requirements:

- Use Playwright's `request` or `APIRequestContext`.
- Use reusable API fixtures.
- Keep API configuration separate from test scripts.
- Use environment variables for base URLs and credentials.
- Do not hard-code passwords, tokens, or secrets.
- Use clear and descriptive test names.
- Use proper async/await handling.
- Include assertions in every test.
- Keep tests independent.
- Use reusable helper functions for common request operations.
- Avoid unnecessary duplication.
- Do not use fixed sleeps.
- Do not disable authentication or security controls to make tests pass.

## Step 8: Suggested Project Structure

Adapt to the existing repository structure.

Suggested files:

- `tests/api/`
- `fixtures/api-fixtures.ts`
- `schemas/`
- `utils/api-helpers.ts`
- `playwright.config.ts`
- `.env.example`
- `README.md`

Create or update the necessary files directly in the project.

## Step 9: Execute and Validate

After implementation:

1. Confirm the required services are running.
2. Verify the API base URL.
3. Execute the API test suite.
4. Validate actual status codes and response bodies.
5. Fix automation issues where possible.
6. Generate the test report.
7. Report actual passed, failed, and skipped tests.
8. Explain any blocked tests or environment issues.

## Final Acceptance Criteria

The deliverable must include:

- Executable API test scripts
- Coverage of major API workflows
- Tests based on provided API test cases
- Positive and negative scenarios
- Status code validation
- Response field validation
- Invalid input validation
- Missing input validation
- JSON Schema validation
- Assertions in every test
- Reusable API fixtures
- No hard-coded credentials
- Playwright API testing best practices
- Execution report with actual results

Do not fabricate test results or claim tests passed unless they were executed successfully.