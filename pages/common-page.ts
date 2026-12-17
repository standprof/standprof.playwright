import { expect, type Page } from '@playwright/test';

export class CommonPage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async sectionIsVisible(text: string): Promise<void> {
    const heading = this.page.getByRole('heading', { name: text, exact: true });
    await heading.scrollIntoViewIfNeeded();
    await expect(heading).toBeVisible();
  }
}
