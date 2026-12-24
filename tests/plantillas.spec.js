// @ts-check
const { test, expect } = require('@playwright/test');
const fs = require('node:fs');
const path = require('node:path');

/**
 * index.html es una copia manual de la plantilla PHP para GitHub Pages.
 * Esta prueba falla si alguien cambia una y olvida la otra.
 */
const main = (archivo) =>
	fs
		.readFileSync(path.join(__dirname, '..', archivo), 'utf8')
		.match(/<main[\s\S]*<\/main>/)[0]
		.replace(/<!--[\s\S]*?-->/g, '')
		.replace(/\s+/g, ' ')
		.replace(/> </g, '><');

test('la versión estática coincide con la plantilla de WordPress', () => {
	expect(main('index.html')).toBe(main('page-servicios-apros.php'));
});
