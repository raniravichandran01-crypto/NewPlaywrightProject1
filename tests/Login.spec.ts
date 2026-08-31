import { test, expect } from "@playwright/test";

test("Simple Alert", async ({ page }) => {

    await page.goto("https://letcode.in/alert");

    page.on("dialog", async dialog => {
        console.log(dialog.message());
        await dialog.accept();
    });

    await page.getByRole("button", { name: "Simple Alert" }).click();
});
