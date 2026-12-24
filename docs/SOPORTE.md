# 🛠️ Caso de soporte

> Respuesta a la parte 3 de la prueba técnica. El cliente, el ticket y los hallazgos son un escenario supuesto.

Cliente con dos incidencias en su WordPress: un botón del menú no responde al *tap*
en móvil, y el formulario de contacto no envía correos. Cómo lo abordaría.

## 1. Diagnóstico inicial

Primero reproducir, después tocar código.

**Botón en móvil.** Abrir DevTools y simular el viewport reportado (`Ctrl+Shift+M`,
p. ej. 360–375px), probando varios anchos porque el fallo suele vivir en un
breakpoint concreto. Inspeccionar el botón: en *Styles* ver qué reglas se aplican y
cuáles quedan tachadas; en *Computed* el valor final de `display`, `position`,
`z-index`, `pointer-events` y el tamaño real de la caja. Con el resaltado de capas se
comprueba si otro elemento está tapando el área del *tap*.

**Formulario.** En la pestaña Network, con *Preserve log*, enviar el formulario y
mirar la petición que se dispara (`admin-ajax.php`, `/wp-json/...` o un POST a la
página): código HTTP y cuerpo de la respuesta. Revisar la consola por errores JS.
Activar el log de WordPress en `wp-config.php`:

```php
define( 'WP_DEBUG', true );
define( 'WP_DEBUG_LOG', true );    // wp-content/debug.log
define( 'WP_DEBUG_DISPLAY', false );
```

y reproducir el envío observando `wp-content/debug.log`.

## 2. Evidencias

Cada hipótesis se adjunta al ticket con su prueba:

| Evidencia | De dónde sale | Qué muestra |
|-----------|---------------|-------------|
| HAR de red | Network → *Save all as HAR* | La transacción completa del formulario |
| Captura de *Computed styles* | DevTools sobre el botón | La regla CSS que rompe el layout |
| `error.log` de Apache/PHP (WAMP) | Carpeta `logs` de WAMP | Errores de servidor |
| `wp-content/debug.log` | `WP_DEBUG_LOG` | Errores de WordPress/plugins |
| Log SMTP | WP Mail SMTP → *Email Log* | Si el correo llegó a salir |

Conviene capturar antes y después del cambio para poder comparar.

## 3. Causas probables

**Botón (CSS):**
- Un elemento con mayor `z-index` (overlay, menú sticky, pseudo-elemento) montado
  encima que intercepta el *tap*.
- Anchos fijos en `px` que en 360px empujan el botón fuera de pantalla o bajo otro
  bloque.
- `overflow: hidden` en un ancestro que recorta el botón, o un `position: absolute`
  mal calculado.
- Media query con especificidad insuficiente o breakpoint invertido
  (`max-width` vs `min-width`).
- `pointer-events: none` heredado de un estado que no se revierte.

**Formulario:**
- La causa más común en WAMP local: `mail()` de PHP no tiene transporte (WAMP no trae
  SMTP), así que el correo se descarta en silencio. Solución: WP Mail SMTP apuntando a
  un proveedor real (Gmail, SendGrid, Mailtrap) con las credenciales fuera del repo.
- En dominios de producción, falta de SPF/DKIM: el correo sale pero el receptor lo
  marca como spam o lo rechaza.
- Endpoint AJAX roto (`admin-ajax.php` devolviendo `400/0`, nonce expirado, acción no
  registrada) o el nonce rechazado en el servidor (403).

Dado que el cliente está en WAMP local, la apuesta principal es el bloqueo de
`mail()`, y la mitigación es configurar SMTP autenticado.

## 4. Comunicación / escalado

Mensaje al líder técnico en formato de ticket:

> **Ticket:** APROS-SUP-014
> **Para:** Líder técnico / PM
> **Asunto:** Botón móvil + formulario de contacto — avance
> **Criticidad:** media-alta (el formulario afecta captación de leads)
>
> Reproduje las dos incidencias.
>
> 1. *Botón móvil:* es CSS, no funcional. Por debajo de ~400px un contenedor con ancho
>    fijo y un `z-index` superpuesto dejan el botón fuera del área de *tap*. Adjunto la
>    captura de estilos computados.
> 2. *Formulario:* el código está bien; el problema es el correo. En local `mail()`
>    está bloqueada (WAMP no expone SMTP) y el envío se pierde. Adjunto `debug.log` y
>    la ausencia de transacción SMTP.
>
> **Plan:**
> - Botón: pasar el ancho fijo a unidades fluidas y normalizar el `z-index`. ~1–2 h,
>   ya validado en DevTools.
> - Formulario: instalar WP Mail SMTP con proveedor autenticado y mover credenciales a
>   variables de entorno. En producción pedir al cliente configurar SPF/DKIM en su DNS.
>   ~2–3 h más la dependencia del cliente para el DNS.
>
> **Dependencia:** la parte de SPF/DKIM necesita acceso del cliente a su proveedor de
> dominio; lo escalo para gestionarlo en paralelo.
>
> Con tu visto bueno aplico ambos fixes en `fix/contact-form-smtp` y dejo el formulario
> probado contra Mailtrap antes de tocar producción.
