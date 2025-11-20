const User = require ( '../models/User' );
const File = require ( '../models/Files' );
const asyncHandler = require ( 'express-async-handler' );
const bcrypt = require ( 'bcrypt' );
const userController = require ( "./userController" );


// @desc get all users
// @route Get /users
// @access Private
const getAllUsers = asyncHandler ( async ( req, res ) => {
    const users = await User.find ().select ( '-password' ).lean ();
    if ( !users ) {
        return res.status ( 400 ).json ( { message : 'No user found' } );
    } else {
        return res.status ( 200 ).json ( { users : users } );
    }
} )


// @desc create a New User
// @route Post /users
// @access Private
const createUser = asyncHandler ( async ( req, res ) => {


} )


// @desc update User
// @route PATCH /users
// @access Private
const updateUser = asyncHandler ( async ( req, res ) => {


} )

// @desc Delete User
// @route DELETE /users
// @access Private
const deleteUser = asyncHandler ( async ( req, res ) => {


} )

module.exports = {
    getAllUsers,
    createUser,
    updateUser,
    deleteUser,
}