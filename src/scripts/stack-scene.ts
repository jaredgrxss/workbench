// Interactive isometric "request lifecycle" for the hero: four shipped systems on a drafting plate.
// Pure Canvas 2D — crisp linework, hairline traces, and orange packets flowing through the stack.

interface Station {
  id: string;
  name: string;
  metric: string;
  detail: string;
}

type BlockKind = 'cobalt' | 'queue' | 'ink' | 'store';

interface BlockDef {
  id: string;
  x: number;
  y: number;
  w: number;
  d: number;
  h: number;
  kind: BlockKind;
  chip: { x: number; y: number };
}

interface TraceDef {
  from: number;
  to: number;
  points: [number, number][];
}

interface Packet {
  trace: number;
  dist: number;
  speed: number;
}

const INK = '#14130f';
const INK_SOFT = 'rgba(20, 19, 15, 0.62)';
const PAPER = '#f7f3ea';
const BOARD_TOP = '#faf7f0';
const BOARD_GRID = 'rgba(20, 19, 15, 0.075)';
const BOARD_GRID_MAJOR = 'rgba(20, 19, 15, 0.13)';
const BOARD_SIDE_LEFT = '#171610';
const BOARD_SIDE_RIGHT = '#423e35';
const FACE_TOP = '#fbf8f1';
const FACE_LEFT = '#191812';
const FACE_RIGHT = '#4b473d';
const COBALT_TOP = '#dfe3ff';
const COBALT_LEFT = '#2438ff';
const COBALT_RIGHT = '#1523b8';
const ORANGE = '#ff4d1f';
const GRID_UNIT = 31;

const BLOCKS: BlockDef[] = [
  { id: 'api', x: 2.0, y: 1.6, w: 2.0, d: 1.8, h: 2.2, kind: 'cobalt', chip: { x: -0.9, y: -2.0 } },
  { id: 'queue', x: 6.2, y: 1.8, w: 1.8, d: 1.8, h: 1.5, kind: 'queue', chip: { x: 2.2, y: -1.6 } },
  { id: 'worker', x: 6.2, y: 5.6, w: 2.0, d: 2.0, h: 2.4, kind: 'ink', chip: { x: 3.65, y: -1.05 } },
  { id: 'store', x: 2.0, y: 5.8, w: 2.6, d: 2.0, h: 1.25, kind: 'store', chip: { x: -2.85, y: -1.05 } },
];

const TRACES: TraceDef[] = [
  { from: 0, to: 1, points: [[4.0, 2.5], [5.1, 2.5], [5.1, 2.7], [6.2, 2.7]] },
  { from: 1, to: 2, points: [[7.1, 3.6], [7.1, 4.5], [7.2, 4.5], [7.2, 5.6]] },
  { from: 2, to: 3, points: [[6.2, 6.6], [5.4, 6.6], [5.4, 6.8], [4.6, 6.8]] },
  { from: 3, to: 0, points: [[3.3, 5.8], [3.3, 4.8], [3.0, 4.8], [3.0, 3.4]] },
];

const TRACE_LENGTHS = TRACES.map((trace) => {
  let length = 0;
  for (let i = 1; i < trace.points.length; i++) {
    const [x0, y0] = trace.points[i - 1];
    const [x1, y1] = trace.points[i];
    length += Math.hypot(x1 - x0, y1 - y0);
  }
  return length;
});

const DRAW_ORDER = [...BLOCKS].sort(
  (a, b) => a.x + a.w / 2 + a.y + a.d / 2 - (b.x + b.w / 2 + b.y + b.d / 2),
);

function sampleTrace(trace: TraceDef, distance: number): [number, number] {
  let remaining = distance;
  for (let i = 1; i < trace.points.length; i++) {
    const [x0, y0] = trace.points[i - 1];
    const [x1, y1] = trace.points[i];
    const segment = Math.hypot(x1 - x0, y1 - y0);
    if (remaining <= segment) {
      const t = segment === 0 ? 0 : remaining / segment;
      return [x0 + (x1 - x0) * t, y0 + (y1 - y0) * t];
    }
    remaining -= segment;
  }
  return trace.points[trace.points.length - 1];
}

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

function makeRandom(seed: number) {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function initStackScene() {
  const canvas = document.querySelector<HTMLCanvasElement>('[data-stack-canvas]');
  const dataEl = document.getElementById('stack-data');
  if (!canvas || !dataEl) return;

  const context = canvas.getContext('2d');
  if (!context) return;

  let stations: Station[] = [];
  try {
    stations = JSON.parse(dataEl.textContent ?? '[]') as Station[];
  } catch {
    stations = [];
  }

  const stationById = new Map(stations.map((station, index) => [station.id, { station, index }]));
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const random = makeRandom(20261214);

  const inspector = {
    index: document.querySelector<HTMLElement>('[data-station-index]'),
    name: document.querySelector<HTMLElement>('[data-station-name]'),
    metric: document.querySelector<HTMLElement>('[data-station-metric]'),
    detail: document.querySelector<HTMLElement>('[data-station-detail]'),
  };
  const opsEl = document.querySelector<HTMLElement>('[data-ops]');
  const defaults = {
    index: inspector.index?.textContent ?? '00 / 04',
    name: inspector.name?.textContent ?? 'The stack',
    metric: inspector.metric?.textContent ?? 'live schematic',
    detail: inspector.detail?.textContent ?? '',
  };

  let width = 0;
  let height = 0;
  let scale = 28;
  let unit = 1;
  let originX = 0;
  let originY = 0;
  let compact = false;
  let dpr = 1;

  let hovered = -1;
  let pointerX = 0.5;
  let pointerY = 0.5;
  let parallaxX = 0;
  let parallaxY = 0;
  let ops = 0;
  let clock = 0;

  const lifts = BLOCKS.map(() => 0);
  const pulses = BLOCKS.map(() => 0);
  const bounds = BLOCKS.map(() => ({ minX: 0, maxX: 0, minY: 0, maxY: 0 }));

  const packets: Packet[] = [];
  for (let trace = 0; trace < TRACES.length; trace++) {
    const length = TRACE_LENGTHS[trace];
    for (let k = 0; k < 2; k++) {
      packets.push({
        trace,
        dist: length * ((k + 0.25 + trace * 0.27) % 1),
        speed: 0.82 + random() * 0.55,
      });
    }
  }
  let burstCount = 0;

  function iso(x: number, y: number, z: number): [number, number] {
    const px = originX + parallaxX + (x - y) * scale * 0.8660254;
    const py = originY + parallaxY + (x + y) * scale * 0.5 - z * scale * 0.92;
    return [px, py];
  }

  function resize() {
    const rect = canvas!.getBoundingClientRect();
    if (rect.width < 2 || rect.height < 2) return;
    width = rect.width;
    height = rect.height;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas!.width = Math.round(width * dpr);
    canvas!.height = Math.round(height * dpr);
    context!.setTransform(dpr, 0, 0, dpr, 0, 0);
    scale = Math.min(width / 19.6, height / 14.4);
    unit = Math.max(0.58, scale / GRID_UNIT);
    originX = width * 0.5;
    originY = height * 0.31;
    compact = width < 380;
  }

  function setStation(index: number) {
    if (index < 0 || index >= BLOCKS.length) {
      if (inspector.index) inspector.index.textContent = defaults.index;
      if (inspector.name) inspector.name.textContent = defaults.name;
      if (inspector.metric) inspector.metric.textContent = defaults.metric;
      if (inspector.detail) inspector.detail.textContent = defaults.detail;
      return;
    }

    const block = BLOCKS[index];
    const entry = stationById.get(block.id);
    if (!entry) return;
    if (inspector.index) inspector.index.textContent = `0${index + 1} / 04`;
    if (inspector.name) inspector.name.textContent = `${entry.station.name} — ${entry.station.metric}`;
    if (inspector.metric) inspector.metric.textContent = `Stage 0${index + 1}`;
    if (inspector.detail) inspector.detail.textContent = entry.station.detail;
  }

  function setHovered(index: number) {
    if (index === hovered) return;
    hovered = index;
    canvas!.classList.toggle('is-hovering', index >= 0);
    setStation(index);
  }

  /* ---------- Drawing ---------- */

  function drawBoard() {
    const ctx = context!;
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';

    // Soft contact shadow under the plate.
    ctx.save();
    ctx.translate(originX + parallaxX, originY + parallaxY + 5.15 * scale);
    ctx.scale(1, 0.2);
    const shadow = ctx.createRadialGradient(0, 0, scale * 2.5, 0, 0, scale * 7.8);
    shadow.addColorStop(0, 'rgba(20, 19, 15, 0.16)');
    shadow.addColorStop(0.65, 'rgba(20, 19, 15, 0.06)');
    shadow.addColorStop(1, 'rgba(20, 19, 15, 0)');
    ctx.fillStyle = shadow;
    ctx.beginPath();
    ctx.arc(0, 0, scale * 7.8, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    const depth = 0.5;
    const topA = iso(0, 0, 0);
    const topB = iso(10, 0, 0);
    const topC = iso(10, 10, 0);
    const topD = iso(0, 10, 0);
    const lowC = iso(10, 10, -depth);
    const lowD = iso(0, 10, -depth);
    const lowB = iso(10, 0, -depth);

    // Left slab face, right slab face.
    ctx.fillStyle = BOARD_SIDE_LEFT;
    ctx.beginPath();
    ctx.moveTo(topD[0], topD[1]);
    ctx.lineTo(topC[0], topC[1]);
    ctx.lineTo(lowC[0], lowC[1]);
    ctx.lineTo(lowD[0], lowD[1]);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = BOARD_SIDE_RIGHT;
    ctx.beginPath();
    ctx.moveTo(topC[0], topC[1]);
    ctx.lineTo(topB[0], topB[1]);
    ctx.lineTo(lowB[0], lowB[1]);
    ctx.lineTo(lowC[0], lowC[1]);
    ctx.closePath();
    ctx.fill();

    // Top face.
    ctx.fillStyle = BOARD_TOP;
    ctx.beginPath();
    ctx.moveTo(topA[0], topA[1]);
    ctx.lineTo(topB[0], topB[1]);
    ctx.lineTo(topC[0], topC[1]);
    ctx.lineTo(topD[0], topD[1]);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = INK;
    ctx.lineWidth = Math.max(1, 1.15 * unit);
    ctx.stroke();

    // Grid rulings.
    for (let i = 1; i < 10; i++) {
      const major = i === 5;
      ctx.strokeStyle = major ? BOARD_GRID_MAJOR : BOARD_GRID;
      ctx.lineWidth = 1;
      const startX = iso(i, 0, 0);
      const endX = iso(i, 10, 0);
      ctx.beginPath();
      ctx.moveTo(startX[0], startX[1]);
      ctx.lineTo(endX[0], endX[1]);
      ctx.stroke();

      const startY = iso(0, i, 0);
      const endY = iso(10, i, 0);
      ctx.beginPath();
      ctx.moveTo(startY[0], startY[1]);
      ctx.lineTo(endY[0], endY[1]);
      ctx.stroke();
    }

    // Inset border.
    const inset = 0.42;
    const iA = iso(inset, inset, 0);
    const iB = iso(10 - inset, inset, 0);
    const iC = iso(10 - inset, 10 - inset, 0);
    const iD = iso(inset, 10 - inset, 0);
    ctx.strokeStyle = 'rgba(20, 19, 15, 0.16)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(iA[0], iA[1]);
    ctx.lineTo(iB[0], iB[1]);
    ctx.lineTo(iC[0], iC[1]);
    ctx.lineTo(iD[0], iD[1]);
    ctx.closePath();
    ctx.stroke();
  }

  function drawPlateMarks() {
    const ctx = context!;
    const mark = 7;
    const arm = 11;
    ctx.strokeStyle = 'rgba(20, 19, 15, 0.34)';
    ctx.lineWidth = 1;
    for (const [cx, cy] of [
      [mark + arm, mark + arm],
      [width - mark - arm, mark + arm],
      [mark + arm, height - mark - arm],
      [width - mark - arm, height - mark - arm],
    ]) {
      ctx.beginPath();
      ctx.moveTo(cx - arm, cy);
      ctx.lineTo(cx + arm, cy);
      ctx.moveTo(cx, cy - arm);
      ctx.lineTo(cx, cy + arm);
      ctx.stroke();
    }
  }

  function drawPulses() {
    const ctx = context!;
    for (let i = 0; i < BLOCKS.length; i++) {
      const pulse = pulses[i];
      if (pulse <= 0) continue;
      const block = BLOCKS[i];
      const [cx, cy] = iso(block.x + block.w / 2, block.y + block.d / 2, 0.03);
      const progress = 1 - pulse;
      const radius = (0.55 + progress * 1.15) * scale;
      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(1, 0.5);
      ctx.strokeStyle = i === 0 ? `rgba(36, 56, 255, ${pulse * 0.7})` : `rgba(255, 77, 31, ${pulse * 0.65})`;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(0, 0, radius, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }
  }

  function drawTraces() {
    const ctx = context!;
    for (const trace of TRACES) {
      const points = trace.points.map(([x, y]) => iso(x, y, 0.02));

      ctx.strokeStyle = BOARD_TOP;
      ctx.lineWidth = 5.2 * unit;
      ctx.beginPath();
      points.forEach(([x, y], index) => {
        if (index === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      });
      ctx.stroke();

      ctx.strokeStyle = 'rgba(20, 19, 15, 0.72)';
      ctx.lineWidth = 1.3 * unit;
      ctx.beginPath();
      points.forEach(([x, y], index) => {
        if (index === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      });
      ctx.stroke();

      // Joint dots at bends.
      ctx.fillStyle = INK;
      for (let i = 1; i < points.length - 1; i++) {
        ctx.beginPath();
        ctx.arc(points[i][0], points[i][1], 1.5 * unit, 0, Math.PI * 2);
        ctx.fill();
      }

      // Ports at both ends.
      for (const point of [points[0], points[points.length - 1]]) {
        ctx.fillStyle = PAPER;
        ctx.strokeStyle = INK;
        ctx.lineWidth = 1.1 * unit;
        ctx.beginPath();
        ctx.arc(point[0], point[1], 2.3 * unit, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }
    }
  }

  function drawPackets() {
    const ctx = context!;
    for (const packet of packets) {
      const trace = TRACES[packet.trace];
      const length = TRACE_LENGTHS[packet.trace];
      const edge = Math.min(packet.dist, length - packet.dist);
      const alpha = clamp(edge / 0.3, 0, 1);
      if (alpha <= 0.01) continue;

      // Tail.
      for (let k = 1; k <= 2; k++) {
        const tailDist = packet.dist - k * 0.2;
        if (tailDist <= 0) continue;
        const [tx, ty] = sampleTrace(trace, tailDist);
        const [px, py] = iso(tx, ty, 0.07);
        ctx.fillStyle = `rgba(255, 77, 31, ${alpha * (0.28 / k)})`;
        ctx.beginPath();
        ctx.arc(px, py, (2.9 - k * 0.75) * unit, 0, Math.PI * 2);
        ctx.fill();
      }

      const [sx, sy] = sampleTrace(trace, packet.dist);
      const [px, py] = iso(sx, sy, 0.07);
      ctx.fillStyle = ORANGE;
      ctx.strokeStyle = INK;
      ctx.lineWidth = 0.9 * unit;
      ctx.beginPath();
      ctx.arc(px, py, 2.95 * unit, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }
  }

  function fillPrism(
    x: number,
    y: number,
    w: number,
    d: number,
    zBase: number,
    zTop: number,
    topFill: string,
    leftFill: string,
    rightFill: string,
  ) {
    const ctx = context!;
    const tA = iso(x, y, zTop);
    const tB = iso(x + w, y, zTop);
    const tC = iso(x + w, y + d, zTop);
    const tD = iso(x, y + d, zTop);
    const bB = iso(x + w, y, zBase);
    const bC = iso(x + w, y + d, zBase);
    const bD = iso(x, y + d, zBase);

    ctx.strokeStyle = INK;
    ctx.lineWidth = Math.max(1, 1.2 * unit);

    // Left face.
    ctx.fillStyle = leftFill;
    ctx.beginPath();
    ctx.moveTo(tD[0], tD[1]);
    ctx.lineTo(tC[0], tC[1]);
    ctx.lineTo(bC[0], bC[1]);
    ctx.lineTo(bD[0], bD[1]);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Right face.
    ctx.fillStyle = rightFill;
    ctx.beginPath();
    ctx.moveTo(tC[0], tC[1]);
    ctx.lineTo(tB[0], tB[1]);
    ctx.lineTo(bB[0], bB[1]);
    ctx.lineTo(bC[0], bC[1]);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Top face.
    ctx.fillStyle = topFill;
    ctx.beginPath();
    ctx.moveTo(tA[0], tA[1]);
    ctx.lineTo(tB[0], tB[1]);
    ctx.lineTo(tC[0], tC[1]);
    ctx.lineTo(tD[0], tD[1]);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }

  function drawBlock(index: number) {
    const block = BLOCKS[index];
    const lift = lifts[index];
    const { x, y, w, d, h } = block;

    if (block.kind === 'cobalt') {
      fillPrism(x, y, w, d, lift, lift + h, COBALT_TOP, COBALT_LEFT, COBALT_RIGHT);
    } else if (block.kind === 'queue') {
      const slabs = 4;
      const slabHeight = 0.3;
      const gap = 0.08;
      for (let s = 0; s < slabs; s++) {
        const base = lift + s * (slabHeight + gap);
        fillPrism(x, y, w, d, base, base + slabHeight, FACE_TOP, FACE_LEFT, FACE_RIGHT);
      }
    } else if (block.kind === 'store') {
      const drawers = 2;
      const drawerHeight = 0.55;
      const gap = 0.08;
      for (let s = 0; s < drawers; s++) {
        const base = lift + s * (drawerHeight + gap);
        fillPrism(x, y, w, d, base, base + drawerHeight, FACE_TOP, FACE_LEFT, FACE_RIGHT);
      }
      // Handle slots on the top drawer's right face.
      const ctx = context!;
      ctx.strokeStyle = 'rgba(247, 243, 234, 0.6)';
      ctx.lineWidth = 1.2 * unit;
      for (let row = 0; row < 2; row++) {
        const base = lift + row * (drawerHeight + gap);
        const mid = base + drawerHeight * 0.5;
        const [hx0, hy0] = iso(x + w, y + d * 0.35, mid);
        const [hx1, hy1] = iso(x + w, y + d * 0.65, mid);
        ctx.beginPath();
        ctx.moveTo(hx0 + 1, hy0);
        ctx.lineTo(hx1 + 1, hy1);
        ctx.stroke();
      }
    } else {
      fillPrism(x, y, w, d, lift, lift + h, FACE_TOP, FACE_LEFT, FACE_RIGHT);
    }

    // Indicator pips on the worker's top face.
    if (block.kind === 'ink') {
      const ctx = context!;
      for (let p = 0; p < 3; p++) {
        const [px, py] = iso(x + 0.45 + p * 0.32, y + 0.55, lift + h);
        ctx.fillStyle = p === (Math.floor(clock * 1.4) % 3) ? ORANGE : 'rgba(20, 19, 15, 0.3)';
        ctx.beginPath();
        ctx.arc(px, py, 2.1 * unit, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Hit bounds from the silhouette.
    const corners = [
      iso(x, y, lift + h),
      iso(x + w, y, lift + h),
      iso(x + w, y + d, lift + h),
      iso(x, y + d, lift + h),
      iso(x + w, y + d, lift),
      iso(x + w, y, lift),
      iso(x, y + d, lift),
    ];
    let minX = Infinity;
    let maxX = -Infinity;
    let minY = Infinity;
    let maxY = -Infinity;
    for (const [px, py] of corners) {
      minX = Math.min(minX, px);
      maxX = Math.max(maxX, px);
      minY = Math.min(minY, py);
      maxY = Math.max(maxY, py);
    }
    bounds[index] = { minX, maxX, minY, maxY };
  }

  function drawChip(index: number) {
    const ctx = context!;
    const block = BLOCKS[index];
    const entry = stationById.get(block.id);
    if (!entry) return;

    const centerX = block.x + block.w / 2;
    const centerY = block.y + block.d / 2;
    const [anchorX, anchorY] = iso(centerX, centerY, lifts[index] + block.h + 0.05);
    const active = hovered === index;

    const fontSize = compact ? 9 : clamp(scale * 0.35, 9.5, 11.2);
    const padX = (compact ? 5 : 7) * unit;
    const chipHeight = (compact ? 18 : 21) * unit;
    const gap = 7 * unit;

    ctx.font = `600 ${fontSize}px "IBM Plex Mono", monospace`;
    const idxText = `0${index + 1}`;
    const nameText = entry.station.name;
    const metricText = entry.station.metric;

    let chipWidth: number;
    let idxWidth = 0;
    let nameWidth = 0;
    let metricWidth = 0;

    if (compact) {
      idxWidth = ctx.measureText(idxText).width;
      chipWidth = idxWidth + padX * 2;
    } else {
      idxWidth = ctx.measureText(idxText).width;
      nameWidth = ctx.measureText(nameText).width;
      ctx.font = `500 ${fontSize}px "IBM Plex Mono", monospace`;
      metricWidth = ctx.measureText(metricText).width;
      chipWidth = padX * 2 + idxWidth + gap + nameWidth + gap + metricWidth;
    }

    // Anchor chip around block top center, then clamp inside the canvas.
    let chipX = anchorX + block.chip.x * scale - chipWidth / 2;
    let chipY = anchorY + block.chip.y * scale - chipHeight / 2;
    chipX = clamp(chipX, 6, Math.max(6, width - chipWidth - 6));
    chipY = clamp(chipY, 22, Math.max(22, height - chipHeight - 6));

    // Leader.
    const targetX = clamp(anchorX, chipX, chipX + chipWidth);
    const targetY = clamp(anchorY, chipY, chipY + chipHeight);
    ctx.strokeStyle = active ? INK : 'rgba(20, 19, 15, 0.55)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(anchorX, anchorY);
    ctx.lineTo(targetX, targetY);
    ctx.stroke();

    ctx.fillStyle = active ? ORANGE : INK;
    ctx.beginPath();
    ctx.arc(anchorX, anchorY, 2 * unit, 0, Math.PI * 2);
    ctx.fill();

    // Offset print shadow.
    ctx.fillStyle = active ? 'rgba(36, 56, 255, 0.45)' : 'rgba(20, 19, 15, 0.2)';
    ctx.fillRect(chipX + 2.2 * unit, chipY + 2.2 * unit, chipWidth, chipHeight);

    ctx.fillStyle = active ? INK : PAPER;
    ctx.fillRect(chipX, chipY, chipWidth, chipHeight);
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.1;
    ctx.strokeRect(chipX + 0.5, chipY + 0.5, chipWidth - 1, chipHeight - 1);

    const baseline = chipY + chipHeight / 2 + fontSize * 0.36;
    let cursor = chipX + padX;

    ctx.textBaseline = 'alphabetic';
    ctx.textAlign = 'left';

    ctx.font = `600 ${fontSize}px "IBM Plex Mono", monospace`;
    ctx.fillStyle = active ? ORANGE : '#2438ff';
    ctx.fillText(idxText, cursor, baseline);
    cursor += idxWidth + gap;

    if (!compact) {
      ctx.fillStyle = active ? PAPER : INK;
      ctx.fillText(nameText, cursor, baseline);
      cursor += nameWidth + gap;

      ctx.font = `500 ${fontSize}px "IBM Plex Mono", monospace`;
      ctx.fillStyle = active ? 'rgba(247, 243, 234, 0.78)' : INK_SOFT;
      ctx.fillText(metricText, cursor, baseline);
    }
  }

  function drawScene() {
    const ctx = context!;
    ctx.clearRect(0, 0, width, height);

    // Subtle drafting dot field behind the plate.
    ctx.fillStyle = 'rgba(20, 19, 15, 0.11)';
    for (let gy = 18; gy < height - 8; gy += 24) {
      for (let gx = 18; gx < width - 8; gx += 24) {
        ctx.fillRect(gx, gy, 1, 1);
      }
    }

    const driftX = reduceMotion ? 0 : Math.sin(clock * 0.5) * 2.4;
    const driftY = reduceMotion ? 0 : Math.cos(clock * 0.36) * 3;
    const baseX = originX;
    const baseY = originY;
    originX = baseX + driftX;
    originY = baseY + driftY;
    drawBoard();
    drawTraces();
    drawPulses();
    drawPackets();
    for (const block of DRAW_ORDER) {
      drawBlock(BLOCKS.indexOf(block));
    }
    for (let i = 0; i < BLOCKS.length; i++) drawChip(i);
    originX = baseX;
    originY = baseY;

    drawPlateMarks();
  }

  /* ---------- Simulation ---------- */

  function arrive(station: number) {
    pulses[station] = 1;
    if (reduceMotion) return;
    ops += 1;
    if (opsEl) opsEl.textContent = ops.toLocaleString('en-US');
  }

  function update(dt: number) {
    clock += dt;

    parallaxX += (pointerX * 10 - parallaxX) * Math.min(1, dt * 3.2);
    parallaxY += (pointerY * 8 - parallaxY) * Math.min(1, dt * 3.2);

    for (let i = 0; i < BLOCKS.length; i++) {
      const target = hovered === i ? 0.38 : 0;
      lifts[i] += (target - lifts[i]) * Math.min(1, dt * 11);
      pulses[i] = Math.max(0, pulses[i] - dt * 1.7);
    }

    if (!reduceMotion) {
      for (const packet of packets) {
        packet.dist += packet.speed * dt * (burstCount > 0 ? 1.6 : 1);
        if (packet.dist >= TRACE_LENGTHS[packet.trace]) {
          packet.dist -= TRACE_LENGTHS[packet.trace];
          const finished = packet.trace;
          packet.trace = (packet.trace + 1) % TRACES.length;
          arrive(TRACES[finished].to);
        }
      }
      if (burstCount > 0) burstCount = Math.max(0, burstCount - dt * 2.2);
    }
  }

  /* ---------- Loop ---------- */

  let frame = 0;
  let lastTime = 0;
  let onScreen = true;

  function loop(time: number) {
    frame = 0;
    if (!onScreen || document.hidden) return;
    const dt = lastTime === 0 ? 0 : Math.min(0.05, (time - lastTime) / 1000);
    lastTime = time;
    update(dt);
    drawScene();
    frame = requestAnimationFrame(loop);
  }

  function requestFrame() {
    if (!frame && onScreen && !document.hidden) {
      lastTime = 0;
      frame = requestAnimationFrame(loop);
    }
  }

  /* ---------- Interaction ---------- */

  function pointerPosition(event: PointerEvent) {
    const rect = canvas!.getBoundingClientRect();
    return { x: event.clientX - rect.left, y: event.clientY - rect.top };
  }

  function hitTest(x: number, y: number) {
    const pad = 5;
    for (let i = DRAW_ORDER.length - 1; i >= 0; i--) {
      const index = BLOCKS.indexOf(DRAW_ORDER[i]);
      const b = bounds[index];
      if (x >= b.minX - pad && x <= b.maxX + pad && y >= b.minY - pad && y <= b.maxY + pad) {
        return index;
      }
    }
    return -1;
  }

  function spawnBurst() {
    if (reduceMotion) return;
    burstCount = 1;
    for (let i = 0; i < 5; i++) {
      const trace = Math.floor(random() * TRACES.length);
      packets.push({
        trace,
        dist: random() * TRACE_LENGTHS[trace] * 0.4,
        speed: 1.35 + random() * 0.6,
      });
    }
    while (packets.length > 34) packets.shift();
  }

  canvas.addEventListener('pointermove', (event) => {
    if (event.pointerType === 'touch') return;
    const { x, y } = pointerPosition(event);
    pointerX = clamp(x / width - 0.5, -0.5, 0.5) * 2;
    pointerY = clamp(y / height - 0.5, -0.5, 0.5) * 2;
    setHovered(hitTest(x, y));
  });

  canvas.addEventListener('pointerleave', () => {
    pointerX = 0;
    pointerY = 0;
    setHovered(-1);
  });

  canvas.addEventListener('pointerdown', (event) => {
    const { x, y } = pointerPosition(event);
    if (event.pointerType === 'touch') {
      const hit = hitTest(x, y);
      setHovered(hit);
      if (hit >= 0) pulses[hit] = 1;
    }
    spawnBurst();
  });

  const resizeObserver = new ResizeObserver(() => {
    resize();
    requestFrame();
  });
  resizeObserver.observe(canvas);

  if ('IntersectionObserver' in window) {
    const visibility = new IntersectionObserver(
      (entries) => {
        onScreen = entries.some((entry) => entry.isIntersecting);
        if (onScreen) requestFrame();
      },
      { threshold: 0.02 },
    );
    visibility.observe(canvas);
  }

  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) requestFrame();
  });

  document.fonts?.ready.then(() => requestFrame());

  resize();
  requestFrame();
}
