import { expect, type Locator, type Page } from '@playwright/test';

export class ClaimsPage {
  readonly page: Page;
  readonly heading: Locator;
  readonly submitNewClaim: Locator;
  readonly errorAlert: Locator;
  readonly submitClaimHeading: Locator;
  readonly incidentDate: Locator;
  readonly incidentLocation: Locator;
  readonly claimAmount: Locator;
  readonly IncidentnextButton:Locator;
  readonly SupportnextButton:Locator;
  readonly nextButton:Locator;
  readonly description: Locator;
  readonly reviewHeading: Locator;
  readonly reviewIncidentDate: Locator;
  readonly submitClaimButton: Locator;
  readonly shortDescriptionError: Locator;
  readonly locationCounter: Locator;
  readonly futureDateError: Locator;

  constructor(page: Page) {
    this.page = page;
    this.heading = page.getByRole('heading', { name: 'My Claims' });
    this.submitNewClaim = page.getByRole('button', { name: 'Submit New Claim' });
    this.errorAlert = page.getByRole('alert');
    this.submitClaimHeading = page.getByRole('heading', { name: 'Submit New Claim' });
    this.incidentDate = page.getByLabel(/When did the incident occur/);
    this.incidentLocation = page.getByRole('textbox', { name: 'Where did the incident occur? *' });
    this.claimAmount = page.getByRole('spinbutton', { name: 'Claim Amount *' });
    this.nextButton = page.getByRole('button', { name: 'Next' });
    this.IncidentnextButton = page.locator('[data-testid="wizard-step-1"]').getByRole('button', { name: 'Next' });
    this.SupportnextButton = page.locator('[data-testid="wizard-step-2"]').getByRole('button', { name: 'Next' });
    this.description = page.getByLabel('Describe what happened');
    this.reviewHeading = page.getByRole('heading', { name: 'Review Your Claim' });
    this.reviewIncidentDate = page
      .getByTestId('wizard-step-3')
      .getByRole('heading', { name: 'Incident Date' })
      .locator('xpath=following-sibling::p[1]');
    this.submitClaimButton = page
      .getByTestId('wizard-step-3')
      .getByRole('button', { name: 'Submit Claim' });
    this.shortDescriptionError = page.getByText('Description must be at least 10 characters');
    this.locationCounter = page.getByText('201/200');
    this.futureDateError = page.getByText('Incident date cannot be in the future');
  }

  async openClaims() {
    await this.page.goto('/claims');
  }

  async openNewClaim() {
    await this.page.goto('/claims/new', {
      waitUntil: 'load',
      timeout: 30_000,
    });
  }
  async expectLoginRedirect() {
    await expect(this.page).toHaveURL(/\/login(?:\?.*)?$/);
  }
}
