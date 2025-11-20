const mongoose = require ( 'mongoose' );
const AutoIncrement = require ( 'mongoose-sequence' ) ( mongoose );
const filesSchema = new mongoose.Schema ( {
    owner : { type : mongoose.Schema.Types.ObjectId, required : true, ref : "User" },
    parent : { type : mongoose.Schema.Types.ObjectId, required : false, ref : "Files" },
    title : { type : String, required : true },
    name : { type : String, required : true },
    type : { type : String, required : true },
    extension : { type : String, required : true },
    
}, { timestamps : true } )

module.exports = mongoose.model ( "Files", filesSchema );