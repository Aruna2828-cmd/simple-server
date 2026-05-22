const http = require('http');
const url = require('url');
const server = http.createServer((req, res) => {
    const parsedUrl = url.parse(req.url, true);
    const path = parsedUrl.pathname;
    const a = Number(parsedUrl.query.a);
    const b = Number(parsedUrl.query.b);
    if (path === '/add') {
        const result = a + b;
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({
            result: result
        }));
    }
    else if (path === '/multiply') {
        const result = a * b;
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({
            result: result
        }));
    }
    else if (path === '/subtract') {
        const result = a - b;
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({
            result: result
        }));
    }
    else if (path === '/divide') {
        const result = a / b;
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({
            result: result
        }));
    }
    else {
        res.writeHead(404, { 'Content-Type': 'text/html' });
        res.end('<h1>404 Page Not Found</h1>');
    }
});
server.listen(3000, () => {
    console.log('Server running on port 3000');
});
