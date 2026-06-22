/* =========================================================================
   APROS Landing Theme — main.js
   Interactividad de la landing "Servicios APROS" en JavaScript Vanilla (ES6+).

   Arquitectura:
     · Fuente de verdad inmutable  ......  `servicios` (congelado con Object.freeze)
     · Estado de la vista (flags)  ......  filterActive / sortAsc
     · Ciclo unidireccional  ............  estado → computeView() → renderServices()

   Los métodos de arreglo usados (.filter, .slice, .sort) operan SIEMPRE sobre
   copias, de modo que el dataset original nunca se muta.
   ========================================================================= */

(function () {
	'use strict';

	/* --------------------------- 1. Datos (cliente) ---------------------- */
	const servicios = [
		{ id: 1, nombre: 'Landing Page Corporativa', precio: 850, activo: true },
		{ id: 2, nombre: 'Sitio Web Institucional', precio: 1800, activo: true },
		{ id: 3, nombre: 'Mantenimiento Web Mensual', precio: 450, activo: true },
		{ id: 4, nombre: 'Correos Corporativos', precio: 320, activo: true },
		{ id: 5, nombre: 'Integración con CMS', precio: 950, activo: false }
	];

	// Inmutabilidad: el array y cada objeto quedan protegidos contra mutación.
	Object.freeze( servicios );
	servicios.forEach( Object.freeze );

	/* --------------------------- 2. Estado de la vista ------------------- */
	// Copia mutable que representa lo que se está mostrando actualmente.
	let currentServices = [ ...servicios ];

	// Flags de los controles (toggles).
	let filterActive = false; // Mostrar solo servicios activos.
	let sortAsc = false;      // Ordenar por precio de menor a mayor.

	/* --------------------------- 3. Referencias al DOM ------------------- */
	const grid = document.getElementById( 'services-grid' );
	const btnFilter = document.getElementById( 'btn-filter-active' );
	const btnSort = document.getElementById( 'btn-sort-price' );

	// Si la plantilla no está presente, no hacemos nada (defensa).
	if ( ! grid || ! btnFilter || ! btnSort ) {
		return;
	}

	/* --------------------------- 4. Utilidades --------------------------- */
	const formatPrice = ( value ) =>
		new Intl.NumberFormat( 'es-CO', {
			style: 'currency',
			currency: 'USD',
			minimumFractionDigits: 0
		} ).format( value );

	// Evita inyección al interpolar el nombre dentro de un template literal.
	const escapeHtml = ( str ) =>
		String( str ).replace( /[&<>"']/g, ( ch ) => ( {
			'&': '&amp;',
			'<': '&lt;',
			'>': '&gt;',
			'"': '&quot;',
			"'": '&#39;'
		}[ ch ] ) );

	/* --------------------------- 5. Cómputo de la vista ------------------ */
	// Deriva la vista a partir del estado, de forma inmutable y componible:
	// los dos controles (filtro + orden) pueden estar activos a la vez.
	function computeView() {
		let data = [ ...servicios ]; // Copia: nunca tocamos el original.

		if ( filterActive ) {
			data = data.filter( ( s ) => s.activo === true );
		}

		if ( sortAsc ) {
			// .sort() muta el array sobre el que actúa, por eso ya es una copia.
			data = data.slice().sort( ( a, b ) => a.precio - b.precio );
		}

		return data;
	}

	/* --------------------------- 6. Render (unidireccional) -------------- */
	function renderServices( data ) {
		// Limpieza del contenedor según lo solicitado.
		grid.innerHTML = '';

		// Feedback semántico cuando no hay resultados.
		if ( ! data.length ) {
			grid.innerHTML =
				'<p class="services-grid__placeholder" role="status">' +
				'No hay servicios que coincidan con el filtro seleccionado.' +
				'</p>';
			return;
		}

		const cards = data
			.map( ( s ) => {
				const estadoClase = s.activo
					? 'service-card__status--active'
					: 'service-card__status--inactive';
				const estadoTexto = s.activo ? 'Activo' : 'Inactivo';

				return `
				<article class="service-card" data-id="${ s.id }">
					<h3 class="service-card__name">${ escapeHtml( s.nombre ) }</h3>
					<p class="service-card__price">${ formatPrice( s.precio ) }<small> /servicio</small></p>
					<span class="service-card__status ${ estadoClase }">${ estadoTexto }</span>
				</article>`;
			} )
			.join( '' );

		grid.innerHTML = cards;
	}

	/* --------------------------- 7. Sincronización UI -------------------- */
	// Recalcula la vista desde el estado y refresca DOM + atributos accesibles.
	function update() {
		currentServices = computeView();
		renderServices( currentServices );

		btnFilter.setAttribute( 'aria-pressed', String( filterActive ) );
		btnSort.setAttribute( 'aria-pressed', String( sortAsc ) );
		btnFilter.textContent = filterActive ? 'Mostrar todos' : 'Mostrar solo activos';
		btnSort.textContent = sortAsc ? 'Orden original' : 'Ordenar por precio ↑';
	}

	/* --------------------------- 8. Manejadores de eventos --------------- */
	btnFilter.addEventListener( 'click', () => {
		filterActive = ! filterActive; // toggle
		update();
	} );

	btnSort.addEventListener( 'click', () => {
		sortAsc = ! sortAsc; // toggle: ordena ascendente o restablece el orden original
		update();
	} );

	/* --------------------------- 9. Arranque ----------------------------- */
	update();
} )();
