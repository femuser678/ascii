const http = require("http");

const ascii = `
 /\\_/\\
( o.o )
 > ^ <
`;

http.createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "text/plain" });
  res.end(ascii);
}).listen(process.env.PORT || 3000);