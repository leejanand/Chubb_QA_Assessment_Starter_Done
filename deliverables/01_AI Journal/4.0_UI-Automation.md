# Deliverable Prompt: Playwright UI Automation Tests

Act as a Senior QA Automation Engineer specializing in Playwright, TypeScript, Next.js, and enterprise claims applications.

I am working on the **Chubb Claims QA Assessment Starter Project**. The project contains application source code and assessment test cases.

Your task is to **review the provided test cases and generate actual executable Playwright test scripts that cover the major workflows of the Claims Application**.

Do not simply explain how to write tests or provide sample snippets. Implement the tests directly in the existing project.

## Step 1: Review the Application and Test Cases

Before writing code:

1. Inspect the existing project structure.
2. Locate and read the provided test case document, spreadsheet, or test case files.
3. Identify all major claims application workflows.
4. Review the relevant UI pages, routes, components, forms, validations, and API integrations.
5. Map each provided test case to the corresponding application workflow.
6. Identify any test cases that cannot be automated because the required functionality is missing or unclear.

Use the provided test cases as the primary source of test scenarios.

Do not invent application features, workflows, or expected results that are not supported by the test cases or application implementation.

## Step 2: Implement 20 Playwright UI Tests

Generate exactly 20 meaningful Playwright UI test cases based on the provided test cases.

Coverage must include:

- Positive scenarios
- Negative scenarios
- Major claims application workflows
- Form validations
- Required and optional field behavior
- Valid and invalid user inputs
- Error handling
- Navigation and workflow transitions
- Relevant business rules described in the provided test cases

Avoid creating 20 duplicate tests that only differ in input values.

If the provided test cases contain more than 20 scenarios, select 20 that provide the best coverage of the major workflows and explain the selection.

If fewer than 20 test cases are provided, derive additional tests only from documented application behavior and clearly identify any derived scenarios.

## Step 3: Implement Page Object Model (POM)

Use the Page Object Model.

Requirements:

- Create page object classes for the relevant application pages.
- Store locators and page interaction methods in page objects.
- Keep test scenarios and assertions in test files.
- Use reusable methods for common actions.
- Avoid duplicate locator definitions.
- Follow the existing project's TypeScript conventions.

## Step 4: Implement Fixtures

Create reusable Playwright fixtures for:

- Browser page setup
- Page object instances
- Common test setup
- Shared test utilities
- Reusable application objects

Use fixtures appropriately instead of repeating setup code in every test.

## Step 5: Test Data Management and Data Isolation

Maintain all test data separately from Playwright test scripts and page objects.

### Test Data Structure

Create a dedicated test data directory using the existing project conventions.

Suggested structure:

- `test-data/claims/valid-claim.json`
- `test-data/claims/invalid-claim.json`
- `test-data/claims/claim-scenarios.json`
- `test-data/users/test-users.json`
- `utils/test-data-factory.ts`

Requirements:

- Store test input values, expected results, and scenario-specific data in separate files.
- Do not hard-code test data directly inside test cases.
- Keep reusable static test data in JSON or TypeScript data files.
- Use a test data factory to generate unique data when required.
- Keep credentials and secrets in environment variables, never in test data files.
- Do not use production or real customer data.
- Ensure test data is valid according to the application's actual validation rules.

### Test Data Isolation

Every test must have its own independent test data.

- Generate unique claim identifiers, claimant names, email addresses, or other unique fields whenever the application supports them.
- Do not allow multiple tests to update, delete, or reuse the same mutable claim record.
- Avoid shared mutable global test data.
- Do not depend on the execution order of tests.
- Each test must create, use, and clean up its own test data where the application supports these operations.
- Use API setup or teardown only when supported by the existing application and assessment requirements.
- If test data must be preloaded, create separate records for each test or worker.
- Never assume that a claim created by one test will be available to another test.

### Parallel Execution Safety

Configure the Playwright project so that tests can execute reliably in parallel.

Requirements:

- Support parallel execution using Playwright workers.
- Ensure tests do not share mutable data across workers.
- Use worker-specific or test-specific data when necessary.
- Avoid shared browser pages, contexts, or authenticated sessions between tests.
- Use Playwright's isolated browser context for each test.
- Do not disable parallel execution merely to hide test data conflicts.
- Avoid using `fullyParallel: false` as a workaround for data isolation problems unless the application's documented constraints require it.
- Configure an appropriate worker count for local execution and CI.
- Ensure the test suite remains stable when executed with 3 workers.

Example configuration:

```typescript
workers: process.env.CI ? 2 : undefined,
fullyParallel: true,
```

Use the existing project's configuration and adjust it only where necessary.

### Parallel Execution Validation

Validate the test suite using the following commands:

```bash
npx playwright test --workers=3 --repeat-each=2
```

The tests must pass without:
npx playwright test --workers=1
npx playwright test --workers=3

- Duplicate test data conflicts
- Race conditions
- Shared-state failures
- Tests depending on execution order
- Intermittent failures caused by parallel workers

If the application does not support concurrent creation or modification of claims, document the specific limitation and implement the safest supported isolation strategy.

## Step 5: Assertions and Test Traceability

Every test must contain meaningful assertions.

Validate:

- Expected page or component visibility
- Correct form validation messages
- Expected navigation
- Correct UI state
- Expected success or failure behavior
- Relevant workflow outcomes

Add a reference to the original test case ID in every automated test title or test annotation.

Example:

`TC-CLAIMS-001 - Verify claims page loads successfully`

Maintain traceability between the provided manual test cases and the automated scripts.

## Step 6: Playwright Best Practices

Follow these requirements:

- Do not use fixed sleeps or `page.waitForTimeout()`.
- Use stable locators such as `getByRole()`, `getByLabel()`, `getByPlaceholder()`, or existing `data-testid` attributes.
- Use clear and descriptive test names.
- Do not hard-code credentials.
- Use environment variables for credentials when authentication is required.
- Do not expose passwords, tokens, or secrets in source code.
- Use proper async/await handling.
- Use Playwright's auto-waiting and web-first assertions.
- Avoid unnecessary retries and flaky test patterns.
- Do not use arbitrary XPath or fragile CSS selectors unless necessary.
- Keep tests independent and repeatable.
- Do not modify application functionality merely to make tests pass.

## Step 7: Configure Evidence Capture

Configure Playwright to capture:

- Screenshots when tests fail
- Video recordings of test execution
- Playwright HTML test reports

Use appropriate configuration such as:

- `screenshot: 'only-on-failure'`
- `video: 'retain-on-failure'` or another suitable evidence-retention setting
- HTML reporter

Ensure the evidence is actually generated after test execution.

Document the locations of screenshots, videos, and reports.

## Step 8: Expected Project Structure

Use the existing project structure where possible. Do not create a second automation framework if one already exists.

A suggested structure is:

- `playwright.config.ts`
- `tests/claims/`
- `pages/`
- `fixtures/`
- `utils/`
- `test-data/`
- `playwright-report/`
- `test-results/`

Create or update the necessary files directly in the existing repository. Reuse the current project structure, dependencies, and Playwright configuration wherever possible.

## Step 9: Execute and Validate

After implementation:

1. Confirm the claims application and required services are running.
2. Install or reuse the required dependencies.
3. Execute all 20 UI tests against the actual application.
4. Fix automation issues wherever possible.
5. Validate test data isolation and parallel execution.
6. Verify that screenshots, videos, and HTML reports are generated.
7. Provide the exact commands used to execute the tests.
8. Report the actual passed, failed, and skipped test counts.
9. Explain any blocked tests, application limitations, or unresolved issues.

Validate the suite using:

```bash
npx playwright test --workers=1
npx playwright test --workers=2
```

Do not claim successful execution unless the tests were actually run. Do not fabricate screenshots, videos, reports, or test results.

## Final Acceptance Criteria

The implementation is accepted only when the following requirements are met or any limitations are clearly documented.

### Test Coverage and Implementation
- Exactly 20 executable Playwright UI tests.
- Positive and negative scenario coverage across major claims application workflows.
- Test scenarios derived from the provided test cases and documented application behavior.
- Page Object Model (POM) implemented.
- Reusable Playwright fixtures implemented.
- Meaningful assertions in every test.
- Original test case ID traceability in every automated test.
- Clear and descriptive test names.

### Test Data Management and Isolation
- Test data maintained separately from test scripts and page objects.
- Dedicated `test-data/` directory for test inputs and expected results.
- Reusable test data factory implemented where appropriate.
- Unique test data generated for tests that create or modify claims.
- Every test uses independent, isolated test data.
- No shared mutable test records between tests or workers.
- Tests do not depend on execution order or results from other tests.
- Test data cleanup implemented wherever supported by the application.
- No production or real customer data used.
- No hard-coded credentials, passwords, tokens, or secrets.

### Parallel Execution and Reliability
- Playwright parallel execution configured appropriately.
- Tests support execution with 3 workers.
- Data isolation prevents duplicate records, race conditions, and worker conflicts.
- Browser contexts and test sessions remain isolated.
- Tests are repeatable and reliable under parallel execution.
- Do not disable parallel execution merely to hide test data conflicts.
- Fix flaky tests and parallel execution issues wherever possible.
- Document any application limitation that prevents safe parallel execution.

### Evidence and Reporting
- Screenshots captured on test failure.
- Video recordings retained for failed tests.
- Playwright HTML test report generated.
- Screenshots, videos, and reports stored in appropriate project directories.
- Evidence generation verified after execution.

### Playwright Best Practices
- No fixed sleeps or `page.waitForTimeout()`.
- Use stable locators such as `getByRole()`, `getByLabel()`, and `getByTestId()`.
- Use proper async/await handling.
- Use Playwright auto-waiting and web-first assertions.
- Avoid unnecessary retries and flaky test patterns.
- Avoid fragile selectors unless required by the application.
- Follow existing project conventions and TypeScript standards.
- Do not modify application functionality merely to make tests pass.

### Final Delivery
- Implement the tests and supporting files directly in the existing repository.
- Provide a concise summary of files created or updated.
- Provide the exact execution commands.
- Report actual test results and evidence locations.
- Identify any remaining failures or blocked scenarios with their reasons.

Do not provide only explanations, sample snippets, or a proposed framework. Complete the implementation in the repository and report honestly what was verified.