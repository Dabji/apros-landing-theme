# 🤝 Cómo contribuir / Contributing

---

# 🇪🇸 Español

Gracias por tu interés. **APROS Landing** nació como prueba técnica y ya está terminado, pero son bienvenidas las correcciones, las mejoras de documentación y las preguntas.

## Antes de empezar

- Para un error o una idea, abre un [issue](https://github.com/Dabji/apros-landing-theme/issues/new/choose).
- Una vulnerabilidad **no** va en un issue: sigue la [política de seguridad](SECURITY.md).
- Al participar aceptas el [código de conducta](CODE_OF_CONDUCT.md).

## Flujo de trabajo

1. Haz un _fork_ y crea una rama desde `develop`: `feat/…`, `fix/…` o `docs/…`.
2. Escribe los commits con [Conventional Commits](https://www.conventionalcommits.org/es/).
3. Comprueba el cambio con `npm test`. La primera vez, instala los navegadores con `npx playwright install chromium webkit`.
4. Abre el Pull Request hacia `develop`, no hacia `main`. Lo que llega a `main` se publica.

## Reglas del código

- `index.html` es una copia estática de `page-servicios-apros.php` para GitHub Pages. Si cambias una, cambia la otra: hay una prueba que lo comprueba.
- El CSS y el JavaScript se cargan desde `functions.php` con las funciones de WordPress, nunca con etiquetas sueltas en la plantilla.
- No modifiques `servicios`: filtra y ordena siempre una copia.
- Todo texto que llegue a `innerHTML` pasa antes por `escapeHtml()`.

---

---

# 🇺🇸 English

Thanks for your interest. **APROS Landing** started as a technical test and is finished, but fixes, documentation improvements and questions are welcome.

1. Open an [issue](https://github.com/Dabji/apros-landing-theme/issues/new/choose) for bugs and ideas. Report vulnerabilities through the [security policy](SECURITY.md) instead.
2. Fork the repository and branch from `develop`: `feat/…`, `fix/…`, `docs/…`.
3. Use [Conventional Commits](https://www.conventionalcommits.org/).
4. Run `npm test`. The first time, install the browsers with `npx playwright install chromium webkit`.
5. Open the pull request against `develop`. Whatever reaches `main` is published.

By participating you agree to the [Code of Conduct](CODE_OF_CONDUCT.md).
