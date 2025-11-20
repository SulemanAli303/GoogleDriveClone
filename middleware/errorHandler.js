const { logEvents, LogType } = require ( './logger' );
const errorHandler = ( err, req, res, next ) => {
    logEvents ( `${ err.name }\t${ err.message }\t${ req.method }\t${ req.url }\t${ req.headers.origin }`, LogType.error );
    console.log ( error.stack );
    const status = res.statusCodes ? res.statusCodes : 500;
    res.status ( status );
    res.json ( { message : err.message, stack : err.stack } );
}

module.exports = errorHandler;