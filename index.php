<?php
/**
 * Fallback principal del tema.
 *
 * WordPress exige index.php junto a style.css para reconocer el tema.
 * La landing real se sirve mediante la plantilla "Servicios APROS"
 * (page-servicios-apros.php).
 *
 * @package APROS_Landing_Theme
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

get_header();
?>

<main class="apros-content">
	<?php
	if ( have_posts() ) :
		while ( have_posts() ) :
			the_post();
			the_title( '<h1>', '</h1>' );
			the_content();
		endwhile;
	else :
		echo '<p>' . esc_html__( 'No hay contenido disponible.', 'apros-landing-theme' ) . '</p>';
	endif;
	?>
</main>

<?php
get_footer();
