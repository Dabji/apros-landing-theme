// @ts-check
const { defineConfig, devices } = require('@playwright/test');

/**
 * Por defecto prueba la versión estática, la misma que publica GitHub Pages.
 * Para probar el tema dentro de WordPress:
 *   BASE_URL   origen del sitio, por ejemplo http://localhost:9400
 *   PAGE_PATH  ruta de la página con la plantilla "Servicios APROS"
 */
const LOCAL = 'http://localhost:4173';
const BASE_URL = process.env.BASE_URL || LOCAL;

module.exports = defineConfig({
	testDir: './tests',
	timeout: 30000,
	fullyParallel: true,
	forbidOnly: !!process.env.CI,
	reporter: [['list'], ['html', { open: 'never' }]],

	use: {
		baseURL: BASE_URL,
		trace: 'retain-on-failure',
	},

	projects: [
		{ name: 'chromium', use: { ...devices['Desktop Chrome'] }, testIgnore: '**/screenshots.spec.js' },
		{ name: 'webkit', use: { ...devices['Desktop Safari'] }, testIgnore: '**/screenshots.spec.js' },
		{ name: 'capturas', use: { ...devices['Desktop Chrome'] }, testMatch: '**/screenshots.spec.js' },
	],

	webServer: process.env.BASE_URL
		? undefined
		: { command: 'node tests/server.js', url: LOCAL, reuseExistingServer: !process.env.CI },
});
