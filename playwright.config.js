// @ts-check
const { defineConfig, devices } = require('@playwright/test');

/**
 * Configuración E2E de la landing "Servicios APROS".
 *
 * El sitio corre bajo WordPress servido por el binario PHP 8.x de WAMP
 * mediante el servidor embebido (puerto 8090), porque el Apache de WAMP
 * está atado a PHP 5.6 y no puede arrancar WordPress moderno.
 *
 * Variables de entorno:
 *   BASE_URL   → origen del sitio (def. http://localhost:8090)
 *   PAGE_PATH  → ruta de la landing (def. /apros-cms/?page_id=4)
 */
const BASE_URL = process.env.BASE_URL || 'http://localhost:8090';
const PHP = 'D:/Desarrollo/WAMP/bin/php/php8.3.28/php.exe';

module.exports = defineConfig({
	testDir: './tests',
	timeout: 30000,
	fullyParallel: false,
	reporter: [['list'], ['html', { open: 'never' }]],

	use: {
		baseURL: BASE_URL,
		trace: 'on-first-retry',
	},

	projects: [
		{
			name: 'chromium',
			use: { ...devices['Desktop Chrome'] },
			testIgnore: '**/screenshots.spec.js',
		},
		{
			name: 'webkit',
			use: { ...devices['Desktop Safari'] },
			testIgnore: '**/screenshots.spec.js',
		},
		{
			// Proyecto dedicado a las capturas (solo Chromium para no duplicar).
			name: 'screenshots',
			use: { ...devices['Desktop Chrome'] },
			testMatch: '**/screenshots.spec.js',
		},
	],

	// Reutiliza el servidor PHP si ya está corriendo; si no, lo arranca.
	webServer: {
		command: `"${PHP}" -S localhost:8090 -t "D:/Desarrollo/WAMP/www"`,
		url: `${BASE_URL}/apros-cms/`,
		reuseExistingServer: true,
		timeout: 30000,
	},
});
