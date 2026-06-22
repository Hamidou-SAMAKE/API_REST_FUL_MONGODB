// Import module http pour créer server http
const http = require('http');
const app = require('./app');

// Function for normalize the port
const normalizePort = val => {
    const port = parseInt(val, 10);

    if (isNaN(port)) {
        return val;
    }
    if (port >= 0) {
        return port;
    }
    return false;
}

// add port to server
const port = normalizePort(process.env.PORT || '3000');
app.set('port', port);

// Function for manage listening error
const errorHandler = error => {
    if (error.syscall !== 'listen') {
        throw error;
    }

    const address = server.address();
    const bind = typeof address === 'string' ? 'pipe ' + address : 'port: ' + port;
    switch (error.code) {
        case 'EACCES':
            console.error(bind + ' requires elevated privileges.');
            process.exit(1);
            break;
        case 'EADDRINUSE':
            console.error(bind + ' is already in use.');
            process.exit(1);
            break;
        default:
            throw error;
    }
}

// create server with express module app
const server = http.createServer(app);

// add error managing function
server.on('error', errorHandler);

// add message for confirm server is in listening
server.on('listening', () => {
    const address = server.address();
    const bind = typeof address === 'string' ? 'pipe' + address : 'port ' + port;
    console.log('Listening on ' + bind);
});

// activate listening
server.listen(port);
