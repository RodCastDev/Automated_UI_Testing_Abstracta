class ProductPage {
  constructor(page) {
    this.page = page;
    this.addToCartBtn = 'a.btn-success';
  }

  async addToCart() {
    await this.page.click(this.addToCartBtn);
  }
}

module.exports = ProductPage;
