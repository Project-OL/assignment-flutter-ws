const WebSocket = require("ws");
const { v4: uuidv4 } = require("uuid");
const validateEvent = require("../utils/eventValidator");

class SocketManager {
  constructor(server) {
    this.wss = new WebSocket.Server({ server });
    this.clients = new Map();

    this.initialize();
  }

  initialize() {
    this.wss.on("connection", (ws) => {
      const clientId = uuidv4();
      this.clients.set(clientId, ws);

      console.log(`Client connected: ${clientId}`);

      ws.on("message", (message) => {
        this.handleMessage(clientId, message);
      });

      ws.on("close", () => {
        console.log(`Client disconnected: ${clientId}`);
        this.clients.delete(clientId);
      });

      ws.on("error", (err) => {
        console.error(`Socket error (${clientId}):`, err.message);
      });
    });
  }

  handleMessage(clientId, message) {
    try {
      const data = JSON.parse(message);

      if (!validateEvent(data)) {
        console.warn("Invalid event received:", data);
        return;
      }

      const payload = {
        ...data,
        server_timestamp: Date.now(),
      };

      this.broadcast(payload);
    } catch (err) {
      console.error("Invalid JSON received");
    }
  }

  broadcast(data) {
    const message = JSON.stringify(data);

    this.clients.forEach((client) => {
      if (client.readyState === WebSocket.OPEN) {
        client.send(message);
      }
    });
  }
}

module.exports = SocketManager;
