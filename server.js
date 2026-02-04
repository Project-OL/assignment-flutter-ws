const http = require("http");
const SocketManager = require("./services/socketManager");
const { PORT } = require("./config/serverConfig");

const server = http.createServer((req, res) => {
  res.writeHead(200);
  res.end("WebSocket Server Running");
});

new SocketManager(server);

server.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
