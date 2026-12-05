import { expect, type Locator, type Page } from '@playwright/test';

export class AdminPage {
  readonly page: Page;
  readonly heading: Locator;
  readonly refreshButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.heading = page.getByRole('heading', { name: 'Admin Dashboard' });
    this.refreshButton = page.getByRole('button', { name: 'Refresh dashboard' });
  }

  async open(): Promise<void> {
    await this.page.goto('/admin/dashboard');
  }

  async expectLoaded(): Promise<void> {
    await expect(this.heading).toBeVisible();
  }
}
