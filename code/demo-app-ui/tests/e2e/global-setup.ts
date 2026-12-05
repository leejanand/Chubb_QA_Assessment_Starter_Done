import { mkdir } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { chromium, expect } from '@playwright/test';
import { LoginPage } from './pages/LoginPage';

async function createStorageState(
  email: string,
  password: string,
  statePath: string,
  destination: RegExp,
  baseURL: string,
) {
  const browser = await chromium.launch();
  const context = await browser.newContext({ baseURL });
  const page = await context.newPage();

  try {
    const loginPage = new LoginPage(page);
    await loginPage.open();
    await loginPage.submitLogin(email, password);
    await expect(page).toHaveURL(destination, { timeout: 30_000 });
    await mkdir(dirname(statePath), { recursive: true });
    await context.storageState({ path: statePath });
  } finally {
    await browser.close();
  }
}

export default async function globalSetup() {
  const baseURL = process.env.PLAYWRIGHT_BASE_URL ?? 'http://localhost:3001';
  const claimantEmail = process.env.TEST_CLAIMANT_EMAIL;
  const claimantPassword = process.env.TEST_CLAIMANT_PASSWORD;
  const adminEmail = process.env.TEST_ADMIN_EMAIL;
  const adminPassword = process.env.TEST_ADMIN_PASSWORD;
  const authDirectory = resolve(process.cwd(), 'test-data/auth');

  if (claimantEmail && claimantPassword) {
    await createStorageState(
      claimantEmail,
      claimantPassword,
      resolve(authDirectory, 'claimant.json'),
      /\/claims(?:\/|$)/,
      baseURL,
    );
  }

  if (adminEmail && adminPassword) {
    await createStorageState(
      adminEmail,
      adminPassword,
      resolve(authDirectory, 'admin.json'),
      /\/admin\/dashboard(?:\/|$)/,
      baseURL,
    );
  }
}
