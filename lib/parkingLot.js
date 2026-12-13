// lib/parkingLot.js
// In-memory DSA backend for ParkFlow Page 3:
// - IndexedMinHeap: O(1) peek, O(log n) insert / extractMin / remove for nearest free bay
// - BFS Shortest Path: Exact road path & turn-by-turn guidance on the 7x14 grid
// - Hash Maps (Map): O(1) bay lookup, O(1) plate lookup, O(1) stored ticket lookup

const ROWS = 7;
const COLS = 14;
const METERS_PER_CELL = 3;
const SEED_COLORS = ["#c8102e", "#232a35", "#3d7a4a", "#8b93a1", "#e7cf78", "#f6f4ef"];

const LANE_META = {
  1: { code: "A", lane: "Lane A", aisle: "North Entrance Aisle", hourlyRate: 150, tier: "Priority Front" },
  2: { code: "B", lane: "Lane B", aisle: "Central Aisle (North)", hourlyRate: 150, tier: "Priority Front" },
  4: { code: "C", lane: "Lane C", aisle: "Central Aisle (South)", hourlyRate: 100, tier: "Standard Zone" },
  5: { code: "D", lane: "Lane D", aisle: "South Perimeter Aisle", hourlyRate: 100, tier: "Standard Zone" },
};

export function isRoadCell(r, c) {
  return r % 3 === 0 || c === 0 || c === 13 || c === 6;
}

// ---------- Indexed Binary Min-Heap ----------
class IndexedMinHeap {
  constructor(compareFn) {
    this.heap = [];
    this.indexMap = new Map(); // bay.id -> index in this.heap
    this.compare = compareFn;
  }

  size() {
    return this.heap.length;
  }

  peek() {
    return this.heap.length > 0 ? this.heap[0] : null;
  }

  has(id) {
    return this.indexMap.has(id);
  }

  swap(i, j) {
    const a = this.heap[i];
    const b = this.heap[j];
    this.heap[i] = b;
    this.heap[j] = a;
    this.indexMap.set(b.id, i);
    this.indexMap.set(a.id, j);
  }

  bubbleUp(idx) {
    let i = idx;
    while (i > 0) {
      const parent = Math.floor((i - 1) / 2);
      if (this.compare(this.heap[i], this.heap[parent]) < 0) {
        this.swap(i, parent);
        i = parent;
      } else {
        break;
      }
    }
  }

  bubbleDown(idx) {
    let i = idx;
    const n = this.heap.length;
    while (true) {
      let smallest = i;
      const left = 2 * i + 1;
      const right = 2 * i + 2;

      if (left < n && this.compare(this.heap[left], this.heap[smallest]) < 0) {
        smallest = left;
      }
      if (right < n && this.compare(this.heap[right], this.heap[smallest]) < 0) {
        smallest = right;
      }
      if (smallest !== i) {
        this.swap(i, smallest);
        i = smallest;
      } else {
        break;
      }
    }
  }

  insert(bay) {
    if (this.indexMap.has(bay.id)) return;
    const idx = this.heap.length;
    this.heap.push(bay);
    this.indexMap.set(bay.id, idx);
    this.bubbleUp(idx);
  }

  extractMin() {
    if (this.heap.length === 0) return null;
    const min = this.heap[0];
    this.remove(min.id);
    return min;
  }

  remove(id) {
    if (!this.indexMap.has(id)) return null;
    const idx = this.indexMap.get(id);
    const removed = this.heap[idx];
    const last = this.heap.pop();
    this.indexMap.delete(id);

    if (idx < this.heap.length) {
      this.heap[idx] = last;
      this.indexMap.set(last.id, idx);
      this.bubbleUp(idx);
      this.bubbleDown(idx);
    }
    return removed;
  }

  // Non-destructive top-K extraction for Nearest Available list
  topK(k = 5) {
    return [...this.heap].sort(this.compare).slice(0, k);
  }
}

// ---------- BFS Shortest Path on the 7x14 Road Grid ----------
function findShortestPath(targetRow, targetCol) {
  const queue = [[0, 0]];
  const visited = new Set(["0,0"]);
  const parent = new Map();
  const moves = [
    [0, 1],
    [1, 0],
    [0, -1],
    [-1, 0],
  ];

  let found = false;
  while (queue.length > 0) {
    const [r, c] = queue.shift();
    if (r === targetRow && c === targetCol) {
      found = true;
      break;
    }

    for (const [dr, dc] of moves) {
      const nr = r + dr;
      const nc = c + dc;
      const key = `${nr},${nc}`;
      const inBounds = nr >= 0 && nr < ROWS && nc >= 0 && nc < COLS;
      const isRoadOrTarget =
        isRoadCell(nr, nc) || (nr === targetRow && nc === targetCol);

      if (inBounds && isRoadOrTarget && !visited.has(key)) {
        visited.add(key);
        parent.set(key, [r, c]);
        queue.push([nr, nc]);
      }
    }
  }

  if (!found) return [];

  const path = [];
  for (
    let curr = [targetRow, targetCol];
    curr;
    curr = parent.get(`${curr[0]},${curr[1]}`)
  ) {
    path.push(curr);
  }
  path.reverse();
  return path;
}

function buildDirections(bay, path) {
  if (path.length < 2) {
    return [`Park directly in Bay ${bay.id}.`];
  }

  const segments = [];
  for (let i = 1; i < path.length; i++) {
    const dr = path[i][0] - path[i - 1][0];
    const dc = path[i][1] - path[i - 1][1];
    const prev = segments[segments.length - 1];
    if (prev && prev.dr === dr && prev.dc === dc) {
      prev.cells += 1;
      prev.end = path[i];
    } else {
      segments.push({ dr, dc, cells: 1, start: path[i - 1], end: path[i] });
    }
  }

  const roadLabel = (seg) => {
    if (seg.dc !== 0) {
      if (seg.start[0] === 0) return "along North Entrance Aisle";
      if (seg.start[0] === 3) return "along Central Aisle";
      return "along South Perimeter Aisle";
    }
    if (seg.start[1] === 0) return "along West Entry Lane";
    if (seg.start[1] === 6) return "along Center Cross-Lane";
    return "along East Cross-Lane";
  };

  const turnLabel = (prev, curr) => {
    const cross = prev.dr * curr.dc - prev.dc * curr.dr;
    if (cross > 0) return "Turn left";
    if (cross < 0) return "Turn right";
    return "Continue straight";
  };

  const steps = ["Enter at Gate [IN] (top-left entrance)."];
  const roadSegments = segments.slice(0, -1);

  roadSegments.forEach((seg, idx) => {
    const distM = seg.cells * METERS_PER_CELL;
    if (idx === 0) {
      steps.push(`Drive ${distM}m ${roadLabel(seg)}.`);
    } else {
      steps.push(`${turnLabel(roadSegments[idx - 1], seg)} and drive ${distM}m ${roadLabel(seg)}.`);
    }
  });

  const lastSeg = segments[segments.length - 1];
  const prevSeg = roadSegments[roadSegments.length - 1];
  const pullIn = prevSeg ? turnLabel(prevSeg, lastSeg) : "Pull straight";
  steps.push(`${pullIn} into Bay ${bay.id} (${bay.lane} • ${bay.meters}m total).`);

  return steps;
}

// ---------- Persistent In-Memory State (survives Next.js dev hot reloads) ----------
const compareBays = (a, b) =>
  a.distance - b.distance || a.row - b.row || a.col - b.col;

const globalForLot = globalThis;
const STATE_VERSION = "parkflow-v3-minheap";

if (!globalForLot.parkflowState || globalForLot.parkflowState.version !== STATE_VERSION) {
  const bays = new Map();
  const plateMap = new Map();
  const tickets = new Map();
  const ticketHistory = [];
  const freeHeap = new IndexedMinHeap(compareBays);

  let simIndex = 100;
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      if (isRoadCell(r, c)) continue;

      const meta = LANE_META[r];
      const slotNum = c < 6 ? c : c - 1;
      const id = `${meta.code}${slotNum}`;
      const zone = c < 6 ? "West Wing" : "East Wing";
      const path = findShortestPath(r, c);
      const distance = Math.max(1, path.length - 1);
      const meters = distance * METERS_PER_CELL;

      // Deterministic initial sample cars so the lot looks realistic on load
      const isSeedOccupied = (r * 7 + c * 13 + r * c) % 5 < 2;
      const seedColor = SEED_COLORS[(r * 3 + c) % SEED_COLORS.length];

      let booking = null;
      if (isSeedOccupied) {
        simIndex += 1;
        const simPlate = `SIM-${simIndex}`;
        booking = {
          plate: simPlate,
          color: seedColor,
          passengers: 1,
          seeded: true,
          time: new Date().toISOString(),
        };
        plateMap.set(simPlate, id);
      }

      const bay = {
        id,
        row: r,
        col: c,
        lane: meta.lane,
        aisle: meta.aisle,
        zone,
        tier: meta.tier,
        hourlyRate: meta.hourlyRate,
        distance,
        meters,
        occupied: isSeedOccupied,
        booking,
      };

      bays.set(id, bay);
      if (!isSeedOccupied) {
        freeHeap.insert(bay);
      }
    }
  }

  globalForLot.parkflowState = {
    version: STATE_VERSION,
    bays,
    plateMap,
    tickets,
    ticketHistory,
    freeHeap,
    ticketSeq: 1000,
  };
}

const state = globalForLot.parkflowState;

export const parkingLot = {
  // GET /api/lot
  getStatus() {
    const allBays = Array.from(state.bays.values());
    const occupied = allBays.filter((b) => b.occupied).length;
    const nearestOne = state.freeHeap.peek();

    return {
      total: allBays.length,
      free: allBays.length - occupied,
      occupied,
      nearestOne,
      nearest: state.freeHeap.topK(5),
      bays: allBays,
      tickets: state.ticketHistory,
    };
  },

  // GET /api/route?slot=B1
  getRoute(slotId) {
    if (!slotId) return null;
    const bay = state.bays.get(slotId.trim().toUpperCase());
    if (!bay) return null;

    const path = findShortestPath(bay.row, bay.col);
    return {
      slotId: bay.id,
      lane: bay.lane,
      aisle: bay.aisle,
      zone: bay.zone,
      tier: bay.tier,
      hourlyRate: bay.hourlyRate,
      path,
      meters: bay.meters,
      steps: buildDirections(bay, path),
    };
  },

  // POST /api/book
  bookSlot({ slotId, plate, color = "#c8102e", passengers = "2", durationHours = 2 }) {
    if (!plate || !plate.trim()) {
      return { error: "License plate is required." };
    }

    const cleanPlate = plate.trim().toUpperCase();
    if (state.plateMap.has(cleanPlate)) {
      const existingSlot = state.plateMap.get(cleanPlate);
      return {
        error: `Vehicle ${cleanPlate} is already parked in Bay ${existingSlot}.`,
        existingSlot,
      };
    }

    const hours = Math.min(24, Math.max(1, Number(durationHours) || 2));
    const requestedId = slotId ? slotId.trim().toUpperCase() : null;
    const bay = requestedId ? state.bays.get(requestedId) : state.freeHeap.peek();

    if (!bay || bay.occupied) {
      return { error: "Selected bay is unavailable or the parking lot is full." };
    }

    // Remove from IndexedMinHeap in O(log n)
    state.freeHeap.remove(bay.id);

    const issuedAt = new Date();
    const validUntil = new Date(issuedAt.getTime() + hours * 60 * 60 * 1000);
    state.ticketSeq += 1;
    const ticketId = `PF-${state.ticketSeq}`;
    const totalPrice = bay.hourlyRate * hours;
    const path = findShortestPath(bay.row, bay.col);
    const steps = buildDirections(bay, path);

    const ticket = {
      ticketId,
      status: "ACTIVE",
      plate: cleanPlate,
      color,
      passengers: String(passengers),
      slotId: bay.id,
      lane: bay.lane,
      aisle: bay.aisle,
      zone: bay.zone,
      tier: bay.tier,
      row: bay.row,
      col: bay.col,
      distanceMeters: bay.meters,
      durationHours: hours,
      hourlyRate: bay.hourlyRate,
      totalPrice,
      currency: "PKR",
      issuedAt: issuedAt.toISOString(),
      validUntil: validUntil.toISOString(),
      steps,
    };

    bay.occupied = true;
    bay.booking = {
      ticketId,
      plate: cleanPlate,
      color,
      passengers: String(passengers),
      durationHours: hours,
      totalPrice,
      issuedAt: ticket.issuedAt,
      validUntil: ticket.validUntil,
    };

    state.plateMap.set(cleanPlate, bay.id);
    state.tickets.set(ticketId, ticket);
    state.ticketHistory.unshift(ticket);

    return {
      success: true,
      bay,
      ticket,
      route: {
        slotId: bay.id,
        lane: bay.lane,
        aisle: bay.aisle,
        zone: bay.zone,
        tier: bay.tier,
        hourlyRate: bay.hourlyRate,
        path,
        meters: bay.meters,
        steps,
      },
    };
  },

  // POST /api/release
  releaseSlot({ slotId, plate }) {
    const cleanSlot = slotId ? slotId.trim().toUpperCase() : null;
    const cleanPlate = plate ? plate.trim().toUpperCase() : null;
    const id = cleanSlot || (cleanPlate ? state.plateMap.get(cleanPlate) : null);
    const bay = id ? state.bays.get(id) : null;

    if (!bay || !bay.occupied) {
      return { error: "Bay is already empty or not found." };
    }

    if (bay.booking?.plate) {
      state.plateMap.delete(bay.booking.plate);
    }
    if (bay.booking?.ticketId && state.tickets.has(bay.booking.ticketId)) {
      const ticket = state.tickets.get(bay.booking.ticketId);
      ticket.status = "EXITED";
      ticket.exitedAt = new Date().toISOString();
    }

    bay.occupied = false;
    bay.booking = null;
    // Re-insert into IndexedMinHeap in O(log n)
    state.freeHeap.insert(bay);

    return { success: true, released: bay.id };
  },
};
