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
		<a class="brand" href="<?php echo esc_url( home_url( '/' ) ); ?>" aria-label="APROS — inicio">
			<svg class="brand__logo" viewBox="0 0 48 48" role="img" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg">
				<defs>
					<linearGradient id="aprosGradFoot" x1="0" y1="0" x2="1" y2="1">
						<stop offset="0" stop-color="#00ceff"/>
						<stop offset="1" stop-color="#15f2c6"/>
					</linearGradient>
				</defs>
				<rect x="2" y="2" width="44" height="44" rx="12" fill="#0e1028"/>
				<path d="M24 12 L34 36 H28.6 L24 23.5 L19.4 36 H14 Z" fill="url(#aprosGradFoot)"/>
			</svg>
			<span class="brand__name">APR<span>OS</span></span>
		</a>
		<p class="site-footer__copy">
			&copy; <?php echo esc_html( gmdate( 'Y' ) ); ?> APROS — Landing de demostración (prueba técnica). Sin afiliación oficial con apros.pe.
		</p>
	</div>
</footer>

<?php wp_footer(); ?>
</body>
</html>
