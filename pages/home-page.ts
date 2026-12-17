import { expect, type Page } from '@playwright/test';
import { CommonPage } from './common-page';
import { EmailData } from '../models/emailData';

export class HomePage extends CommonPage {

  constructor(page: Page) {
    super(page);
  }

  async goto() {
    await this.page.goto('https://www.standprof.co.uk');
  }

  async viewOurServices() {
    await this.page.getByText('VIEW OUR SERVICES').click();
  }

  async sendEmail(emailData: EmailData) {
    await this.page.locator('[name=name]').fill(emailData.name)
    await this.page.locator('[name=email]').fill(emailData.emailAddress)
    await this.page.locator('[name=details]').fill(emailData.details)

    await this.page.getByRole('button', { name: 'Send' }).click()
  }

  async thankYouMessageIsDisplayed(text: string) {
    await expect(this.page.locator('#contactFormResponseContainer')).toHaveText(text)
  }
}
