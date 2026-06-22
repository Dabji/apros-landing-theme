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
 * La lógica concreta se completa en los siguientes hitos.
 */
function apros_enqueue_assets() {
	// Los recursos de la landing se encolarán aquí (HITO 2 y HITO 3).
}
add_action( 'wp_enqueue_scripts', 'apros_enqueue_assets' );
