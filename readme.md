# Live Event WebSocket Server

This server handles:
- gift_event
- entry_event

## Event Formats

### Gift Event
{
  "type": "gift_event",
  "user_id": "u1",
  "username": "John",
  "gift_id": 1
}

### Entry Event
{
  "type": "entry_event",
  "user_id": "u2",
  "username": "Arjun",
  "entry_type": "normal" // or "premium"
}

## Run Locally

npm install
npm start

Server runs on:
ws://localhost:8080

## Deploy

Deploy to Render or Railway as a Web Service.
Start command:
node server.js
