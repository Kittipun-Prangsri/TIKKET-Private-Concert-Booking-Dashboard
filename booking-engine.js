const EventEmitter = require('events');

class BookingEngine extends EventEmitter {
  constructor() {
    super();
    this.sessions = [];
    this.status = 'idle'; // idle, waiting_sale, active, completed, stopped
    this.config = null;
    this.timer = null;
    this.countdownTimer = null;
    this.logs = [];
    this.successCount = 0;
    this.failedCount = 0;
    this.seatMap = this.generateSeatMap();
  }

  // Create a 10x15 grid seat map representing a section of the concert hall
  generateSeatMap() {
    const rows = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'J', 'K'];
    const cols = 15;
    const map = {};

    rows.forEach(row => {
      map[row] = [];
      for (let i = 1; i <= cols; i++) {
        // Randomly pre-fill some seats as already booked (35% probability)
        const isBooked = Math.random() < 0.35;
        map[row].push({
          id: `${row}${i}`,
          status: isBooked ? 'taken' : 'available', // available, taken, reserving, booked
          sessionOwner: null
        });
      }
    });

    return map;
  }

  addLog(message, sessionId = 'SYSTEM') {
    const logEntry = {
      timestamp: new Date().toLocaleTimeString(),
      sessionId,
      message
    };
    this.logs.push(logEntry);
    if (this.logs.length > 200) this.logs.shift();
    this.emit('log', logEntry);
  }

  start(config) {
    if (this.status === 'active' || this.status === 'waiting_sale') {
      this.addLog('Booking engine is already running.', 'SYSTEM');
      return;
    }

    this.config = config;
    this.successCount = 0;
    this.failedCount = 0;
    this.seatMap = this.generateSeatMap(); // Reset seat map
    this.sessions = [];
    this.logs = [];

    this.addLog(`Initializing booking engine for Event: ${config.eventName || 'Unnamed Event'}`, 'SYSTEM');
    this.addLog(`Target URL: ${config.targetUrl}`, 'SYSTEM');
    this.addLog(`Preferences: Zone: ${config.zones.join(', ')} | Tickets: ${config.ticketCount} | Threads: ${config.threads}`, 'SYSTEM');

    // Parse sale time
    const saleDate = new Date(config.saleTime);
    const now = new Date();

    if (saleDate > now) {
      this.status = 'waiting_sale';
      this.addLog(`Sale is scheduled for ${saleDate.toLocaleString()}. Waiting for countdown...`, 'SYSTEM');
      this.startCountdown(saleDate);
    } else {
      this.startBookingProcess();
    }

    this.emitState();
  }

  stop() {
    this.status = 'stopped';
    this.clearTimers();
    this.sessions.forEach(s => {
      if (s.status !== 'success' && s.status !== 'failed') {
        s.status = 'stopped';
        this.addLog(`Thread #${s.id} stopped by user.`, `Thread #${s.id}`);
      }
    });
    this.addLog('Booking process stopped by user.', 'SYSTEM');
    this.emitState();
  }

  clearTimers() {
    if (this.timer) {
      clearInterval(this.timer);
      this.timer = null;
    }
    if (this.countdownTimer) {
      clearInterval(this.countdownTimer);
      this.countdownTimer = null;
    }
  }

  startCountdown(targetDate) {
    this.clearTimers();
    this.countdownTimer = setInterval(() => {
      const now = new Date();
      const timeLeft = targetDate - now;

      if (timeLeft <= 0) {
        this.addLog('Sale time reached! Triggering booking threads...', 'SYSTEM');
        clearInterval(this.countdownTimer);
        this.countdownTimer = null;
        this.startBookingProcess();
      } else {
        const secs = Math.floor(timeLeft / 1000) % 60;
        const mins = Math.floor(timeLeft / 1000 / 60) % 60;
        const hrs = Math.floor(timeLeft / 1000 / 60 / 60);
        const countdownStr = `${hrs.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
        this.emit('countdown', { countdown: countdownStr, msLeft: timeLeft });
      }
    }, 1000);
  }

  triggerSaleOpen() {
    if (this.status !== 'waiting_sale') {
      this.addLog('Engine is not in countdown stage.', 'SYSTEM');
      return;
    }
    this.addLog('Sale open forced by administrator.', 'SYSTEM');
    if (this.countdownTimer) {
      clearInterval(this.countdownTimer);
      this.countdownTimer = null;
    }
    this.startBookingProcess();
  }

  startBookingProcess() {
    this.status = 'active';
    this.clearTimers();
    this.addLog('Spawning booking threads...', 'SYSTEM');

    const threadCount = parseInt(this.config.threads) || 1;
    for (let i = 1; i <= threadCount; i++) {
      // Create session
      const startQueue = Math.floor(Math.random() * 8000) + 1500; // Start position between 1500 and 9500
      this.sessions.push({
        id: i,
        status: 'queued', // queued, selecting, paying, success, failed, stopped
        queuePosition: startQueue,
        initialQueue: startQueue,
        estWaitSeconds: Math.floor(startQueue / (this.config.turboMode ? 250 : 80)),
        latency: Math.floor(Math.random() * 80) + 30, // 30-110 ms
        currentZone: null,
        selectedSeats: [],
        step: 'Queue-It Bypass',
        progress: 0,
        logs: []
      });
      this.addLog(`Thread #${i} spawned. Initial Queue Position: ${startQueue}`, `Thread #${i}`);
    }

    this.emitState();

    // Start engine update loop
    // Updates occur faster in Turbo Mode
    const interval = this.config.turboMode ? 400 : 1000;
    this.timer = setInterval(() => {
      this.updateEngineTick();
    }, interval);
  }

  updateEngineTick() {
    let allFinished = true;
    const turbo = this.config.turboMode;

    this.sessions.forEach(session => {
      if (session.status === 'success' || session.status === 'failed' || session.status === 'stopped') {
        return;
      }
      allFinished = false;

      // Randomly fluctuation of latency
      session.latency = Math.max(15, session.latency + (Math.floor(Math.random() * 20) - 10));

      if (session.status === 'queued') {
        // Decrease queue position
        const decrement = turbo ? (Math.floor(Math.random() * 250) + 150) : (Math.floor(Math.random() * 80) + 30);
        session.queuePosition = Math.max(0, session.queuePosition - decrement);
        session.estWaitSeconds = Math.max(0, Math.floor(session.queuePosition / (turbo ? 200 : 60)));
        session.progress = Math.round(((session.initialQueue - session.queuePosition) / session.initialQueue) * 100);

        if (session.queuePosition % 3 === 0 && session.queuePosition > 0) {
          this.addLog(`Queue update: Position ${session.queuePosition.toLocaleString()} (Est: ${session.estWaitSeconds}s)`, `Thread #${session.id}`);
        }

        if (session.queuePosition === 0) {
          session.status = 'selecting';
          session.step = 'Seat Selection';
          session.progress = 0;
          this.addLog('Queue bypassed! Entering event details page...', `Thread #${session.id}`);
          this.addLog('Searching for preferred zones: ' + this.config.zones.join(', '), `Thread #${session.id}`);
        }
      } 
      else if (session.status === 'selecting') {
        // Select seat phase
        if (!session.currentZone) {
          // Select first available configured zone
          session.currentZone = this.config.zones[0];
          this.addLog(`Selecting Zone ${session.currentZone}...`, `Thread #${session.id}`);
          session.progress = 25;
        } else {
          // Attempt seat search in currentZone
          session.progress += 25;
          
          if (session.progress >= 100) {
            const seatsNeeded = parseInt(this.config.ticketCount) || 1;
            const reserved = this.tryReserveSeats(session.id, seatsNeeded);

            if (reserved.success) {
              session.selectedSeats = reserved.seats;
              session.status = 'paying';
              session.step = 'Checkout & Payment';
              session.progress = 0;
              this.addLog(`Successfully locked seats: ${reserved.seats.join(', ')} in Zone ${session.currentZone}. Proceeding to checkout.`, `Thread #${session.id}`);
            } else {
              // Try next zone if current zone is full
              const currentZoneIdx = this.config.zones.indexOf(session.currentZone);
              if (currentZoneIdx < this.config.zones.length - 1) {
                const nextZone = this.config.zones[currentZoneIdx + 1];
                this.addLog(`Zone ${session.currentZone} is full or locked. Swapping to preferred Zone ${nextZone}...`, `Thread #${session.id}`);
                session.currentZone = nextZone;
                session.progress = 20;
              } else {
                // All preferred zones full
                session.status = 'failed';
                session.step = 'Failed';
                session.progress = 100;
                this.failedCount++;
                this.addLog(`Error: No available seats in any preferred zone. Thread failed.`, `Thread #${session.id}`);
              }
            }
          }
        }
      } 
      else if (session.status === 'paying') {
        // Payment phase
        session.progress += turbo ? 35 : 15;
        if (session.progress % 2 === 0) {
          this.addLog(`Submitting payload for payment via ${this.config.paymentMethod}...`, `Thread #${session.id}`);
        }

        if (session.progress >= 100) {
          // 85% success probability during checkout, unless configured otherwise
          const isSuccess = Math.random() < 0.85;

          if (isSuccess) {
            session.status = 'success';
            session.step = 'Success';
            session.progress = 100;
            this.successCount++;
            this.addLog(`🎉 SUCCESS! Ticket booking confirmed! Booking Code: TKT-${Math.floor(Math.random() * 900000) + 100000}`, `Thread #${session.id}`);
            this.confirmBookedSeats(session.id);
            this.emit('booking_success', {
              threadId: session.id,
              bookingCode: `TKT-${Math.floor(Math.random() * 900000) + 100000}`,
              zone: session.currentZone,
              seats: session.selectedSeats,
              price: (parseInt(this.config.ticketPrice) || 3500) * parseInt(this.config.ticketCount),
              eventName: this.config.eventName,
              timestamp: new Date().toLocaleString()
            });
          } else {
            session.status = 'failed';
            session.step = 'Payment Failed';
            session.progress = 100;
            this.failedCount++;
            this.releaseSeats(session.id);
            this.addLog(`❌ Payment Error: Card gateway timed out. Seats released.`, `Thread #${session.id}`);
          }
        }
      }
    });

    this.emitState();

    if (allFinished && this.sessions.length > 0) {
      this.status = 'completed';
      this.clearTimers();
      this.addLog(`Booking run complete. Success: ${this.successCount}, Failed: ${this.failedCount}`, 'SYSTEM');
      this.emitState();
    }
  }

  // Look for adjacent available seats in the seat map grid
  tryReserveSeats(sessionId, count) {
    const rows = Object.keys(this.seatMap);
    let reservedSeats = [];

    // Scan the map rows to find consecutive seats
    for (let r = 0; r < rows.length; r++) {
      const rowName = rows[r];
      const seats = this.seatMap[rowName];
      
      for (let i = 0; i <= seats.length - count; i++) {
        let isBlockAvailable = true;
        for (let j = 0; j < count; j++) {
          if (seats[i + j].status !== 'available') {
            isBlockAvailable = false;
            break;
          }
        }

        if (isBlockAvailable) {
          // Reserve them temporarily
          for (let j = 0; j < count; j++) {
            seats[i + j].status = 'reserving';
            seats[i + j].sessionOwner = sessionId;
            reservedSeats.push(seats[i + j].id);
          }
          this.emit('seat_map_update', this.seatMap);
          return { success: true, seats: reservedSeats };
        }
      }
    }

    // Fallback: try non-adjacent seats
    reservedSeats = [];
    for (let r = 0; r < rows.length; r++) {
      const rowName = rows[r];
      const seats = this.seatMap[rowName];
      for (let i = 0; i < seats.length; i++) {
        if (seats[i].status === 'available') {
          seats[i].status = 'reserving';
          seats[i].sessionOwner = sessionId;
          reservedSeats.push(seats[i].id);
          if (reservedSeats.length === count) {
            this.emit('seat_map_update', this.seatMap);
            return { success: true, seats: reservedSeats };
          }
        }
      }
    }

    return { success: false, seats: [] };
  }

  confirmBookedSeats(sessionId) {
    Object.keys(this.seatMap).forEach(row => {
      this.seatMap[row].forEach(seat => {
        if (seat.status === 'reserving' && seat.sessionOwner === sessionId) {
          seat.status = 'booked';
        }
      });
    });
    this.emit('seat_map_update', this.seatMap);
  }

  releaseSeats(sessionId) {
    Object.keys(this.seatMap).forEach(row => {
      this.seatMap[row].forEach(seat => {
        if (seat.status === 'reserving' && seat.sessionOwner === sessionId) {
          seat.status = 'available';
          seat.sessionOwner = null;
        }
      });
    });
    this.emit('seat_map_update', this.seatMap);
  }

  emitState() {
    this.emit('state', {
      status: this.status,
      sessions: this.sessions,
      successCount: this.successCount,
      failedCount: this.failedCount,
      totalSessions: this.sessions.length,
      config: this.config
    });
  }

  getCurrentState() {
    return {
      status: this.status,
      sessions: this.sessions,
      successCount: this.successCount,
      failedCount: this.failedCount,
      totalSessions: this.sessions.length,
      config: this.config,
      logs: this.logs,
      seatMap: this.seatMap
    };
  }
}

module.exports = BookingEngine;
