const http = require('http');
const server = http.createServer((req, res) => {
    if (req.url === '/user') {
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({
            name: "Arun",
            role: "Student"
        }));
    }
    else if (req.url === '/age') {
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({
            age: 20
        }));
    }
    else if (req.url === '/city') {
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({
            city: "Hyderabad"
        }));
    }
    else if (req.url === '/skills') {
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({
            skills: ["Node.js", "JavaScript"]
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