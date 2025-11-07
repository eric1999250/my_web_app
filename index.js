const http = require("http");

const server = http.createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "text/plain" });
  res.end("Hello Uwineza Eric! Your Node.js app is running 🎉");
});

server.listen(3000, () => {
  console.log("Server is running at http://localhost:3000");
});
