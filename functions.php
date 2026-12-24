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
	define( 'APROS_THEME_VERSION', '1.1.0' );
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
 * Favicon: el símbolo oficial de APROS.
 *
 * Si el sitio ya tiene un icono propio (Apariencia > Personalizar), se respeta.
 */
function apros_favicon() {
	if ( has_site_icon() ) {
		return;
	}

	printf(
		'<link rel="icon" type="image/png" href="%s">' . "\n",
		esc_url( get_theme_file_uri( '/assets/img/favicon.png' ) )
	);
}
add_action( 'wp_head', 'apros_favicon' );
