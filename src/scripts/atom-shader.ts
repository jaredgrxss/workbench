// Real-time WebGL2 Volumetric Raymarched & 4x4 Bayer-Dithered Field (Warm Stone Monochrome + Surgical Clay)
// Paired with a live symplectic orbital particle launcher: hover previews the curved trajectory, click launches orbits.

export type FieldMode = 'harmonic' | 'attractor' | 'wave';

export interface FieldReadout {
  mode: FieldMode;
  stateLabel: string;
  formula: string;
  rayCount: number;
  fps: number;
  orbitCount: number;
  probeText: string;
}

const EIGENSTATES = [
  { id: 0, label: 'ψ(3,2,0)', name: '3dz² orbital' },
  { id: 1, label: 'ψ(4,3,2)', name: '4fxyz orbital' },
  { id: 2, label: 'ψ(3,2,1)', name: '3dxz orbital' },
  { id: 3, label: 'ψ(4,2,0)', name: '4dz² nested' },
] as const;

interface OrbitParticle {
  x: number; // relative to core center in normalized radii
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  clay: boolean;
  trail: { x: number; y: number }[];
}

const VERT_SRC = `#version 300 es
precision highp float;
const vec2 POS[3] = vec2[3](vec2(-1.0, -1.0), vec2(3.0, -1.0), vec2(-1.0, 3.0));
void main() {
  gl_Position = vec4(POS[gl_VertexID], 0.0, 1.0);
}
`;

const FRAG_SRC = `#version 300 es
precision highp float;

out vec4 fragColor;

uniform vec2 u_res;
uniform float u_time;
uniform vec2 u_mouse;
uniform float u_mouseActive;
uniform int u_mode;
uniform float u_stateA;
uniform float u_stateB;
uniform float u_morph;
uniform float u_pulse;
uniform vec2 u_pulsePos;
uniform float u_offsetX;

float bayer4(vec2 p) {
  int x = int(mod(floor(p.x), 4.0));
  int y = int(mod(floor(p.y), 4.0));
  int idx = y * 4 + x;
  const float M[16] = float[16](
     0.0,  8.0,  2.0, 10.0,
    12.0,  4.0, 14.0,  6.0,
     3.0, 11.0,  1.0,  9.0,
    15.0,  7.0, 13.0,  5.0
  );
  return (M[idx] + 0.5) / 16.0;
}

mat2 rot(float a) {
  float c = cos(a), s = sin(a);
  return mat2(c, -s, s, c);
}

float evalOrbital(vec3 p, float stateId) {
  float r = length(p);
  if (r < 0.001 || r > 4.2) return 0.0;
  vec3 d = p / r;

  float psi = 0.0;
  if (stateId < 0.5) {
    float radial = r * r * exp(-r * 1.48);
    float ang = 3.0 * d.y * d.y - 1.0;
    psi = radial * ang * 1.75;
  } else if (stateId < 1.5) {
    float radial = r * r * r * exp(-r * 1.56);
    float ang = d.x * d.y * d.z * 8.6;
    psi = radial * ang * 1.7;
  } else if (stateId < 2.5) {
    float radial = r * r * exp(-r * 1.42);
    float ang = d.x * d.y * 3.4;
    psi = radial * ang * 1.85;
  } else {
    float radial = (1.85 - r) * r * r * exp(-r * 1.38);
    float ang = 3.0 * d.y * d.y - 1.0;
    psi = radial * ang * 1.38;
  }
  return psi * psi;
}

float evalAttractor(vec3 p, float t) {
  float r = length(p);
  if (r > 3.6) return 0.0;

  float R = 1.65;
  float phi = atan(p.z, p.x);
  vec2 q = vec2(length(p.xz) - R, p.y);
  float twist = phi * 3.0 + t * 0.7;
  vec2 qt = rot(twist) * q;

  float f1 = length(qt - vec2(0.42, 0.0)) - 0.14;
  float f2 = length(qt + vec2(0.42, 0.0)) - 0.14;
  float d1 = exp(-max(0.0, min(f1, f2)) * 9.5) * 0.85;

  vec3 p2 = p.yzx;
  float phi2 = atan(p2.z, p2.x);
  vec2 q2 = vec2(length(p2.xz) - 1.22, p2.y);
  vec2 qt2 = rot(phi2 * 2.0 - t * 0.55) * q2;
  float f3 = length(qt2 - vec2(0.28, 0.0)) - 0.11;
  float d2 = exp(-max(0.0, f3) * 10.5) * 0.72;

  float core = exp(-r * r * 7.5) * 0.55;
  return d1 + d2 + core;
}

void main() {
  vec2 frag = gl_FragCoord.xy;
  vec2 uv = (frag - 0.5 * u_res) / min(u_res.x, u_res.y);
  vec2 pUv = uv - vec2(u_offsetX, 0.0);

  // Subtle architectural drafting registration crosses
  vec2 gCell = mod(frag, 26.0);
  float isCross = (gCell.x < 1.0 && (gCell.y < 3.0 || gCell.y > 23.0)) ||
                  (gCell.y < 1.0 && (gCell.x < 3.0 || gCell.x > 23.0)) ? 1.0 : 0.0;

  float lum = 0.0;
  float clay = 0.0;

  if (u_mode == 2) {
    vec2 wp = pUv * 5.8;
    float t = u_time * 1.15;
    vec2 s1 = vec2(cos(t * 0.45) * 1.45, sin(t * 0.38) * 1.05);
    vec2 s2 = vec2(-cos(t * 0.33) * 1.55, cos(t * 0.52) * 0.95);
    vec2 s3 = u_mouseActive > 0.5
      ? (u_mouse * vec2(u_res.x / min(u_res.x, u_res.y), u_res.y / min(u_res.x, u_res.y)) - vec2(u_offsetX, 0.0)) * 5.8
      : vec2(0.0, -1.25 * sin(t * 0.25));

    float d1 = length(wp - s1);
    float d2 = length(wp - s2);
    float d3 = length(wp - s3);

    float w =
      sin(d1 * 5.0 - t * 2.4) / (1.0 + d1 * 0.48) +
      sin(d2 * 5.0 - t * 2.1) / (1.0 + d2 * 0.48) +
      sin(d3 * 5.8 - t * 2.8) / (1.0 + d3 * 0.42);

    if (u_pulse < 0.99) {
      vec2 cp = (u_pulsePos * vec2(u_res.x / min(u_res.x, u_res.y), u_res.y / min(u_res.x, u_res.y)) - vec2(u_offsetX, 0.0)) * 5.8;
      float dc = length(wp - cp);
      float ring = exp(-pow(dc - u_pulse * 6.5, 2.0) * 14.0) * (1.0 - u_pulse);
      w += ring * 2.1;
      clay += ring * 0.95;
    }

    float radialFade = exp(-dot(pUv, pUv) * 2.3);
    float contour = abs(w) * radialFade;
    lum = clamp(1.0 - exp(-contour * 0.88), 0.0, 1.0);

    float circle = smoothstep(0.006, 0.0014, abs(length(pUv) - 0.385)) * 0.95;
    lum = max(lum, circle);
    clay += smoothstep(1.15, 1.75, contour) * 0.85;
  } else {
    float yaw = u_time * 0.22 + u_mouse.x * 0.52 * u_mouseActive;
    float pitch = 0.28 + sin(u_time * 0.16) * 0.07 - u_mouse.y * 0.36 * u_mouseActive;

    vec3 ro = vec3(0.0, 0.0, 9.2);
    vec3 rd = normalize(vec3(pUv * 1.12, -2.05));

    mat2 rx = rot(pitch);
    mat2 ry = rot(yaw);
    ro.yz = rx * ro.yz;
    rd.yz = rx * rd.yz;
    ro.xz = ry * ro.xz;
    rd.xz = ry * rd.xz;

    float b = dot(ro, rd);
    float c = dot(ro, ro) - 3.9 * 3.9;
    float disc = b * b - c;

    float accum = 0.0;
    float clayAccum = 0.0;

    if (disc > 0.0) {
      float sq = sqrt(disc);
      float t0 = max(0.2, -b - sq);
      float t1 = -b + sq;
      const int STEPS = 48;
      float dt = (t1 - t0) / float(STEPS);
      float t = t0 + dt * bayer4(frag);

      for (int i = 0; i < STEPS; i++) {
        vec3 pos = ro + rd * t;
        vec3 q = pos;
        q.xy = rot(-0.32) * q.xy;

        float dens = 0.0;
        if (u_mode == 0) {
          float da = evalOrbital(q, u_stateA);
          float db = evalOrbital(q, u_stateB);
          dens = mix(da, db, u_morph) * 2.25;

          float eqRing = exp(-abs(q.y) * 16.0) * exp(-pow(length(q.xz) - 1.65, 2.0) * 12.0) * 1.4;
          float coreHalo = exp(-pow(length(q) - 0.55, 2.0) * 14.0) * 0.5;
          dens += eqRing + coreHalo;
        } else {
          dens = evalAttractor(q, u_time) * 2.05;
        }

        // Subtle localized ripple when user launches an orbit
        if (u_pulse < 0.99) {
          float sr = u_pulse * 3.6;
          float shell = exp(-pow(length(q) - sr, 2.0) * 32.0) * (1.0 - u_pulse);
          dens += shell * 0.45;
          clayAccum += shell * dt * 1.4;
        }

        float frontBias = smoothstep(-2.4, 2.4, pos.z);
        accum += dens * dt * (0.56 + 0.62 * frontBias);

        // Razor-thin surgical clay accent strictly on the highest-energy forward crest (~5% of shape)
        float ridge = smoothstep(0.62, 1.45, dens) * smoothstep(0.45, 1.55, q.x) * smoothstep(0.25, 1.4, pos.z);
        clayAccum += ridge * dt * 1.35;

        t += dt;
      }
    }

    float outerRing = smoothstep(0.0052, 0.0013, abs(length(pUv) - 0.395)) * 0.92;
    vec2 ellP = rot(0.32) * pUv;
    ellP.y *= 2.85;
    float ellRing = smoothstep(0.0058, 0.0014, abs(length(ellP) - 0.398)) * 0.52;

    float volLum = 1.0 - exp(-accum * 1.08);
    lum = clamp(max(volLum, max(outerRing, ellRing)), 0.0, 1.0);
    clay = clamp(1.0 - exp(-clayAccum * 0.92), 0.0, 1.0);
  }

  // Warm Stone Monochrome + Surgical Dusty Clay 4x4 Bayer quantization
  float thresh = bayer4(frag);

  vec3 cBg    = vec3(0.078, 0.078, 0.075); // #141413 warm charcoal stone
  vec3 cGrid  = vec3(0.132, 0.132, 0.126); // quiet drafting cross
  vec3 cDeep  = vec3(0.188, 0.186, 0.178); // shadow stone halftone
  vec3 cMid   = vec3(0.495, 0.488, 0.468); // warm stone midtone
  vec3 cIvory = vec3(0.949, 0.937, 0.914); // #f2efe9 warm parchment
  vec3 cClay  = vec3(0.800, 0.427, 0.302); // #cc6d4d Anthropic dusty clay

  vec3 col = mix(cBg, cGrid, isCross);

  float scaled = lum * 3.0;
  float band = floor(scaled) + step(thresh, fract(scaled));

  if (band >= 2.5) {
    col = cIvory;
  } else if (band >= 1.5) {
    col = cMid;
  } else if (band >= 0.5) {
    col = cDeep;
  }

  // Strictly restrained clay highlight — never floods the scene
  if (clay > 0.42 && clay > thresh * 0.98) {
    col = mix(cClay, cIvory, step(0.94, lum) * step(0.5, thresh));
  }

  fragColor = vec4(col, 1.0);
}
`;

function compileShader(gl: WebGL2RenderingContext, type: number, src: string) {
  const sh = gl.createShader(type);
  if (!sh) return null;
  gl.shaderSource(sh, src);
  gl.compileShader(sh);
  if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
    console.error(gl.getShaderInfoLog(sh));
    gl.deleteShader(sh);
    return null;
  }
  return sh;
}

// Central potential acceleration for live Keplerian/harmonic trajectories
function accelAt(x: number, y: number, mode: FieldMode): [number, number] {
  const r2 = x * x + y * y + 0.032;
  const r = Math.sqrt(r2);
  if (mode === 'attractor') {
    // Central pull + gentle frame-dragging swirl
    const pull = -0.92 / (r2 * r + 0.12);
    return [x * pull - y * 0.22 / (r + 0.35), y * pull + x * 0.22 / (r + 0.35)];
  }
  const mu = mode === 'wave' ? 0.72 : 0.88;
  const f = -mu / (r2 * r + 0.08);
  return [x * f, y * f];
}

// Compute initial tangential launch velocity so particles enter graceful elliptical orbits
function launchVelocity(x: number, y: number, spreadAngle = 0, speedScale = 1): [number, number] {
  const r = Math.max(0.18, Math.hypot(x, y));
  // Circular-ish orbital speed v = sqrt(mu / r)
  const vMag = Math.sqrt(0.84 / (r + 0.14)) * 0.92 * speedScale;
  // Perpendicular tangent vector (counter-clockwise)
  const tx = -y / r;
  const ty = x / r;
  const ca = Math.cos(spreadAngle);
  const sa = Math.sin(spreadAngle);
  return [(tx * ca - ty * sa) * vMag, (tx * sa + ty * ca) * vMag];
}

export function initAtomShader(
  container: HTMLElement,
  onReadout?: (r: FieldReadout) => void
) {
  const glCanvas = container.querySelector<HTMLCanvasElement>('[data-atom-gl]');
  const overCanvas = container.querySelector<HTMLCanvasElement>('[data-atom-over]');
  if (!glCanvas || !overCanvas) return () => {};

  const glMaybe = glCanvas.getContext('webgl2', {
    alpha: false,
    antialias: false,
    powerPreference: 'high-performance',
  });
  const ctx2dMaybe = overCanvas.getContext('2d');

  if (!glMaybe || !ctx2dMaybe) {
    container.classList.add('no-gl');
    return () => {};
  }
  const gl: WebGL2RenderingContext = glMaybe;
  const ctx2d: CanvasRenderingContext2D = ctx2dMaybe;

  const vs = compileShader(gl, gl.VERTEX_SHADER, VERT_SRC);
  const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAG_SRC);
  if (!vs || !fs) {
    container.classList.add('no-gl');
    return () => {};
  }

  const prog = gl.createProgram()!;
  gl.attachShader(prog, vs);
  gl.attachShader(prog, fs);
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
    console.error(gl.getProgramInfoLog(prog));
    container.classList.add('no-gl');
    return () => {};
  }
  gl.useProgram(prog);

  const vao = gl.createVertexArray();
  gl.bindVertexArray(vao);

  const uRes = gl.getUniformLocation(prog, 'u_res');
  const uTime = gl.getUniformLocation(prog, 'u_time');
  const uMouse = gl.getUniformLocation(prog, 'u_mouse');
  const uMouseActive = gl.getUniformLocation(prog, 'u_mouseActive');
  const uMode = gl.getUniformLocation(prog, 'u_mode');
  const uStateA = gl.getUniformLocation(prog, 'u_stateA');
  const uStateB = gl.getUniformLocation(prog, 'u_stateB');
  const uMorph = gl.getUniformLocation(prog, 'u_morph');
  const uPulse = gl.getUniformLocation(prog, 'u_pulse');
  const uPulsePos = gl.getUniformLocation(prog, 'u_pulsePos');
  const uOffsetX = gl.getUniformLocation(prog, 'u_offsetX');

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const PIXEL_SCALE = 3;

  let cssW = 1;
  let cssH = 1;
  let glW = 1;
  let glH = 1;
  let offsetX = 0.27;

  let mode: FieldMode = 'harmonic';
  let stateA = 0;
  let stateB = 0;
  let morph = 1;
  let pulse = 1;
  const pulsePos = { x: 0.25, y: 0.0 };

  const mouse = { x: 0, y: 0, sx: 0, sy: 0, active: false, smoothActive: 0 };
  let clickRings: { x: number; y: number; r: number; alpha: number }[] = [];
  let orbits: OrbitParticle[] = [];

  function coreCenter() {
    const minDim = Math.min(cssW, cssH);
    return {
      cx: cssW * 0.5 + offsetX * minDim,
      cy: cssH * 0.5,
      scale: minDim * 0.395,
    };
  }

  function resize() {
    const rect = container.getBoundingClientRect();
    cssW = Math.max(1, Math.floor(rect.width));
    cssH = Math.max(1, Math.floor(rect.height));
    glW = Math.max(64, Math.floor(cssW / PIXEL_SCALE));
    glH = Math.max(64, Math.floor(cssH / PIXEL_SCALE));

    glCanvas!.width = glW;
    glCanvas!.height = glH;
    gl.viewport(0, 0, glW, glH);

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    overCanvas!.width = Math.floor(cssW * dpr);
    overCanvas!.height = Math.floor(cssH * dpr);
    ctx2d.setTransform(dpr, 0, 0, dpr, 0, 0);

    offsetX = cssW >= 900 ? 0.27 : cssW >= 640 ? 0.16 : 0.0;
  }
  resize();

  function modeToInt(m: FieldMode) {
    return m === 'harmonic' ? 0 : m === 'attractor' ? 1 : 2;
  }

  function launchOrbitBurst(clientX: number, clientY: number) {
    const rect = container.getBoundingClientRect();
    const px = clientX - rect.left;
    const py = clientY - rect.top;
    const { cx, cy, scale } = coreCenter();

    // Normalized position relative to core
    let rx = (px - cx) / scale;
    let ry = (py - cy) / scale;
    const dist = Math.hypot(rx, ry);
    if (dist < 0.22) {
      rx = 0.65;
      ry = -0.35;
    }

    // Spawn 5 braided symplectic test particles fanning into crisp curved orbits
    const fan = [-0.26, -0.12, 0, 0.12, 0.26];
    const speeds = [0.84, 0.94, 1.0, 1.07, 1.15];
    for (let i = 0; i < fan.length; i++) {
      const [vx, vy] = launchVelocity(rx, ry, fan[i], speeds[i]);
      orbits.push({
        x: rx,
        y: ry,
        vx,
        vy,
        life: 0,
        maxLife: 9.5 + i * 0.7,
        clay: i === 2,
        trail: [{ x: rx, y: ry }],
      });
    }
    if (orbits.length > 45) {
      orbits = orbits.slice(orbits.length - 45);
    }

    // Localized ripple on shader + crisp click ring
    pulse = 0;
    pulsePos.x = (px / cssW) * 2 - 1;
    pulsePos.y = -((py / cssH) * 2 - 1);
    clickRings.push({ x: px, y: py, r: 5, alpha: 0.85 });
  }

  function shiftEigenstate() {
    mode = 'harmonic';
    stateA = stateB;
    stateB = (stateB + 1) % EIGENSTATES.length;
    morph = 0;
    pulse = 0;
    const { cx, cy } = coreCenter();
    pulsePos.x = offsetX;
    pulsePos.y = 0;
    clickRings.push({ x: cx, y: cy, r: 10, alpha: 0.85 });
  }

  function setMode(next: FieldMode) {
    mode = next;
    pulse = 0;
    const { cx, cy } = coreCenter();
    clickRings.push({ x: cx, y: cy, r: 12, alpha: 0.75 });
  }

  function onPointerMove(e: PointerEvent) {
    const rect = container.getBoundingClientRect();
    mouse.sx = e.clientX - rect.left;
    mouse.sy = e.clientY - rect.top;
    mouse.x = (mouse.sx / cssW) * 2 - 1;
    mouse.y = -((mouse.sy / cssH) * 2 - 1);
    mouse.active = true;
  }

  function onPointerLeave() {
    mouse.active = false;
  }

  function onClick(e: MouseEvent) {
    const target = e.target as HTMLElement | null;
    if (target && target.closest('a, button')) return;
    launchOrbitBurst(e.clientX, e.clientY);
  }

  const onModeEvent = (e: Event) => {
    const detail = (e as CustomEvent<FieldMode>).detail;
    if (detail === 'harmonic' || detail === 'attractor' || detail === 'wave') {
      setMode(detail);
    }
  };
  const onMorphEvent = () => shiftEigenstate();
  const onClearEvent = () => {
    orbits = [];
  };

  container.addEventListener('pointermove', onPointerMove, { passive: true });
  container.addEventListener('pointerleave', onPointerLeave);
  container.addEventListener('click', onClick);
  window.addEventListener('field:mode', onModeEvent);
  window.addEventListener('field:morph', onMorphEvent);
  window.addEventListener('field:clear', onClearEvent);

  const ro = new ResizeObserver(() => resize());
  ro.observe(container);

  let visible = true;
  const io = new IntersectionObserver(
    (entries) => {
      visible = entries[0]?.isIntersecting ?? true;
    },
    { threshold: 0.02 }
  );
  io.observe(container);

  let rafId = 0;
  let lastNow = performance.now();
  let simTime = 1.4;
  let fpsFrames = 0;
  let fpsLast = performance.now();
  let currentFps = 60;
  let readoutTimer = 0;

  function stepAndDrawOverlay(dt: number) {
    ctx2d.clearRect(0, 0, cssW, cssH);
    const { cx, cy, scale } = coreCenter();

    // 1. Expanding launch rings
    clickRings = clickRings.filter((ring) => ring.alpha > 0.025);
    for (const ring of clickRings) {
      ring.r += dt * 260;
      ring.alpha *= Math.pow(0.06, dt);
      ctx2d.save();
      ctx2d.strokeStyle = `rgba(204, 109, 77, ${ring.alpha.toFixed(3)})`;
      ctx2d.lineWidth = 1.4;
      ctx2d.setLineDash([4, 4]);
      ctx2d.beginPath();
      ctx2d.arc(ring.x, ring.y, ring.r, 0, Math.PI * 2);
      ctx2d.stroke();
      ctx2d.restore();
    }

    // 2. Step & render active launched orbiting particles (symplectic velocity-Verlet / RK2)
    const subSteps = 3;
    const h = (dt * 1.15) / subSteps;

    orbits = orbits.filter((p) => p.life < p.maxLife);
    for (const p of orbits) {
      p.life += dt;
      for (let s = 0; s < subSteps; s++) {
        const [ax, ay] = accelAt(p.x, p.y, mode);
        p.vx += ax * h;
        p.vy += ay * h;
        p.x += p.vx * h;
        p.y += p.vy * h;
      }

      p.trail.push({ x: p.x, y: p.y });
      if (p.trail.length > 64) p.trail.shift();

      const fade = Math.min(1, (p.maxLife - p.life) * 0.8);
      if (p.trail.length > 1) {
        ctx2d.save();
        ctx2d.beginPath();
        for (let i = 0; i < p.trail.length; i++) {
          const sx = cx + p.trail[i].x * scale;
          const sy = cy + p.trail[i].y * scale;
          if (i === 0) ctx2d.moveTo(sx, sy);
          else ctx2d.lineTo(sx, sy);
        }
        ctx2d.strokeStyle = p.clay
          ? `rgba(204, 109, 77, ${(0.72 * fade).toFixed(3)})`
          : `rgba(242, 239, 233, ${(0.34 * fade).toFixed(3)})`;
        ctx2d.lineWidth = p.clay ? 1.5 : 1;
        ctx2d.stroke();
        ctx2d.restore();
      }

      // Crisp square pixel head
      const hx = cx + p.x * scale;
      const hy = cy + p.y * scale;
      ctx2d.fillStyle = p.clay
        ? `rgba(204, 109, 77, ${fade.toFixed(3)})`
        : `rgba(242, 239, 233, ${(0.9 * fade).toFixed(3)})`;
      ctx2d.fillRect(Math.round(hx) - 2, Math.round(hy) - 2, 4, 4);
    }

    // 3. Live trajectory preview curve when hovering over the field!
    if (mouse.active && cssW >= 640) {
      const rx0 = (mouse.sx - cx) / scale;
      const ry0 = (mouse.sy - cy) / scale;
      const dist = Math.hypot(rx0, ry0);

      if (dist > 0.16 && dist < 2.3) {
        let tx = rx0;
        let ty = ry0;
        let [tvx, tvy] = launchVelocity(rx0, ry0, 0, 1);

        ctx2d.save();
        ctx2d.beginPath();
        ctx2d.moveTo(mouse.sx, mouse.sy);
        const stepH = 0.055;
        for (let k = 0; k < 44; k++) {
          const [ax, ay] = accelAt(tx, ty, mode);
          tvx += ax * stepH;
          tvy += ay * stepH;
          tx += tvx * stepH;
          ty += tvy * stepH;
          ctx2d.lineTo(cx + tx * scale, cy + ty * scale);
        }
        ctx2d.strokeStyle = 'rgba(242, 239, 233, 0.36)';
        ctx2d.lineWidth = 1;
        ctx2d.setLineDash([3, 5]);
        ctx2d.stroke();
        ctx2d.setLineDash([]);

        // Minimal crosshair at launch point
        const s = 9;
        ctx2d.strokeStyle = 'rgba(204, 109, 77, 0.9)';
        ctx2d.lineWidth = 1.4;
        ctx2d.beginPath();
        ctx2d.moveTo(mouse.sx - s, mouse.sy);
        ctx2d.lineTo(mouse.sx - 3, mouse.sy);
        ctx2d.moveTo(mouse.sx + 3, mouse.sy);
        ctx2d.lineTo(mouse.sx + s, mouse.sy);
        ctx2d.moveTo(mouse.sx, mouse.sy - s);
        ctx2d.lineTo(mouse.sx, mouse.sy - 3);
        ctx2d.moveTo(mouse.sx, mouse.sy + 3);
        ctx2d.lineTo(mouse.sx, mouse.sy + s);
        ctx2d.stroke();
        ctx2d.restore();
      }
    }
  }

  function pushReadout() {
    if (!onReadout) return;
    const st = EIGENSTATES[stateB];
    const formula =
      mode === 'harmonic'
        ? `${st.label} · ${st.name}`
        : mode === 'attractor'
          ? 'Euler-Hopf phase torus'
          : 'Standing wave interference';

    let probeText = 'Hover to preview trajectory · Click anywhere to launch particles into orbit';
    if (mouse.active) {
      const { cx, cy, scale } = coreCenter();
      const rx = (mouse.sx - cx) / scale;
      const ry = -(mouse.sy - cy) / scale;
      const r = Math.hypot(rx, ry);
      const theta = ((Math.atan2(ry, rx) * 180) / Math.PI + 360) % 360;
      const angMom = Math.sqrt(0.84 * r);
      probeText = `r=${r.toFixed(2)}  θ=${theta.toFixed(0)}°  L=${angMom.toFixed(2)}  click to launch 5 orbits`;
    } else if (orbits.length > 0) {
      probeText = `${orbits.length} live trajectories integrating (symplectic RK2) · click to add more`;
    }

    onReadout({
      mode,
      stateLabel: st.label,
      formula,
      rayCount: glW * glH,
      fps: currentFps,
      orbitCount: orbits.length,
      probeText,
    });
  }

  function frame(now: number) {
    rafId = requestAnimationFrame(frame);
    if (!visible) {
      lastNow = now;
      return;
    }

    const dt = Math.min(0.05, (now - lastNow) / 1000);
    lastNow = now;

    if (!reducedMotion) {
      simTime += dt;
    }
    if (morph < 1) morph = Math.min(1, morph + dt * 1.45);
    if (pulse < 1) pulse = Math.min(1, pulse + dt * 1.1);

    const targetAct = mouse.active ? 1 : 0;
    mouse.smoothActive += (targetAct - mouse.smoothActive) * Math.min(1, dt * 6);

    gl.uniform2f(uRes, glW, glH);
    gl.uniform1f(uTime, simTime);
    gl.uniform2f(uMouse, mouse.x, mouse.y);
    gl.uniform1f(uMouseActive, mouse.smoothActive);
    gl.uniform1i(uMode, modeToInt(mode));
    gl.uniform1f(uStateA, stateA);
    gl.uniform1f(uStateB, stateB);
    gl.uniform1f(uMorph, morph * morph * (3 - 2 * morph));
    gl.uniform1f(uPulse, pulse);
    gl.uniform2f(uPulsePos, pulsePos.x, pulsePos.y);
    gl.uniform1f(uOffsetX, offsetX);

    gl.drawArrays(gl.TRIANGLES, 0, 3);
    stepAndDrawOverlay(dt);

    fpsFrames += 1;
    if (now - fpsLast >= 600) {
      currentFps = Math.round((fpsFrames * 1000) / (now - fpsLast));
      fpsFrames = 0;
      fpsLast = now;
    }

    readoutTimer += dt;
    if (readoutTimer >= 0.12) {
      readoutTimer = 0;
      pushReadout();
    }
  }

  pushReadout();
  rafId = requestAnimationFrame(frame);

  return () => {
    cancelAnimationFrame(rafId);
    ro.disconnect();
    io.disconnect();
    container.removeEventListener('pointermove', onPointerMove);
    container.removeEventListener('pointerleave', onPointerLeave);
    container.removeEventListener('click', onClick);
    window.removeEventListener('field:mode', onModeEvent);
    window.removeEventListener('field:morph', onMorphEvent);
    window.removeEventListener('field:clear', onClearEvent);
    gl.deleteProgram(prog);
    gl.deleteShader(vs);
    gl.deleteShader(fs);
    gl.deleteVertexArray(vao);
  };
}
