class CartPage {
  constructor(page) {
    this.page = page;
    this.cartLink = '#cartur';
    this.placeOrderBtn = 'button.btn-success';
    this.nameInput = '#name';
    this.countryInput = '#country';
    this.cityInput = '#city';
    this.cardInput = '#card';
    this.monthInput = '#month';
    this.yearInput = '#year';
    this.purchaseBtn = 'button[onclick="purchaseOrder()"]';
  }

  async openCart() {
    await this.page.click(this.cartLink);
  }

  async placeOrder() {
    await this.page.click(this.placeOrderBtn);
  }

  async fillForm() {
    await this.page.fill(this.nameInput, "Test User");
    await this.page.fill(this.countryInput, "Colombia");
    await this.page.fill(this.cityInput, "Bogota");
    await this.page.fill(this.cardInput, "123456789");
    await this.page.fill(this.monthInput, "12");
    await this.page.fill(this.yearInput, "2026");
  }

  async confirmPurchase() {
    await this.page.click(this.purchaseBtn);
  }
}

module.exports = CartPage;
