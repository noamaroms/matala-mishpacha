const http = require('http');
const fs = require('fs');
const path = require('path');
const dir = __dirname;
const types = {'.html':'text/html','.json':'application/json'};
http.createServer((req, res) => {
  const file = req.url === '/manifest.json' ? 'manifest.json' : 'index.html';
  const ext = path.extname(file);
  res.writeHead(200, {'Content-Type':(types[ext]||'text/html')+'; charset=utf-8'});
  fs.createReadStream(path.join(dir, file)).pipe(res);
}).listen(3456, () => console.log('http://localhost:3456'));
