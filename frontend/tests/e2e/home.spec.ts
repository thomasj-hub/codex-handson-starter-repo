import { test, expect } from "@playwright/test";

const mockImage =
  "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR4nGMAAQAABQABDQottAAAAABJRU5ErkJggg==";

test("user can submit brief and see mocked results", async ({ page }) => {
  await page.route("**/api/logo/generate", async (route) => {
    await route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({
        generationId: "test-gen",
        promptUsed: "prompt",
        images: [
          { id: "1", b64: mockImage, mime: "image/png" },
          { id: "2", b64: mockImage, mime: "image/png" },
        ],
        metrics: { durationMs: 1234 },
        requestId: "req-1",
      }),
    });
  });

  await page.goto("/");
  await page.getByLabel("Company name *").fill("Demo Co");
  await page.getByRole("button", { name: "Generate logos" }).click();

  await expect(page.getByText("Results")).toBeVisible();
  await expect(page.getByText("Selected logo")).toBeVisible();
  await expect(page.getByAltText("Generated logo option")).toHaveCount(2);
});
