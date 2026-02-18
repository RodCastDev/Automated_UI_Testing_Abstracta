class HomePage {
  constructor(page) {
    this.page = page;
    this.productTitles = '.card-title a';
    this.productPrices = '.card-block h5';
    this.nextButton = '#next2';
  }

  async goto() {
    await this.page.goto('https://www.demoblaze.com');
  }

  async getProducts() {
    const titles = await this.page.$$eval(this.productTitles, els =>
      els.map(e => ({
        name: e.textContent.trim(),
        link: e.href
      }))
    );

    const prices = await this.page.$$eval(this.productPrices, els =>
      els.map(e => e.textContent.trim())
    );

    return titles.map((item, index) => ({
      ...item,
      price: prices[index]
    }));
  }

  async goToNextPage() {
    await this.page.click(this.nextButton);
    await this.page.waitForTimeout(2000);
  }
}

module.exports = HomePage;
