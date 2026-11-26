import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { readFile } from "node:fs/promises";

for (const path of ["/", "/analyze", "/about", "/history"]) {
  test(`accessibility and viewport on ${path}`, async ({ page }) => {
    await page.goto(path);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBe(true);
    const { violations } = await new AxeBuilder({ page }).analyze();
    expect(
      violations.map((v) => ({
        id: v.id,
        nodes: v.nodes.map((n) => n.target),
      })),
    ).toEqual([]);
  });
}

test("keyboard upload, Hindi and error recovery without a provider key", async ({
  page,
}) => {
  await page.goto("/analyze");
  await page.getByRole("button", { name: "हिंदी" }).click();
  await expect(page.locator("html")).toHaveAttribute("lang", "hi");
  const imageTab = page.getByRole("button", {
    name: "स्क्रीनशॉट अपलोड करें",
    exact: true,
  });
  await imageTab.focus();
  await page.keyboard.press("Enter");
  await page.keyboard.press("Tab");
  const upload = page.locator('input[type="file"]');
  await expect(upload).toBeFocused();
  await upload.setInputFiles({
    name: "test.txt",
    mimeType: "text/plain",
    buffer: Buffer.from("hello"),
  });
  await expect(page.getByRole("main").getByRole("alert")).toContainText("PNG");
  await page.getByRole("button", { name: "EN — English" }).click();
  await page.getByRole("button", { name: "Paste Message Text" }).click();
  await page
    .getByRole("textbox", { name: "Paste Message Text" })
    .fill("Test message");
  await page.getByRole("checkbox").last().check();
  await page.getByRole("button", { name: "Analyze Red Flags Safely" }).click();
  await expect(page.getByRole("main").getByRole("alert")).toContainText(
    "Gemini API key",
  );
});

test("review, download, print and delete a saved summary", async ({ page }) => {
  // Isolate UI behavior. The live smoke script exercises the provider.
  await page.route("**/api/analyze", (route) =>
    route.fulfill({
      json: {
        concern: "NEEDS_REVIEW",
        headline: "Check the payment request",
        summary: "Verify the sender independently.",
        user_language: "en",
        case_type: "Payment request",
        evidence_quality: "READABLE",
        signals: [],
        uncertainties: ["Sender unknown"],
        immediate_actions: ["Check your bank app."],
        follow_up_actions: [],
      },
    }),
  );
  await page.goto("/");
  await page.getByRole("button").filter({ hasText: /KYC/ }).first().click();
  await expect(
    page.getByRole("textbox", { name: "Paste Message Text" }),
  ).toHaveValue(/BLOCKED/);
  await page.getByRole("checkbox").last().check();
  await page.getByRole("button", { name: "Analyze Red Flags Safely" }).click();
  await expect(page.getByRole("heading", { level: 1 })).toBeFocused();
  const draft = page.getByRole("textbox", {
    name: "User-Reviewed Incident Report Draft",
  });
  await draft.fill("Reviewed only. OTP is 999888");
  const download = page.waitForEvent("download");
  await page.getByRole("button", { name: "Download JSON" }).click();
  const data = JSON.parse(
    await readFile((await (await download).path())!, "utf8"),
  );
  expect(data.incidentDraft).toBe("Reviewed only. OTP is [REDACTED-PIN]");
  expect(data).not.toHaveProperty("analysis");
  await page.emulateMedia({ media: "print" });
  await expect(page.locator("pre")).toHaveText(data.incidentDraft);
  await expect(draft).toBeHidden();
  await page.emulateMedia({ media: "screen" });
  await page.getByRole("button", { name: "Save to Local History" }).click();
  await expect(page.getByText("Saved Locally!")).toBeVisible();
  const { violations } = await new AxeBuilder({ page }).analyze();
  expect(violations.map((v) => [v.id, v.nodes.map((n) => n.target)])).toEqual(
    [],
  );
  await page.goto("/history");
  await expect(
    page.getByRole("heading", { name: "Check the payment request" }),
  ).toBeVisible();
  await page
    .getByRole("button", { name: "Delete report", exact: true })
    .click();
  await expect(page.getByText("No Saved Reports Yet")).toBeVisible();
});

test("a damaged history entry leaves the rest of the interface usable", async ({
  page,
}) => {
  await page.addInitScript(() =>
    localStorage.setItem(
      "scamsathi_local_history_v1",
      JSON.stringify([null, { id: 123 }]),
    ),
  );
  await page.goto("/history");
  await expect(
    page.getByRole("heading", { name: "No Saved Reports Yet" }),
  ).toBeVisible();
  await page
    .getByRole("link", { name: "Analyze a Message", exact: true })
    .click();
  await expect(
    page.getByRole("textbox", { name: "Paste Message Text" }),
  ).toBeVisible();
});

test("submits only visible evidence and releases the image preview", async ({
  page,
}) => {
  await page.goto("/analyze");
  await page
    .getByRole("textbox", { name: "Paste Message Text" })
    .fill("hidden-private-text");
  await page.getByRole("button", { name: "Upload Screenshot" }).click();
  const png = Buffer.from(
    "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+jQ3sAAAAASUVORK5CYII=",
    "base64",
  );
  await page
    .locator('input[type="file"]')
    .setInputFiles({ name: "example.png", mimeType: "image/png", buffer: png });
  await expect(page.getByRole("img", { name: "Selected file" })).toBeVisible();
  // Chromium omits multipart file bodies from its network inspection API.
  // Inspect the submitted field names in the browser and forward the original request.
  await page.evaluate(() => {
    const originalFetch = window.fetch;
    window.fetch = (input, init) => {
      if (input === "/api/analyze" && init?.body instanceof FormData) {
        const file = init.body.get("image");
        document.body.dataset.submitted = JSON.stringify({
          keys: Array.from(init.body.keys()),
          filename: file instanceof File ? file.name : null,
        });
      }
      return originalFetch(input, init);
    };
  });
  await page.getByRole("checkbox").last().check();
  await page.getByRole("button", { name: "Analyze Red Flags Safely" }).click();
  const submitted = JSON.parse(
    (await page.locator("body").getAttribute("data-submitted"))!,
  );
  expect(submitted.filename).toBe("example.png");
  expect(submitted.keys).not.toContain("text");
  await page.getByRole("button", { name: "Remove image" }).click();
  await expect(page.locator('input[type="file"]')).toBeVisible();
  await page.getByRole("button", { name: "Paste Message Text" }).click();
  await expect(
    page.getByRole("textbox", { name: "Paste Message Text" }),
  ).toHaveValue("hidden-private-text");
});
