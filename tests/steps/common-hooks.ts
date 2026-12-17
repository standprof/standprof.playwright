import { ICustomWorld } from "./custom-world";
import {
	ChromiumBrowser,
	chromium
} from '@playwright/test'
import { After, AfterAll, Before, BeforeAll, setDefaultTimeout } from '@cucumber/cucumber'

setDefaultTimeout(30_000)

let browser: ChromiumBrowser

BeforeAll(async function() {
    browser = await chromium.launch({ headless: false, 
      args:['--start-maximized']}); // --start-maximized //defaultViewport: null })
  });
  
Before(async function(this: ICustomWorld) {
  this.context = await browser.newContext({ viewport: null})
  this.page = await this.context.newPage()
  this.page.setDefaultTimeout(3_000)
});

After(async function(this: ICustomWorld) {
  await this.page?.close()
  await this.context?.close()
});
  
AfterAll(async function() {
  await browser.close()
});
