import { chromium } from "playwright";

const RAILRECIPE_URL =
  "https://www.railrecipe.com/check-pnr-status";

export const getPnrStatus = async (pnr) => {
  let browser;

  try {
    browser = await chromium.launch({
      headless: true,
      slowMo: 300,
    });

    const context = await browser.newContext();

    const page = await context.newPage();

    console.log("Opening RailRecipe...");

    await page.goto(RAILRECIPE_URL, {
      waitUntil: "domcontentloaded",
      timeout: 30000,
    });

    console.log("Current URL:", page.url());
    console.log("Page title:", await page.title());

    /*
    |--------------------------------------------------------------------------
    | Find PNR Input
    |--------------------------------------------------------------------------
    */

    const pnrInput = page.locator(
      'input[type="number"]'
    ).first();

    await pnrInput.waitFor({
      state: "visible",
      timeout: 15000,
    });

    console.log("PNR input found.");

    /*
    |--------------------------------------------------------------------------
    | Fill PNR
    |--------------------------------------------------------------------------
    */

    await pnrInput.fill(pnr);

    console.log("PNR filled:", pnr);

    /*
    |--------------------------------------------------------------------------
    | Wait for RailRecipe PNR API response
    |--------------------------------------------------------------------------
    */

    const responsePromise = page.waitForResponse(
      (response) => {
        return (
          response.url().includes(
            "train_tools_get_pnr_status"
          ) &&
          response.request().method() === "POST"
        );
      },
      {
        timeout: 30000,
      }
    );

    /*
    |--------------------------------------------------------------------------
    | Find SEARCH button
    |--------------------------------------------------------------------------
    */

    const searchButton = page.getByRole("button", {
      name: /^SEARCH$/i,
    });

    await searchButton.waitFor({
      state: "visible",
      timeout: 15000,
    });

    console.log("SEARCH button found.");

    /*
    |--------------------------------------------------------------------------
    | Click Search
    |--------------------------------------------------------------------------
    */

    await searchButton.click();

    console.log("SEARCH clicked.");

    /*
    |--------------------------------------------------------------------------
    | Get JSON response
    |--------------------------------------------------------------------------
    */

    const response = await responsePromise;

    console.log(
      "RailRecipe API status:",
      response.status()
    );

    console.log(
      "RailRecipe API URL:",
      response.url()
    );

    if (!response.ok()) {
      throw new Error(
        `RailRecipe returned HTTP ${response.status()}`
      );
    }

    const data = await response.json();

    console.log("JSON received successfully.");

    return data;

  } catch (error) {
    console.error(
      "========== PNR BROWSER ERROR =========="
    );

    console.error("Message:", error.message);
    console.error("Stack:", error.stack);

    console.error(
      "========================================"
    );

    throw error;

  } finally {
    if (browser) {
      await browser.close();
    }
  }
};