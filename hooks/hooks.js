const { Before, After } = require('@cucumber/cucumber');
const { chromium, firefox, webkit } = require('playwright');

let browser;
let context;
let page;

Before(async function () {

  const browserType = process.env.BROWSER || 'chromium';

  const browserLauncher = {
    chromium,
    firefox,
    webkit
  };

  browser = await browserLauncher[browserType].launch({
    headless: false
  });

  context = await browser.newContext();
  page = await context.newPage();

  this.page = page;
});

After(async function () {
  await browser.close();
});
