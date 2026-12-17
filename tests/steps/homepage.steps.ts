import { Given, Then, When } from '@cucumber/cucumber';
import type { DataTable } from '@cucumber/cucumber';
import type { ICustomWorld } from './custom-world';
import { HomePage } from '../../pages/home-page';

function getHomePage(world: ICustomWorld): HomePage {
  if (!world.homePage) {
    throw new Error('Home page has not been opened in this scenario');
  }

  return world.homePage;
}

Given('I open the Home page', async function (this: ICustomWorld) {
  if (!this.page) {
    throw new Error('Browser page has not been initialized');
  }

  this.homePage = new HomePage(this.page);
  await this.homePage.goto();
});

Then('the Home page should show the {string} section', async function (this: ICustomWorld, text: string) {
  await getHomePage(this).sectionIsVisible(text);
});

Then('I should be able to open the Our Services page', async function (this: ICustomWorld) {
  const homePage = getHomePage(this);
  await homePage.viewOurServices();
  await homePage.sectionIsVisible('OUR SERVICES');
});

When('I send the email', async function (this: ICustomWorld, table: DataTable) {
  const rows = table.hashes();
  if (rows.length !== 1) {
    throw new Error('Email data table must contain exactly one data row');
  }

  const [row] = rows;
  const { name, emailAddress, details } = row;
  if (!name || !emailAddress || !details) {
    throw new Error('Email data table must include name, emailAddress, and details');
  }

  await getHomePage(this).sendEmail({
    name,
    emailAddress,
    details
  });
});

Then('I should see the {string}', async function (this: ICustomWorld, text: string) {
  await getHomePage(this).thankYouMessageIsDisplayed(text);
});
