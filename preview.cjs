const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const types = {html:'text/html', css:'text/css', js:'text/javascript', svg:'image/svg+xml', mp4:'video/mp4',
  jpg:'image/jpeg', jpeg:'image/jpeg', webp:'image/webp', png:'image/png', pdf:'application/pdf'};
http.createServer((req, res) => {
  const url = req.url.split('?')[0];
  const file = url.endsWith('/') ? url + 'index.html' : url;
  const type = types[path.extname(file).slice(1)];
  if (!/^\/(?:[a-z0-9_-]+\/)*[a-z0-9_-]+\.[a-z]+$/.test(file) || !type) {
    res.writeHead(404).end();
    return;
  }
  fs.readFile(path.join(__dirname, file), (err, data) => {
    if (err) return res.writeHead(404).end();
    res.writeHead(200, {'Content-Type': type}).end(data);
  });
}).listen(8080, '127.0.0.1', () => console.log('http://127.0.0.1:8080/'));
