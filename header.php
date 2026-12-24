<?php
/**
 * Cabecera del documento + barra de marca APROS.
 *
 * El logotipo oficial se sirve desde assets/img, sin peticiones a otros dominios.
 *
 * @package APROS_Landing_Theme
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}
?>
<!DOCTYPE html>
<html <?php language_attributes(); ?>>
<head>
	<meta charset="<?php bloginfo( 'charset' ); ?>">
	<meta name="viewport" content="width=device-width, initial-scale=1">
	<?php wp_head(); ?>
</head>
<body <?php body_class(); ?>>
<?php wp_body_open(); ?>

<header class="site-header">
	<div class="container site-header__inner">
		<a class="brand" href="<?php echo esc_url( home_url( '/' ) ); ?>">
			<img class="brand__logo" src="<?php echo esc_url( get_theme_file_uri( '/assets/img/logo-apros-blanco.png' ) ); ?>" alt="APROS, inicio" width="165" height="36">
		</a>
		<span class="site-header__tag">Soluciones Web</span>
	</div>
</header>
