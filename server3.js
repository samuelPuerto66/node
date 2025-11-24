const http = require('http');

const server = http.createServer((req, res) => {

    if (req.url === '/PRIMERO'){

        res.statusCode = 200;
        res.setHeader('content-type', 'text/plain');
        res.end("primera paguina");

    } else if (req.url ==='/SEGUNDO'){

    
        res.setHeader('content-type', 'text/plain');
        res.end("segunda paguina");
     
    } else if (req.url ==='/TERCERO'){
        
        
        res.setHeader('content-type', 'text/plain');
        res.end("tercera paguina");

    } else if (req.url ==='/CUARTO'){
       
        res.setHeader('content-type', 'text/plain');
        res.end("cuarta paguina");

    }           
    
});

const port = 3000;

server.listen(port, () => {
    console.log(`servidor corriendo ${port}`);
});