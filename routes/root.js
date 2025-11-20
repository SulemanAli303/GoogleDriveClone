const express = require ( 'express' ); // Import Express
const router = express.Router ();    // Create a new router
const path = require ( 'path' );       // Import path module for working with file paths

// Route handler for "/", "/index", or "/index.html"
router.get ( /^\/$|\/index(.html)?/, ( req, res ) => {
    res.sendFile ( path.join ( __dirname, '..', 'views', 'index.html' ) );
} );
module.exports = router;