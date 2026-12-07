/**
 * Bloc « Bandeau défilant » : chaque paragraphe ou image est un élément du bandeau.
 * Le défilement n'est joué que sur le site (render.php).
 */
( function ( wp ) {
	'use strict';

	var el = wp.element.createElement;
	var __ = wp.i18n.__;
	var InspectorControls = wp.blockEditor.InspectorControls;
	var InnerBlocks = wp.blockEditor.InnerBlocks;
	var useBlockProps = wp.blockEditor.useBlockProps;
	var useInnerBlocksProps = wp.blockEditor.useInnerBlocksProps;
	var PanelBody = wp.components.PanelBody;
	var SelectControl = wp.components.SelectControl;
	var TextControl = wp.components.TextControl;

	wp.blocks.registerBlockType( 'mrz/marquee', {
		edit: function ( props ) {
			var attributes = props.attributes;
			var blockProps = useBlockProps( { className: 'mrz-marquee-editor' } );
			var innerProps = useInnerBlocksProps( blockProps, {
				allowedBlocks: [ 'core/paragraph', 'core/image' ],
				template: [ [ 'core/paragraph', { placeholder: __( 'Item', 'mrz-theme-exp' ) } ], [ 'core/paragraph', { placeholder: __( 'Item', 'mrz-theme-exp' ) } ] ],
				orientation: 'horizontal',
			} );

			return el(
				wp.element.Fragment,
				null,
				el(
					InspectorControls,
					null,
					el(
						PanelBody,
						{ title: __( 'Settings', 'mrz-theme-exp' ) },
						el( SelectControl, {
							label: __( 'Speed', 'mrz-theme-exp' ),
							value: attributes.speed,
							options: [
								{ value: 'slow', label: __( 'Slow', 'mrz-theme-exp' ) },
								{ value: 'normal', label: __( 'Normal', 'mrz-theme-exp' ) },
								{ value: 'fast', label: __( 'Fast', 'mrz-theme-exp' ) },
							],
							onChange: function ( value ) {
								props.setAttributes( { speed: value } );
							},
						} ),
						el( SelectControl, {
							label: __( 'Direction', 'mrz-theme-exp' ),
							value: attributes.direction,
							options: [
								{ value: 'left', label: __( 'To the left', 'mrz-theme-exp' ) },
								{ value: 'right', label: __( 'To the right', 'mrz-theme-exp' ) },
							],
							onChange: function ( value ) {
								props.setAttributes( { direction: value } );
							},
						} ),
						el( TextControl, {
							label: __( 'Separator between texts', 'mrz-theme-exp' ),
							value: attributes.separator,
							onChange: function ( value ) {
								props.setAttributes( { separator: value } );
							},
						} )
					)
				),
				el( 'div', innerProps )
			);
		},
		save: function () {
			return el( InnerBlocks.Content );
		},
	} );
}( window.wp ) );
