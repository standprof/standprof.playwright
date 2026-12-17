# Overview
This is a basic test framework, written using TypeScript, Playwright, Cucumber and Page Objects. It has a few UI tests for www.standprof.co.uk.

# Setup
Install dependencies and the Chromium browser used by the tests:

   `npm ci`

   `npx playwright install chromium`

## Configure Cucumber in VS Code

- Install the extension [Cucumber for Visual Studio Code](https://marketplace.visualstudio.com/items?itemName=CucumberOpen.cucumber-official)
- The workspace settings are in `.vscode/settings.json`. They should contain:
	```
	{
	  "cucumber.features": [
	    "tests/features/**/*.feature"
	  ],
	  "cucumber.glue": [
	    "tests/steps/**/*.ts"
	  ]
	}
	```	
- Restart Vs Code. Now you will be able to use Cucumber.

# Commands
- To run tests, run:

   `npm test`

- To generate HTML report and see it, run:
  
  `npm run report`

The email scenario submits the contact form on the live website.

## References
https://www.npmjs.com/package/cucumber-html-reporter

