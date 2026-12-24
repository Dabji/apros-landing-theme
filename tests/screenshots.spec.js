// @ts-check
const { test } = require('@playwright/test');

// Capturas del README: npm run shots
const PAGE_PATH = process.env.PAGE_PATH || '/';

test('escritorio', async ({ page }) => {
	await page.setViewportSize({ width: 1440, height: 900 });
	await page.goto(PAGE_PATH, { waitUntil: 'networkidle' });
	await page.screenshot({ path: 'docs/media/escritorio.png', fullPage: true });
});

test('filtro y orden', async ({ page }) => {
	await page.setViewportSize({ width: 1440, height: 900 });
	await page.goto(PAGE_PATH, { waitUntil: 'networkidle' });
	await page.locator('#btn-filter-active').click();
	await page.locator('#btn-sort-price').click();
	await page.mouse.move(0, 0);
	await page.waitForTimeout(400);
	await page.locator('.services').screenshot({ path: 'docs/media/filtro-y-orden.png' });
});

test('móvil', async ({ page }) => {
	await page.setViewportSize({ width: 390, height: 844 });
	await page.goto(PAGE_PATH, { waitUntil: 'networkidle' });
	await page.screenshot({ path: 'docs/media/movil.png' });
	await page.locator('.services').scrollIntoViewIfNeeded();
	await page.evaluate(() => document.querySelector('.services').scrollIntoView());
	await page.screenshot({ path: 'docs/media/movil-servicios.png' });
});
