<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/img/logo-apros-blanco.png" />
  <img src="docs/media/logo-apros-color.png" alt="Logo de APROS" width="280" />
</picture>

# APROS Landing

**Tema de WordPress a medida para una página de servicios**

Filtra los servicios activos y ordénalos por precio, sin constructores visuales ni frameworks.

<img src="https://img.shields.io/badge/WordPress-6.0%2B-21759B?style=for-the-badge&logo=wordpress&logoColor=white" alt="WordPress 6.0 o superior" />
<img src="https://img.shields.io/badge/PHP-7.4%2B-777BB4?style=for-the-badge&logo=php&logoColor=white" alt="PHP 7.4 o superior" />
<img src="https://img.shields.io/badge/JavaScript-Vanilla-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript sin frameworks" />
<a href="https://github.com/Dabji/apros-landing-theme/actions/workflows/ci.yml"><img src="https://img.shields.io/github/actions/workflow/status/Dabji/apros-landing-theme/ci.yml?branch=develop&style=for-the-badge&label=Pruebas" alt="Estado de las pruebas" /></a>
<a href="https://github.com/Dabji/apros-landing-theme/actions/workflows/deploy.yml"><img src="https://img.shields.io/github/actions/workflow/status/Dabji/apros-landing-theme/deploy.yml?branch=main&style=for-the-badge&label=Deploy" alt="Estado del despliegue" /></a>
<a href="LICENSE"><img src="https://img.shields.io/badge/Licencia-MIT-15f2c6?style=for-the-badge" alt="Licencia MIT" /></a>

### 🌐 [Abrir la landing](https://dabji.github.io/apros-landing-theme/) · 🧪 [Probarla en WordPress](https://playground.wordpress.net/?blueprint-url=https://raw.githubusercontent.com/Dabji/apros-landing-theme/main/blueprint.json)

<img src="docs/media/demo.gif" alt="Recorrido: filtrar los servicios activos, ordenarlos por precio y volver al orden original" width="800" />

[🧭 Qué es](#-qué-es) · [📸 Galería](#-galería) · [🧱 Arquitectura](#-arquitectura) · [🔧 Decisiones](#-decisiones) · [✅ Pruebas](#-pruebas) · [🚀 Úsalo](#-úsalo) · [👤 Autoría](#-autoría) · [🇺🇸 English](#-english)

</div>

---

## 🧭 Qué es

La parte de WordPress de la **prueba técnica con la que entré a [APROS](https://apros.pe/)**, una consultora digital de Perú. El encargo era una página de servicios adaptable, con un filtro y un orden escritos en JavaScript.

|                          |                                                                     |
| ------------------------ | ------------------------------------------------------------------- |
| 🟢 **Filtro por estado** | Muestra todos los servicios o solo los activos                      |
| 💰 **Orden por precio**  | De menor a mayor, con un segundo clic para volver al orden original |
| 🔀 **Combinables**       | El filtro y el orden funcionan a la vez                             |
| ♿ **Accesible**         | Botones que anuncian su estado y textos de tarjeta con contraste AA |
| 📱 **Adaptable**         | De una columna en móvil a tres en escritorio                        |

> [!NOTE]
> Los servicios y sus precios son los datos de ejemplo de la prueba. No son la oferta comercial de APROS.

La otra mitad de la prueba es una lista de tareas en React: [apros-react-todo](https://github.com/Dabji/apros-react-todo). El [caso de soporte](docs/SOPORTE.md) está en este repositorio.

## 📸 Galería

<table>
<tr>
<td align="center" width="50%"><img src="docs/media/escritorio.png" alt="Página completa en escritorio" /><br /><sub>Página completa</sub></td>
<td align="center" width="50%"><img src="docs/media/filtro-y-orden.png" alt="Filtro de activos y orden por precio aplicados a la vez" /><br /><sub>Filtro y orden a la vez</sub></td>
</tr>
</table>

<details>
<summary><b>📱 En el móvil</b></summary>

<table>
<tr>
<td align="center" width="50%"><img src="docs/media/movil.png" alt="Portada en móvil" width="280" /><br /><sub>Portada</sub></td>
<td align="center" width="50%"><img src="docs/media/movil-servicios.png" alt="Servicios en móvil" width="280" /><br /><sub>Servicios</sub></td>
</tr>
</table>

</details>

## 🧱 Arquitectura

WordPress entrega la página y el navegador dibuja las tarjetas. GitHub Pages no ejecuta PHP, así que el sitio en vivo usa una copia estática de la plantilla con **los mismos CSS y JavaScript**.

```mermaid
flowchart LR
  funciones["⚙️ functions.php<br/>carga CSS y JS solo aquí"] --> plantilla
  plantilla["📄 page-servicios-apros.php<br/>plantilla de WordPress"] --> pagina
  estatico["🌐 index.html<br/>copia para GitHub Pages"] --> pagina
  pagina["🖥️ Página"] -->|"clic"| estado["🧠 Estado<br/>filtro y orden"]
  estado --> calcular["🧮 computeView"] --> dibujar["🃏 renderServices"] --> pagina
```

<details>
<summary><b>📁 Estructura de carpetas</b></summary>

```text
page-servicios-apros.php   Plantilla «Servicios APROS»
functions.php              Carga de recursos y favicon
header.php · footer.php    Marca y pie
index.php · style.css      Lo que WordPress exige a un tema
index.html                 Versión estática para GitHub Pages
blueprint.json             Configuración de WordPress Playground
assets/                    CSS, JavaScript e imágenes
tests/                     Pruebas y capturas con Playwright
docs/                      Caso de soporte e imágenes del README
```

</details>

## 🔧 Decisiones

- **La lista visible se calcula, no se guarda.** Un clic cambia el estado y la página se vuelve a dibujar desde ahí.
- **Los datos originales no se tocan.** Están congelados y se ordena una copia; por eso volver al orden inicial es inmediato.
- **Los recursos se cargan solo en esta plantilla.** El resto del sitio no descarga este CSS ni este JavaScript.
- **La versión de cada archivo es su fecha de modificación.** El navegador no se queda con una copia vieja.
- **Una cuadrícula sin puntos de corte.** `auto-fit` y `minmax` reparten las tarjetas según el espacio disponible.

## ✅ Pruebas

[Playwright](https://playwright.dev/) comprueba en **Chromium y WebKit** la carga, el filtro, el orden, la accesibilidad básica, el logo y la consola. Otra prueba avisa si `index.html` deja de coincidir con la plantilla de WordPress.

```bash
npm ci
npx playwright install chromium webkit
npm test
```

Por defecto se prueba la versión estática. Para probar el tema dentro de WordPress, define `BASE_URL` con el origen de tu sitio y, si la página no es la de inicio, `PAGE_PATH` con su ruta.

## 🚀 Úsalo

**Sin instalar nada.** [WordPress Playground](https://playground.wordpress.net/?blueprint-url=https://raw.githubusercontent.com/Dabji/apros-landing-theme/main/blueprint.json) abre un WordPress temporal en tu navegador, con el tema activo y la página creada.

**En tu WordPress**

1. Descarga `apros-landing-theme.zip` de la [última versión](https://github.com/Dabji/apros-landing-theme/releases/latest).
2. Súbelo en **Apariencia → Temas → Añadir tema** y actívalo.
3. Crea una página, elige la plantilla **Servicios APROS** y publícala.

**Solo la versión estática**, con Node.js 22 o superior:

```bash
git clone https://github.com/Dabji/apros-landing-theme.git
cd apros-landing-theme
npm start
```

Abre <http://localhost:4173>. ¿Quieres estudiar el código o proponer un cambio? Empieza por [LEARN.md](LEARN.md) o por la [guía de contribución](CONTRIBUTING.md).

## 👤 Autoría

<table><tr>
<td align="center" width="260"><a href="https://github.com/Dabji"><img src="https://github.com/Dabji.png?size=120" width="64" alt="Dabji" /><br /><sub><b>Juan David Ordoñez</b></sub></a><br /><sub>Developer Junior en <a href="https://apros.pe/nosotros/">APROS</a></sub></td>
</tr></table>

## 📄 Licencia

Código bajo [licencia MIT](LICENSE). El nombre y el logo de APROS pertenecen a APROS y **no** están incluidos en esa licencia. Es un proyecto personal, no un producto oficial de la empresa.

---

<div align="center">

## 🇺🇸 English

</div>

**APROS Landing** is a custom WordPress theme for a services page. It is the WordPress half of the technical test that got me hired at [APROS](https://apros.pe/), a digital consultancy in Peru. **[Open the live site](https://dabji.github.io/apros-landing-theme/)** or **[try it inside WordPress](https://playground.wordpress.net/?blueprint-url=https://raw.githubusercontent.com/Dabji/apros-landing-theme/main/blueprint.json)** (both in Spanish).

- 🟢 **Filter** to active services only
- 💰 **Sort by price**, and click again to restore the original order
- ♿ **Accessible** buttons that announce their state, and AA contrast on card text
- 📱 **Responsive**, from one column on mobile to three on desktop

Services and prices are sample data from the test, not APROS's commercial offer.

**Engineering highlights**

- The visible list is computed from state, never stored, so the filter and the sort combine freely.
- Assets load only on this template, versioned by modification time.
- GitHub Pages serves a static copy with the same CSS and JavaScript; a test fails if it drifts from the PHP template.
- Playwright runs on Chromium and WebKit for every pull request.

**Run it:** `npm start` with Node.js 22 or later, then open <http://localhost:4173>. To study the code, start with [LEARN.md](LEARN.md).

Code under the [MIT License](LICENSE). The APROS name and logo belong to APROS and are not covered by it.
