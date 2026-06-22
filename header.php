<?php
/**
 * Cabecera del documento + barra de marca APROS.
 *
 * El logotipo es un SVG vectorial embebido (sin archivos externos) para
 * evitar dependencias de imágenes rotas y mantener nitidez en cualquier DPI.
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
		<a class="brand" href="<?php echo esc_url( home_url( '/' ) ); ?>" aria-label="APROS — inicio">
			<svg class="brand__logo" viewBox="0 0 48 48" role="img" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg">
				<defs>
					<linearGradient id="aprosGrad" x1="0" y1="0" x2="1" y2="1">
						<stop offset="0" stop-color="#00ceff"/>
						<stop offset="1" stop-color="#15f2c6"/>
					</linearGradient>
				</defs>
				<rect x="2" y="2" width="44" height="44" rx="12" fill="#070926"/>
				<path d="M24 12 L34 36 H28.6 L24 23.5 L19.4 36 H14 Z" fill="url(#aprosGrad)"/>
			</svg>
			<span class="brand__name">APR<span>OS</span></span>
		</a>
		<span class="site-header__tag">Soluciones Web</span>
	</div>
</header>
