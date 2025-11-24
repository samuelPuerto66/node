const http = require('http');

const server = http.createServer((req, res) => {
    res.statusCode = 200;
    res.setHeader('content-type', 'text/plain');
    res.write('hola a mi pagina');
    res.end("otro saludo mas");
    console.log('servidor funcinando');
    console.log(req)
});

const port = process.env.port || 3000;

server.listen(port, () => {
    console.log(`servidor corriendo ${port}`);
});