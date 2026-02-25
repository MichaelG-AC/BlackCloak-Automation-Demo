import { test, expect } from "@playwright/test";
import { HomePage } from "../../page_objects/HomePage";
import { DemoPage } from "../../page_objects/DemoPage";

test.describe("Demo Page Tests", () => {
  test("Verify that you cannot request a demo with empty field values", async ({
    page,
  }) => {
    const homePage = new HomePage(page);
    const demoPage = new DemoPage(page);

    await homePage.gotoDemo();
    await demoPage.submitDemo();

    await expect(page.getByText("This field is required.")).toBeVisible();
  });
});
