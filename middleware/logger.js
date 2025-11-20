const { format } = require ( 'date-fns' )
const { v4 : uuid } = require ( 'uuid' )
const fs = require ( 'fs' )
const fsPromise = require ( 'fs' ).promises
const path = require ( 'path' )
const LogType = {
    debug : "debug",
    error : "error",
    verbose : "verbose",
    info : "info"
};

const logEvents = async ( message, logType ) => {
    const dateTime = `${ format ( new Date (), 'yyyy-MM-dd\tHH: mm: ss' ) }`;
    const logItem = `${ logType }\t${ dateTime }\t${ uuid () }\t${ message }\n`;
    const logFileName = `${ format ( new Date (), 'yyyy-MM-dd' ) }.log`;
    const fileNamePath = path.join ( __dirname, '..', 'logs' )
    try {
        if ( !fs.existsSync ( fileNamePath ) ) {
            await fsPromise.mkdir ( fileNamePath );
        }
        await fsPromise.appendFile ( path.join ( fileNamePath, logFileName ), logItem );
    } catch ( err ) {
        console.error ( err )
    }
}
const logger = ( req, res, next ) => {
    logEvents ( `${ req.method }\t${ req.url }\t${ req.headers.origin }`, LogType.debug );
    console.log ( `${ req.method }\t${ req.url } ` );
    next ();
}

module.exports = { logEvents, logger, LogType };