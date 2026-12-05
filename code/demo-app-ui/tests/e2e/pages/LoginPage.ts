import { expect, type Locator, type Page } from '@playwright/test';

export class LoginPage {
  readonly page: Page;
  readonly heading: Locator;
  readonly email: Locator;
  readonly password: Locator;
  readonly submit: Locator;
  readonly signupLink: Locator;
  readonly showPasswordButton: Locator;
  readonly hidePasswordButton: Locator;
  readonly invalidEmailError: Locator;
  readonly passwordRequiredError: Locator;
  readonly invalidCredentialsError: Locator;

  constructor(page: Page) {
    this.page = page;
    this.heading = page.getByRole('heading', { name: 'Log In' });
    this.email = page.getByLabel('Email');
    this.password = page.getByRole('textbox', { name: 'Password' });
    this.submit = page.getByRole('button', { name: 'Log In' });
    this.signupLink = page.getByRole('link', { name: 'Sign up' });
    this.showPasswordButton = page.getByRole('button', { name: 'Show password' });
    this.hidePasswordButton = page.getByRole('button', { name: 'Hide password' });
    this.invalidEmailError =  page.locator('#email-error');
    this.passwordRequiredError = page.getByText('Password is required', { exact: true });
    this.invalidCredentialsError = page.getByText('Invalid email or password', { exact: true });
    
  }

 async open(): Promise<void> {
  await this.page.goto('/login', {
    waitUntil: 'load',
    timeout: 30_000,
  });

  await expect(
    this.page.getByRole('heading', { name: 'Log In' }),
  ).toBeVisible();
  await expect(this.email).toBeVisible();
  await expect(this.password).toBeVisible();
}

  async submitLogin(email: string, password: string) {
    await this.email.fill(email);
    await this.password.fill(password);
    await this.submit.click();
  }

  
}
