// The doodle parts library. Every monster is a recipe built from these parts on a 200×200 page.
// Shapes are wobbly closed curves (seeded from their own position so they never change between
// renders), drawn like a biro doodle: a flat pastel fill printed slightly off-register, then a thick
// uneven ink outline, then a faint second sketch pass. A displacement filter (see WobbleDefs) adds
// the final hand-drawn shake.
import { createContext, useContext, type ReactNode } from 'react';

export const INK = '#1d1a2b';

/** Pen context: normal biro, or the teacher's red pen (Red Pen secret rares). */
export interface Pen {
  ink: string;
  fill: (c: string) => string;
  redpen: boolean;
}
const NORMAL_PEN: Pen = { ink: INK, fill: (c) => c, redpen: false };
export const RED_PEN: Pen = {
  ink: '#d7263d',
  // The teacher redraws it with just a red biro: fills fade to pale pinks, dark fills get hatching.
  fill: (c) => {
    if (c === 'none' || c === 'transparent') return c;
    const l = lum(c);
    if (l < 0.35) return '#f7b8c0';
    if (l < 0.7) return '#ffdde1';
    return '#fff7f6';
  },
  redpen: true,
};
/** Set 2's secrets: redrawn by the teacher in blue biro. */
export const BLUE_PEN: Pen = {
  ink: '#2350c8',
  fill: (c) => {
    if (c === 'none' || c === 'transparent') return c;
    const l = lum(c);
    if (l < 0.35) return '#b8cdf7';
    if (l < 0.7) return '#dde8ff';
    return '#f6f9ff';
  },
  redpen: true,
};
export const PenContext = createContext<Pen>(NORMAL_PEN);
export const usePen = () => useContext(PenContext);

function lum(hex: string) {
  const h = hex.replace('#', '');
  if (h.length < 6) return 0.8;
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
  return 0.299 * r + 0.587 * g + 0.114 * b;
}

// ───────────────────────── maths

export function rng(seed: number) {
  let a = seed >>> 0 || 1;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const hash = (...n: number[]) => n.reduce((h, v) => Math.imul(h ^ Math.round(v * 97), 2654435761) >>> 0, 2166136261);

type P = [number, number];
const f = (n: number) => Math.round(n * 10) / 10;

/** Smooth (Catmull-Rom) path through points. */
export function smooth(pts: P[], closed: boolean, tension = 1) {
  const n = pts.length;
  if (n < 2) return '';
  const get = (i: number) => (closed ? pts[(i + n) % n] : pts[Math.max(0, Math.min(n - 1, i))]);
  let d = `M${f(pts[0][0])},${f(pts[0][1])}`;
  const last = closed ? n : n - 1;
  for (let i = 0; i < last; i++) {
    const p0 = get(i - 1), p1 = get(i), p2 = get(i + 1), p3 = get(i + 2);
    const c1: P = [p1[0] + ((p2[0] - p0[0]) / 6) * tension, p1[1] + ((p2[1] - p0[1]) / 6) * tension];
    const c2: P = [p2[0] - ((p3[0] - p1[0]) / 6) * tension, p2[1] - ((p3[1] - p1[1]) / 6) * tension];
    d += ` C${f(c1[0])},${f(c1[1])} ${f(c2[0])},${f(c2[1])} ${f(p2[0])},${f(p2[1])}`;
  }
  return closed ? d + 'Z' : d;
}

/** Points on a wobbly ellipse. `pinch` squashes the top (>0) or bottom (<0) to make pear shapes. */
export function blobPts(cx: number, cy: number, rx: number, ry: number, o: { wob?: number; n?: number; rot?: number; pinch?: number; seed?: number } = {}): P[] {
  const n = o.n ?? 9;
  const r = rng(o.seed ?? hash(cx, cy, rx, ry));
  const wob = o.wob ?? 0.05;
  const rot = ((o.rot ?? 0) * Math.PI) / 180;
  const pts: P[] = [];
  const off = r() * Math.PI * 2;
  for (let i = 0; i < n; i++) {
    const a = off + (i / n) * Math.PI * 2;
    const k = 1 + (r() - 0.5) * 2 * wob;
    let x = Math.cos(a) * rx * k;
    const y = Math.sin(a) * ry * k;
    if (o.pinch) x *= 1 - o.pinch * (-Math.sin(a) * 0.5 + 0.5) * 0.6 + o.pinch * 0.15;
    pts.push([cx + x * Math.cos(rot) - y * Math.sin(rot), cy + x * Math.sin(rot) + y * Math.cos(rot)]);
  }
  return pts;
}

export const blob = (cx: number, cy: number, rx: number, ry: number, o?: Parameters<typeof blobPts>[4]) => smooth(blobPts(cx, cy, rx, ry, o), true);

/** Jitter a polyline a touch so straight strokes look hand-drawn. */
function jitterPts(pts: P[], amt: number) {
  const r = rng(hash(...pts.flat()));
  return pts.map(([x, y]) => [x + (r() - 0.5) * amt, y + (r() - 0.5) * amt] as P);
}

// ───────────────────────── core ink shapes

interface InkProps {
  d: string;
  fill?: string;
  sw?: number;
  /** Faint second sketch pass on the outline. */
  sketch?: boolean;
  /** Fill printed off-register, like a quick felt-tip colouring. */
  offset?: boolean;
  opacity?: number;
}

/** A filled shape with a thick ink outline. */
export function Ink({ d, fill = '#fff', sw = 4.5, sketch, offset = true, opacity }: InkProps) {
  const pen = usePen();
  const fc = pen.fill(fill);
  return (
    <g opacity={opacity}>
      {fc !== 'none' && <path d={d} fill={fc} transform={offset ? 'translate(1.6 1.4)' : undefined} />}
      {pen.redpen && fill !== 'none' && lum(fill) < 0.5 && <path d={d} fill="url(#mm-hatch)" />}
      <path d={d} fill="none" stroke={pen.ink} strokeWidth={sw} strokeLinejoin="round" strokeLinecap="round" />
      {sketch && <path d={d} fill="none" stroke={pen.ink} strokeWidth={sw * 0.3} opacity={0.55} transform="translate(-1.6 1) rotate(0.8 100 100)" />}
    </g>
  );
}

/** An open ink stroke through points. */
export function Line({ pts, sw = 4, color, smoothIt = true, jitter = 1.2, opacity, cap = 'round' }: { pts: P[]; sw?: number; color?: string; smoothIt?: boolean; jitter?: number; opacity?: number; cap?: 'round' | 'butt' }) {
  const pen = usePen();
  const j = jitter ? jitterPts(pts, jitter) : pts;
  const d = smoothIt ? smooth(j, false) : 'M' + j.map((p) => p.map(f).join(',')).join(' L');
  return <path d={d} fill="none" stroke={color ? pen.fill(color) === color && !pen.redpen ? color : pen.ink : pen.ink} strokeWidth={sw} strokeLinecap={cap} strokeLinejoin="round" opacity={opacity} />;
}

export function Blob(p: { cx: number; cy: number; rx: number; ry: number; fill?: string; sw?: number; rot?: number; wob?: number; pinch?: number; n?: number; sketch?: boolean; seed?: number }) {
  return <Ink d={blob(p.cx, p.cy, p.rx, p.ry, { rot: p.rot, wob: p.wob, pinch: p.pinch, n: p.n, seed: p.seed })} fill={p.fill} sw={p.sw} sketch={p.sketch} />;
}

/** Closed wobbly shape through hand-placed points (for beaks, fins, crests, tails). */
export function Shape({ pts, fill, sw, tension = 1, sketch }: { pts: P[]; fill?: string; sw?: number; tension?: number; sketch?: boolean }) {
  return <Ink d={smooth(jitterPts(pts, 1), true, tension)} fill={fill} sw={sw} sketch={sketch} />;
}

/** Sharp-cornered closed shape (beaks, teeth, bolts). */
export function Poly({ pts, fill, sw = 4 }: { pts: P[]; fill?: string; sw?: number }) {
  const j = jitterPts(pts, 1.2);
  return <Ink d={'M' + j.map((p) => p.map(f).join(',')).join(' L') + 'Z'} fill={fill} sw={sw} />;
}

// ───────────────────────── faces

export type EyeKind = 'googly' | 'dot' | 'pale' | 'sleepy' | 'angry' | 'swirl' | 'wide' | 'happy' | 'shifty';

/** An eye. `look` nudges the pupil (-1..1 on each axis). */
export function Eye({ x, y, r = 9, kind = 'googly', look = [0, 0], brow, lid = '#c9c1dd', pale: paleIris }: { x: number; y: number; r?: number; kind?: EyeKind; look?: P; brow?: number; lid?: string; pale?: boolean }) {
  const pen = usePen();
  const pale = kind === 'pale' || paleIris;
  const ink = pen.ink;
  if (kind === 'dot') return <circle cx={x + look[0] * 2} cy={y + look[1] * 2} r={r * 0.45} fill={ink} />;
  if (kind === 'happy') return <Line pts={[[x - r, y + 2], [x, y - r * 0.6], [x + r, y + 2]]} sw={3.6} jitter={0.4} />;
  if (kind === 'swirl') {
    const pts: P[] = [];
    for (let i = 0; i < 26; i++) {
      const a = i * 0.55;
      const rr = (i / 26) * r;
      pts.push([x + Math.cos(a) * rr, y + Math.sin(a) * rr]);
    }
    return (
      <g>
        <Blob cx={x} cy={y} rx={r} ry={r} fill="#fff" sw={3.4} />
        <Line pts={pts} sw={2} jitter={0} />
      </g>
    );
  }
  const pr = pale ? r * 0.28 : kind === 'wide' ? r * 0.32 : r * 0.48;
  const px = x + look[0] * (r - pr - 1.5);
  const py = y + look[1] * (r - pr - 1.5);
  return (
    <g>
      <Blob cx={x} cy={y} rx={r} ry={r * 1.04} fill="#fff" sw={3.4} wob={0.04} />
      {pale && <circle cx={x + look[0] * 1.5} cy={y + look[1] * 1.5} r={r * 0.72} fill={pen.redpen ? '#fff' : '#e4e9f2'} stroke={pen.redpen ? ink : '#b9c2d3'} strokeWidth={1.2} />}
      <circle cx={px} cy={py} r={pr} fill={ink} />
      {!pale && <circle cx={px - pr * 0.35} cy={py - pr * 0.4} r={pr * 0.32} fill="#fff" />}
      {kind === 'sleepy' && <Ink d={`M${x - r - 1},${y - 1} Q${x},${y - r * 1.5} ${x + r + 1},${y - 1} Q${x},${y + 2} ${x - r - 1},${y - 1}Z`} fill={pen.fill(lid)} sw={3} offset={false} />}
      {kind === 'shifty' && <Ink d={`M${x - r - 1},${y - r * 0.15} Q${x},${y - r * 1.5} ${x + r + 1},${y - r * 0.15} Q${x},${y - r * 0.05} ${x - r - 1},${y - r * 0.15}Z`} fill={pen.fill(lid)} sw={3} offset={false} />}
      {(kind === 'angry' || brow !== undefined) && <Line pts={[[x - r - 2, y - r - 4 + (brow ?? 4)], [x + r + 2, y - r - 4 - (brow ?? 4)]]} sw={4} />}
    </g>
  );
}

export type MouthKind = 'grin' | 'smirk' | 'o' | 'teeth' | 'tongue' | 'wobble' | 'flat' | 'fangs' | 'cat';

export function Mouth({ x, y, w = 16, kind = 'grin', flip }: { x: number; y: number; w?: number; kind?: MouthKind; flip?: boolean }) {
  const pen = usePen();
  const hw = w / 2;
  const s = flip ? -1 : 1;
  switch (kind) {
    case 'o':
      return <Blob cx={x} cy={y} rx={w * 0.28} ry={w * 0.36} fill="#5b2236" sw={3.2} />;
    case 'flat':
      return <Line pts={[[x - hw, y], [x, y + 1], [x + hw, y - 1]]} sw={3.5} />;
    case 'wobble':
      return <Line pts={[[x - hw, y], [x - hw / 2, y - 3], [x, y + 1], [x + hw / 2, y - 3], [x + hw, y]]} sw={3.2} />;
    case 'smirk':
      return <Line pts={[[x - hw, y + 1], [x, y + 3], [x + hw, y - 4 * s]]} sw={3.6} />;
    case 'cat':
      return <Line pts={[[x - hw, y - 2], [x - hw / 2, y + 3], [x, y - 1], [x + hw / 2, y + 3], [x + hw, y - 2]]} sw={3.2} />;
    case 'teeth':
    case 'fangs':
    case 'tongue':
    case 'grin': {
      const d = `M${x - hw},${y - 2} Q${x},${y + w * 0.75} ${x + hw},${y - 2} Q${x},${y + 3} ${x - hw},${y - 2}Z`;
      return (
        <g>
          <Ink d={d} fill="#5b2236" sw={3.4} offset={false} />
          {kind === 'tongue' && <Blob cx={x + 2} cy={y + w * 0.3} rx={w * 0.22} ry={w * 0.14} fill="#ff8aa8" sw={2.4} />}
          {kind === 'teeth' && <rect x={x - 5} y={y - 1} width={10} height={6} fill="#fff" stroke={pen.ink} strokeWidth={2} />}
          {kind === 'fangs' && (
            <>
              <path d={`M${x - hw * 0.6},${y} l3,6 l3,-5.5Z`} fill="#fff" stroke={pen.ink} strokeWidth={1.6} />
              <path d={`M${x + hw * 0.6},${y} l-3,6 l-3,-5.5Z`} fill="#fff" stroke={pen.ink} strokeWidth={1.6} />
            </>
          )}
        </g>
      );
    }
  }
}

export function Blush({ x, y, r = 6 }: { x: number; y: number; r?: number }) {
  const pen = usePen();
  return <ellipse cx={x} cy={y} rx={r} ry={r * 0.6} fill={pen.redpen ? 'url(#mm-hatch)' : '#ff8fb1'} opacity={pen.redpen ? 1 : 0.55} />;
}

/** Quick zig-zag shading scribble. */
export function Scribble({ x, y, w = 18, h = 10, n = 5, rot = -25, color, sw = 1.8, opacity = 0.45 }: { x: number; y: number; w?: number; h?: number; n?: number; rot?: number; color?: string; sw?: number; opacity?: number }) {
  const pen = usePen();
  const pts: P[] = [];
  for (let i = 0; i <= n; i++) pts.push([x + (i / n) * w, y + (i % 2 ? h : 0)]);
  return (
    <path
      d={'M' + pts.map((p) => p.map(f).join(',')).join(' L')}
      fill="none"
      stroke={pen.redpen ? pen.ink : color ?? pen.ink}
      strokeWidth={sw}
      strokeLinecap="round"
      strokeLinejoin="round"
      opacity={opacity}
      transform={`rotate(${rot} ${x + w / 2} ${y + h / 2})`}
    />
  );
}

/** Little "motion" or "surprise" ticks around something. */
export function Ticks({ x, y, r = 20, n = 3, from = -150, to = -30, len = 7 }: { x: number; y: number; r?: number; n?: number; from?: number; to?: number; len?: number }) {
  const out: ReactNode[] = [];
  for (let i = 0; i < n; i++) {
    const a = ((from + ((to - from) * i) / Math.max(1, n - 1)) * Math.PI) / 180;
    out.push(<Line key={i} pts={[[x + Math.cos(a) * r, y + Math.sin(a) * r], [x + Math.cos(a) * (r + len), y + Math.sin(a) * (r + len)]]} sw={2.6} jitter={0.3} />);
  }
  return <>{out}</>;
}

// ───────────────────────── bodies and limbs

/** Bird / stick leg with three toes. */
export function BirdLeg({ x, y, len = 16, fill = '#f2a03d', toe = 7, lean = 0 }: { x: number; y: number; len?: number; fill?: string; toe?: number; lean?: number }) {
  const pen = usePen();
  const fx = x + lean;
  const fy = y + len;
  const col = pen.redpen ? pen.ink : fill;
  return (
    <g>
      <Line pts={[[x, y], [fx, fy]]} sw={7} jitter={0.5} />
      <Line pts={[[x, y], [fx, fy]]} sw={3.2} color={col} jitter={0} />
      {[-1, 0, 1].map((k) => (
        <g key={k}>
          <Line pts={[[fx, fy], [fx + k * toe + 3, fy + 3 + Math.abs(k) * -1]]} sw={6.5} jitter={0.3} />
          <Line pts={[[fx, fy], [fx + k * toe + 3, fy + 3 + Math.abs(k) * -1]]} sw={2.8} color={col} jitter={0} />
        </g>
      ))}
    </g>
  );
}

/** Stubby rounded leg/arm. */
export function Stub({ x, y, w = 12, h = 18, rot = 0, fill = '#fff', foot }: { x: number; y: number; w?: number; h?: number; rot?: number; fill?: string; foot?: string }) {
  return (
    <g transform={`rotate(${rot} ${x} ${y})`}>
      <Blob cx={x} cy={y + h / 2} rx={w / 2} ry={h / 2 + 2} fill={fill} sw={4} />
      {foot && <Blob cx={x + 2} cy={y + h} rx={w / 2 + 3} ry={4.5} fill={foot} sw={3.6} />}
    </g>
  );
}

/** A wing: a blob with scallop feather marks. */
export function Wing({ cx, cy, rx = 20, ry = 12, rot = 0, fill = '#fff', feathers = 3, featherColor }: { cx: number; cy: number; rx?: number; ry?: number; rot?: number; fill?: string; feathers?: number; featherColor?: string }) {
  const marks: ReactNode[] = [];
  for (let i = 0; i < feathers; i++) {
    const t = (i + 1) / (feathers + 1);
    const x = cx - rx * 0.7 + t * rx * 1.4;
    marks.push(<Line key={i} pts={[[x - 4, cy + ry * 0.15], [x, cy + ry * 0.6], [x + 4, cy + ry * 0.15]]} sw={2.2} jitter={0.4} color={featherColor} />);
  }
  return (
    <g transform={`rotate(${rot} ${cx} ${cy})`}>
      <Blob cx={cx} cy={cy} rx={rx} ry={ry} fill={fill} sw={4} pinch={-0.4} />
      {marks}
    </g>
  );
}

/** Ground shadow scribble. */
export function Ground({ x = 100, y = 188, w = 70 }: { x?: number; y?: number; w?: number }) {
  const pen = usePen();
  return <ellipse cx={x} cy={y} rx={w / 2} ry={5} fill={pen.redpen ? 'none' : 'rgba(29,26,43,0.13)'} stroke={pen.redpen ? pen.ink : 'none'} strokeDasharray="3 4" strokeWidth={1.5} />;
}

// ───────────────────────── element add-ons

export function Flame({ x, y, s = 1, rot = 0 }: { x: number; y: number; s?: number; rot?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <Shape pts={[[0, -26], [9, -10], [13, 2], [7, 11], [-7, 11], [-13, 2], [-7, -8], [-4, -2]]} fill="#ff9f5a" sw={3.6} />
      <Shape pts={[[0, -10], [5, 0], [4, 7], [-4, 7], [-5, 1]]} fill="#ffe066" sw={2.6} />
    </g>
  );
}

export function Drop({ x, y, s = 1, rot = 0, fill = '#8fd3ff' }: { x: number; y: number; s?: number; rot?: number; fill?: string }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <Shape pts={[[0, -14], [6, -3], [8, 4], [0, 10], [-8, 4], [-6, -3]]} fill={fill} sw={3.2} />
      <path d="M-3,2 q0,3 3,4" stroke="#fff" strokeWidth={2} fill="none" strokeLinecap="round" />
    </g>
  );
}

export function Leaf({ x, y, s = 1, rot = 0, fill = '#9be38f' }: { x: number; y: number; s?: number; rot?: number; fill?: string }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <Shape pts={[[0, 0], [8, -8], [18, -10], [14, 0], [6, 5]]} fill={fill} sw={3.2} />
      <Line pts={[[1, 0], [9, -3], [15, -7]]} sw={1.8} jitter={0} />
    </g>
  );
}

export function Bolt({ x, y, s = 1, rot = 0 }: { x: number; y: number; s?: number; rot?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <Poly pts={[[2, -18], [-9, 2], [-1, 2], [-5, 18], [9, -4], [1, -4], [6, -18]]} fill="#fff04d" sw={3.4} />
    </g>
  );
}

export function Snowflake({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {[0, 60, 120].map((a) => (
        <g key={a} transform={`rotate(${a})`}>
          <Line pts={[[0, -10], [0, 10]]} sw={2.6} jitter={0.4} />
          <Line pts={[[-3, -7], [0, -5], [3, -7]]} sw={1.8} jitter={0.2} />
          <Line pts={[[-3, 7], [0, 5], [3, 7]]} sw={1.8} jitter={0.2} />
        </g>
      ))}
    </g>
  );
}

export function Icicle({ x, y, len = 14, w = 6 }: { x: number; y: number; len?: number; w?: number }) {
  return <Poly pts={[[x - w / 2, y], [x + w / 2, y], [x + 0.5, y + len]]} fill="#d3f1ff" sw={2.8} />;
}

export function Pebble({ x, y, r = 8, fill = '#cfc6b8' }: { x: number; y: number; r?: number; fill?: string }) {
  return (
    <g>
      <Blob cx={x} cy={y} rx={r} ry={r * 0.75} fill={fill} sw={3.2} wob={0.15} n={6} />
      <Line pts={[[x - r * 0.4, y - r * 0.15], [x - r * 0.1, y - r * 0.35]]} sw={1.6} jitter={0} opacity={0.6} />
    </g>
  );
}

export function Swirl({ x, y, s = 1, rot = 0 }: { x: number; y: number; s?: number; rot?: number }) {
  const pts: P[] = [];
  for (let i = 0; i < 22; i++) {
    const a = i * 0.5;
    const r = 2 + i * 0.75;
    pts.push([Math.cos(a) * r, Math.sin(a) * r]);
  }
  pts.push([22, -2], [34, -4]);
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <Line pts={pts} sw={3} jitter={0.3} />
    </g>
  );
}

export function Wisp({ x, y, s = 1, rot = 0 }: { x: number; y: number; s?: number; rot?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <Shape pts={[[0, -14], [9, -8], [10, 4], [12, 12], [5, 9], [0, 14], [-5, 9], [-11, 12], [-9, 3], [-9, -8]]} fill="#f3eefe" sw={3} />
      <circle cx={-3.5} cy={-3} r={1.8} fill={INK} />
      <circle cx={3.5} cy={-3} r={1.8} fill={INK} />
      <ellipse cx={0} cy={3} rx={2} ry={2.6} fill={INK} />
    </g>
  );
}

export function Sparkle({ x, y, s = 1, fill = '#fff36b' }: { x: number; y: number; s?: number; fill?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <Poly pts={[[0, -11], [3, -3], [11, 0], [3, 3], [0, 11], [-3, 3], [-11, 0], [-3, -3]]} fill={fill} sw={2.6} />
    </g>
  );
}

/** Shared defs: the hatching used by the red pen. Wobble filters are added by the renderer. */
export function SharedDefs() {
  return (
    <pattern id="mm-hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(40)">
      <line x1="0" y1="0" x2="0" y2="6" stroke="#d7263d" strokeWidth="1.6" opacity="0.8" />
    </pattern>
  );
}
