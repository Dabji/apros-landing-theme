# APROS Landing Theme

![WordPress](https://img.shields.io/badge/WordPress-theme-21759b)
![Version](https://img.shields.io/badge/version-1.0.0-blue)
![Tests](https://img.shields.io/badge/Playwright-8%2F8%20passing-2ea44f)
![JS](https://img.shields.io/badge/JS-Vanilla%20ES6%2B-f7df1e)
![Build](https://img.shields.io/badge/build-none-success)

Tema de WordPress que sirve la landing **Servicios APROS** (Parte 1 de la prueba
técnica). Marcado semántico, CSS Mobile-First y la interactividad (filtrar/ordenar)
en JavaScript sin dependencias. No hay paso de build.

Autor: Juan Ordoñez.

## Capturas

| Escritorio (1920×1080) | Móvil (375×812) |
|---|---|
| ![Escritorio](docs/screenshots/desktop-view.png) | ![Móvil](docs/screenshots/mobile-view.png) |

Las imágenes las genera Playwright contra la instalación local (`npm run shots`).

## Stack

- WordPress (tema personalizado, plantilla de página propia).
- PHP 8.x. **Importante:** el Apache de WAMP en esta máquina está atado a PHP 5.6,
  que no puede ejecutar WordPress moderno (parse error en `wp-includes/compat.php`
  por sintaxis de PHP 7+). El sitio se levanta con el binario PHP 8.3 de WAMP usando
  el servidor embebido.
- MariaDB 10.11 (es el servidor que el PHP de WAMP resuelve en `127.0.0.1:3306`;
  hay además un MySQL 8.4 en la misma máquina, pero PHP no es el que usa).

## Instalación local

El repositorio versiona **solo el tema**. El core de WordPress queda fuera del
control de versiones.

1. **Core de WordPress.** Coloca una instalación de WordPress en
   `D:\Desarrollo\WAMP\www\apros-cms\`.

2. **Tema.** Clona este repo dentro de `wp-content/themes`:
   ```bash
   cd D:\Desarrollo\WAMP\www\apros-cms\wp-content\themes
   git clone https://github.com/Dabji/apros-landing-theme.git
   ```

3. **Base de datos.** En phpMyAdmin (o por consola) crea la base `apros_cms` con
   cotejamiento `utf8mb4_unicode_ci`. Créala en el servidor que usa tu PHP; aquí es
   MariaDB:
   ```sql
   CREATE DATABASE apros_cms CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
   ```

4. **Configuración e instalación.** Con WP-CLI y el PHP 8.3 de WAMP:
   ```bash
   php wp-cli.phar config create --dbname=apros_cms --dbuser=root --dbpass="" --dbhost=127.0.0.1
   php wp-cli.phar core install --url="http://localhost:8090/apros-cms" \
       --title="APROS CMS" --admin_user=admin --admin_password="Apros2026!" \
       --admin_email=tu@correo.com --skip-email
   ```
   En el panel: usuario `admin`, contraseña `Apros2026!` (cámbiala si la publicas).

5. **Activar el tema y crear la página.**
   ```bash
   php wp-cli.phar theme activate apros-landing-theme
   php wp-cli.phar post create --post_type=page --post_status=publish \
       --post_title="Servicios APROS" --post_name=servicios-apros --porcelain
   # con el ID devuelto:
   php wp-cli.phar post meta update <ID> _wp_page_template page-servicios-apros.php
   ```
   Si lo haces desde el panel: **Páginas → Añadir**, título *Servicios APROS*, y en
   **Atributos de página → Plantilla** elige *Servicios APROS*.

6. **Servir el sitio** (PHP 8.3 embebido, no toca tu Apache):
   ```bash
   "D:/Desarrollo/WAMP/bin/php/php8.3.28/php.exe" -S localhost:8090 -t "D:/Desarrollo/WAMP/www"
   ```
   Landing: <http://localhost:8090/apros-cms/?page_id=4> (permalinks en modo plano).
   Bajo Apache con PHP 8.x y permalinks bonitos la URL sería
   `/apros-cms/servicios-apros/`.

## Uso

- **Mostrar solo activos:** filtra los servicios con `activo === true`. El botón
  refleja su estado con `aria-pressed` y cambia el texto.
- **Ordenar por precio:** orden ascendente; un segundo clic vuelve al orden original.
- Los dos controles se combinan (pueden estar activos a la vez).

## Arquitectura

**Separación de responsabilidades.** PHP/HTML para estructura
(`page-servicios-apros.php`), CSS para presentación (`assets/css/landing.css`), JS
para comportamiento (`assets/js/main.js`).

**Estado en JS.** El dataset original se congela con `Object.freeze` y no se muta.
`computeView()` parte siempre de una copia y aplica `.filter()` y `.slice().sort()`
sobre copias. `renderServices()` es el único punto que escribe en el DOM: limpia con
`innerHTML = ''` y reconstruye con template literals. El flujo es
estado → `computeView` → `renderServices` → atributos de los botones. El contenido
interpolado pasa por `escapeHtml()`.

**Accesibilidad.** `aria-pressed` en los toggles, `aria-live="polite"` en el grid,
`role="status"` en el mensaje de "sin resultados", landmark `main`.

**Rendimiento.** CSS y JS se encolan solo en la plantilla de la landing
(`is_page_template`), no en todo el sitio. La versión de cada asset usa `filemtime()`
para invalidar caché al cambiar. El JS va en el footer.

**CSS.** Tipografía con `clamp()` y grid con `repeat(auto-fit, minmax(280px, 1fr))`,
de modo que casi todo el responsive se resuelve sin media queries (hay una sola, de
refinamiento). Paleta y tipografía tomadas del tema real de apros.pe (navy `#070926`,
azul `#0054fc`, cian `#00ceff`, menta `#15f2c6`, fuente Poppins).

**Sin frameworks ni builders.** Para una landing de este tamaño no aportan nada que
compense su peso y mantenimiento. Vanilla + CSS nativo dan carga mínima y cero build.

## Estructura

```
apros-landing-theme/
├── assets/
│   ├── css/landing.css         # Estilos Mobile-First + grid fluido
│   └── js/main.js              # Lógica de filtro/orden inmutable
├── docs/screenshots/           # Capturas generadas por Playwright
├── tests/
│   ├── landing.spec.js         # E2E: carga, filtro, orden, a11y
│   └── screenshots.spec.js     # Capturas desktop/móvil
├── functions.php               # Setup, encolado condicional, favicon SVG
├── header.php / footer.php     # Barra de marca con logo SVG embebido
├── index.php                   # Fallback
├── page-servicios-apros.php    # Plantilla "Servicios APROS"
├── style.css                   # Cabeceras del tema
├── playwright.config.js
├── package.json
├── README.md
└── SOPORTE.md                  # Parte 3 (caso de soporte)
```

## Tests E2E (Playwright)

Cubren Chromium y WebKit. La config reutiliza el servidor PHP de :8090 si ya está
arriba (`reuseExistingServer`).

```bash
npm install
npx playwright install chromium webkit
npx playwright test                 # 4 pruebas × 2 navegadores
npm run shots                       # regenera las capturas
```

Qué validan (`tests/landing.spec.js`):

1. La landing responde HTTP 200 y pinta las 5 tarjetas.
2. El filtro oculta el servicio inactivo (*Integración con CMS*), deja 4 tarjetas y
   cambia `aria-pressed` a `true`; el toggle inverso restaura las 5.
3. El orden por precio queda ascendente (se leen los precios del DOM y se comparan);
   el segundo clic restaura el orden original.
4. Están las regiones aria esperadas y el contraste de nombre y precio sobre la
   tarjeta cumple el mínimo AA (4.5:1), calculado en el navegador.

Variables de entorno: `BASE_URL` (def. `http://localhost:8090`) y `PAGE_PATH`
(def. `/apros-cms/?page_id=4`) permiten apuntar a otra instalación.

## Pendientes / mejoras

- Servir los servicios desde un CPT + REST API en lugar del array fijo en JS, para
  que se editen desde el panel.
- Migrar `main.js` a TypeScript con una interfaz `Servicio`.
- Convertir la landing en un bloque de Gutenberg si crece el sitio.
- Correr la suite Playwright en GitHub Actions por cada PR.
- Internacionalizar las cadenas (`__()`, `esc_html__()`).

## Flujo Git

Repo del tema aislado del core. Ramas de característica + Conventional Commits +
merges `--no-ff`:

```
* docs: README + caso de soporte
*   merge: dynamic JS interaction and filtering feature
|\
| * feat: immutable array filtering and sorting logic in js vanilla
* | merge: responsive landing layout feature
|\|
| * style: semantic responsive layout
|/
* chore: initial architecture skeleton
```

| Rama | Contenido |
|------|-----------|
| `feature/wp-environment-setup` | Esqueleto del tema |
| `feature/wp-landing-layout` | HTML + CSS responsive |
| `feature/wp-js-interaction` | Lógica JS de filtro/orden |
| `fix/premium-ui-and-qa-automation` | Identidad APROS, micro-interacciones, Playwright |
| `main` | Integración |
