// Erzeugt gutschein.pdf aus gutschein.html (benötigt Playwright + Chromium)
import { chromium } from "playwright";
import { fileURLToPath } from "node:url";
import path from "node:path";

const dir = path.dirname(fileURLToPath(import.meta.url));
const browser = await chromium.launch();
const page = await browser.newPage();
await page.goto("file://" + path.join(dir, "gutschein.html"), { waitUntil: "networkidle" });
await page.evaluate(() => document.fonts.ready);
await page.pdf({ path: path.join(dir, "gutschein.pdf"), format: "A4", landscape: true, printBackground: true, preferCSSPageSize: true });
if (process.argv.includes("--png")) {
  await page.setViewportSize({ width: 1240, height: 900 });
  await page.emulateMedia({ media: "print" });
  const pages = await page.$$(".page");
  for (let i = 0; i < pages.length; i++) await pages[i].screenshot({ path: path.join(dir, `vorschau-${i + 1}.png`) });
}
await browser.close();
console.log("gutschein.pdf erstellt");
