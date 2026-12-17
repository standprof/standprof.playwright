import { After, AfterAll, Before, BeforeAll, setDefaultTimeout } from '@cucumber/cucumber';
import { chromium, type Browser } from '@playwright/test';
import { ICustomWorld } from './custom-world';

setDefaultTimeout(30_000);

let browser: Browser;

BeforeAll(async function () {
  browser = await chromium.launch({
    headless: false,
    args: ['--start-maximized']
  });
});

Before(async function (this: ICustomWorld) {
  this.context = await browser.newContext({ viewport: null });
  this.page = await this.context.newPage();
  this.page.setDefaultTimeout(10_000);
});

After(async function (this: ICustomWorld) {
  await this.context?.close();
  this.context = undefined;
  this.page = undefined;
  this.homePage = undefined;
});

AfterAll(async function () {
  await browser.close();
});
