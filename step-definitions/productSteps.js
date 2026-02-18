const { Given, When, Then } = require('@cucumber/cucumber');
const HomePage = require('../pages/HomePage');
const saveProductsToFile = require('../utils/fileWriter');

Given('I open Demoblaze homepage', async function () {
  this.home = new HomePage(this.page);
  await this.home.goto();
});

When('I extract products from first 2 pages', async function () {
  const page1 = await this.home.getProducts();
  this.allProducts = [...page1];

  await this.home.goToNextPage();

  const page2 = await this.home.getProducts();
  this.allProducts = [...this.allProducts, ...page2];
});

Then('I save the products into a text file', async function () {
  saveProductsToFile(this.allProducts);
});
