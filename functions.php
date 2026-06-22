<?php
/**
 * APROS Landing Theme — functions.php
 *
 * Punto de arranque del tema. Aquí se registran los soportes del tema y
 * se encolan (de forma nativa, vía wp_enqueue_*) los recursos CSS y JS.
 *
 * @package APROS_Landing_Theme
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit; // Acceso directo no permitido.
}

if ( ! defined( 'APROS_THEME_VERSION' ) ) {
	define( 'APROS_THEME_VERSION', '1.0.0' );
}

/**
 * Soportes básicos del tema.
 */
function apros_theme_setup() {
	add_theme_support( 'title-tag' );
	add_theme_support( 'html5', array( 'search-form', 'gallery', 'caption', 'style', 'script' ) );
}
add_action( 'after_setup_theme', 'apros_theme_setup' );

/**
 * Encolado de recursos (CSS / JS).
 *
 * Los recursos se cargan únicamente cuando se está usando la plantilla
 * "Servicios APROS" (page-servicios-apros.php), evitando peso innecesario
 * en el resto del sitio. Se usa filemtime() como versión para invalidar
 * la caché del navegador automáticamente en cada cambio.
 */
function apros_enqueue_assets() {

	// Solo en la landing de servicios.
	if ( ! is_page_template( 'page-servicios-apros.php' ) ) {
		return;
	}

	$css_rel  = '/assets/css/landing.css';
	$css_path = get_theme_file_path( $css_rel );
	$css_ver  = file_exists( $css_path ) ? filemtime( $css_path ) : APROS_THEME_VERSION;

	wp_enqueue_style(
		'apros-landing',
		get_theme_file_uri( $css_rel ),
		array(),
		$css_ver
	);

	$js_rel  = '/assets/js/main.js';
	$js_path = get_theme_file_path( $js_rel );
	$js_ver  = file_exists( $js_path ) ? filemtime( $js_path ) : APROS_THEME_VERSION;

	wp_enqueue_script(
		'apros-landing',
		get_theme_file_uri( $js_rel ),
		array(),   // Sin dependencias: JS Vanilla puro.
		$js_ver,
		true       // in_footer: se carga al final del <body>.
	);
}
add_action( 'wp_enqueue_scripts', 'apros_enqueue_assets' );

/**
 * Favicon corporativo embebido (SVG como data URI).
 *
 * Se evita depender de un archivo .ico externo: el icono es vectorial,
 * nítido en cualquier densidad de pantalla y sin peticiones extra.
 */
function apros_favicon() {
	// SVG con comillas simples; se codifica entero con rawurlencode para que
	// ninguna comilla ni '#' rompa el atributo href del <link>.
	$svg  = "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 48 48'>";
	$svg .= "<defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'>";
	$svg .= "<stop offset='0' stop-color='#00ceff'/><stop offset='1' stop-color='#15f2c6'/>";
	$svg .= "</linearGradient></defs>";
	$svg .= "<rect width='48' height='48' rx='12' fill='#070926'/>";
	$svg .= "<path d='M24 12 L34 36 H28.6 L24 23.5 L19.4 36 H14 Z' fill='url(#g)'/></svg>";

	$uri = 'data:image/svg+xml,' . rawurlencode( $svg );

	echo '<link rel="icon" type="image/svg+xml" href="' . esc_attr( $uri ) . '">' . "\n";
}
add_action( 'wp_head', 'apros_favicon' );
