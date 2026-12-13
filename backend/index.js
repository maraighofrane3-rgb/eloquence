// backend/index.js
const http = require('http');

const PORT = process.env.PORT || 3000;

const server = http.createServer((req, res) => {
  res.statusCode = 200;
  res.setHeader('Content-Type', 'application/json');
  res.end(JSON.stringify({ 
    status: 'Eloquence Backend Stub - Running', 
    uptime: process.uptime() 
  }));
});

server.listen(PORT, '0.0.0.0', () => {
  console.log(`Eloquence Backend Stub listening on http://0.0.0.0:${PORT}`);
});