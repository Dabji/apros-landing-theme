// @ts-check
const { test, expect } = require('@playwright/test');

const PAGE_PATH = process.env.PAGE_PATH || '/';

/**
 * Calcula el ratio de contraste WCAG entre dos colores `rgb(...)`.
 * Se usa para la verificación de contraste básico (Prueba 4).
 */
function contrastRatio(rgbA, rgbB) {
	const lum = (rgb) => {
		const [r, g, b] = rgb
			.match(/\d+(\.\d+)?/g)
			.slice(0, 3)
			.map(Number)
			.map((c) => {
				const s = c / 255;
				return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
			});
		return 0.2126 * r + 0.7152 * g + 0.0722 * b;
	};
	const l1 = lum(rgbA);
	const l2 = lum(rgbB);
	return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
}

test.describe('Landing Servicios APROS', () => {

	// Prueba 1: carga correcta (HTTP 200).
	test('carga con HTTP 200 y renderiza las 5 tarjetas', async ({ page }) => {
		const resp = await page.goto(PAGE_PATH);
		expect(resp).not.toBeNull();
		expect(resp.status()).toBe(200);

		await expect(page.locator('.hero__title')).toHaveText(/Servicios APROS/i);
		await expect(page.locator('#services-grid .service-card')).toHaveCount(5);
	});

	// Prueba 2: filtro de activos → DOM, aria-pressed y servicio inactivo oculto.
	test('filtra activos: oculta "Integración con CMS" y actualiza aria-pressed', async ({ page }) => {
		await page.goto(PAGE_PATH);
		const btn = page.locator('#btn-filter-active');

		await expect(btn).toHaveAttribute('aria-pressed', 'false');

		await btn.click();

		await expect(btn).toHaveAttribute('aria-pressed', 'true');
		await expect(page.locator('#services-grid .service-card')).toHaveCount(4);
		await expect(page.getByText('Integración con CMS')).toHaveCount(0);

		// Toggle inverso: vuelve a mostrar los 5.
		await btn.click();
		await expect(btn).toHaveAttribute('aria-pressed', 'false');
		await expect(page.locator('#services-grid .service-card')).toHaveCount(5);
	});

	// Prueba 3: ordenar por precio ascendente, con reset en el segundo clic.
	test('ordena por precio ascendente y restablece el orden original', async ({ page }) => {
		await page.goto(PAGE_PATH);
		const btn = page.locator('#btn-sort-price');

		const ordenInicial = await page.locator('.service-card__price').allInnerTexts();

		await btn.click();
		await expect(btn).toHaveAttribute('aria-pressed', 'true');

		const preciosOrdenados = (await page.locator('.service-card__price').allInnerTexts())
			.map((t) => Number(t.replace(/[^0-9]/g, '')));
		const esperado = [...preciosOrdenados].sort((a, b) => a - b);
		expect(preciosOrdenados).toEqual(esperado);

		// Segundo clic → reset al orden original (mejor UX).
		await btn.click();
		await expect(btn).toHaveAttribute('aria-pressed', 'false');
		const ordenFinal = await page.locator('.service-card__price').allInnerTexts();
		expect(ordenFinal).toEqual(ordenInicial);
	});

	// Prueba 4: accesibilidad — regiones aria presentes y contraste básico AA.
	test('cumple regiones aria y contraste mínimo AA en texto clave', async ({ page }) => {
		await page.goto(PAGE_PATH);

		// Landmarks y regiones accesibles.
		await expect(page.locator('main.apros-landing')).toHaveCount(1);
		await expect(page.locator('#services-grid[aria-live="polite"]')).toHaveCount(1);
		await expect(page.locator('[role="group"][aria-label="Controles de servicios"]')).toHaveCount(1);
		await expect(page.locator('#btn-filter-active[aria-pressed]')).toHaveCount(1);
		await expect(page.locator('#btn-sort-price[aria-pressed]')).toHaveCount(1);

		// Un solo banner y el CTA lleva al contacto de APROS.
		await expect(page.getByRole('banner')).toHaveCount(1);
		await expect(page.locator('.btn--cta')).toHaveAttribute('href', 'https://apros.pe/contacto/');

		// Contraste de cada texto de tarjeta contra su fondo real (mezcla transparencias).
		const muestras = await page.evaluate(() => {
			const rgba = (c) => c.match(/[\d.]+/g).map(Number);
			const base = rgba(getComputedStyle(document.querySelector('.service-card')).backgroundColor);
			return [...document.querySelectorAll('.service-card__name, .service-card__price, .service-card__price small, .service-card__status')].map((el) => {
				const estilo = getComputedStyle(el);
				const [r, g, b, a = 1] = rgba(estilo.backgroundColor);
				const fondo = [r, g, b].map((v, i) => v * a + base[i] * (1 - a));
				return { clase: el.className || 'small', texto: estilo.color, fondo: `rgb(${fondo.join(', ')})` };
			});
		});

		expect(muestras.length).toBe(20);
		for (const { clase, texto, fondo } of muestras) {
			expect(contrastRatio(texto, fondo), clase).toBeGreaterThanOrEqual(4.5);
		}
	});

	test('muestra el logo oficial y no deja errores en consola', async ({ page }) => {
		const errores = [];
		page.on('pageerror', (e) => errores.push(e.message));
		page.on('console', (m) => m.type() === 'error' && errores.push(m.text()));
		await page.goto(PAGE_PATH, { waitUntil: 'load' });

		const anchos = await page.locator('.brand__logo').evaluateAll((imgs) => imgs.map((i) => i.naturalWidth));
		expect(anchos).toEqual([512, 512]);
		expect(errores).toEqual([]);
	});
});
