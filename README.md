# APROS Landing Theme — Prueba Técnica APROS (Parte 1)

![Theme](https://img.shields.io/badge/WordPress-Theme-21759b)
![Version](https://img.shields.io/badge/version-1.0.0-blue)
![JS](https://img.shields.io/badge/JavaScript-Vanilla%20ES6%2B-f7df1e)
![CSS](https://img.shields.io/badge/CSS-Mobile--First-1572b6)
![No Build](https://img.shields.io/badge/build-zero%20dependencies-success)
![License](https://img.shields.io/badge/license-GPLv2-lightgrey)

> Tema personalizado de WordPress que renderiza la landing **"Servicios APROS"**.
> Maquetación semántica HTML5, CSS modular *Mobile-First* e interactividad en
> **JavaScript Vanilla (ES6+)** — **sin frameworks, sin page builders y sin paso de
> build**.

**Autor:** Juan Ordoñez

---

## 📑 Tabla de contenidos

1. [Resumen del proyecto](#-resumen-del-proyecto)
2. [Stack y requisitos](#-stack-y-requisitos)
3. [Instalación en entorno local (WAMP)](#-instalación-en-entorno-local-wamp)
4. [Uso de la landing](#-uso-de-la-landing)
5. [Decisiones de arquitectura](#-decisiones-de-arquitectura-de-software)
6. [Estructura del tema](#-estructura-del-tema)
7. [Testing / QA automatizado (Playwright)](#-testing--qa-automatizado-playwright)
8. [Activos visuales](#-activos-visuales)
9. [Mejoras futuras](#-mejoras-futuras)
10. [Flujo Git seguido](#-flujo-git-seguido)

---

## 🧭 Resumen del proyecto

Landing de servicios con:

- **Hero** (título, subtítulo, descripción).
- **Tarjetas de servicios** inyectadas dinámicamente desde un dataset en JS.
- **Botón de filtrado** → muestra solo servicios activos (*toggle*).
- **Botón de ordenamiento** → ordena por precio ascendente, con *reset* al orden
  original en el segundo clic.
- **CTA** principal destacado.

Todo se sirve mediante una **plantilla de página personalizada** (*Template Name:
Servicios APROS*) para tener control total del marcado.

---

## 🛠 Stack y requisitos

| Componente | Versión recomendada |
|------------|---------------------|
| WordPress  | 6.0+ |
| PHP        | 7.4+ |
| MySQL/MariaDB | 5.7+ / 10.4+ |
| Servidor local | WAMP (Apache + MySQL + PHP) |

Sin dependencias de Node, npm ni bundlers: el tema funciona tal cual se clona.

---

## 🚀 Instalación en entorno local (WAMP)

### 1. Ubicar el core de WordPress
Si aún no tienes WordPress, descarga la última versión desde
<https://wordpress.org/latest.zip>, descomprímela y colócala dentro del directorio
web de WAMP, por ejemplo:

```
D:\Desarrollo\WAMP\www\apros-cms\
```

### 2. Clonar este tema dentro de `wp-content/themes`
> Este repositorio Git contiene **solo el tema** (el core de WP está deliberadamente
> fuera del control de versiones).

```bash
cd D:\Desarrollo\WAMP\www\apros-cms\wp-content\themes
git clone https://github.com/Dabji/apros-landing-theme.git
```

La ruta final debe quedar:
```
apros-cms\wp-content\themes\apros-landing-theme\
```

### 3. Crear la base de datos MySQL en phpMyAdmin
1. Inicia WAMP y entra a <http://localhost/phpmyadmin> (usuario `root`, contraseña
   vacía por defecto en WAMP).
2. Pestaña **Bases de datos** → crea una nueva, p. ej. `apros_cms`, con cotejamiento
   `utf8mb4_unicode_ci`.

### 4. Configurar WordPress
1. Visita <http://localhost/apros-cms/> y sigue el instalador.
2. Datos de conexión:
   - **Nombre de la base de datos:** `apros_cms`
   - **Usuario:** `root`
   - **Contraseña:** *(vacía)*
   - **Host:** `localhost`
3. Completa título del sitio y usuario administrador.

### 5. Activar el tema
**Apariencia → Temas → "APROS Landing Theme" → Activar.**

### 6. Crear y asignar la página "Servicios APROS"
1. **Páginas → Añadir nueva** → título **"Servicios APROS"**.
2. En el panel lateral **Atributos de página → Plantilla**, selecciona
   **"Servicios APROS"**.
3. **Publicar** y visitar la página: la landing se renderiza con sus estilos y la
   grilla dinámica de servicios.

> El CSS y el JS solo se cargan en esta plantilla (ver *Decisiones de arquitectura*).

---

## 🎛 Uso de la landing

- **"Mostrar solo activos":** filtra el dataset (`.filter`) dejando `activo === true`.
  El botón refleja su estado con `aria-pressed` y cambia su etiqueta.
- **"Ordenar por precio ↑":** ordena ascendente (`.sort`). Un segundo clic restablece
  el orden original.
- Ambos controles son **componibles**: pueden estar activos simultáneamente.

---

## 🏛 Decisiones de arquitectura de software

### Separación de responsabilidades
- **PHP/HTML5** → solo estructura semántica (`<header>`, `<main>`, `<section>`,
  `<article>`).
- **CSS** → presentación, en módulo aislado (`assets/css/landing.css`).
- **JS** → comportamiento, aislado en `assets/js/main.js`.

### JavaScript: ciclo unidireccional e inmutable
- El dataset original se protege con **`Object.freeze()`** (array y cada objeto) → es
  la **única fuente de verdad** y nunca se muta.
- Estado de la vista en *flags* (`filterActive`, `sortAsc`).
- `computeView()` **deriva** la vista partiendo siempre de una copia (`[...servicios]`)
  y aplica `.filter()` / `.slice().sort()` sobre copias → operaciones **inmutables**.
- `renderServices(data)` es el **único** punto que toca el DOM: limpia con
  `innerHTML = ''` y reconstruye con *Template Literals*. Flujo:
  **estado → computeView → renderServices → atributos accesibles**.
- **Sanitización defensiva** del contenido interpolado (`escapeHtml`).
- **Accesibilidad:** `aria-pressed` en los toggles, `aria-live="polite"` en el grid y
  `role="status"` en el mensaje de "sin resultados".

### Rendimiento
- **Encolado condicional:** CSS y JS se cargan **solo** en la plantilla
  `page-servicios-apros.php` (`is_page_template()`), no en todo el sitio.
- **Control estricto de caché:** la versión de cada recurso usa `filemtime()`, de modo
  que el navegador re-descarga el archivo únicamente cuando cambia.
- **`in_footer = true`** para el JS → no bloquea el renderizado.
- **CSS fluido sin abuso de media queries:** tipografía con `clamp()` y grilla con
  `repeat(auto-fit, minmax(280px, 1fr))` → adaptabilidad casi total con una sola media
  query opcional de refinamiento.

### Justificación de "no frameworks / no builders"
Para una landing de este alcance, un framework JS o un page builder añadirían **peso,
dependencias y superficie de mantenimiento** sin beneficio real. Vanilla ES6+ y CSS
nativo dan **tiempo de carga mínimo, cero build y máxima longevidad** del código.

---

## 📂 Estructura del tema

```
apros-landing-theme/
├── assets/
│   ├── css/
│   │   └── landing.css         # Estilos Mobile-First + Grid fluido
│   └── js/
│       └── main.js             # Lógica inmutable de filtro/orden
├── functions.php               # Setup + encolado condicional (wp_enqueue_*)
├── header.php                  # <head> + wp_head()
├── footer.php                  # wp_footer()
├── index.php                   # Fallback requerido por WP
├── page-servicios-apros.php    # Plantilla "Servicios APROS" (landing)
├── style.css                   # Cabeceras del tema
├── README.md                   # Este documento
└── SOPORTE.md                  # Resolución de la Parte 3 (caso de soporte)
```

---

## 🧪 Testing / QA automatizado (Playwright)

Aunque no es requisito de la prueba, así se configuraría una suite **E2E con
Playwright** para blindar la interactividad (filtro/orden) y su accesibilidad.

### Instalación
```bash
npm init -y
npm install -D @playwright/test
npx playwright install
```

### Ejemplo de especificación (`tests/landing.spec.js`)
```js
const { test, expect } = require('@playwright/test');

const URL = 'http://localhost/apros-cms/servicios-apros/';

test.describe('Landing Servicios APROS', () => {
  test('renderiza las tarjetas iniciales', async ({ page }) => {
    await page.goto(URL);
    await expect(page.locator('#services-grid .service-card')).toHaveCount(5);
  });

  test('filtro: muestra solo servicios activos y marca aria-pressed', async ({ page }) => {
    await page.goto(URL);
    const btn = page.locator('#btn-filter-active');
    await btn.click();
    await expect(btn).toHaveAttribute('aria-pressed', 'true'); // estado accesible
    await expect(page.locator('#services-grid .service-card')).toHaveCount(4); // 1 inactivo oculto
  });

  test('orden: precios ascendentes y reset en segundo clic', async ({ page }) => {
    await page.goto(URL);
    const precios = () => page.locator('.service-card__price').allInnerTexts();

    await page.locator('#btn-sort-price').click();
    const ordenado = (await precios()).map(t => Number(t.replace(/\D/g, '')));
    expect(ordenado).toEqual([...ordenado].sort((a, b) => a - b)); // verifica DOM ordenado

    await page.locator('#btn-sort-price').click(); // toggle → reset
    await expect(page.locator('#btn-sort-price')).toHaveAttribute('aria-pressed', 'false');
  });
});
```

La estrategia valida el **comportamiento observable en el DOM** (no la implementación
interna) y los **atributos de accesibilidad**, que son el contrato real con el usuario.

---

## 🖼 Activos visuales

> _Espacio reservado para capturas de pantalla de la landing responsiva._

| Vista | Captura |
|-------|---------|
| Escritorio | `![Desktop](docs/screenshot-desktop.png)` _(pendiente)_ |
| Móvil | `![Mobile](docs/screenshot-mobile.png)` _(pendiente)_ |
| Filtro activo | `![Filtro](docs/screenshot-filter.png)` _(pendiente)_ |

_(Crear la carpeta `docs/` y añadir las imágenes para que se rendericen.)_

---

## 🔮 Mejoras futuras

- **Migración a la REST API de WordPress:** servir los servicios desde un *Custom Post
  Type* + endpoint `/wp-json/`, eliminando el dataset *hardcoded* en JS y permitiendo
  que el cliente edite servicios desde el panel.
- **Tipado estricto con TypeScript:** migrar `main.js` a `.ts` con interfaces para el
  modelo `Servicio`, reduciendo errores en tiempo de desarrollo (requeriría un paso de
  build mínimo, p. ej. esbuild).
- **Refactorización a Bloques Gutenberg:** si el sitio escala, convertir la landing en
  un *block* nativo para edición visual sin tocar código.
- **Suite Playwright en CI:** ejecutar los tests E2E en GitHub Actions en cada PR.
- **i18n:** envolver las cadenas en funciones de traducción (`__()`, `esc_html__()`).

---

## 🌿 Flujo Git seguido

Repositorio aislado **solo del tema** (el core de WordPress no se versiona).
Ramas de característica efímeras + *Conventional Commits* + merges `--no-ff` para
preservar el historial:

```
*   merge: dynamic JS interaction and filtering feature
|\
| * feat: implement immutable array filtering and sorting logic in js vanilla
* | merge: responsive landing layout feature
|\|
| * style: design semantic responsive layout for services landing page
|/
* chore: initial architecture skeleton for custom wordpress theme
```

| Rama | Propósito |
|------|-----------|
| `feature/wp-environment-setup` | Esqueleto del tema (base de `main`) |
| `feature/wp-landing-layout` | Maquetación HTML5 + CSS responsive |
| `feature/wp-js-interaction` | Lógica JS inmutable (filtro/orden) |
| `main` | Integración estable |
