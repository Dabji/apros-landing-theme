<?php
/**
 * Pie del documento + marca APROS.
 *
 * @package APROS_Landing_Theme
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}
?>
<footer class="site-footer">
	<div class="container">
		<a class="brand" href="<?php echo esc_url( home_url( '/' ) ); ?>">
			<img class="brand__logo" src="<?php echo esc_url( get_theme_file_uri( '/assets/img/logo-apros-blanco.png' ) ); ?>" alt="APROS, inicio" width="165" height="36">
		</a>
		<p class="site-footer__copy">
			&copy; <?php echo esc_html( gmdate( 'Y' ) ); ?> APROS. Landing creada por <a href="https://github.com/Dabji">Juan Ordoñez</a> como prueba técnica.
		</p>
	</div>
</footer>

<?php wp_footer(); ?>
</body>
</html>
