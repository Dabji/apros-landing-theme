# 🎓 Aprende con APROS Landing / Learn with APROS Landing

> **ES:** Guía de estudio del repositorio: el reto, las decisiones y ejercicios para practicar.
> **EN:** A study guide to this repository: the challenge, the decisions and exercises to practice.

---

# 🇪🇸 Español

**APROS Landing** es un tema de WordPress con una sola plantilla: una página de servicios que se filtra y se ordena. Se lee completo en una tarde. Conviene conocer lo básico de HTML, CSS y JavaScript; de PHP basta con saber leerlo.

## 🎯 El reto

> ¿Cómo hacer una página interactiva en WordPress sin instalar un constructor visual ni un framework?

## Paso 1: Lo mínimo para que WordPress reconozca un tema

WordPress pide dos archivos: [`style.css`](style.css), con una cabecera de comentarios, e [`index.php`](index.php). La página real está en [`page-servicios-apros.php`](page-servicios-apros.php): su línea `Template Name` la hace aparecer en el selector de plantillas del editor.

> **Aprendizaje clave:** un tema puede ser muy pequeño. Empieza por lo que WordPress exige y añade solo lo que uses.

## Paso 2: Cargar los recursos donde se usan

[`functions.php`](functions.php) registra el CSS y el JavaScript con `wp_enqueue_style` y `wp_enqueue_script`, y solo si la página usa la plantilla. La versión de cada archivo es su fecha de modificación (`filemtime`), así que el navegador descarga la copia nueva cuando el archivo cambia.

> **Aprendizaje clave:** el resto del sitio no debería pagar el peso de una sola página.

## Paso 3: Del estado a la pantalla, siempre en la misma dirección

En [`main.js`](assets/js/main.js) un clic no toca las tarjetas. Cambia una variable, `computeView()` calcula la lista y `renderServices()` la dibuja. Por eso el filtro y el orden se pueden combinar sin escribir un caso para cada mezcla.

> **Aprendizaje clave:** si la pantalla se calcula a partir del estado, no puede contradecirlo.

## Paso 4: No romper los datos originales

`sort()` modifica el arreglo sobre el que se llama. Aquí los servicios están congelados con `Object.freeze` y siempre se ordena una copia. Así, «Orden original» solo tiene que dejar de ordenar.

> **Aprendizaje clave:** conservar el original es más fácil que intentar reconstruirlo.

## Paso 5: Texto no es HTML

Las tarjetas se insertan con `innerHTML`. Antes, el nombre pasa por `escapeHtml()`, que convierte caracteres como `<` en texto. Hoy los datos son fijos, pero podrían venir de un formulario mañana.

> **Aprendizaje clave:** escapa los datos en el punto donde se convierten en HTML.

## Paso 6: Que las pruebas digan la verdad

La versión 1.0.0 comprobaba el contraste del nombre y del precio, y pasaba. Pero las etiquetas «Activo» e «Inactivo» no cumplían, y nadie las medía. [`landing.spec.js`](tests/landing.spec.js) revisa ahora todos los textos de cada tarjeta.

> **Aprendizaje clave:** una prueba en verde solo habla de lo que mide.

## 🧪 Ejercicios

1. Añade un servicio nuevo y ejecuta `npm test`. ¿Qué pruebas fallan y por qué?
2. Agrega el orden de mayor a menor precio con un tercer estado del botón.
3. Quita `escapeHtml()` y pon `<img src=x onerror=alert(1)>` como nombre. Explica qué pasó.
4. Cambia un texto solo en `page-servicios-apros.php` y mira qué prueba lo detecta.
5. Lleva los servicios a un tipo de contenido de WordPress y léelos con la REST API.

## 📚 Para seguir

- El [README](README.md) cuenta qué hace el proyecto y cómo ejecutarlo.
- El [caso de soporte](docs/SOPORTE.md) explica cómo diagnosticar un botón que no responde y un formulario que no envía.
- La [guía de temas de WordPress](https://developer.wordpress.org/themes/) es la referencia oficial.

---

---

# 🇺🇸 English

**APROS Landing** is a WordPress theme with a single template: a services page you can filter and sort. You can read all of it in an afternoon with basic HTML, CSS and JavaScript.

## 🎯 The challenge

> How do you build an interactive WordPress page without a page builder or a framework?

## Step 1: The least WordPress needs

A theme needs [`style.css`](style.css), with a header comment, and [`index.php`](index.php). The real page is [`page-servicios-apros.php`](page-servicios-apros.php); its `Template Name` line makes it selectable in the editor.

> **Key takeaway:** start with what WordPress requires and add only what you use.

## Step 2: Load assets where they are used

[`functions.php`](functions.php) enqueues the CSS and JavaScript only on this template. Each file's version is its modification time, so browsers fetch a new copy when it changes.

> **Key takeaway:** the rest of the site should not pay for one page.

## Step 3: From state to screen, one way

In [`main.js`](assets/js/main.js) a click changes a variable, `computeView()` computes the list and `renderServices()` draws it. That is why the filter and the sort combine freely.

> **Key takeaway:** a screen computed from state cannot contradict it.

## Step 4: Keep the original data

`sort()` changes the array it is called on. The services are frozen and the code always sorts a copy, so going back to the original order means simply not sorting.

> **Key takeaway:** keeping the original is easier than rebuilding it.

## Step 5: Text is not HTML

Cards are inserted with `innerHTML`, so names go through `escapeHtml()` first.

> **Key takeaway:** escape data where it becomes HTML.

## Step 6: Make tests tell the truth

Version 1.0.0 only checked the contrast of names and prices, and passed while the status labels failed. [`landing.spec.js`](tests/landing.spec.js) now checks every text in each card.

> **Key takeaway:** a green test only speaks for what it measures.

## 🧪 Exercises

1. Add a service and run `npm test`. Which tests fail, and why?
2. Add descending price order as a third state of the button.
3. Remove `escapeHtml()` and use `<img src=x onerror=alert(1)>` as a name. Explain what happened.
4. Change a text only in `page-servicios-apros.php` and see which test catches it.
5. Move the services to a WordPress content type and read them through the REST API.
