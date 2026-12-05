import { type Locator, type Page } from '@playwright/test';

export class SignupPage {
  readonly page: Page;
  readonly heading: Locator;
  readonly name: Locator;
  readonly email: Locator;
  readonly password: Locator;
  readonly submit: Locator;
  readonly invalidEmailError: Locator;
  readonly shortPasswordError: Locator;

  constructor(page: Page) {
    this.page = page;
    this.heading = page.getByRole('heading', { name: 'Create Account' });
    this.name = page.getByLabel('Name');
    this.email = page.getByLabel('Email');
    this.password = page.getByRole('textbox', { name: 'Password' });
    this.submit = page.getByRole('button', { name: 'Sign Up' });
    this.invalidEmailError = page.getByText('Invalid email format');
    this.shortPasswordError = page.getByText('Password must be at least 8 characters');
  }

  async open() {
    await this.page.goto('/signup');
  }

  async submitSignup(name: string, email: string, password: string) {
    await this.name.fill(name);
    await this.email.fill(email);
    await this.password.fill(password);
    await this.submit.click();
  }
}
