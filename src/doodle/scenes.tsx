// One-of-a-kind scene art for every Rare, Holo, Full Art and Red Pen card. Each scene puts the monster
// in a real setting from its home region (a Cornish harbour, a Manc mill, Blackpool prom), drawn with
// the same parts and pen as the monster so the two belong together.
// Window scenes are 220×200 (the card's art window); full arts are 200×282 (the whole card).
// Holo scenes leave the sky out, so the card's holo mosaic shimmers through as the sky.
import type { ReactNode } from 'react';
import { RECIPES, Jackdaw } from './monsters';
import { Blob, Drop, Flame, Ink, Leaf, Line, Pebble, Poly, Shape, Sparkle, Swirl, Wisp, blob, usePen } from './parts';

export interface Scene {
  w: number;
  h: number;
  /** Title shown on the inspect view. */
  title: string;
  draw: () => ReactNode;
}

type P = [number, number];

// ───────────────────────────── scenery parts

function Sky({ w, h, top, bottom }: { w: number; h: number; top: string; bottom: string }) {
  const pen = usePen();
  if (pen.redpen) return null;
  return (
    <>
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={top} />
          <stop offset="1" stopColor={bottom} />
        </linearGradient>
      </defs>
      <rect x={-10} y={-10} width={w + 20} height={h + 20} fill="url(#sky)" />
    </>
  );
}

/** A flat, un-outlined patch of colour (for light and shade). */
function Tone({ d, fill, opacity }: { d: string; fill: string; opacity?: number }) {
  const pen = usePen();
  return <path d={d} fill={pen.redpen ? 'none' : fill} opacity={opacity} />;
}

function Sun({ x, y, r = 14 }: { x: number; y: number; r?: number }) {
  const rays: ReactNode[] = [];
  for (let i = 0; i < 9; i++) {
    const a = (i / 9) * Math.PI * 2 + 0.3;
    rays.push(<Line key={i} pts={[[x + Math.cos(a) * (r + 5), y + Math.sin(a) * (r + 5)], [x + Math.cos(a) * (r + 11), y + Math.sin(a) * (r + 11)]]} sw={2.6} jitter={0.4} />);
  }
  return (
    <g>
      {rays}
      <Blob cx={x} cy={y} rx={r} ry={r} fill="#fff06b" sw={3.4} />
    </g>
  );
}

function Cloud({ x, y, s = 1, fill = '#ffffff' }: { x: number; y: number; s?: number; fill?: string }) {
  const d = 'M-30,10 C-42,10 -40,-6 -28,-6 C-28,-20 -6,-24 0,-12 C6,-24 28,-20 26,-6 C40,-8 42,10 30,10 Z';
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <Ink d={d} fill={fill} sw={3.2 / s} />
    </g>
  );
}

/** Sea or canal water from y down, with a wavy top edge. */
function Water({ y, w, h, fill, amp = 2.5, period = 22 }: { y: number; w: number; h: number; fill: string; amp?: number; period?: number }) {
  let d = `M-6,${y}`;
  for (let x = -6; x < w + 6; x += period) d += ` q${period / 4},${-amp} ${period / 2},0 t${period / 2},0`;
  d += ` L${w + 6},${h + 6} L-6,${h + 6} Z`;
  return <Ink d={d} fill={fill} sw={3} />;
}

function Ripples({ pts }: { pts: P[] }) {
  return (
    <>
      {pts.map(([x, y], i) => (
        <Line key={i} pts={[[x, y], [x + 5, y - 1.5], [x + 10, y]]} sw={1.8} jitter={0} opacity={0.6} />
      ))}
    </>
  );
}

function Rain({ x0, x1, y0, y1, n, len = 9, seed = 1 }: { x0: number; x1: number; y0: number; y1: number; n: number; len?: number; seed?: number }) {
  const out: ReactNode[] = [];
  let a = seed * 9301;
  const r = () => ((a = (a * 9301 + 49297) % 233280) / 233280);
  for (let i = 0; i < n; i++) {
    const x = x0 + r() * (x1 - x0);
    const y = y0 + r() * (y1 - y0);
    out.push(<Line key={i} pts={[[x, y], [x - len * 0.35, y + len]]} sw={1.8} jitter={0} opacity={0.55} />);
  }
  return <>{out}</>;
}

/** Brick courses on a wall. */
function Bricks({ x, y, w, h, row = 7, opacity = 0.35 }: { x: number; y: number; w: number; h: number; row?: number; opacity?: number }) {
  const out: ReactNode[] = [];
  for (let j = 0, yy = y + row; yy < y + h; j++, yy += row) {
    out.push(<Line key={`r${j}`} pts={[[x + 2, yy], [x + w - 2, yy]]} sw={1.2} jitter={0} opacity={opacity} />);
    for (let xx = x + (j % 2 ? 6 : 12); xx < x + w - 3; xx += 12) out.push(<Line key={`c${j}-${xx}`} pts={[[xx, yy - row + 1], [xx, yy - 1]]} sw={1.2} jitter={0} opacity={opacity} />);
  }
  return <>{out}</>;
}

/** A grid of little windows. */
function Windows({ x, y, cols, rows, dx, dy, w = 6, h = 8, fill = '#fff3b0' }: { x: number; y: number; cols: number; rows: number; dx: number; dy: number; w?: number; h?: number; fill?: string }) {
  const pen = usePen();
  const out: ReactNode[] = [];
  for (let i = 0; i < cols; i++)
    for (let j = 0; j < rows; j++)
      out.push(<rect key={`${i}-${j}`} x={x + i * dx} y={y + j * dy} width={w} height={h} rx={1} fill={pen.fill(fill)} stroke={pen.ink} strokeWidth={1.8} />);
  return <>{out}</>;
}

function Cottage({ x, y, w = 22, h = 16, wall = '#fffaf0', roof = '#7d8597' }: { x: number; y: number; w?: number; h?: number; wall?: string; roof?: string }) {
  return (
    <g>
      <Poly pts={[[x, y], [x + w, y], [x + w, y + h], [x, y + h]]} fill={wall} sw={2.6} />
      <Poly pts={[[x - 2, y + 1], [x + w / 2, y - h * 0.55], [x + w + 2, y + 1]]} fill={roof} sw={2.6} />
      <Windows x={x + 3} y={y + 4} cols={2} rows={1} dx={w - 10} dy={0} w={4} h={5} fill="#bfe4ff" />
    </g>
  );
}

function Boat({ x, y, s = 1, hull = '#ff8a6b', sail }: { x: number; y: number; s?: number; hull?: string; sail?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <Line pts={[[0, -4], [0, -30]]} sw={2.4} jitter={0} />
      {sail && <Poly pts={[[2, -28], [16, -8], [2, -8]]} fill={sail} sw={2.2} />}
      <Ink d="M-18,-4 L18,-4 L12,6 L-12,6 Z" fill={hull} sw={2.8} />
    </g>
  );
}

/** A flying gull far away: a wobbly "m" with a cross little brow. */
function FarGull({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <Line pts={[[-12, 2], [-6, -4], [0, 2], [6, -4], [12, 2]]} sw={2.6} />
    </g>
  );
}

function Flower({ x, y, fill, s = 1 }: { x: number; y: number; fill: string; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {[0, 72, 144, 216, 288].map((a) => (
        <g key={a} transform={`rotate(${a})`}>
          <Blob cx={0} cy={-5} rx={3.6} ry={4.6} fill={fill} sw={1.8} />
        </g>
      ))}
      <circle r={2.6} fill="#ffd34d" stroke="#1d1a2b" strokeWidth={1.6} />
    </g>
  );
}

/** Sea pinks (thrift): Cornish cliff-top cushions. */
function Thrift({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <Blob cx={0} cy={0} rx={12} ry={5} fill="#7fbf6a" sw={2.4} />
      {[-7, 0, 7].map((dx, i) => (
        <g key={i}>
          <Line pts={[[dx, -2], [dx + (i - 1) * 2, -14 - (i % 2) * 4]]} sw={1.8} jitter={0} />
          <Blob cx={dx + (i - 1) * 2} cy={-16 - (i % 2) * 4} rx={4.2} ry={4} fill="#ff9ccb" sw={2} />
        </g>
      ))}
    </g>
  );
}

/** A lattice tower, like the one on the prom. */
function LatticeTower({ x, base, top, w, fill = '#c0533f', lights }: { x: number; base: number; top: number; w: number; fill?: string; lights?: boolean }) {
  const pen = usePen();
  const h = base - top;
  const tw = w * 0.18;
  const left = (t: number) => x - w / 2 + (w / 2 - tw / 2) * Math.pow(t, 0.7);
  const right = (t: number) => x + w / 2 - (w / 2 - tw / 2) * Math.pow(t, 0.7);
  const legs: P[] = [];
  const n = 9;
  for (let i = 0; i <= n; i++) legs.push([left(i / n), base - (h * i) / n]);
  const rlegs: P[] = [];
  for (let i = 0; i <= n; i++) rlegs.push([right(i / n), base - (h * i) / n]);
  const lattice: ReactNode[] = [];
  for (let i = 0; i < n; i++) {
    const [l0, y0] = legs[i];
    const [l1, y1] = legs[i + 1];
    const r0 = rlegs[i][0];
    const r1 = rlegs[i + 1][0];
    lattice.push(<path key={i} d={`M${l0},${y0} L${r1},${y1} M${r0},${y0} L${l1},${y1} M${l1},${y1} L${r1},${y1}`} stroke={pen.ink} strokeWidth={1.3} opacity={0.75} fill="none" />);
  }
  const outline = [...legs, ...rlegs.slice().reverse()];
  return (
    <g>
      <Ink d={'M' + outline.map((p) => p.join(',')).join(' L') + 'Z'} fill={fill} sw={2.6} />
      {lattice}
      {/* the arch at the bottom and the crow's nest at the top */}
      <Ink d={`M${x - w * 0.3},${base} Q${x},${base - h * 0.22} ${x + w * 0.3},${base}`} fill="#fdf8e8" sw={2.2} offset={false} />
      <Poly pts={[[x - tw, top + 2], [x + tw, top + 2], [x + tw * 0.7, top - 6], [x - tw * 0.7, top - 6]]} fill="#fffaf0" sw={2.2} />
      <Line pts={[[x, top - 6], [x, top - 20]]} sw={1.8} jitter={0} />
      <Poly pts={[[x, top - 20], [x + 9, top - 17], [x, top - 14]]} fill="#ff5a5a" sw={1.6} />
      {lights &&
        legs.map(([lx, ly], i) => (
          <g key={i}>
            <circle cx={lx} cy={ly} r={1.6} fill={pen.fill('#fff36b')} />
            <circle cx={rlegs[i][0]} cy={ly} r={1.6} fill={pen.fill('#fff36b')} />
          </g>
        ))}
    </g>
  );
}

/** A sagging string of illumination bulbs. */
function Bulbs({ x0, x1, y, sag, n }: { x0: number; x1: number; y: number; sag: number; n: number }) {
  const pen = usePen();
  const cols = ['#ff5a8a', '#fff36b', '#5ae0ff', '#8dff8a', '#ffa64d', '#c58cff'];
  const pt = (t: number): P => [x0 + (x1 - x0) * t, y + Math.sin(Math.PI * t) * sag];
  const out: ReactNode[] = [];
  for (let i = 1; i < n; i++) {
    const [bx, by] = pt(i / n);
    out.push(
      <g key={i}>
        <circle cx={bx} cy={by + 4} r={7} fill={pen.fill(cols[i % cols.length])} opacity={pen.redpen ? 0 : 0.35} />
        <Blob cx={bx} cy={by + 4} rx={3.2} ry={4} fill={cols[i % cols.length]} sw={1.8} />
      </g>,
    );
  }
  return (
    <g>
      <Line pts={Array.from({ length: 12 }, (_, i) => pt(i / 11))} sw={1.6} jitter={0} />
      {out}
    </g>
  );
}

function Murmuration({ cx, cy, sx, sy, n = 70, turns = 0.62 }: { cx: number; cy: number; sx: number; sy: number; n?: number; turns?: number }) {
  const pen = usePen();
  const out: ReactNode[] = [];
  for (let i = 0; i < n; i++) {
    const a = i * turns;
    const r = 6 + i * 0.9;
    const x = cx + Math.cos(a) * r * sx;
    const y = cy + Math.sin(a) * r * sy;
    const k = 1.4 + (i % 3) * 0.5;
    out.push(<path key={i} d={`M${x - k * 1.6},${y} q${k * 0.8},${-k * 1.2} ${k * 1.6},0 q${k * 0.8},${-k * 1.2} ${k * 1.6},0`} fill="none" stroke={pen.ink} strokeWidth={1.5} strokeLinecap="round" />);
  }
  return <>{out}</>;
}

/** Place a 200×200 monster recipe into a scene. */
function Mon({ id, x, y, s, flip }: { id: string; x: number; y: number; s: number; flip?: boolean }) {
  const R = RECIPES[id];
  return <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})${flip ? ' translate(-200 0)' : ''}`}>{R({ bare: true })}</g>;
}

function Note({ x, y, w, h, rot = 0, lines, size = 7 }: { x: number; y: number; w: number; h: number; rot?: number; lines: string[]; size?: number }) {
  const pen = usePen();
  return (
    <g transform={`rotate(${rot} ${x + w / 2} ${y + h / 2})`}>
      <Poly pts={[[x, y], [x + w, y], [x + w, y + h], [x, y + h]]} fill="#fff7a8" sw={2.4} />
      {lines.map((l, i) => (
        <text key={i} x={x + w / 2} y={y + 3 + size + i * (size + 2)} fontSize={size} fontFamily="Patrick Hand, cursive" textAnchor="middle" fill={pen.ink}>
          {l}
        </text>
      ))}
    </g>
  );
}

// ───────────────────────────── 001 Snatchdaw · Rare · "The Harbour Heist"

const jackdawRare: Scene = {
  w: 220,
  h: 200,
  title: 'The Harbour Heist',
  draw: () => (
    <>
      <Sky w={220} h={200} top="#9fd8ff" bottom="#e8f6ff" />
      <Sun x={192} y={28} r={13} />
      <Cloud x={58} y={30} s={0.8} />
      <Cloud x={132} y={20} s={0.55} />
      <FarGull x={104} y={52} s={0.8} />
      <FarGull x={122} y={44} s={0.6} />
      {/* the far side of the harbour: green headland and a row of whitewashed cottages */}
      <Ink d="M-6,96 Q30,66 80,74 Q120,80 150,70 Q190,62 226,78 L226,104 L-6,104 Z" fill="#a8d98f" sw={3} />
      {[[8, 84, '#fffaf0', '#6e7891'], [32, 82, '#ffe6c9', '#7d8597'], [56, 84, '#fffaf0', '#5e6b8a'], [80, 86, '#dff1ff', '#7d8597'], [104, 85, '#fffaf0', '#6e7891']].map(([x, y, wall, roof], i) => (
        <Cottage key={i} x={x as number} y={y as number} wall={wall as string} roof={roof as string} />
      ))}
      <Poly pts={[[150, 78], [158, 54], [166, 78]]} fill="#e6dccb" sw={2.6} />
      {/* the harbour */}
      <Water y={104} w={220} h={200} fill="#6fc3e8" />
      <Ripples pts={[[20, 132], [70, 124], [180, 116], [110, 140], [40, 150]]} />
      <Boat x={46} y={124} s={0.9} hull="#ff8a6b" sail="#fff35c" />
      <Boat x={176} y={132} s={1.05} hull="#6b9cff" />
      {/* "Don't feed the gulls". Nobody said anything about jackdaws. */}
      <Line pts={[[30, 112], [30, 156]]} sw={3.4} jitter={0} />
      <Note x={8} y={102} w={46} h={24} rot={-4} lines={["DON'T FEED", 'THE GULLS!']} size={7.5} />
      {/* granite harbour wall */}
      <Ink d="M-6,154 L226,150 L226,206 L-6,206 Z" fill="#d9cfbf" sw={3.6} />
      <Line pts={[[-6, 166], [226, 163]]} sw={1.6} jitter={0.6} opacity={0.5} />
      <Line pts={[[-6, 182], [226, 180]]} sw={1.6} jitter={0.6} opacity={0.5} />
      {[[24, 154, 166], [70, 153, 165], [130, 152, 164], [190, 151, 163], [46, 166, 182], [100, 165, 181], [160, 164, 180], [210, 163, 179], [20, 182, 206], [80, 181, 206], [140, 180, 206], [196, 180, 206]].map(([x, a, b], i) => (
        <Line key={i} pts={[[x, a], [x, b]]} sw={1.6} jitter={0.4} opacity={0.5} />
      ))}
      {/* the scene of the crime: an abandoned tray with one sad chip left */}
      <g transform="rotate(8 44 150)">
        <Shape pts={[[28, 144], [62, 142], [58, 156], [32, 157]]} fill="#fffaf0" tension={0.3} />
        <Line pts={[[38, 144], [40, 156]]} sw={2.6} color="#ff6b6b" jitter={0} />
        <Line pts={[[50, 143], [50, 156]]} sw={2.6} color="#ff6b6b" jitter={0} />
        <Ink d="M40,140 h5 v10 h-5Z" fill="#ffd66b" sw={2} offset={false} />
      </g>
      <Wisp x={208} y={142} s={0.6} rot={10} />
      <Sparkle x={202} y={100} s={0.4} fill="#e3d6ff" />
      <g transform="translate(72 16) scale(0.72)">
        <Jackdaw extras={false} />
      </g>
    </>
  ),
};

// ───────────────────────────── 001★ Snatchdaw · Holo · "Engine House Hoard"

const jackdawHolo: Scene = {
  w: 220,
  h: 200,
  title: 'The Engine House Hoard',
  draw: () => (
    <>
      {/* no sky: the holo mosaic is the shimmering sky */}
      <Sparkle x={150} y={20} s={0.4} fill="#fff" />
      <Sparkle x={150} y={56} s={0.3} fill="#fff" />
      <Sparkle x={18} y={14} s={0.35} fill="#fff" />
      <g transform="translate(-86 -4)">
        <Ink d="M196,16 Q176,26 184,46 Q192,60 210,52 Q194,50 190,36 Q188,24 196,16Z" fill="#fff6a8" sw={2.8} />
      </g>
      {/* the sea far below the cliffs */}
      <Water y={126} w={220} h={200} fill="#8fb6ec" amp={2} />
      <Ripples pts={[[150, 140], [190, 150], [126, 156]]} />
      {/* the cliff with a ruined Cornish engine house */}
      <Ink d="M-6,104 Q40,96 70,108 Q96,118 106,140 Q112,170 100,206 L-6,206 Z" fill="#9bc79a" sw={3.4} />
      <Tone d="M-6,124 Q40,114 74,128 Q96,140 100,170 L100,206 L-6,206Z" fill="#86b384" />
      <Ink d="M14,104 L14,64 L30,46 L46,64 L46,104 Z" fill="#c9c0b1" sw={3} />
      <Ink d="M24,104 L24,84 Q30,76 36,84 L36,104 Z" fill="#4a4759" sw={2.4} />
      <Ink d="M27,66 Q30,60 33,66 L33,74 L27,74 Z" fill="#4a4759" sw={2} />
      <Ink d="M48,104 L50,26 L60,26 L62,104 Z" fill="#c9c0b1" sw={3} />
      <Ink d="M48,26 L62,26 L62,34 L48,34 Z" fill="#b5654c" sw={2.4} />
      {[40, 52, 64, 76, 88].map((y) => (
        <Line key={y} pts={[[52, y], [58, y]]} sw={1.2} jitter={0} opacity={0.4} />
      ))}
      {/* ghost lights round the chimney */}
      <Wisp x={78} y={30} s={0.7} rot={-14} />
      <Wisp x={20} y={132} s={0.6} rot={8} />
      {/* THE HOARD */}
      <Ink d="M78,206 Q92,160 140,152 Q188,150 214,206 Z" fill="#ffe27a" sw={3.4} />
      <Tone d="M96,206 Q110,170 146,166 Q178,166 196,206Z" fill="#ffd34d" opacity={0.8} />
      <g transform="translate(66 14) scale(0.72)">
        <Jackdaw extras={false} wings="up" beak="key" eyes="glee" hold="none" keyring={false} />
      </g>
      {/* shinies spilling down the pile */}
      {[[96, 186, 6], [118, 178, 5], [178, 176, 6], [196, 190, 5], [140, 192, 6], [160, 186, 5], [108, 198, 5]].map(([x, y, r], i) => (
        <g key={i}>
          <Blob cx={x} cy={y} rx={r} ry={r * 0.8} fill="#ffd34d" sw={2.2} />
          <Line pts={[[x - r * 0.4, y - 1], [x + r * 0.3, y - 1]]} sw={1.2} jitter={0} opacity={0.6} />
        </g>
      ))}
      <g transform="rotate(-30 128 188)">
        <Ink d="M120,186 h16 v3 h-2 v3 h-2 v-3 h-2 v2 h-2 v-2 h-8 Z" fill="#dfe3ee" sw={2} offset={false} />
        <circle cx={117} cy={187.5} r={4} fill="#dfe3ee" stroke="#1d1a2b" strokeWidth={2} />
      </g>
      <g transform="rotate(20 186 160)">
        <Ink d="M176,158 q10,-6 20,0 l-2,3 q-8,-4 -16,0Z" fill="#dfe3ee" sw={1.8} offset={false} />
        <Blob cx={198} cy={160} rx={4} ry={3} fill="#dfe3ee" sw={1.8} />
      </g>
      <circle cx={150} cy={178} r={4.5} fill="none" stroke="#1d1a2b" strokeWidth={4} />
      <circle cx={150} cy={178} r={4.5} fill="none" stroke="#ffd34d" strokeWidth={2} />
      <Blob cx={150} cy={172} rx={2.6} ry={2.6} fill="#ff5a8a" sw={1.4} />
      <Sparkle x={112} y={168} s={0.45} fill="#fff" />
      <Sparkle x={192} y={168} s={0.5} fill="#fff" />
      <Sparkle x={160} y={198} s={0.35} fill="#fff" />
    </>
  ),
};

// ───────────────────────────── 121 Snatchdaw · Red Pen secret · "Caught Red-Handed"

const jackdawSecret: Scene = {
  w: 220,
  h: 200,
  title: 'Caught Red-Handed',
  draw: () => (
    <>
      <Note x={10} y={14} w={60} h={34} rot={-6} lines={['WHO HAS', 'TAKEN MY', 'RED PEN?!']} size={8} />
      <g transform="translate(-146 42) rotate(4 186 40)">
        <text x={186} y={30} fontSize={11} fontFamily="Patrick Hand, cursive" textAnchor="middle" fill="#d7263d">7 × 8 = chips</text>
        <Line pts={[[156, 22], [214, 34]]} sw={2.2} />
        <text x={190} y={50} fontSize={10} fontFamily="Patrick Hand, cursive" textAnchor="middle" fill="#d7263d">nice try</text>
      </g>
      {/* the teacher's desk */}
      <Ink d="M-6,166 L226,166 L226,206 L-6,206Z" fill="#e8c9a0" sw={3.4} />
      <Line pts={[[-6, 176], [226, 176]]} sw={1.6} opacity={0.6} />
      {/* an apple for the teacher (it's next) */}
      <Blob cx={34} cy={152} rx={13} ry={12} fill="#ff6b6b" sw={3} />
      <Line pts={[[34, 140], [36, 132]]} sw={2.4} />
      <Leaf x={36} y={134} s={0.6} rot={-20} />
      {/* the pile of marking */}
      {[[66, 150, 1], [70, 140, -2], [64, 130, 2]].map(([x, y, r], i) => (
        <g key={i} transform={`rotate(${r} ${x + 52} ${y + 5})`}>
          <Poly pts={[[x, y], [x + 104, y], [x + 104, y + 10], [x, y + 10]]} fill={['#bfe4ff', '#cdf2b8', '#ffd0e6'][i]} sw={2.6} />
          {i === 0 && (
            <text x={x + 52} y={y + 8} fontSize={7} fontFamily="Patrick Hand, cursive" textAnchor="middle" fill="#d7263d">
              MATHS
            </text>
          )}
        </g>
      ))}
      <g transform="translate(48 -12) scale(0.72)">
        <Jackdaw extras={false} hold="stars" beak="pen" />
      </g>
      {/* teacher's marks all over the page */}
      <Ink d={blob(190, 150, 22, 12, { wob: 0.12 })} fill="none" sw={2.2} />
      <text x={190} y={154} fontSize={11} fontFamily="Permanent Marker, cursive" textAnchor="middle" fill="#d7263d">
        0/10
      </text>
      <Wisp x={204} y={70} s={0.55} rot={12} />
    </>
  ),
};

// ───────────────────────────── 005 Gobsmack · Rare · "Lilo Lunch"

const sharkRare: Scene = {
  w: 220,
  h: 200,
  title: 'Lilo Lunch',
  draw: () => (
    <>
      <Sky w={220} h={200} top="#a8dcff" bottom="#e2f4ff" />
      <Sun x={118} y={20} r={10} />
      {/* granite cliffs and a little cove beach */}
      <Ink d="M-6,62 L-6,20 Q12,10 30,18 Q46,26 52,46 L58,62 Z" fill="#a9a59b" sw={3} />
      <Ink d="M-6,22 Q12,8 32,18 Q20,22 -6,30Z" fill="#9bd27a" sw={2.4} />
      <Ink d="M140,62 Q170,46 226,44 L226,62 Z" fill="#f6e2b0" sw={3} />
      {/* windbreak and sandcastle */}
      {[0, 1, 2, 3].map((i) => (
        <Poly key={i} pts={[[166 + i * 9, 50], [175 + i * 9, 50], [175 + i * 9, 36], [166 + i * 9, 36]]} fill={i % 2 ? '#fffaf0' : '#ff6b8a'} sw={2} />
      ))}
      <Poly pts={[[200, 52], [214, 52], [212, 42], [202, 42]]} fill="#f2cf86" sw={2} />
      <Line pts={[[207, 42], [207, 30]]} sw={1.6} jitter={0} />
      <Poly pts={[[207, 30], [215, 33], [207, 36]]} fill="#ff5a5a" sw={1.4} />
      {/* above and below the water */}
      <Water y={60} w={220} h={200} fill="#5fb8dc" amp={2.6} />
      <Tone d="M20,64 L60,64 L10,206 L-20,206Z M100,64 L130,64 L110,206 L70,206Z M170,64 L190,64 L200,206 L170,206Z" fill="#ffffff" opacity={0.14} />
      {/* seaweed and pebbles on the bottom */}
      {[16, 40, 196].map((x, i) => (
        <Line key={i} pts={[[x, 206], [x - 6, 188], [x + 4, 172], [x - 4, 158]]} sw={5} color="#4f9a5a" />
      ))}
      <Pebble x={70} y={196} r={6} />
      <Pebble x={150} y={198} r={5} />
      {/* plankton swirling into the gob */}
      {Array.from({ length: 26 }, (_, i) => {
        const a = i * 0.7;
        const r = 4 + i * 1.3;
        return <circle key={i} cx={200 - i * 1.6 + Math.cos(a) * r * 0.6} cy={128 + Math.sin(a) * r * 0.5} r={1.4 + (i % 3) * 0.4} fill={['#8dff8a', '#fffaf0', '#c7ffde'][i % 3]} stroke="#1d1a2b" strokeWidth={0.8} />;
      })}
      <Mon id="shark" x={14} y={20} s={0.88} />
      {/* mackerel legging it */}
      {[[30, 168, 0.8], [54, 178, 0.6]].map(([x, y, s], i) => (
        <g key={i} transform={`translate(${x} ${y}) scale(${s})`}>
          <Ink d="M-14,0 Q0,-9 14,0 Q0,9 -14,0Z" fill="#9fd7c8" sw={2.4} />
          <Poly pts={[[-14, 0], [-22, -6], [-22, 6]]} fill="#9fd7c8" sw={2.2} />
          <Line pts={[[-8, -3], [-4, 2], [0, -3], [4, 2]]} sw={1.6} jitter={0} />
          <circle cx={8} cy={-1} r={1.6} fill="#1d1a2b" />
          <Line pts={[[18, -4], [24, -6]]} sw={1.6} jitter={0} />
          <Line pts={[[18, 3], [24, 5]]} sw={1.6} jitter={0} />
        </g>
      ))}
      {[[60, 90], [66, 80], [180, 80], [186, 92]].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={2.4 + (i % 2)} fill="#e6f7ff" stroke="#1d1a2b" strokeWidth={1.4} />
      ))}
    </>
  ),
};

// ───────────────────────────── 046 Mill Diver · Rare · "Chimney Drop"

const peregrineRare: Scene = {
  w: 220,
  h: 200,
  title: 'Chimney Drop',
  draw: () => (
    <>
      <Sky w={220} h={200} top="#aab7cc" bottom="#e1e7f0" />
      <Cloud x={40} y={22} s={0.9} fill="#c9d0dc" />
      <Cloud x={180} y={34} s={0.7} fill="#c9d0dc" />
      {/* red-brick mill and its chimney */}
      <Ink d="M-6,84 L96,84 L96,206 L-6,206Z" fill="#d98a6a" sw={3.4} />
      <Poly pts={[[-6, 84], [96, 84], [90, 74], [0, 74]]} fill="#7d8597" sw={2.8} />
      <Bricks x={-6} y={84} w={102} h={80} />
      <Windows x={4} y={92} cols={6} rows={4} dx={15} dy={16} w={8} h={10} />
      <Ink d="M160,206 L164,18 L184,18 L188,206Z" fill="#c97a5c" sw={3.4} />
      <Ink d="M160,18 L188,18 L188,30 L160,30Z" fill="#8a4a36" sw={2.6} />
      <Bricks x={162} y={30} w={24} h={150} row={8} opacity={0.3} />
      {/* the tram on the viaduct */}
      <Ink d="M-6,174 L226,174 L226,206 L-6,206Z" fill="#c97a5c" sw={3} />
      {[20, 72, 124, 176].map((x) => (
        <Ink key={x} d={`M${x},206 L${x},192 Q${x + 18},176 ${x + 36},192 L${x + 36},206Z`} fill="#8a9bb5" sw={2.4} />
      ))}
      <Ink d="M100,150 L208,150 Q216,150 216,158 L216,174 L100,174Z" fill="#ffe14d" sw={3} />
      <Windows x={108} y={155} cols={5} rows={1} dx={20} dy={0} w={14} h={9} fill="#d8ecff" />
      <Line pts={[[100, 168], [216, 168]]} sw={2.4} color="#8a9bb5" jitter={0} />
      <Line pts={[[150, 150], [158, 136], [170, 136]]} sw={2} jitter={0} smoothIt={false} />
      <Line pts={[[-6, 134], [226, 132]]} sw={1.4} jitter={0} opacity={0.6} />
      {/* rain, obviously */}
      <Rain x0={0} x1={220} y0={0} y1={190} n={34} seed={3} />
      {/* a pigeon having the worst day of its life */}
      <g transform="translate(110 30)">
        <Blob cx={0} cy={0} rx={12} ry={9} fill="#a7b0c8" sw={2.6} />
        <Blob cx={9} cy={-6} rx={6} ry={6} fill="#a7b0c8" sw={2.4} />
        <circle cx={11} cy={-7} r={2.6} fill="#fff" stroke="#1d1a2b" strokeWidth={1.2} />
        <circle cx={11.6} cy={-7} r={1} fill="#1d1a2b" />
        <Poly pts={[[14, -5], [19, -4], [14, -2]]} fill="#3b3848" sw={1.4} />
        <Leaf x={-14} y={-10} s={0.45} rot={-40} fill="#c8cfe0" />
        <Leaf x={-20} y={4} s={0.4} rot={30} fill="#c8cfe0" />
        <Line pts={[[18, -14], [22, -20]]} sw={1.6} jitter={0} />
        <Line pts={[[22, -10], [28, -13]]} sw={1.6} jitter={0} />
      </g>
      {/* speed lines behind the dive */}
      {[86, 100, 114].map((x, i) => (
        <Line key={x} pts={[[x + i * 2, 0], [x + i * 2 + 4, 26]]} sw={2.4} opacity={0.55} />
      ))}
      <Mon id="peregrine" x={44} y={2} s={0.8} />
      {/* bits of chimney knocked off on the way past */}
      <Pebble x={196} y={60} r={4.5} />
      <Pebble x={204} y={76} r={3.5} />
      <Pebble x={152} y={44} r={3} />
    </>
  ),
};

// ───────────────────────────── 041 The Grafter · Holo · "Narrowboat Allotment"

const beeHolo: Scene = {
  w: 220,
  h: 200,
  title: 'The Narrowboat Allotment',
  draw: () => (
    <>
      {/* no sky: the holo shimmers behind the mill */}
      <Cloud x={46} y={22} s={0.85} fill="#c9d0dc" />
      <Rain x0={14} x1={80} y0={34} y1={70} n={9} seed={7} />
      {/* mill and chimney */}
      <Ink d="M120,130 L120,44 L226,44 L226,130Z" fill="#d98a6a" sw={3.4} />
      <Bricks x={120} y={44} w={106} h={86} />
      <Windows x={128} y={52} cols={5} rows={4} dx={18} dy={18} w={9} h={11} />
      <Ink d="M196,44 L198,0 L212,0 L214,44Z" fill="#c97a5c" sw={3} />
      {/* the canal bridge */}
      <Ink d="M-6,86 L110,86 L110,140 L-6,140Z" fill="#c97a5c" sw={3.2} />
      <Ink d="M10,140 L10,122 Q48,90 86,122 L86,140Z" fill="#6d8f7d" sw={3} />
      <Bricks x={-6} y={86} w={116} h={30} row={6} />
      <Line pts={[[-6, 92], [110, 92]]} sw={2} jitter={0} />
      {/* the canal */}
      <Water y={140} w={220} h={200} fill="#7fae96" amp={1.6} period={18} />
      <Ripples pts={[[20, 186], [60, 192], [170, 190], [206, 184]]} />
      {/* narrowboat: green with a red stripe, roses painted on the side, pots on the roof */}
      <Ink d="M4,138 L196,138 Q214,140 216,150 L206,170 L16,170 Q6,160 4,138Z" fill="#3f8a5f" sw={3.4} />
      <Line pts={[[8, 150], [210, 150]]} sw={4.6} color="#e0503a" jitter={0} />
      <Ink d="M24,138 L24,126 L184,126 L184,138Z" fill="#e8dcc0" sw={3} />
      <Windows x={36} y={129} cols={6} rows={1} dx={24} dy={0} w={10} h={6} fill="#d8ecff" />
      <Blob cx={186} cy={160} rx={9} ry={7} fill="#fffaf0" sw={2.2} />
      <Flower x={186} y={160} fill="#ff6b8a" s={0.75} />
      <text x={100} y={166} fontSize={9} fontFamily="Permanent Marker, cursive" textAnchor="middle" fill="#ffe680" stroke="#1d1a2b" strokeWidth={0.6}>
        OUR KID
      </text>
      {/* the rooftop garden */}
      {[[34, '#ff8ad8'], [58, '#fff35c'], [150, '#c58cff'], [172, '#ff6b6b']].map(([x, c], i) => (
        <g key={i}>
          <Line pts={[[(x as number) + 6, 116], [(x as number) + 6, 104]]} sw={1.8} jitter={0} />
          <Leaf x={(x as number) + 6} y={112} s={0.45} rot={-30} />
          <Flower x={(x as number) + 6} y={102} fill={c as string} s={0.8} />
          <Poly pts={[[x as number, 116], [(x as number) + 12, 116], [(x as number) + 10, 126], [(x as number) + 2, 126]]} fill="#e08a5a" sw={2.2} />
        </g>
      ))}
      <Mon id="bee" x={58} y={20} s={0.56} />
      <Drop x={110} y={14} s={0.45} />
      <Drop x={20} y={110} s={0.4} />
      <Sparkle x={140} y={22} s={0.4} fill="#fff" />
    </>
  ),
};

// ───────────────────────────── 081 Swirly Shirley · Holo · "Murmuration Over the Prom"

const starlingHolo: Scene = {
  w: 220,
  h: 200,
  title: 'Murmuration Over the Prom',
  draw: () => (
    <>
      {/* holo sky; the setting sun sinks behind the sea */}
      <Blob cx={160} cy={138} rx={20} ry={20} fill="#ffb86b" sw={3} />
      <LatticeTower x={44} base={138} top={18} w={44} />
      <Ink d="M-6,138 L76,138 L76,124 L-6,124Z" fill="#e8dcc0" sw={2.6} />
      <Windows x={2} y={128} cols={6} rows={1} dx={12} dy={0} w={6} h={6} fill="#fff3b0" />
      <Water y={138} w={220} h={200} fill="#7fb0d8" />
      <Tone d="M146,142 L174,142 L170,148 L150,148Z M150,154 L170,154 L166,158 L154,158Z" fill="#ffd9a0" />
      {/* the pier on its stilts */}
      <Line pts={[[96, 150], [226, 148]]} sw={4} jitter={0.4} />
      {[104, 124, 144, 164, 184, 204].map((x) => (
        <Line key={x} pts={[[x, 150], [x, 176]]} sw={2.6} jitter={0.3} />
      ))}
      {[104, 144, 184].map((x) => (
        <Line key={x} pts={[[x, 152], [x + 20, 172], [x + 40, 152]]} sw={1.4} jitter={0} smoothIt={false} />
      ))}
      <Ink d="M196,148 L196,132 Q206,118 216,132 L216,148Z" fill="#fffaf0" sw={2.6} />
      <Ink d="M202,122 Q206,112 210,122Z" fill="#ff8ad8" sw={2} />
      {/* the murmuration: thousands of starlings in one huge swirl */}
      <Murmuration cx={150} cy={56} sx={1.15} sy={0.78} n={78} />
      <Swirl x={98} y={30} s={0.7} rot={200} />
      {/* prom railings in front */}
      <Ink d="M-6,180 L226,180 L226,186 L-6,186Z" fill="#6cc4a0" sw={2.4} />
      {[0, 22, 44, 66, 88, 110, 132, 154, 176, 198, 220].map((x) => (
        <Line key={x} pts={[[x, 186], [x, 206]]} sw={3} jitter={0} />
      ))}
      <Mon id="starling" x={58} y={70} s={0.6} />
      <Sparkle x={110} y={16} s={0.35} fill="#fff" />
    </>
  ),
};

// ───────────────────────────── 122 Huff 'n' Puffin · Full Art · "Windbreak Blowout"

const puffinFull: Scene = {
  w: 200,
  h: 282,
  title: 'Windbreak Blowout',
  draw: () => (
    <>
      <Sky w={200} h={282} top="#8fd0ff" bottom="#e6f6ff" />
      <Sun x={30} y={70} r={13} />
      <Cloud x={82} y={58} s={0.55} />
      {/* sea and a sea stack */}
      <Water y={150} w={200} h={282} fill="#5fb8dc" />
      <Ink d="M14,156 L20,124 L32,118 L42,132 L44,156Z" fill="#a9a59b" sw={2.8} />
      <Ink d="M20,124 L32,118 L42,132 Q30,124 20,130Z" fill="#9bd27a" sw={2} />
      <FarGull x={60} y={112} s={0.6} />
      <Ripples pts={[[60, 166], [160, 162], [110, 174]]} />
      {/* cliff top with sea pinks */}
      <Ink d="M-6,196 Q50,184 110,190 Q160,196 206,186 L206,288 L-6,288Z" fill="#9ad27a" sw={3.4} />
      <Tone d="M-6,220 Q60,206 120,216 Q170,222 206,212 L206,288 L-6,288Z" fill="#86c066" />
      <Thrift x={18} y={214} s={1} />
      <Thrift x={182} y={208} s={0.9} />
      <Mon id="puffin" x={-4} y={50} s={0.9} />
      {/* everything on the beach heading for Devon */}
      <g transform="translate(-10 52) rotate(-24 150 52)">
        {[0, 1, 2, 3].map((i) => (
          <Poly key={i} pts={[[124 + i * 11, 62], [135 + i * 11, 62], [135 + i * 11, 42], [124 + i * 11, 42]]} fill={i % 2 ? '#fffaf0' : '#6b9cff'} sw={2.2} />
        ))}
        {[124, 146, 168].map((x) => (
          <Line key={x} pts={[[x, 62], [x, 70]]} sw={2.2} jitter={0} />
        ))}
      </g>
      <g transform="translate(2 -24) rotate(30 176 176)">
        <Ink d="M162,168 L188,168 L183,182 L167,182Z" fill="#ff9ccb" sw={2.4} />
        <Line pts={[[165, 184], [161, 194]]} sw={2.4} jitter={0} />
        <Line pts={[[186, 184], [190, 194]]} sw={2.4} jitter={0} />
      </g>
      <g transform="translate(70 40) rotate(-30 100 34)">
        <Blob cx={100} cy={36} rx={15} ry={4.5} fill="#fff35c" sw={2.4} />
        <Blob cx={100} cy={31} rx={8} ry={6} fill="#fff35c" sw={2.4} />
        <Line pts={[[93, 32], [107, 32]]} sw={2.2} color="#ff6b6b" jitter={0} />
      </g>
      <g transform="translate(124 -6) rotate(60 60 140)">
        <Poly pts={[[54, 138], [66, 138], [60, 154]]} fill="#f2cf86" sw={2.2} />
        <Blob cx={60} cy={134} rx={7} ry={6} fill="#ffd0e6" sw={2.2} />
      </g>
      <Swirl x={150} y={150} s={0.7} rot={-20} />
      <Swirl x={126} y={70} s={0.55} rot={10} />
    </>
  ),
};

// ───────────────────────────── 123 Deep Fry Guy · Full Art · "Illuminations Chip Raid"

const gullFull: Scene = {
  w: 200,
  h: 282,
  title: 'Illuminations Chip Raid',
  draw: () => (
    <>
      <Sky w={200} h={282} top="#2d3566" bottom="#6a4f8f" />
      {[[20, 96], [90, 86], [176, 104], [60, 120], [140, 74]].map(([x, y], i) => (
        <Sparkle key={i} x={x} y={y} s={0.3} fill="#fff6a8" />
      ))}
      <LatticeTower x={36} base={210} top={92} w={34} fill="#8a4f6a" lights />
      <Bulbs x0={-6} x1={110} y={64} sag={20} n={9} />
      <Bulbs x0={80} x1={206} y={70} sag={16} n={9} />
      {/* the chippy */}
      <Ink d="M100,140 L206,140 L206,288 L100,288Z" fill="#e8dcc0" sw={3.4} />
      <Ink d="M104,124 L202,124 L202,146 L104,146Z" fill="#3f6fd8" sw={3} />
      <text x={153} y={140} fontSize={13} fontFamily="Permanent Marker, cursive" textAnchor="middle" fill="#fff35c" stroke="#1d1a2b" strokeWidth={0.8}>
        FISH & CHIPS
      </text>
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <Ink key={i} d={`M${100 + i * 18},150 L${118 + i * 18},150 L${118 + i * 18},158 Q${109 + i * 18},166 ${100 + i * 18},158Z`} fill={i % 2 ? '#fffaf0' : '#ff6b6b'} sw={2} />
      ))}
      <Ink d="M112,172 L194,172 L194,226 L112,226Z" fill="#ffe680" sw={3} />
      <Flame x={132} y={218} s={0.6} />
      <Flame x={168} y={220} s={0.7} />
      <Line pts={[[112, 202], [194, 202]]} sw={2.2} jitter={0} />
      <Ink d="M150,240 L182,240 L182,288 L150,288Z" fill="#5e6b8a" sw={3} />
      {/* the prom and its railings */}
      <Ink d="M-6,246 L100,246 L100,288 L-6,288Z" fill="#b8b2c9" sw={3} />
      <Line pts={[[-6, 228], [100, 228]]} sw={3} jitter={0} />
      {[6, 26, 46, 66, 86].map((x) => (
        <Line key={x} pts={[[x, 228], [x, 246]]} sw={2.6} jitter={0} />
      ))}
      {/* the dropped tray */}
      <g transform="rotate(-12 40 262)">
        <Shape pts={[[20, 256], [60, 254], [56, 270], [24, 272]]} fill="#fffaf0" tension={0.3} />
        {[[30, 250], [38, 248], [46, 251]].map(([x, y], i) => (
          <Ink key={i} d={`M${x},${y} h5 v12 h-5Z`} fill="#ffd66b" sw={2} offset={false} />
        ))}
      </g>
      {[[72, 270], [84, 262], [64, 280]].map(([x, y], i) => (
        <g key={i} transform={`rotate(${i * 40} ${x} ${y})`}>
          <Ink d={`M${x},${y} h4 v10 h-4Z`} fill="#ffd66b" sw={1.8} offset={false} />
        </g>
      ))}
      <Mon id="gull" x={-24} y={78} s={0.84} />
      <Flame x={14} y={176} s={0.6} rot={-14} />
    </>
  ),
};

export const SCENES: Record<string, Scene> = {
  'jackdaw-1': jackdawRare,
  'jackdaw-holo': jackdawHolo,
  'jackdaw-121': jackdawSecret,
  'shark-5': sharkRare,
  'peregrine-46': peregrineRare,
  'bee-41': beeHolo,
  'starling-81': starlingHolo,
  'puffin-122': puffinFull,
  'gull-123': gullFull,
};
