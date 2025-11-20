const express = require ( 'express' ); // Import Express
const userRoutes = express.Router ();    // Create a new router
const path = require ( 'path' );       // Import path module for working with file paths
const userController = require ( '../controllers/userController' );
// Route handler for "/", "/index", or "/index.html"

userRoutes.route ( "/" )
    .get ( userController.getAllUsers )
    .post ( userController.createUser )
    .patch ( userController.updateUser )
    .delete ( userController.deleteUser )
module.exports = userRoutes;