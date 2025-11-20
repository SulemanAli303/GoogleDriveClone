require ( "dotenv" ).config ()
const express = require ( 'express' )
const app = express ()
const path = require ( 'path' )
const errorHandler = require ( './middleware/errorHandler' )
const { logger, logEvents, LogType } = require ( './middleware/logger' );
const cookieParser = require ( 'cookie-parser' )
const cors = require ( "cors" )
const corsOptions = require ( './config/corsOptions' )
const connectDB = require ( './config/dbConn' );
const mongoose = require ( 'mongoose' );


const port = process.env.PORT || 3000

connectDB ()

app.use ( logger )
app.use ( cors ( corsOptions ) )
app.use ( express.json () )
app.use ( cookieParser () )
app.use ( '/', express.static ( './public' ) )
app.use ( '/', require ( './routes/root' ) )
app.use ( '/users', require ( './routes/userRoutes' ) )


app.all ( /.*/, ( req, res ) => {
    res.status ( 404 );
    if ( req.accepts ( 'html' ) ) {
        res.sendFile ( path.join ( __dirname, 'views', '404.html' ) );
    } else if ( req.accepts ( 'json' ) ) {
        res.json ( { message : '404 Not Found' } );
    } else {
        res.type ( 'text' ).send ( '404 Not Found' );
    }
} );

app.use ( errorHandler )
mongoose.connection.once ( 'open', () => {
    console.log ( 'MongoDB Connected successfully.' );
    app.listen ( port, () => {
        console.log ( `Server started on port: ${ port }` )
    } )
} )
mongoose.connection.once ( 'error', err => {
    console.log ( err );
    logEvents ( `${ err.no }\t${ err.code }\t${ err.syscall }\t${ err.hostname }`, LogType.error )
} )