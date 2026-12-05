import { test, expect } from './fixtures/test-fixtures';
import claimScenarios from '../../test-data/claims/claim-scenarios.json';
import testUsers from '../../test-data/users/test-users.json';
import { createClaimTestData, dateOffsetByDays } from '../../utils/test-data-factory';
import { resolve } from 'node:path';
import { ClaimsPage } from './pages/ClaimsPage';


test.describe('Claims UI - workbook traceability', () => {
  test('TC-UI-01 - Login page loads', async ({ loginPage }) => {
    await loginPage.open();
    await expect(loginPage.heading).toBeVisible();
    await expect(loginPage.email).toBeVisible();
    await expect(loginPage.password).toBeVisible();
  });
  test('TC-UI-02 - Empty email rejected', async ({ loginPage }) => {
    await loginPage.open();
    await loginPage.submitLogin('', testUsers.validPlaceholderPassword);
    await expect(loginPage.invalidEmailError).toBeVisible();
  });
  test('TC-UI-03 - Malformed email rejected', async ({ loginPage }) => {
  await loginPage.open();
  await loginPage.submitLogin(testUsers.malformedEmail, testUsers.validPlaceholderPassword);
  await expect(loginPage.invalidEmailError).toBeVisible();
});
  test('TC-UI-04 - Empty password rejected', async ({ loginPage }) => {
    await loginPage.open();
    await loginPage.submitLogin('qa@example.com', '');
    await expect(loginPage.passwordRequiredError).toBeVisible();
  });
  test('TC-UI-05 - Invalid credentials rejected', async ({ loginPage }) => {
    await loginPage.open();
    await loginPage.submitLogin(testUsers.invalid.email, testUsers.invalid.password);
    await expect(loginPage.invalidCredentialsError).toBeVisible({ timeout: 15_000 });
  });
  test('TC-UI-06 - Signup navigation', async ({ loginPage, signupPage }) => {
    await loginPage.open();
    await loginPage.signupLink.click();
    await expect(signupPage.page).toHaveURL(/\/signup$/);
    await expect(signupPage.heading).toBeVisible();
  });
  test('TC-UI-07 - Claims route guarded', async ({ claimsPage }) => {
    await claimsPage.openClaims();
    await claimsPage.expectLoginRedirect();
  });
  test('TC-UI-08 - Valid claimant login', async ({ loginPage, page }) => {
    test.skip(!process.env.TEST_CLAIMANT_EMAIL || !process.env.TEST_CLAIMANT_PASSWORD, 'Claimant credentials unavailable');
    await loginPage.open();
    await loginPage.submitLogin(process.env.TEST_CLAIMANT_EMAIL!, process.env.TEST_CLAIMANT_PASSWORD!);
    await expect(page).toHaveURL(/\/claims(?:\/|$)/, { timeout: 15_000 });
  });
  test('TC-UI-09 - Valid admin login', async ({ loginPage, page }) => {
    test.skip(!process.env.TEST_ADMIN_EMAIL || !process.env.TEST_ADMIN_PASSWORD, 'Admin credentials unavailable');
    await loginPage.open();
    await loginPage.submitLogin(process.env.TEST_ADMIN_EMAIL!, process.env.TEST_ADMIN_PASSWORD!);
    await expect(page).toHaveURL(/\/admin\/dashboard(?:\/|$)/, { timeout: 15_000 });
  });

  test('TC-UI-13 - Signup invalid email', async ({ signupPage }) => {
    await signupPage.open();
    await signupPage.submitSignup(testUsers.signup.name, testUsers.malformedEmail, testUsers.signup.password);
    await expect(signupPage.invalidEmailError).toBeVisible();
  });
  test('TC-UI-14 - Signup short password', async ({ signupPage }) => {
    await signupPage.open();
    await signupPage.submitSignup(testUsers.signup.name, 'qa-short-password@example.com', 'Short1');
    await expect(signupPage.shortPasswordError).toBeVisible();
  });
  test('TC-UI-19 - New claim wizard opens', async ({ claimant }) => {
    const { claimsPage } = claimant;
    await claimsPage.openNewClaim();
    await expect(claimsPage.submitClaimHeading).toBeVisible();
  });
  test('TC-UI-20 - New claim valid submission', async ({ claimant }) => {
    const { page, claimsPage } = claimant;
    await claimsPage.openNewClaim();
    const claim = createClaimTestData();
    await claimsPage.incidentDate.fill(claim.incidentDate);
    await claimsPage.incidentLocation.fill(claim.location);
    await claimsPage.claimAmount.fill(claim.amount);
    await claimsPage.IncidentnextButton.click();
    await claimsPage.description.fill(claim.description);
    await claimsPage.SupportnextButton.click();
    await expect(claimsPage.reviewHeading).toBeVisible();
    await claimsPage.submitClaimButton.click();
    await expect(page).toHaveURL(/\/claims$/, { timeout: 20_000 });
    await expect(claimsPage.heading).toBeVisible();
  });
  
  test('TC-UI-23 - Claim description below minimum rejected', async ({ claimant }) => {
    const { claimsPage } = claimant;
    await claimsPage.openNewClaim();
    await claimsPage.incidentDate.fill(dateOffsetByDays(-1));
    await claimsPage.incidentLocation.fill(claimScenarios.validClaim.location);
    await claimsPage.claimAmount.fill(claimScenarios.validClaim.amount);
    await claimsPage.IncidentnextButton.click();
    await claimsPage.description.fill(claimScenarios.shortDescription);
    await expect(claimsPage.shortDescriptionError).toBeVisible();
  });
  test('TC-UI-24 - Claim location above maximum rejected', async ({ claimant }) => {
    const { claimsPage } = claimant;
    await claimsPage.openNewClaim();
    await claimsPage.incidentLocation.fill('A'.repeat(claimScenarios.overlongLocationLength));
    await expect(claimsPage.incidentLocation).toHaveAttribute('maxlength', '200');
    await expect(claimsPage.incidentLocation).toHaveValue('A'.repeat(200));
  });

  test('TC-UI-25 - Incident date maximum follows the local calendar day', async ({ browser }) => {
    const dateCase = claimScenarios.timezoneCases.localDateMaximum;
    const now = new Date();
    const timezoneId = now.getUTCHours() < 12
      ? dateCase.timezoneBeforeUtcNoon
      : dateCase.timezoneAtOrAfterUtcNoon;
    const expectedMaximumDate = new Intl.DateTimeFormat('en-CA', {
      timeZone: timezoneId,
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    }).format(now);
    const context = await browser.newContext({
      baseURL: process.env.PLAYWRIGHT_BASE_URL ?? 'http://localhost:3001',
      storageState: resolve(process.cwd(), 'test-data/auth/claimant.json'),
      timezoneId,
    });

    try {
      const page = await context.newPage();
      const claimsPage = new ClaimsPage(page);
      await claimsPage.openNewClaim();
      await expect(claimsPage.incidentDate).toHaveAttribute(
        'max',
        expectedMaximumDate,
      );
    } finally {
      await context.close();
    }
  });

  test('TC-UI-26 - Review preserves incident date in negative-offset timezones', async ({ browser }) => {
    const dateCase = claimScenarios.timezoneCases.negativeOffsetIncidentDate;
    const context = await browser.newContext({
      baseURL: process.env.PLAYWRIGHT_BASE_URL ?? 'http://localhost:3001',
      storageState: resolve(process.cwd(), 'test-data/auth/claimant.json'),
      timezoneId: dateCase.timezoneId,
    });

    try {
      const page = await context.newPage();
      await page.clock.install({ time: new Date(dateCase.now) });
      const claimsPage = new ClaimsPage(page);
      await claimsPage.openNewClaim();
      await claimsPage.incidentDate.fill(dateCase.incidentDate);
      await claimsPage.incidentLocation.fill(claimScenarios.validClaim.location);
      await claimsPage.claimAmount.fill(claimScenarios.validClaim.amount);
      await claimsPage.IncidentnextButton.click();
      await claimsPage.description.fill(claimScenarios.validClaim.description);
      await claimsPage.SupportnextButton.click();
      await expect(claimsPage.reviewIncidentDate).toHaveText(dateCase.expectedReviewDate);
    } finally {
      await context.close();
    }
  });
});
