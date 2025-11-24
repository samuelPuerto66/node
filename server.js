const http = require('http');

const server = http.createServer((req, res) => {
    res.end("hola mundo servidor");
});

const port = 3000;

server.listen(port, () => {
    console.log(`servidor corriendo ${port}`);
});
