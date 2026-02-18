const { Given, When, Then } = require('@cucumber/cucumber');
const HomePage = require('../pages/HomePage');
const ProductPage = require('../pages/ProductPage');
const CartPage = require('../pages/CartPage');

Given('I open homepage', async function () {
  this.home = new HomePage(this.page);
  await this.home.goto();
});

When('I select a product', async function () {
  await this.page.click('.card-title a');
  this.product = new ProductPage(this.page);
});

When('I add it to cart', async function () {
  await this.product.addToCart();
});

When('I complete purchase form', async function () {
  this.cart = new CartPage(this.page);
  await this.cart.openCart();
  await this.cart.placeOrder();
  await this.cart.fillForm();
  await this.cart.confirmPurchase();
});

Then('The purchase should be successful', async function () {
  await this.page.waitForSelector('.sweet-alert');
});
