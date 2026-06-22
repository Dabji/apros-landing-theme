// @ts-check
const { test } = require('@playwright/test');

const PAGE_PATH = process.env.PAGE_PATH || '/apros-cms/?page_id=4';

/**
 * Genera capturas de alta calidad para la documentación del README.
 * Se ejecuta con: npm run shots  (proyecto "screenshots", solo Chromium).
 */

test('captura escritorio 1920x1080', async ({ page }) => {
	await page.setViewportSize({ width: 1920, height: 1080 });
	await page.goto(PAGE_PATH);
	await page.waitForLoadState('networkidle');
	await page.screenshot({ path: 'docs/screenshots/desktop-view.png', fullPage: true });
});

test('captura móvil 375x812', async ({ page }) => {
	await page.setViewportSize({ width: 375, height: 812 });
	await page.goto(PAGE_PATH);
	await page.waitForLoadState('networkidle');
	await page.screenshot({ path: 'docs/screenshots/mobile-view.png', fullPage: true });
});
