import { expect, type Page } from '@playwright/test';
import { CommonPage } from './common-page';
import type { EmailData } from '../models/emailData';

export class HomePage extends CommonPage {
  constructor(page: Page) {
    super(page);
  }

  async goto(): Promise<void> {
    await this.page.goto('https://www.standprof.co.uk');
  }

  async viewOurServices(): Promise<void> {
    await this.page.getByRole('link', { name: 'VIEW OUR SERVICES', exact: true }).click();
  }

  async sendEmail(emailData: EmailData): Promise<void> {
    await this.page.locator('[name=name]').fill(emailData.name);
    await this.page.locator('[name=email]').fill(emailData.emailAddress);
    await this.page.locator('[name=details]').fill(emailData.details);
    await this.page.getByRole('button', { name: 'Send' }).click();
  }

  async thankYouMessageIsDisplayed(text: string): Promise<void> {
    await expect(this.page.getByText(text, { exact: true })).toBeVisible();
  }
}
