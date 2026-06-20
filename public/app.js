// --- Internationalization (i18n) ---
const translations = {
  en: {
    "header-subtitle": "Concert Ticket Booking Assistant & Monitor",
    "status-disconnected": "Disconnected",
    "status-connected": "Connected",
    "status-connecting": "Connecting...",
    "status-error": "Connection Error",
    "status-idle": "SYSTEM IDLE",
    "status-waiting": "SYSTEM COUNTDOWN",
    "status-active": "SYSTEM ACTIVE",
    "status-completed": "SYSTEM COMPLETED",
    "status-stopped": "SYSTEM HALTED",
    "metric-success-rate": "Success Rate",
    "metric-active-threads": "Active Threads",
    "metric-active-desc": "Concurrent booking instances",
    "metric-countdown": "Sale Countdown",
    "metric-countdown-desc": "Pending launcher start",
    "metric-latency": "Average Latency",
    "metric-latency-desc": "Web transaction response speed",
    "config-title": "Engine Configuration",
    "label-concert-name": "Concert Name",
    "label-vendor": "Ticket Vendor",
    "label-target-url": "Booking Event URL",
    "label-sale-time": "Sale Date & Time",
    "label-payment": "Payment Method",
    "label-zones": "Priority Zones (comma separated)",
    "label-price": "Price (THB)",
    "label-quantity": "Quantity",
    "label-threads": "Threads",
    "turbo-title": "Turbo Mode",
    "turbo-desc": "Accelerate queue simulation and request interval",
    "btn-launch": "LAUNCH BOOKING ENGINE",
    "btn-bypass": "BYPASS COUNTDOWN",
    "btn-stop": "SHUTDOWN ENGINES",
    "btn-reset": "RESET STATE",
    "seatmap-title": "Live Concert Hall Allocation",
    "seatmap-subtitle": "Zone Selection Activity",
    "seatmap-stage": "STAGE",
    "legend-available": "Available",
    "legend-reserving": "Thread Reserving",
    "legend-confirmed": "Confirmed (Me)",
    "legend-taken": "Filled / Sold Out",
    "threads-title": "Active Booking Sessions",
    "threads-empty": "No active sessions. Configure and launch the booking engine to begin.",
    "logs-title": "Real-Time Event Logs",
    "logs-clear": "Clear Logs",
    "modal-success-title": "BOOKING SUCCESSFUL",
    "receipt-booking-code": "Booking Code",
    "receipt-source": "Thread Source",
    "receipt-allocation": "Allocation",
    "receipt-price": "Price Paid",
    "receipt-time": "Confirmation Time",
    "modal-close": "Acknowledge & Continue",
    "confirm-reset": "Are you sure you want to reset system state and logs?",
    "countdown-active-desc": "Queuing & buying process underway",
    "countdown-completed-desc": "All threads terminated",
    "countdown-stopped-desc": "Interrupted by admin command",
    "sale-scheduled-desc": "Sale scheduled to open shortly",
    "wait-threads": "No active sessions. Configure and launch the booking engine to begin.",
    "diag-confirmed-label": "Zone {zone} - Seats: {seats}",
    "diag-price-label": "{price} THB"
  },
  th: {
    "header-subtitle": "ผู้ช่วยและระบบตรวจสอบการกดบัตรคอนเสิร์ตส่วนตัว",
    "status-disconnected": "ขาดการเชื่อมต่อ",
    "status-connected": "เชื่อมต่อแล้ว",
    "status-connecting": "กำลังเชื่อมต่อ...",
    "status-error": "การเชื่อมต่อขัดข้อง",
    "status-idle": "ระบบสแตนด์บาย",
    "status-waiting": "ระบบนับถอยหลัง",
    "status-active": "ระบบกำลังทำงาน",
    "status-completed": "ระบบเสร็จสิ้นการทำงาน",
    "status-stopped": "ระบบหยุดทำงาน",
    "metric-success-rate": "อัตราความสำเร็จ",
    "metric-active-threads": "คิวที่กำลังทำงาน",
    "metric-active-desc": "จำนวนเซสชันที่เชื่อมต่อจองบัตร",
    "metric-countdown": "นับถอยหลังเปิดขาย",
    "metric-countdown-desc": "รอการเปิดใช้งานเครื่องมือ",
    "metric-latency": "ความหน่วงเฉลี่ย",
    "metric-latency-desc": "ความเร็วในการตอบสนองเว็บไซค์",
    "config-title": "ข้อมูลตั้งค่าการกดบัตร",
    "label-concert-name": "ชื่อคอนเสิร์ต",
    "label-vendor": "เว็บไซต์จำหน่ายบัตร",
    "label-target-url": "ลิงก์หน้าสำหรับกดบัตร",
    "label-sale-time": "วันเวลาจำหน่ายอย่างเป็นทางการ",
    "label-payment": "วิธีการชำระเงิน",
    "label-zones": "โซนที่ต้องการ (คั่นด้วยจุลภาค)",
    "label-price": "ราคาตั๋วเป้าหมาย (บาท)",
    "label-quantity": "จำนวนตั๋ว",
    "label-threads": "จำนวนเบราว์เซอร์ (คิว)",
    "turbo-title": "โหมดเร่งความเร็ว (Turbo)",
    "turbo-desc": "เพิ่มความถี่ในการร้องขอและข้ามหน้าคิวเร็วยิ่งขึ้น",
    "btn-launch": "เริ่มระบบกดบัตร",
    "btn-bypass": "ข้ามการนับถอยหลัง",
    "btn-stop": "สั่งหยุดรันระบบ",
    "btn-reset": "รีเซ็ตสถานะทั้งหมด",
    "seatmap-title": "สถานะที่นั่งในฮอลล์",
    "seatmap-subtitle": "แสดงตำแหน่งการแย่งชิงบัตรแบบสดๆ",
    "seatmap-stage": "เวที",
    "legend-available": "ว่างสำหรับการจอง",
    "legend-reserving": "กำลังดำเนินการจอง",
    "legend-confirmed": "จองสำเร็จ (ของเรา)",
    "legend-taken": "ที่นั่งของผู้อื่น / เต็ม",
    "threads-title": "รายการเซสชันการจองบัตร",
    "threads-empty": "ยังไม่มีการรันเซสชัน ตั้งค่าข้อมูลด้านซ้ายแล้วกดเริ่มทำงาน",
    "logs-title": "บันทึกข้อมูลการทำงาน (Logs)",
    "logs-clear": "ล้างบันทึก",
    "modal-success-title": "กดบัตรสำเร็จแล้ว!",
    "receipt-booking-code": "รหัสการจอง",
    "receipt-source": "คิวที่ทำรายการ",
    "receipt-allocation": "โซนและหมายเลขที่นั่ง",
    "receipt-price": "ยอดชำระสุทธิ",
    "receipt-time": "เวลายืนยันสำเร็จ",
    "modal-close": "รับทราบและปิดหน้าจอ",
    "confirm-reset": "คุณแน่ใจหรือไม่ว่าต้องการรีเซ็ตสถานะระบบและบันทึกประวัติทั้งหมด?",
    "countdown-active-desc": "กำลังเริ่มคิวและจองบัตรบนหน้าเว็บ",
    "countdown-completed-desc": "ทุกเซสชันทำงานเสร็จสิ้นทั้งหมดแล้ว",
    "countdown-stopped-desc": "ถูกยกเลิกการทำงานโดยผู้ดูแลระบบ",
    "sale-scheduled-desc": "ระบบเปิดจองจะเปิดในไม่ช้า",
    "wait-threads": "ยังไม่มีเซสชันจองบัตรใดๆ รันอยู่",
    "diag-confirmed-label": "โซน {zone} - ที่นั่ง: {seats}",
    "diag-price-label": "{price} บาท"
  }
};

const stepTranslations = {
  en: {
    'Queue-It Bypass': 'Queue-It Bypass',
    'Seat Selection': 'Seat Selection',
    'Checkout & Payment': 'Checkout & Payment',
    'Success': 'Success',
    'Failed': 'Failed',
    'Payment Failed': 'Payment Failed',
    'Stopped': 'Stopped'
  },
  th: {
    'Queue-It Bypass': 'บายพาสคิว',
    'Seat Selection': 'เลือกที่นั่ง',
    'Checkout & Payment': 'ชำระเงิน',
    'Success': 'สำเร็จ 🎉',
    'Failed': 'ล้มเหลว ❌',
    'Payment Failed': 'ชำระเงินล้มเหลว',
    'Stopped': 'ถูกหยุดทำงาน'
  }
};

let currentLang = localStorage.getItem('lang') || 'en';
let currentTheme = localStorage.getItem('theme') || 'dark';
let activeEngineState = null; // Cache server state for dynamic translation

// --- WebSockets Configuration ---
const protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
const wsUrl = `${protocol}//${window.location.host}`;
let socket = null;

// --- DOM Elements ---
const wsStatusDot = document.getElementById('ws-status-dot');
const wsStatusText = document.getElementById('ws-status-text');
const globalStatusBadge = document.getElementById('global-status');

// Metrics
const valSuccessRate = document.getElementById('val-success-rate');
const valActiveThreads = document.getElementById('val-active-threads');
const valCountdown = document.getElementById('val-countdown');
const valCountdownDesc = document.getElementById('val-countdown-desc');
const valLatency = document.getElementById('val-latency');
const successRing = document.getElementById('success-ring');
const successSummary = document.getElementById('success-summary');

// Config Form & Controls
const configForm = document.getElementById('config-form');
const eventNameInput = document.getElementById('event-name');
const vendorSelect = document.getElementById('vendor');
const targetUrlInput = document.getElementById('target-url');
const saleTimeInput = document.getElementById('sale-time');
const paymentSelect = document.getElementById('payment-method');
const zonesInput = document.getElementById('zones');
const ticketPriceInput = document.getElementById('ticket-price');
const ticketCountInput = document.getElementById('ticket-count');
const threadsInput = document.getElementById('threads');
const turboCheckbox = document.getElementById('turbo-mode');

// Buttons
const btnStart = document.getElementById('btn-start');
const btnBypass = document.getElementById('btn-bypass');
const btnStop = document.getElementById('btn-stop');
const btnReset = document.getElementById('btn-reset');
const btnClearLogs = document.getElementById('btn-clear-logs');
const btnTheme = document.getElementById('btn-theme');
const btnLangEn = document.getElementById('btn-lang-en');
const btnLangTh = document.getElementById('btn-lang-th');

// Containers
const seatGridContainer = document.getElementById('seat-grid-container');
const threadsContainer = document.getElementById('threads-container');
const consoleLogsContainer = document.getElementById('console-logs-container');

// Dialog (Modal)
const successDialog = document.getElementById('booking-success-dialog');
const diagEventName = document.getElementById('diag-event-name');
const diagBookingCode = document.getElementById('diag-booking-code');
const diagThreadId = document.getElementById('diag-thread-id');
const diagAllocation = document.getElementById('diag-allocation');
const diagPrice = document.getElementById('diag-price');
const diagTime = document.getElementById('diag-time');
const btnCloseDialog = document.getElementById('btn-close-dialog');

// --- Initialization ---
document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initLanguage();
  prefillDefaultSaleTime();
  connectWebSocket();
  setupEventListeners();
});

// --- Theme Controller ---
function initTheme() {
  document.documentElement.setAttribute('data-theme', currentTheme);
}

function toggleTheme() {
  currentTheme = currentTheme === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', currentTheme);
  localStorage.setItem('theme', currentTheme);
}

// --- Language/Translation Controller ---
function initLanguage() {
  setLanguage(currentLang);
}

function setLanguage(lang) {
  currentLang = lang;
  localStorage.setItem('lang', lang);

  // Toggle active button UI
  if (lang === 'en') {
    btnLangEn.classList.add('active');
    btnLangTh.classList.remove('active');
  } else {
    btnLangTh.classList.add('active');
    btnLangEn.classList.remove('active');
  }

  // Update DOM static texts
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (translations[lang][key]) {
      el.innerText = translations[lang][key];
    }
  });

  // Re-translate dynamic text if server state is available
  if (activeEngineState) {
    updateDynamicTranslations(activeEngineState);
  }
}

// Translate state tags and labels that change dynamically based on server status
function updateDynamicTranslations(data) {
  // Global status badge text
  const statusKey = `status-${data.status}`;
  globalStatusBadge.innerText = translations[currentLang][statusKey] || `SYSTEM ${data.status.toUpperCase()}`;

  // Metrics descriptions
  const success = data.successCount;
  const total = data.successCount + data.failedCount;
  if (total === 0) {
    successSummary.innerText = currentLang === 'en' 
      ? '0 out of 0 threads successful' 
      : 'สำเร็จ 0 จากการทำงานทั้งหมด 0 คิว';
  } else {
    successSummary.innerText = currentLang === 'en'
      ? `${success} out of ${total} threads successful`
      : `สำเร็จ ${success} จากคิวทั้งหมด ${total} คิว`;
  }

  // Countdown descriptor translations
  if (data.status === 'active') {
    valCountdownDesc.innerText = translations[currentLang]['countdown-active-desc'];
  } else if (data.status === 'completed') {
    valCountdownDesc.innerText = translations[currentLang]['countdown-completed-desc'];
  } else if (data.status === 'stopped') {
    valCountdownDesc.innerText = translations[currentLang]['countdown-stopped-desc'];
  }

  // Re-render threads list to reflect step translations
  renderThreads(data.sessions);
}

// Prefill sale time to exactly 1 minute into the future to make testing the countdown easy and intuitive
function prefillDefaultSaleTime() {
  const defaultTime = new Date(Date.now() + 60 * 1000);
  const year = defaultTime.getFullYear();
  const month = String(defaultTime.getMonth() + 1).padStart(2, '0');
  const day = String(defaultTime.getDate()).padStart(2, '0');
  const hours = String(defaultTime.getHours()).padStart(2, '0');
  const minutes = String(defaultTime.getMinutes()).padStart(2, '0');
  
  saleTimeInput.value = `${year}-${month}-${day}T${hours}:${minutes}`;
}

// --- WebSocket Connection ---
function connectWebSocket() {
  wsStatusText.setAttribute('data-i18n', 'status-connecting');
  wsStatusText.innerText = translations[currentLang]['status-connecting'];
  wsStatusDot.className = 'indicator-dot';

  socket = new WebSocket(wsUrl);

  socket.onopen = () => {
    wsStatusText.setAttribute('data-i18n', 'status-connected');
    wsStatusText.innerText = translations[currentLang]['status-connected'];
    wsStatusDot.classList.add('connected');
    console.log('WS Connection established.');
  };

  socket.onclose = () => {
    wsStatusText.setAttribute('data-i18n', 'status-disconnected');
    wsStatusText.innerText = translations[currentLang]['status-disconnected'];
    wsStatusDot.className = 'indicator-dot';
    // Auto reconnect in 5 seconds
    setTimeout(connectWebSocket, 5000);
  };

  socket.onerror = (err) => {
    console.error('WS Error:', err);
    wsStatusText.setAttribute('data-i18n', 'status-error');
    wsStatusText.innerText = translations[currentLang]['status-error'];
  };

  socket.onmessage = (event) => {
    try {
      const { type, data } = JSON.parse(event.data);
      handleSocketMessage(type, data);
    } catch (err) {
      console.error('Error processing socket message:', err);
    }
  };
}

// --- Socket Message Router ---
function handleSocketMessage(type, data) {
  switch (type) {
    case 'init_state':
      handleInitState(data);
      break;
    case 'state':
      handleStateUpdate(data);
      break;
    case 'countdown':
      handleCountdownUpdate(data);
      break;
    case 'seat_map_update':
      renderSeatMap(data);
      break;
    case 'booking_success':
      showSuccessModal(data);
      break;
    case 'log':
      appendLog(data);
      break;
    default:
      console.log('Unhandled message type:', type);
  }
}

// --- Event Handlers ---
function setupEventListeners() {
  // Theme & Language Controls
  btnTheme.addEventListener('click', toggleTheme);
  btnLangEn.addEventListener('click', () => setLanguage('en'));
  btnLangTh.addEventListener('click', () => setLanguage('th'));

  configForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const zones = zonesInput.value
      .split(',')
      .map(z => z.trim())
      .filter(z => z.length > 0);

    const payload = {
      eventName: eventNameInput.value,
      vendor: vendorSelect.value,
      targetUrl: targetUrlInput.value,
      saleTime: saleTimeInput.value,
      paymentMethod: paymentSelect.value,
      zones,
      ticketPrice: parseInt(ticketPriceInput.value) || 3500,
      ticketCount: parseInt(ticketCountInput.value) || 1,
      threads: parseInt(threadsInput.value) || 1,
      turboMode: turboCheckbox.checked
    };

    sendAction('start', payload);
  });

  btnStop.addEventListener('click', () => {
    sendAction('stop');
  });

  btnBypass.addEventListener('click', () => {
    sendAction('bypass_sale');
  });

  btnReset.addEventListener('click', () => {
    const confirmationMsg = translations[currentLang]['confirm-reset'];
    if (confirm(confirmationMsg)) {
      sendAction('reset');
      consoleLogsContainer.innerHTML = '';
      valCountdown.innerText = '00:00:00';
      valCountdownDesc.setAttribute('data-i18n', 'metric-countdown-desc');
      valCountdownDesc.innerText = translations[currentLang]['metric-countdown-desc'];
      updateSuccessRing(0, 0);
    }
  });

  btnClearLogs.addEventListener('click', () => {
    consoleLogsContainer.innerHTML = '';
  });

  btnCloseDialog.addEventListener('click', () => {
    successDialog.close();
  });
}

function sendAction(action, payload = null) {
  if (socket && socket.readyState === WebSocket.OPEN) {
    socket.send(JSON.stringify({ action, payload }));
  } else {
    alert(currentLang === 'en' ? 'Server disconnected. Please refresh the page.' : 'เซิร์ฟเวอร์ขาดการเชื่อมต่อ กรุณารีเฟรชหน้าจออีกครั้ง');
  }
}

// --- UI Updates ---

function handleInitState(data) {
  // Restore form details if config exists
  if (data.config) {
    eventNameInput.value = data.config.eventName;
    vendorSelect.value = data.config.vendor;
    targetUrlInput.value = data.config.targetUrl;
    saleTimeInput.value = data.config.saleTime;
    paymentSelect.value = data.config.paymentMethod;
    zonesInput.value = data.config.zones.join(', ');
    ticketPriceInput.value = data.config.ticketPrice;
    ticketCountInput.value = data.config.ticketCount;
    threadsInput.value = data.config.threads;
    turboCheckbox.checked = data.config.turboMode;
  }

  // Populate logs
  consoleLogsContainer.innerHTML = '';
  if (data.logs) {
    data.logs.forEach(appendLog);
  }

  // Render Seat Map
  if (data.seatMap) {
    renderSeatMap(data.seatMap);
  }

  // Update State UI
  handleStateUpdate(data);
}

function handleStateUpdate(data) {
  activeEngineState = data; // Cache globally to allow translation switching

  // Update badges
  globalStatusBadge.innerText = translations[currentLang][`status-${data.status}`] || `SYSTEM ${data.status.toUpperCase()}`;
  globalStatusBadge.className = `system-status-badge badge-${data.status}`;

  // Update Form inputs editable status
  const running = data.status === 'active' || data.status === 'waiting_sale';
  Array.from(configForm.elements).forEach(elem => {
    if (elem.id !== 'btn-stop' && elem.id !== 'btn-bypass' && elem.id !== 'btn-reset') {
      elem.disabled = running;
    }
  });

  // Toggle active actions
  btnStart.disabled = running;
  btnStop.disabled = !running;
  btnBypass.disabled = data.status !== 'waiting_sale';

  // Stats
  const activeCount = data.sessions.filter(s => s.status !== 'success' && s.status !== 'failed' && s.status !== 'stopped').length;
  valActiveThreads.innerText = `${activeCount} / ${data.totalSessions}`;

  // Latency calculation
  const runSessions = data.sessions.filter(s => s.status !== 'stopped');
  if (runSessions.length > 0) {
    const avgLat = Math.round(runSessions.reduce((acc, curr) => acc + curr.latency, 0) / runSessions.length);
    valLatency.innerText = `${avgLat} ms`;
  } else {
    valLatency.innerText = '-- ms';
  }

  // Countdown badge context update
  if (data.status === 'active') {
    valCountdown.innerText = 'ACTIVE';
    valCountdownDesc.innerText = translations[currentLang]['countdown-active-desc'];
  } else if (data.status === 'completed') {
    valCountdown.innerText = 'FINISHED';
    valCountdownDesc.innerText = translations[currentLang]['countdown-completed-desc'];
  } else if (data.status === 'stopped') {
    valCountdown.innerText = 'HALTED';
    valCountdownDesc.innerText = translations[currentLang]['countdown-stopped-desc'];
  }

  // Success rate circle calculation
  updateSuccessRing(data.successCount, data.successCount + data.failedCount);

  // Render sessions list
  renderThreads(data.sessions);
}

function handleCountdownUpdate(data) {
  valCountdown.innerText = data.countdown;
  valCountdownDesc.innerText = translations[currentLang]['sale-scheduled-desc'];
}

function updateSuccessRing(success, total) {
  if (total === 0) {
    valSuccessRate.innerText = '0%';
    successRing.style.strokeDashoffset = '150.79';
    successSummary.innerText = currentLang === 'en' 
      ? '0 out of 0 threads successful' 
      : 'สำเร็จ 0 จากคิวทั้งหมด 0 คิว';
    return;
  }

  const rate = Math.round((success / total) * 100);
  valSuccessRate.innerText = `${rate}%`;

  const maxOffset = 150.79;
  const offset = maxOffset - (rate / 100) * maxOffset;
  successRing.style.strokeDashoffset = offset;
  
  successSummary.innerText = currentLang === 'en'
    ? `${success} out of ${total} threads successful`
    : `สำเร็จ ${success} จากคิวทั้งหมด ${total} คิว`;
}

// --- Render Functions ---

function renderSeatMap(seatMap) {
  seatGridContainer.innerHTML = '';
  
  Object.keys(seatMap).forEach(row => {
    seatMap[row].forEach(seat => {
      const seatDiv = document.createElement('div');
      seatDiv.className = `seat seat-${seat.status}`;
      seatDiv.innerText = seat.id;
      seatDiv.setAttribute('title', `Seat ${seat.id} is ${seat.status}`);
      seatGridContainer.appendChild(seatDiv);
    });
  });
}

function renderThreads(sessions) {
  if (sessions.length === 0) {
    threadsContainer.innerHTML = `<div class="no-threads-msg">${translations[currentLang]['threads-empty']}</div>`;
    return;
  }

  threadsContainer.innerHTML = '';

  sessions.forEach(session => {
    const row = document.createElement('div');
    row.className = 'thread-row';

    // Status classes
    let statusClass = `tag-${session.status}`;
    let detailVal = 'N/A';
    
    // Translate the step key
    const translatedStep = stepTranslations[currentLang][session.step] || session.step;

    if (session.status === 'queued') {
      detailVal = currentLang === 'en' 
        ? `Queue: #${session.queuePosition.toLocaleString()}`
        : `คิวที่: #${session.queuePosition.toLocaleString()}`;
    } else if (session.status === 'selecting') {
      detailVal = currentLang === 'en'
        ? `Zone ${session.currentZone || '--'}`
        : `โซน ${session.currentZone || '--'}`;
    } else if (session.status === 'paying') {
      detailVal = currentLang === 'en'
        ? `Seats: ${session.selectedSeats.join(', ') || '--'}`
        : `ที่นั่ง: ${session.selectedSeats.join(', ') || '--'}`;
    } else if (session.status === 'success') {
      detailVal = currentLang === 'en'
        ? `Confirmed: ${session.selectedSeats.join(', ')}`
        : `ยืนยัน: ${session.selectedSeats.join(', ')}`;
    } else if (session.status === 'failed') {
      detailVal = translatedStep || 'Error';
    }

    row.innerHTML = `
      <div class="thread-meta">
        <span class="thread-name">Thread #${session.id}</span>
        <span class="thread-latency">ping: ${session.latency}ms</span>
      </div>
      <div class="thread-progress-wrapper">
        <div class="thread-progress-info">
          <span class="thread-step">${translatedStep}</span>
          <span class="thread-pct">${session.progress}%</span>
        </div>
        <div class="progress-bar-container">
          <div class="progress-bar-fill" style="width: ${session.progress}%"></div>
        </div>
      </div>
      <div class="thread-details">
        <span class="thread-details-label">${currentLang === 'en' ? 'Session Target' : 'เป้าหมายคิว'}</span>
        <span class="thread-details-val">${detailVal}</span>
      </div>
      <div class="thread-status-col">
        <span class="thread-status-tag ${statusClass}">${session.status}</span>
      </div>
    `;
    
    threadsContainer.appendChild(row);
  });
}

function appendLog(logEntry) {
  const line = document.createElement('div');
  line.className = 'log-line';
  
  // Highlight logs based on content
  if (logEntry.message.includes('SUCCESS') || logEntry.message.includes('confirmed')) {
    line.classList.add('success-log');
  } else if (logEntry.message.toLowerCase().includes('error') || logEntry.message.toLowerCase().includes('failed')) {
    line.classList.add('error-log');
  } else if (logEntry.message.includes('Queue update') || logEntry.message.includes('Selecting')) {
    line.classList.add('warning-log');
  }

  const threadIdClean = logEntry.sessionId.replace('#', '').replace(' ', '-').toLowerCase();
  
  line.innerHTML = `
    <span class="log-time">[${logEntry.timestamp}]</span>
    <span class="log-source source-${threadIdClean}">${logEntry.sessionId}</span>
    <span class="log-text">${logEntry.message}</span>
  `;

  consoleLogsContainer.appendChild(line);
  
  // Auto-scroll logs to bottom
  consoleLogsContainer.parentElement.scrollTop = consoleLogsContainer.parentElement.scrollHeight;
}

// --- Success Dialog Modals ---
function showSuccessModal(data) {
  diagEventName.innerText = data.eventName || 'CONCERT BOOKING CONFIRMED';
  diagBookingCode.innerText = data.bookingCode;
  diagThreadId.innerText = `Thread #${data.threadId}`;
  
  const textPattern = translations[currentLang]['diag-confirmed-label'];
  diagAllocation.innerText = textPattern
    .replace('{zone}', data.zone)
    .replace('{seats}', data.seats.join(', '));
    
  const pricePattern = translations[currentLang]['diag-price-label'];
  diagPrice.innerText = pricePattern.replace('{price}', data.price.toLocaleString());
  diagTime.innerText = data.timestamp;

  successDialog.showModal();
}
