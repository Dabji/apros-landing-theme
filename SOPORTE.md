# Parte 3 — Caso de Soporte Web

> **Contexto del caso:** Un cliente reporta dos incidencias en su sitio WordPress:
> (1) un botón del menú no responde al hacer *tap* en móvil, y (2) el formulario de
> contacto "no envía" los correos. A continuación se documenta la estrategia de
> soporte siguiendo un enfoque analítico y reproducible.

---

## 1. Estrategia de Diagnóstico Inicial

El objetivo de esta fase es **reproducir** el problema antes de tocar código. No se
parchea lo que no se ha podido observar.

### 1.1 Botón que no responde en móvil

1. **Reproducción del entorno del usuario.** Abrir Chrome DevTools (`F12`) →
   *Toggle device toolbar* (`Ctrl+Shift+M`) y simular el viewport reportado por el
   cliente (p. ej. iPhone SE 375px, Galaxy S20 360px). Importante probar **varios
   anchos** y rotación horizontal/vertical, porque muchos fallos aparecen solo en
   un breakpoint concreto.
2. **Inspección del elemento.** Click derecho sobre el botón → *Inspeccionar*.
   Revisar en la pestaña **Styles** qué reglas se están aplicando y cuáles aparecen
   tachadas (sobreescritas), y en **Computed** el valor final real de `display`,
   `position`, `z-index`, `pointer-events` y dimensiones.
3. **Prueba de la zona clicable.** Activar en DevTools el resaltado de capas
   (*Layers*) o pasar el cursor sobre el nodo para ver el *box model*: confirma si el
   área que recibe el *tap* es la esperada o si otro elemento la está cubriendo.

### 1.2 Formulario que no envía

1. **Pestaña Network.** Abrir DevTools → **Network**, marcar *Preserve log*, enviar
   el formulario y observar la petición que se dispara (`admin-ajax.php`,
   `/wp-json/...` o un POST a la propia página). Revisar el **código de estado HTTP**
   y el cuerpo de la respuesta.
2. **Consola.** Verificar la pestaña **Console** por errores JS que impidan el envío
   (validación rota, `preventDefault()` sin `fetch`, error 500 silenciado).
3. **Activar el modo debug de WordPress.** En `wp-config.php`:
   ```php
   define( 'WP_DEBUG', true );
   define( 'WP_DEBUG_LOG', true );   // escribe en wp-content/debug.log
   define( 'WP_DEBUG_DISPLAY', false ); // no romper la UI del usuario
   ```
   y observar `wp-content/debug.log` al reproducir el envío.

---

## 2. Captura de Evidencias

Toda hipótesis debe respaldarse con evidencia adjuntable al ticket:

| Evidencia | Cómo se obtiene | Qué demuestra |
|-----------|-----------------|---------------|
| **HAR log de red** | DevTools → Network → click derecho → *Save all as HAR* | Reconstruye toda la transacción del formulario (cabeceras, status, tiempos) |
| **Captura de Estilos Calculados** | DevTools → Styles / Computed sobre el botón | Demuestra qué regla CSS rompe el layout o el `z-index` |
| **`error.log` del servidor (WAMP)** | `D:\Desarrollo\WAMP\logs\apache_error.log` y el `php_error.log` de PHP | Errores fatales/warnings de PHP del lado servidor |
| **`wp-content/debug.log`** | Generado por `WP_DEBUG_LOG` | Errores y *deprecations* propios de WordPress/plugins |
| **Traza SMTP bloqueada** | Log del plugin de correo (WP Mail SMTP → *Email Log*) o respuesta de `wp_mail()` | Demuestra que el correo nunca sale del servidor local |

Capturar **antes y después** del cambio permite comparar y comprobar la solución.

---

## 3. Hipótesis de Causas Raíz

### 3.1 Botón móvil (CSS)

- **`z-index` / *stacking context*.** Un overlay, un menú sticky o un pseudo-elemento
  decorativo con mayor `z-index` se monta sobre el botón e intercepta el *tap*.
- **Anchos absolutos fijos en `px`.** Un contenedor con `width: 1200px` (o paddings
  fijos) en una pantalla de 360px desplaza el botón fuera del área visible o lo
  empuja bajo otro bloque.
- **`overflow` del contenedor.** Un `overflow: hidden` en un ancestro recorta el
  botón; o un `position: absolute` mal calculado lo saca del flujo.
- **Media Queries mal aplicadas.** Selector con especificidad insuficiente, breakpoint
  invertido (`max-width` vs `min-width`), o una regla `display:none` heredada que solo
  se dispara en móvil.
- **`pointer-events: none`** heredado de una animación/estado que nunca se revierte.

### 3.2 Formulario (envío de correo)

- **Bloqueo de `mail()` nativa de PHP en WAMP (causa #1 en local).** WAMP no trae un
  servidor SMTP configurado; la función `mail()` de PHP no tiene *transport* y el
  correo se descarta silenciosamente. **Solución:** instalar y configurar un plugin de
  **SMTP autenticado** (p. ej. **WP Mail SMTP**) apuntando a un proveedor real
  (Gmail/SendGrid/Mailtrap) con sus credenciales/API key almacenadas de forma segura
  (no en el repositorio).
- **Falta de SPF/DKIM/DMARC** (en dominios de producción reales). Aunque el correo
  salga, el receptor lo marca como spam o lo rechaza por no estar autenticado el
  dominio remitente.
- **Endpoint AJAX de WP roto.** `admin-ajax.php` devolviendo `400/0`, *nonce* expirado
  o *action* no registrada con `wp_ajax_nopriv_`.
- **Validación o `nonce` del lado servidor** rechazando el POST (respuesta 403).

> En este caso, dado que el cliente está en un entorno local tipo WAMP, la hipótesis
> de mayor probabilidad es el **bloqueo de `mail()`** → la mitigación es configurar
> **SMTP autenticado**.

---

## 4. Flujo de Comunicación y Escalado

Respuesta profesional al Líder Técnico / PM en formato de **ticket de soporte**:

---

> **Ticket:** APROS-SUP-014
> **Para:** Líder Técnico / Project Manager
> **De:** Juan Ordoñez — Soporte / Desarrollo Web
> **Asunto:** Avance incidencia cliente — botón móvil + formulario de contacto
> **Criticidad:** Media-Alta (el formulario afecta captación de leads)
>
> **Estado actual:**
> Ambas incidencias **reproducidas y diagnosticadas** en entorno controlado.
>
> **Hallazgos técnicos:**
> 1. *Botón móvil:* no es un fallo funcional sino de **CSS**. Un contenedor con ancho
>    fijo en `px` y un `z-index` de un elemento superpuesto interceptan el *tap* por
>    debajo de 400px. Evidencia: captura de Estilos Calculados adjunta.
> 2. *Formulario:* el código del formulario es correcto; el problema es de
>    **infraestructura de correo**. En el entorno local la función `mail()` de PHP
>    está bloqueada (WAMP no expone SMTP), por lo que el correo nunca se envía.
>    Evidencia: `debug.log` + ausencia de transacción SMTP.
>
> **Plan de mitigación rápida:**
> - **Botón:** migrar el ancho fijo a unidades fluidas y normalizar el *stacking
>   context* (estimado: 1–2 h). Ya validado en DevTools.
> - **Formulario:** instalar **WP Mail SMTP** con un proveedor autenticado y mover las
>   credenciales a variables de entorno seguras. En producción, además, solicitar al
>   cliente la configuración de **SPF/DKIM** en su DNS (estimado: 2–3 h + dependencia
>   del cliente para los registros DNS).
>
> **Riesgo / dependencia:** la parte de SPF/DKIM depende de accesos del cliente a su
> proveedor de dominio; lo escalo para que se gestione ese acceso en paralelo.
>
> **Próximo paso:** con tu visto bueno aplico los dos fixes en una rama
> `fix/contact-form-smtp` y dejo el formulario validado contra Mailtrap antes de
> tocar producción.

---

**Resumen de criterio de ingeniería:** reproducir → evidenciar → formular hipótesis
con probabilidad → comunicar con transparencia (estado, criticidad, plan y
dependencias). Nunca prometer una solución sin haber observado la causa.
