<?php
/**
 * Template Name: Servicios APROS
 *
 * Plantilla de página personalizada para renderizar la landing
 * "Servicios APROS" de forma controlada.
 *
 * Estructura semántica HTML5:
 *  - <header class="hero">        → Título, subtítulo y descripción.
 *  - <section class="controls">   → Botones de filtro/orden (interactividad en HITO 3).
 *  - <section class="services">   → Grid dinámico (#services-grid) poblado por JS (HITO 3).
 *  - <section class="cta">        → Llamado a la acción principal.
 *
 * @package APROS_Landing_Theme
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

get_header();
?>

<main class="apros-landing" id="apros-landing">

	<header class="hero" role="banner">
		<div class="container">
			<p class="hero__eyebrow">APROS · Soluciones Web</p>
			<h1 class="hero__title">Servicios APROS</h1>
			<p class="hero__subtitle">Desarrollo web profesional para impulsar tu presencia digital</p>
			<p class="hero__description">
				Diseñamos, construimos y mantenemos sitios web a la medida de tu organización.
				Desde landing pages corporativas hasta integraciones con CMS, cubrimos todo el
				ciclo de vida de tu proyecto digital con tecnología moderna y soporte cercano.
			</p>
		</div>
	</header>

	<section class="services" aria-labelledby="services-heading">
		<div class="container">
			<h2 id="services-heading" class="section-title">Nuestros servicios</h2>

			<div class="controls-wrapper" role="toolbar" aria-label="Controles de servicios">
				<button type="button" id="btn-filter-active" class="btn btn--control" aria-pressed="false">
					Mostrar solo activos
				</button>
				<button type="button" id="btn-sort-price" class="btn btn--control" aria-pressed="false">
					Ordenar por precio ↑
				</button>
			</div>

			<!-- Grid dinámico: las tarjetas <article> se inyectan vía JS en el HITO 3. -->
			<div id="services-grid" class="services-grid" aria-live="polite">
				<p class="services-grid__placeholder">Cargando servicios…</p>
			</div>
		</div>
	</section>

	<section class="cta" id="contacto" aria-labelledby="cta-heading">
		<div class="container">
			<h2 id="cta-heading" class="cta__title">¿Listo para llevar tu proyecto al siguiente nivel?</h2>
			<p class="cta__text">Conversemos sobre cómo podemos ayudarte a crecer.</p>
			<a href="#contacto" class="btn btn--cta">Solicita tu cotización</a>
		</div>
	</section>

</main>

<?php
get_footer();
