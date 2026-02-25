export class HomePage {
  constructor(page) {
    this.page = page;

    this.getADemoButton = this.page.getByRole("link", { name: "Get a Demo" });
  }

  async gotoDemo() {
    await this.page.goto("/");
    await this.getADemoButton.click();
  }
}
