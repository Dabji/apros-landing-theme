# 📦 Changelog

Los cambios relevantes de **APROS Landing** se documentan en este archivo.

---

## [v1.1.0] - 2026-12-23

### ✨ Nuevo

- Logo y favicon oficiales de APROS, y miniatura del tema en el panel de WordPress.
- `blueprint.json` para abrir el tema en WordPress Playground, sin instalar nada.
- Metadatos para compartir el enlace con imagen y descripción.

### 🔧 Corregido

- Las etiquetas «Activo» e «Inactivo» cumplen el contraste AA.
- «Solicita tu cotización» lleva al contacto de APROS; antes enlazaba a su propia sección.
- La página tiene un solo `banner` para lectores de pantalla.
- El precio de las tarjetas ya no lleva márgenes irregulares.
- El tema respeta el icono propio del sitio, si existe.

### ✅ Pruebas

- Ya no dependen de rutas de un equipo concreto ni de una base de datos.
- Miden el contraste de todos los textos de tarjeta y comprueban que `index.html` coincida con la plantilla PHP.

### 🚢 Despliegue y documentación

- GitHub Actions prueba cada Pull Request y publica `main` en GitHub Pages.
- README, guía de aprendizaje, guía de contribución, código de conducta, política de seguridad y licencia MIT.

## [v1.0.0] - 2026-06-22

- Entrega original de la prueba técnica: tema de WordPress, filtro, orden, pruebas y caso de soporte.

[v1.1.0]: https://github.com/Dabji/apros-landing-theme/releases/tag/v1.1.0
[v1.0.0]: https://github.com/Dabji/apros-landing-theme/releases/tag/v1.0.0
