const http = require('http');
const fs = require('fs');
const path = 'C:\\Users\\11134\\Documents\\提示词软件\\.brainstorm\\layout-option-a.html';
http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
  fs.createReadStream(path).pipe(res);
}).listen(55095, () => {
  const fs2 = require('fs');
  fs2.writeFileSync('C:\\Users\\11134\\Documents\\提示词软件\\.brainstorm\\port.txt', '55095');
  console.log('Server running on port 55095');
});