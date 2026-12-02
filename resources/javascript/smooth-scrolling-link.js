// smooth scrolling link //

$( '.drawer-link, .avatar-link, .authorship-link, .landing-link, .content-link, .project-link, .gallery-link, .anchors-link' ).click ( function ( ) {

	$( '.page, .page-body' ).animate ( {

		scrollTop: $( $.attr ( this, 'href' ) ).offset ( ).top

	},

	'slow'

	);

	return false;

} );
