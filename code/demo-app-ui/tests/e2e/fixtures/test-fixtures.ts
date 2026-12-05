import {
  test as base,
  expect,
  type Browser,
  type BrowserContext,
  type Page,
} from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { ClaimsPage } from '../pages/ClaimsPage';
import { SignupPage } from '../pages/SignupPage';
import { AdminPage } from '../pages/AdminPage';
import { resolve } from 'node:path';

/* eslint-disable react-hooks/rules-of-hooks -- Playwright fixture callbacks use a `use` lifecycle function. */
interface AuthenticatedSession {
  context: BrowserContext;
  page: Page;
  claimsPage: ClaimsPage;
}

async function createAuthenticatedSession(
  browser: Browser,
  landingPath: RegExp,
  storageStatePath: string,
): Promise<AuthenticatedSession> {
  const context = await browser.newContext({
    baseURL: process.env.PLAYWRIGHT_BASE_URL ?? 'http://localhost:3001',
    storageState: storageStatePath,
  });

  try {
    const page = await context.newPage();
    await page.goto(landingPath.source.includes('admin') ? '/admin/dashboard' : '/claims');
    await expect(page).toHaveURL(landingPath);

    return { context, page, claimsPage: new ClaimsPage(page) };
  } catch (error) {
    await context.close();
    throw error;
  }
}

export const test = base.extend<{
  loginPage: LoginPage;
  claimsPage: ClaimsPage;
  signupPage: SignupPage;
  claimant: AuthenticatedSession;
  admin: AuthenticatedSession;
  adminPage: AdminPage;
}>({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  claimsPage: async ({ page }, use) => {
    await use(new ClaimsPage(page));
  },
  signupPage: async ({ page }, use) => {
    await use(new SignupPage(page));
  },
  adminPage: async ({ page }, use) => {
    await use(new AdminPage(page));
  },
  claimant: async ({ browser }, use) => {
    const session = await createAuthenticatedSession(
      browser,
      /\/claims(?:\/|$)/,
      resolve(process.cwd(), 'test-data/auth/claimant.json'),
    );
    try {
      await use(session);
    } finally {
      await session.context.close();
    }
  },
  admin: async ({ browser }, use) => {
    const session = await createAuthenticatedSession(
      browser,
      /\/admin\/dashboard(?:\/|$)/,
      resolve(process.cwd(), 'test-data/auth/admin.json'),
    );
    try {
      await use(session);
    } finally {
      await session.context.close();
    }
  },
});
export { expect } from '@playwright/test';
