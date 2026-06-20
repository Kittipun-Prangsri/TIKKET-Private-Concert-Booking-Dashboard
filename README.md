# 🎫 TIKKET v1.0 - Private Concert Booking Dashboard

A premium, private real-time monitoring dashboard and simulation suite designed for concert ticket queueing and booking automation. Built using **Node.js**, **Express**, **WebSockets (ws)**, and custom **Vanilla CSS** glassmorphism styling.

## 🚀 Key Features

- **Cyberpunk Dark-Theme Dashboard**: High-fidelity UI with glassmorphism panels, subtle gradients, and glowing status displays.
- **Concurrent Multi-Threading**: Simulates multiple concurrent booking sessions ("threads") running in parallel.
- **Live Queue Monitoring**: Visualizes active queue progress bars, estimated wait times, and thread latency metrics in real-time.
- **Visual Seat Allocation Map**: An interactive 10x15 grid displaying concert hall seat availability and booking operations (selecting, locking, booked, or taken).
- **Console Event Streaming**: Transparent, color-coded terminal log directly displaying step-by-step actions, zone transitions, and error logs.
- **Receipt Generator Modal**: Automatically triggers a native browser `<dialog>` modal showing the successful purchase code, seat allocations, price breakdown, and secure barcode receipt.
- **Turbo Mode**: Accelerates queue speeds and transaction ticks for immediate testing and demonstration.
- **Modular & Customizable**: Simple architecture built to be easily extended with web automation tools like Puppeteer or direct API hooks.

---

## 📁 Directory Structure

```text
/Tikket-v1.0/
├── package.json          # Node project metadata and dependencies (express, ws, dotenv)
├── server.js             # Express web server & WebSocket router
├── booking-engine.js     # Simulation engine & seat allocation state manager
├── README.md             # Project instruction manual
└── public/               # Frontend Client Files
    ├── index.html        # Dashboard layout, modals, and metric components
    ├── style.css         # Neon cyber glassmorphism design stylesheet
    └── app.js            # Controller script handling WS transactions and rendering
```

---

## 🛠️ Quick Start

### 1. Requirements
Ensure you have **Node.js** (v18+) and **NPM** installed.

### 2. Launch the Application
Start the Node.js server using:
```bash
npm run dev
```

### 3. Open the Dashboard
Navigate to your web browser and open:
```text
http://localhost:3002
```

---

## ⚙️ Configuration & Flow Guide

1. **Countdown Simulation**: 
   - By default, the **Sale Date & Time** input is auto-prefilled to **1 minute in the future** on load.
   - Click **Launch Booking Engine** to start the countdown.
   - To force the sale to open immediately without waiting, click **Bypass Countdown**.
2. **Active Actions**:
   - You can interrupt active threads at any time using **Shutdown Engines**.
   - Use **Reset State** to clean all metrics, active sessions, and terminal logs back to defaults.
3. **Real-life Site Extension**:
   - The modular class `BookingEngine` in `booking-engine.js` runs session ticks inside the `updateEngineTick()` method.
   - For real-life automation, replace the simulated queue/seat/payment logic inside `booking-engine.js` with Puppeteer/Playwright headless browser instances or direct API payloads to your target vendor.

---

## 🎨 Aesthetic Guidelines Implemented
- **Harmony Color Scheme**: Deep violet/space backdrop with vibrant neons (Purple, Cyan, Green).
- **Responsive Layout**: Designed for desktop viewport splits, adapting to vertical stacking on mobile.
- **Micro-Animations**: Heartbeat animation on network indicators, bouncing animation on confirmed seat allocations, and smooth progress tracking.

