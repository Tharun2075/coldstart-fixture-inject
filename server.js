// Plain HTTP server, no dependencies.
const http = require("node:http");
const port = Number(process.env.PORT) || 3000;
http.createServer((req, res) => {
  res.writeHead(200, { "content-type": "text/plain; charset=utf-8" });
  res.end("hello from coldstart-fixture-inject\n");
}).listen(port, () => console.log(`listening on http://localhost:${port}/`));
