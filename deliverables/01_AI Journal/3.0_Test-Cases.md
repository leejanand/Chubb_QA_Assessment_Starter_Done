# AI Prompt – Test Cases Deliverable

Review the Chubb QA Assessment application and the **provided test case template** in the project folder `Chubb_QA_Assessment_Starter_Completed`.

Create a comprehensive but assessment-focused **Test Cases Document** using the exact structure and column names of the provided test case template.

## Requirements

### 1. Use the Provided Template
- Locate and use the existing test case template.
- Preserve its column names, format, and structure.
- Do not create a different template unless the provided one is unavailable.
- Populate the template with clear, well-organized test cases.

### 2. Positive Test Cases
Include positive test scenarios that validate successful application behavior, such as:

- Successful user login with valid credentials
- Successful authentication and authorized access
- Successful claims listing or retrieval
- Successful claims details retrieval
- Successful API requests with valid input
- Successful navigation and UI interactions
- Successful form submission with valid data

Include only workflows and features that are actually supported by the application.

### 3. Required Timezone Regression Test Cases
Include these two claim-wizard regression cases with their IDs and explicit timezone test data:

- **Incident date maximum follows the local calendar day**
  - Use the current real time; do not freeze only the browser clock because the Next.js server renders the initial field value.
  - Select a browser timezone whose local calendar date differs from UTC: use `Etc/GMT+12` when the current UTC hour is before 12, otherwise use `Pacific/Kiritimati`.
  - Open the new-claim wizard as an authenticated claimant.
  - Verify the incident-date field's maximum equals the current local calendar date in the selected timezone, not the UTC date.
  - Record the selected timezone, execution timestamp, local date, and UTC date as test data.
  
- **Review preserves incident date in negative-offset timezones**
  - Set the browser timezone to `America/Los_Angeles` and freeze browser time at `2026-12-04T12:00:00Z`.
  - Open the new-claim wizard as an authenticated claimant, enter incident date `2026-12-03`, and provide valid placeholder location, amount, and description data.
  - Advance to the review step and verify the incident date is displayed as `December 3, 2026`, without shifting to the prior day.

Document the timezone and time setup as test data; do not record an execution result unless the test is run.

### 4. Negative Test Cases
Include negative test scenarios to validate error handling and application behavior, such as:

- Login with invalid credentials
- Accessing protected functionality without authentication
- Submitting invalid or missing input
- Invalid API request parameters
- Unauthorized access to restricted functionality
- Handling unavailable backend services
- Handling API errors and unexpected responses
- Invalid form data and validation messages

Do not assume expected behavior where the application requirements or implementation do not support it. Mark assumptions clearly.

### 5. Test Data
List the test data required for each test case.

Include relevant data such as:

- Valid and invalid usernames
- Valid and invalid passwords
- User roles and access permissions
- Valid and invalid claim identifiers
- Valid, invalid, missing, and boundary input values
- API request payloads
- Authentication tokens or test account references, where applicable

Use safe placeholder values for credentials and tokens. Do not include real passwords, secrets, or personal information.

### 6. Test Case Details
For every test case, populate the available template fields, including where applicable:

- Test Case ID
- Test Scenario
- Preconditions
- Test Steps
- Test Data
- Expected Result
- Priority
- Test Type
- Actual Result
- Status

Ensure that test cases are clear, reproducible, and suitable for manual or automated execution.

## Output Requirements

- Use the actual application features and project configuration as the source.
- Include both positive and negative test cases.
- Ensure test data is explicitly listed.
- Avoid duplicate or vague test scenarios.
- Do not invent execution results.
- Leave Actual Result and Status blank or mark them as Not Executed until testing is performed.
- Save the completed deliverable as **Test_Cases.xlsx** 
- The final output must satisfy these assessment criteria:

  1. Written using the provided test case template
  2. Positive test cases included
  3. Negative test cases included
  4. Test data listed