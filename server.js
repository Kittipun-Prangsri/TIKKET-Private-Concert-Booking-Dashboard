const express = require('express');
const http = require('http');
const WebSocket = require('ws');
const path = require('path');
const BookingEngine = require('./booking-engine');

const app = express();
const PORT = process.env.PORT || 3002;

// Serve static frontend files
app.use(express.static(path.join(__dirname, 'public')));

// Create HTTP server
const server = http.createServer(app);

// Create WebSocket server
const wss = new WebSocket.Server({ server });

// Initialize Booking Engine
const engine = new BookingEngine();

// Broadcast a message to all connected clients
function broadcast(type, data) {
  const payload = JSON.stringify({ type, data });
  wss.clients.forEach(client => {
    if (client.readyState === WebSocket.OPEN) {
      client.send(payload);
    }
  });
}

// Attach Booking Engine event listeners to broadcast to the dashboard
engine.on('log', (logEntry) => {
  broadcast('log', logEntry);
});

engine.on('state', (state) => {
  broadcast('state', state);
});

engine.on('countdown', (countdownData) => {
  broadcast('countdown', countdownData);
});

engine.on('seat_map_update', (seatMap) => {
  broadcast('seat_map_update', seatMap);
});

engine.on('booking_success', (bookingDetails) => {
  broadcast('booking_success', bookingDetails);
});

// Handle WebSocket connections
wss.on('connection', (ws) => {
  console.log('Client connected to dashboard WS.');

  // Send initial state to newly connected client
  ws.send(JSON.stringify({
    type: 'init_state',
    data: engine.getCurrentState()
  }));

  // Listen for actions from the client
  ws.on('message', (message) => {
    try {
      const { action, payload } = JSON.parse(message);

      switch (action) {
        case 'start':
          engine.start(payload);
          break;
        case 'stop':
          engine.stop();
          break;
        case 'bypass_sale':
          engine.triggerSaleOpen();
          break;
        case 'reset':
          engine.stop();
          engine.seatMap = engine.generateSeatMap();
          engine.logs = [];
          engine.successCount = 0;
          engine.failedCount = 0;
          engine.status = 'idle';
          engine.addLog('System state reset.', 'SYSTEM');
          engine.emitState();
          broadcast('seat_map_update', engine.seatMap);
          break;
        default:
          console.warn('Unknown action received:', action);
      }
    } catch (err) {
      console.error('Error handling WS message:', err);
    }
  });

  ws.on('close', () => {
    console.log('Client disconnected from dashboard WS.');
  });
});

// Start Server
server.listen(PORT, () => {
  console.log(`=================================================`);
  console.log(`🎫 TIKKET Dashboard is running at http://localhost:${PORT}`);
  console.log(`WebSocket server initialized on port ${PORT}`);
  console.log(`=================================================`);
});
