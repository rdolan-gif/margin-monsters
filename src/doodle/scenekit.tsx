// Scene kit: scenery parts for card illustrations (skies, water, buildings, flowers, the Tower...)
// plus <Mon> to drop any monster recipe into a scene. All drawn with the doodle parts and the pen.
import type { ReactNode } from 'react';
import type { Recipe } from './monsters';
import { Blob, Ink, Line, Poly, usePen } from './parts';

export interface Scene {
  w: number;
  h: number;
  /** Title shown on the inspect view. */
  title: string;
  draw: () => ReactNode;
}

export type P = [number, number];

// The registry hands its recipes over when it loads, so this kit never imports the registry
// (that import made a loop: registry → art files → scene kit → registry).
let RECIPES: Record<string, Recipe> = {};
export function setSceneRecipes(r: Record<string, Recipe>) {
  RECIPES = r;
}

// ───────────────────────────── scenery parts

export function Sky({ w, h, top, bottom }: { w: number; h: number; top: string; bottom: string }) {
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
export function Tone({ d, fill, opacity }: { d: string; fill: string; opacity?: number }) {
  const pen = usePen();
  return <path d={d} fill={pen.redpen ? 'none' : fill} opacity={opacity} />;
}

export function Sun({ x, y, r = 14 }: { x: number; y: number; r?: number }) {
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

export function Cloud({ x, y, s = 1, fill = '#ffffff' }: { x: number; y: number; s?: number; fill?: string }) {
  const d = 'M-30,10 C-42,10 -40,-6 -28,-6 C-28,-20 -6,-24 0,-12 C6,-24 28,-20 26,-6 C40,-8 42,10 30,10 Z';
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <Ink d={d} fill={fill} sw={3.2 / s} />
    </g>
  );
}

/** Sea or canal water from y down, with a wavy top edge. */
export function Water({ y, w, h, fill, amp = 2.5, period = 22 }: { y: number; w: number; h: number; fill: string; amp?: number; period?: number }) {
  let d = `M-6,${y}`;
  for (let x = -6; x < w + 6; x += period) d += ` q${period / 4},${-amp} ${period / 2},0 t${period / 2},0`;
  d += ` L${w + 6},${h + 6} L-6,${h + 6} Z`;
  return <Ink d={d} fill={fill} sw={3} />;
}

export function Ripples({ pts }: { pts: P[] }) {
  return (
    <>
      {pts.map(([x, y], i) => (
        <Line key={i} pts={[[x, y], [x + 5, y - 1.5], [x + 10, y]]} sw={1.8} jitter={0} opacity={0.6} />
      ))}
    </>
  );
}

export function Rain({ x0, x1, y0, y1, n, len = 9, seed = 1 }: { x0: number; x1: number; y0: number; y1: number; n: number; len?: number; seed?: number }) {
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
export function Bricks({ x, y, w, h, row = 7, opacity = 0.35 }: { x: number; y: number; w: number; h: number; row?: number; opacity?: number }) {
  const out: ReactNode[] = [];
  for (let j = 0, yy = y + row; yy < y + h; j++, yy += row) {
    out.push(<Line key={`r${j}`} pts={[[x + 2, yy], [x + w - 2, yy]]} sw={1.2} jitter={0} opacity={opacity} />);
    for (let xx = x + (j % 2 ? 6 : 12); xx < x + w - 3; xx += 12) out.push(<Line key={`c${j}-${xx}`} pts={[[xx, yy - row + 1], [xx, yy - 1]]} sw={1.2} jitter={0} opacity={opacity} />);
  }
  return <>{out}</>;
}

/** A grid of little windows. */
export function Windows({ x, y, cols, rows, dx, dy, w = 6, h = 8, fill = '#fff3b0' }: { x: number; y: number; cols: number; rows: number; dx: number; dy: number; w?: number; h?: number; fill?: string }) {
  const pen = usePen();
  const out: ReactNode[] = [];
  for (let i = 0; i < cols; i++)
    for (let j = 0; j < rows; j++)
      out.push(<rect key={`${i}-${j}`} x={x + i * dx} y={y + j * dy} width={w} height={h} rx={1} fill={pen.fill(fill)} stroke={pen.ink} strokeWidth={1.8} />);
  return <>{out}</>;
}

export function Cottage({ x, y, w = 22, h = 16, wall = '#fffaf0', roof = '#7d8597' }: { x: number; y: number; w?: number; h?: number; wall?: string; roof?: string }) {
  return (
    <g>
      <Poly pts={[[x, y], [x + w, y], [x + w, y + h], [x, y + h]]} fill={wall} sw={2.6} />
      <Poly pts={[[x - 2, y + 1], [x + w / 2, y - h * 0.55], [x + w + 2, y + 1]]} fill={roof} sw={2.6} />
      <Windows x={x + 3} y={y + 4} cols={2} rows={1} dx={w - 10} dy={0} w={4} h={5} fill="#bfe4ff" />
    </g>
  );
}

export function Boat({ x, y, s = 1, hull = '#ff8a6b', sail }: { x: number; y: number; s?: number; hull?: string; sail?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <Line pts={[[0, -4], [0, -30]]} sw={2.4} jitter={0} />
      {sail && <Poly pts={[[2, -28], [16, -8], [2, -8]]} fill={sail} sw={2.2} />}
      <Ink d="M-18,-4 L18,-4 L12,6 L-12,6 Z" fill={hull} sw={2.8} />
    </g>
  );
}

/** A flying gull far away: a wobbly "m" with a cross little brow. */
export function FarGull({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <Line pts={[[-12, 2], [-6, -4], [0, 2], [6, -4], [12, 2]]} sw={2.6} />
    </g>
  );
}

export function Flower({ x, y, fill, s = 1 }: { x: number; y: number; fill: string; s?: number }) {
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
export function Thrift({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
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
export function LatticeTower({ x, base, top, w, fill = '#c0533f', lights }: { x: number; base: number; top: number; w: number; fill?: string; lights?: boolean }) {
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
export function Bulbs({ x0, x1, y, sag, n }: { x0: number; x1: number; y: number; sag: number; n: number }) {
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

export function Murmuration({ cx, cy, sx, sy, n = 70, turns = 0.62 }: { cx: number; cy: number; sx: number; sy: number; n?: number; turns?: number }) {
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
export function Mon({ id, x, y, s, flip }: { id: string; x: number; y: number; s: number; flip?: boolean }) {
  const R = RECIPES[id];
  return <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})${flip ? ' translate(-200 0)' : ''}`}>{R({ bare: true })}</g>;
}

export function Note({ x, y, w, h, rot = 0, lines, size = 7 }: { x: number; y: number; w: number; h: number; rot?: number; lines: string[]; size?: number }) {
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

