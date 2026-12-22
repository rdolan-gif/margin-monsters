// Set 2 Manchester evolution art: the Magpie and Kingfisher lines.
// 049 One for Sorrow → 251 Two for Joy (Kevin the ghost magpie is finally visible, wing round him)
// → 252 Seven Secrets (phantom magpie king: wings of black-and-white, a crown of stolen shinies,
// seven ghost magpies circling, Kevin getting whispered to).
// 064 Fish & Sparks → 253 Fish & Lightning (sonic-boom swoop, battered fish in the beak)
// → 254 Chippy Thunder (storm kingfisher: lightning crest, crackling wings, salt and vinegar in its talons).
import type { ReactNode } from 'react';
import type { Recipe } from './monsters';
import { Bricks, Cloud, Mon, Rain, Sky, Tone, Water, Windows, type P, type Scene } from './scenekit';
import { Blob, BirdLeg, Blush, Bolt, Drop, Eye, Ground, INK, Ink, Line, Poly, Scribble, Shape, Sparkle, Wisp, usePen } from './parts';

const MP = { black: '#2c2a38', wing: '#363445', white: '#fbfbff', sheen: '#5ec2b7', sheen2: '#8a8cff', blue: '#34507e', blue2: '#2b4170', leg: '#3b3848' };
const GH = { body: '#e3d6ff', deep: '#c6b0f2', pale: '#f8f4ff', aura: '#b48cff' };
const KF = { blue: '#2f8fd8', deep: '#1f6fb8', light: '#8fe7ff', orange: '#ff9a4d', rust: '#c4602a', leg: '#ff6b5a', zap: '#fff04d' };

// ───────────────────────────── shared helpers

/** A soft radial glow (dropped by the red pen). */
function Aura({ id, cx, cy, rx, ry, color, opacity = 0.55 }: { id: string; cx: number; cy: number; rx: number; ry: number; color: string; opacity?: number }) {
  const pen = usePen();
  if (pen.redpen) return null;
  return (
    <>
      <defs>
        <radialGradient id={id}>
          <stop offset="0" stopColor={color} stopOpacity={0.9} />
          <stop offset="0.55" stopColor={color} stopOpacity={0.42} />
          <stop offset="1" stopColor={color} stopOpacity={0} />
        </radialGradient>
      </defs>
      <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill={`url(#${id})`} opacity={opacity} />
    </>
  );
}

/** Un-outlined tone patch that goes through the pen. */
function Patch(p: { cx: number; cy: number; rx: number; ry: number; fill: string; opacity?: number; rot?: number }) {
  const pen = usePen();
  if (pen.redpen) return null;
  return <ellipse cx={p.cx} cy={p.cy} rx={p.rx} ry={p.ry} fill={p.fill} opacity={p.opacity} transform={p.rot ? `rotate(${p.rot} ${p.cx} ${p.cy})` : undefined} />;
}

/** Text in the pen's ink. */
function Scrawl({ x, y, size, text, rot = 0, font = 'Permanent Marker, cursive', fill }: { x: number; y: number; size: number; text: string; rot?: number; font?: string; fill?: string }) {
  const pen = usePen();
  return (
    <text x={x} y={y} fontSize={size} fontFamily={font} textAnchor="middle" fill={fill ? pen.fill(fill) : pen.ink} stroke={fill ? pen.ink : undefined} strokeWidth={fill ? 0.8 : undefined} paintOrder="stroke" transform={rot ? `rotate(${rot} ${x} ${y})` : undefined}>
      {text}
    </text>
  );
}

/** A crackling zig-zag spark (yellow core over ink). */
function Zap({ pts, sw = 2.6 }: { pts: P[]; sw?: number }) {
  return (
    <>
      <Line pts={pts} sw={sw + 2.6} smoothIt={false} jitter={0} />
      <Line pts={pts} sw={sw} color={KF.zap} smoothIt={false} jitter={0} />
    </>
  );
}

/** One long feather, rooted at 0,0 and pointing along +x. An optional tip colour (from `tipAt` along). */
function feather(key: string, x: number, y: number, a: number, L: number, w: number, fill: string, vein: string, tip?: string, tipAt = 0.62) {
  const outline: P[] = [[0, -w / 2], [L * 0.5, -w * 0.58], [L * 0.88, -w * 0.4], [L, 0], [L * 0.88, w * 0.36], [L * 0.5, w * 0.56], [0, w / 2]];
  return (
    <g key={key} transform={`translate(${x} ${y}) rotate(${a})`}>
      <Shape pts={outline} fill={tip ?? fill} sw={3.4} tension={0.8} />
      {tip && <Ink d={`M2,${-w * 0.42} Q${L * 0.5},${-w * 0.58} ${L * tipAt},${-w * 0.5} Q${L * tipAt - 5},0 ${L * tipAt},${w * 0.48} Q${L * 0.5},${w * 0.56} 2,${w * 0.42}Z`} fill={fill} sw={2} offset={false} />}
      <Line pts={[[L * 0.2, 0], [L * 0.8, 0]]} sw={1.4} color={vein} jitter={0} />
    </g>
  );
}

// ───────────────────────────── the ghost magpies (Kevin and friends)

/** A little ghost magpie, facing right, centred on 0,0 (about 56 tall at s=1). */
function GhostPie({ x, y, s = 1, rot = 0, flip, eyes = 'dot', ring, opacity = 0.94 }: { x: number; y: number; s?: number; rot?: number; flip?: boolean; eyes?: 'dot' | 'happy' | 'shock'; ring?: boolean; opacity?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${flip ? -s : s} ${s})`} opacity={opacity}>
      {/* the ghostly tail */}
      <Shape pts={[[-10, 4], [-30, 18], [-34, 28], [-24, 26], [-4, 14]]} fill={GH.deep} sw={3} />
      <Line pts={[[-26, 22], [-10, 11]]} sw={1.4} color="#9b7fe0" jitter={0} />
      {/* sheet body with a wavy hem */}
      <Shape pts={[[0, -26], [13, -20], [17, -4], [18, 14], [20, 26], [12, 20], [6, 28], [0, 20], [-6, 28], [-12, 20], [-18, 24], [-16, 6], [-14, -14]]} fill={GH.body} sw={3.2} />
      <Blob cx={3} cy={5} rx={8} ry={10} fill={GH.pale} sw={2} />
      {/* the shoulder patch, faint */}
      <Shape pts={[[-12, -6], [-4, -4], [-3, 6], [-11, 8]]} fill={GH.deep} sw={2.2} />
      <Poly pts={[[15, -17], [28, -13], [15, -9]]} fill={GH.deep} sw={2.4} />
      {eyes === 'dot' && (
        <>
          <circle cx={5} cy={-16} r={2.6} fill={INK} />
          <circle cx={12} cy={-17} r={2} fill={INK} />
        </>
      )}
      {eyes === 'happy' && (
        <>
          <Line pts={[[2, -15], [5, -19], [8, -15]]} sw={2.2} jitter={0} />
          <Line pts={[[10, -16], [12.5, -19], [15, -16]]} sw={2} jitter={0} />
        </>
      )}
      {eyes === 'shock' && (
        <>
          <circle cx={5} cy={-16} r={3.4} fill="#fff" stroke={INK} strokeWidth={1.6} />
          <circle cx={5.5} cy={-16} r={1.4} fill={INK} />
          <circle cx={12.5} cy={-17} r={2.6} fill="#fff" stroke={INK} strokeWidth={1.4} />
          <circle cx={13} cy={-17} r={1.1} fill={INK} />
        </>
      )}
      {eyes === 'shock' ? <ellipse cx={9} cy={-6} rx={1.8} ry={2.4} fill={INK} /> : <Line pts={[[3, -8], [7, -5], [11, -7]]} sw={1.8} jitter={0} />}
      <Blush x={0} y={-8} r={3} />
      {ring && (
        <>
          <circle cx={31} cy={-10} r={4.6} fill="none" stroke={INK} strokeWidth={4.4} />
          <circle cx={31} cy={-10} r={4.6} fill="none" stroke="#ffd34d" strokeWidth={2} />
        </>
      )}
    </g>
  );
}

// ───────────────────────────── shiny things

function Coin({ x, y, r = 5, rot = 0 }: { x: number; y: number; r?: number; rot?: number }) {
  return (
    <g transform={`rotate(${rot} ${x} ${y})`}>
      <Blob cx={x} cy={y} rx={r} ry={r * 0.82} fill="#ffd34d" sw={2.2} wob={0.02} />
      <Line pts={[[x - r * 0.4, y - r * 0.2], [x, y - r * 0.45]]} sw={1.3} color="#fff6c4" jitter={0} />
    </g>
  );
}

function Ring({ x, y, r = 5, gem = '#9fe8ff', gold = '#ffd34d' }: { x: number; y: number; r?: number; gem?: string; gold?: string }) {
  const pen = usePen();
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill="none" stroke={pen.ink} strokeWidth={r * 0.75 + 2.6} />
      <circle cx={x} cy={y} r={r} fill="none" stroke={pen.fill(gold)} strokeWidth={r * 0.45} />
      {gem && <Poly pts={[[x - r * 0.7, y - r - 1], [x, y - r * 1.9], [x + r * 0.7, y - r - 1], [x, y - r * 0.7]]} fill={gem} sw={2} />}
    </g>
  );
}

function Key({ x, y, rot = 0, s = 1, fill = '#dfe3ee' }: { x: number; y: number; rot?: number; s?: number; fill?: string }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <Ink d="M-2.5,0 h5 v14 h-2.5 v-3 h-2 v3 h-0.5 Z" fill={fill} sw={2} offset={false} />
      <Blob cx={0} cy={-3} rx={5} ry={5} fill={fill} sw={2.2} />
      <circle cx={0} cy={-3} r={1.6} fill={INK} />
    </g>
  );
}

function Spoon({ x, y, rot = 0, s = 1 }: { x: number; y: number; rot?: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <Ink d="M-1.6,0 L-1.2,18 L1.2,18 L1.6,0Z" fill="#e9ecf4" sw={2} offset={false} />
      <Blob cx={0} cy={-5} rx={4.4} ry={6} fill="#e9ecf4" sw={2.2} />
    </g>
  );
}

function Cap({ x, y, r = 5, fill = '#ff6b6b' }: { x: number; y: number; r?: number; fill?: string }) {
  const pts: P[] = [];
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    const rr = i % 2 ? r : r * 1.18;
    pts.push([x + Math.cos(a) * rr, y + Math.sin(a) * rr * 0.8]);
  }
  return (
    <g>
      <Poly pts={pts} fill={fill} sw={2} />
      <ellipse cx={x} cy={y} rx={r * 0.55} ry={r * 0.42} fill="none" stroke="#fff" strokeWidth={1.2} opacity={0.8} />
    </g>
  );
}

/** A shiny CD, catching the light. */
function Disc({ x, y, r = 8, rot = 0 }: { x: number; y: number; r?: number; rot?: number }) {
  return (
    <g transform={`rotate(${rot} ${x} ${y})`}>
      <Blob cx={x} cy={y} rx={r} ry={r * 0.7} fill="#d6e4ff" sw={2.4} wob={0.01} />
      <Tone d={`M${x - r * 0.9},${y} Q${x - r * 0.4},${y - r * 0.8} ${x + r * 0.2},${y - r * 0.68} L${x},${y}Z`} fill="#ffb3e6" opacity={0.8} />
      <Tone d={`M${x + r * 0.9},${y} Q${x + r * 0.4},${y + r * 0.8} ${x - r * 0.2},${y + r * 0.68} L${x},${y}Z`} fill="#a6f0d8" opacity={0.8} />
      <ellipse cx={x} cy={y} rx={r * 0.24} ry={r * 0.17} fill="#fff" stroke={INK} strokeWidth={1.6} />
    </g>
  );
}

/** A heaped mound of stolen shiny things. `w` wide, `h` tall, base at y. */
function Hoard({ cx, y, w, h, seed = 3, big }: { cx: number; y: number; w: number; h: number; seed?: number; big?: boolean }) {
  const hw = w / 2;
  const d = `M${cx - hw},${y} Q${cx - hw * 0.6},${y - h * 0.55} ${cx - hw * 0.18},${y - h * 0.94} Q${cx},${y - h * 1.04} ${cx + hw * 0.2},${y - h * 0.92} Q${cx + hw * 0.62},${y - h * 0.5} ${cx + hw},${y} Z`;
  let a = seed * 7919;
  const r = () => ((a = (a * 9301 + 49297) % 233280) / 233280);
  const items: ReactNode[] = [];
  const n = big ? 34 : 18;
  for (let i = 0; i < n; i++) {
    const t = r() * 2 - 1;
    const top = y - h * (1 - t * t) * 0.92;
    const iy = top + r() * (y - top) * 0.75 + 3;
    const ix = cx + t * hw * 0.88;
    const k = i % 9;
    const rot = (r() - 0.5) * 90;
    const sc = big ? 1.15 : 0.85;
    if (k === 0 || k === 4 || k === 7) items.push(<Coin key={i} x={ix} y={iy} r={5 * sc} rot={rot} />);
    else if (k === 1) items.push(<Ring key={i} x={ix} y={iy} r={4 * sc} gem={r() > 0.5 ? '#ff7ab0' : '#9fe8ff'} />);
    else if (k === 2) items.push(<Key key={i} x={ix} y={iy} rot={rot} s={0.8 * sc} fill={r() > 0.5 ? '#ffd34d' : '#dfe3ee'} />);
    else if (k === 3) items.push(<Spoon key={i} x={ix} y={iy} rot={rot} s={0.75 * sc} />);
    else if (k === 5) items.push(<Cap key={i} x={ix} y={iy} r={4 * sc} fill={['#ff6b6b', '#6bc7ff', '#9be38f'][i % 3]} />);
    else if (k === 6) items.push(<Disc key={i} x={ix} y={iy} r={7 * sc} rot={rot * 0.4} />);
    else items.push(<Sparkle key={i} x={ix} y={iy - 4} s={0.28 * sc} fill="#fff" />);
  }
  return (
    <g>
      <Ink d={d} fill="#e9c75a" sw={3.4} />
      <Tone d={`M${cx + hw * 0.15},${y - h * 0.85} Q${cx + hw * 0.6},${y - h * 0.45} ${cx + hw * 0.92},${y - 2} L${cx + hw * 0.4},${y - 2}Z`} fill="#c9a23a" opacity={0.6} />
      {items}
    </g>
  );
}

// ───────────────────────────── 251 Two for Joy

const magpie2: Recipe = ({ bare }) => (
  <>
    <Aura id="mcj-mp2-aura" cx={78} cy={104} rx={84} ry={88} color={GH.aura} opacity={0.42} />
    {!bare && (
      <>
        <Ground x={112} y={190} w={96} />
        <Sparkle x={182} y={30} s={0.5} fill="#e3d6ff" />
        <Sparkle x={18} y={172} s={0.4} />
      </>
    )}
    {/* the long glossy tail, swept out under Kevin */}
    <Shape pts={[[88, 144], [42, 172], [14, 184], [18, 194], [50, 190], [100, 164]]} fill={MP.black} sw={4} />
    <Line pts={[[24, 188], [60, 176], [92, 156]]} sw={3.2} color={MP.sheen} jitter={0} />
    <Line pts={[[32, 192], [66, 182], [96, 162]]} sw={2.2} color={MP.sheen2} jitter={0} />
    {/* KEVIN. Visible at last. */}
    <GhostPie x={50} y={96} s={1.5} rot={-6} eyes="happy" />
    <Wisp x={20} y={54} s={0.45} rot={-12} />
    <BirdLeg x={106} y={162} len={21} fill={MP.leg} toe={8} />
    <BirdLeg x={130} y={162} len={21} fill={MP.leg} toe={8} lean={3} />
    {/* bigger, prouder body */}
    <Blob cx={118} cy={126} rx={40} ry={41} fill={MP.black} sketch pinch={0.18} />
    <Blob cx={130} cy={136} rx={24} ry={27} fill={MP.white} />
    <Scribble x={134} y={146} w={14} h={6} n={4} color="#c9c6dc" opacity={0.6} rot={10} />
    {/* the near wing, draped round Kevin's shoulders like a mate */}
    <Shape pts={[[108, 104], [88, 90], [64, 86], [40, 88], [24, 94], [18, 106], [27, 101], [26, 112], [34, 102], [38, 110], [44, 99], [64, 98], [90, 108], [108, 122]]} fill={MP.wing} sw={4} />
    <Line pts={[[42, 93], [66, 91], [92, 98]]} sw={2} color={MP.sheen} jitter={0} />
    <Line pts={[[54, 96], [80, 98]]} sw={1.8} color={MP.sheen2} jitter={0} />
    {/* the white shoulder patch */}
    <Blob cx={100} cy={112} rx={12} ry={10} rot={-10} fill={MP.white} sw={3.2} />
    {/* a single swept-back crest feather, new with the evolution */}
    <Shape pts={[[130, 46], [114, 36], [96, 30], [80, 30], [72, 35], [80, 37], [96, 40], [112, 48], [122, 56]]} fill={MP.black} sw={3.6} tension={0.75} />
    <Line pts={[[80, 33], [98, 35], [116, 43]]} sw={1.8} color={MP.sheen} jitter={0} />
    {/* head */}
    <Blob cx={130} cy={70} rx={32} ry={28} fill={MP.black} sketch />
    <Line pts={[[106, 84], [112, 92]]} sw={1.6} color={MP.sheen2} jitter={0} opacity={0.8} />
    <Poly pts={[[155, 64], [182, 71], [155, 80]]} fill={MP.leg} sw={3.8} />
    {/* the ring for the hoard */}
    <Ring x={180} y={86} r={7} />
    <Sparkle x={192} y={70} s={0.32} fill="#fff" />
    {/* pure joy */}
    <Eye x={124} y={68} r={11} kind="happy" />
    <Eye x={146} y={66} r={8} kind="happy" />
    <Line pts={[[144, 84], [150, 88], [157, 84]]} sw={2.6} color="#b9b6cc" jitter={0.2} />
    <Blush x={118} y={84} r={6.5} />
    <Blush x={152} y={80} r={4} />
    {/* a little heart between the two of them */}
    <g transform="translate(92 54) rotate(-10) scale(0.8)">
      <Ink d="M0,6 C-11,-1 -8,-11 0,-5 C8,-11 11,-1 0,6Z" fill="#ff8fb1" sw={2.6} offset={false} />
    </g>
    {!bare && <Sparkle x={64} y={38} s={0.32} fill="#fff" />}
  </>
);

// ───────────────────────────── 252 Seven Secrets · the Phantom Magpie King

/** A great black-and-white magpie wing raised from the shoulder, drawn on the left; `flip` mirrors it. */
function PieWing({ flip }: { flip?: boolean }) {
  const secondaries: [number, number, number, number][] = [[46, 74, 162, 28], [54, 82, 148, 30], [62, 90, 133, 30], [70, 98, 118, 26]];
  const primaries: [number, number, number, number][] = [[46, 72, 186, 40], [44, 68, 201, 47], [42, 66, 216, 52], [42, 64, 231, 51], [42, 62, 246, 46], [44, 62, 261, 38]];
  return (
    <g transform={flip ? 'translate(200 0) scale(-1 1)' : undefined}>
      {/* wispy ghost tatters streaming off the trailing edge */}
      {secondaries.map(([x, y, a, L], i) => {
        const r = (a * Math.PI) / 180;
        const ex = x + Math.cos(r) * L;
        const ey = y + Math.sin(r) * L;
        return <Line key={'t' + i} pts={[[ex, ey], [ex - 4, ey + 8], [ex + 1, ey + 14], [ex - 3, ey + 20]]} sw={2.2} color="#a98be8" jitter={0.3} opacity={0.75} />;
      })}
      {secondaries.map(([x, y, a, L], i) => feather('s' + i, x, y, a, L, 17, i % 2 ? MP.blue : MP.blue2, MP.sheen))}
      {primaries.map(([x, y, a, L], i) => (
        <g key={'p' + i}>
          {feather('f' + i, x, y, a, L, 14, i % 2 ? MP.black : MP.wing, MP.sheen)}
          {/* the magpie's white flash down each flight feather */}
          <g transform={`translate(${x} ${y}) rotate(${a})`}>
            <Line pts={[[L * 0.14, 1.8], [L * 0.7, 1.4]]} sw={4.4} color={MP.white} jitter={0} />
          </g>
        </g>
      ))}
      {/* the arm, glossy black with blue-green sheen */}
      <Shape pts={[[90, 104], [74, 90], [58, 76], [44, 62], [36, 66], [38, 78], [54, 90], [68, 104], [82, 116]]} fill={MP.black} sw={4} tension={0.8} />
      <Line pts={[[42, 70], [60, 84], [78, 100]]} sw={2} color={MP.sheen} jitter={0} />
      <Line pts={[[48, 78], [66, 92]]} sw={1.6} color={MP.sheen2} jitter={0} />
    </g>
  );
}

/** The crown: a fat gold ring for a band, with a key, a spoon, a bottle cap and a big pink jewel. */
function ShinyCrown() {
  return (
    <g>
      <Key x={86} y={22} rot={-28} s={1} fill="#ffd34d" />
      <Spoon x={115} y={20} rot={22} s={0.9} />
      <Poly pts={[[82, 40], [84, 24], [92, 33], [100, 18], [108, 33], [116, 24], [119, 40]]} fill="#ffd34d" sw={3} />
      <Ink d="M80,38 Q100,46 121,38 L121,44 Q100,52 80,44Z" fill="#ffcf3d" sw={3} offset={false} />
      <Blob cx={100} cy={31} rx={4.6} ry={5.4} fill="#ff7ab0" sw={2.4} />
      <Sparkle x={98.5} y={29} s={0.16} fill="#fff" />
      <Cap x={88} y={42} r={3.2} fill="#6bc7ff" />
      <Cap x={112} y={43} r={3.2} fill="#9be38f" />
      <circle cx={100} cy={18} r={2.6} fill="#9fe8ff" stroke={INK} strokeWidth={1.6} />
    </g>
  );
}

/** The seven: six ghost magpies wheeling round the king, plus Kevin up by its ear. */
const SEVEN: { x: number; y: number; s: number; rot: number; flip?: boolean; eyes?: 'dot' | 'happy' | 'shock'; ring?: boolean }[] = [
  { x: 22, y: 128, s: 0.5, rot: 10, eyes: 'shock' },
  { x: 178, y: 126, s: 0.5, rot: -10, flip: true, ring: true },
  { x: 32, y: 168, s: 0.44, rot: -14, flip: true },
  { x: 170, y: 166, s: 0.44, rot: 16, eyes: 'happy' },
  { x: 20, y: 86, s: 0.4, rot: 20, flip: true, eyes: 'happy' },
  { x: 182, y: 84, s: 0.4, rot: -18 },
];

const magpie3: Recipe = ({ bare }) => (
  <>
    <Aura id="mcj-mp3-aura" cx={100} cy={104} rx={106} ry={104} color={GH.aura} opacity={0.6} />
    {!bare && <Ground x={100} y={194} w={110} />}
    {!bare && <Hoard cx={100} y={196} w={160} h={34} seed={5} />}
    <PieWing />
    <PieWing flip />
    {/* the long tail, two glossy streamers that fade into ghost-smoke */}
    <Shape pts={[[118, 146], [150, 170], [176, 186], [190, 194], [172, 196], [140, 186], [108, 160]]} fill={MP.black} sw={3.8} />
    <Line pts={[[178, 192], [148, 178], [120, 156]]} sw={2.6} color={MP.sheen} jitter={0} />
    <Line pts={[[168, 194], [140, 182], [116, 162]]} sw={1.8} color={MP.sheen2} jitter={0} />
    <Line pts={[[190, 194], [196, 186], [192, 178]]} sw={2} color="#a98be8" jitter={0.3} opacity={0.7} />
    {/* talons gripping the hoard */}
    <BirdLeg x={90} y={156} len={12} fill={MP.leg} toe={9} lean={-3} />
    <BirdLeg x={110} y={156} len={12} fill={MP.leg} toe={9} lean={3} />
    {/* body: glossy black, white belly, with a cold ghost-glow */}
    <Blob cx={100} cy={124} rx={34} ry={38} fill={MP.black} sketch pinch={0.16} />
    <Blob cx={102} cy={134} rx={21} ry={24} fill={MP.white} />
    <Patch cx={104} cy={140} rx={12} ry={14} fill="#e3d6ff" opacity={0.7} />
    <Blob cx={74} cy={108} rx={9} ry={14} rot={20} fill={MP.white} sw={3} />
    <Blob cx={126} cy={108} rx={9} ry={14} rot={-20} fill={MP.white} sw={3} />
    {/* a gold chain of stolen rings across the chest */}
    <Line pts={[[78, 100], [90, 110], [100, 112], [112, 110], [122, 100]]} sw={2.2} color="#ffcf3d" jitter={0.2} />
    <Ring x={100} y={116} r={4.4} gem="#ff7ab0" />
    {/* head */}
    <Blob cx={100} cy={70} rx={30} ry={27} fill={MP.black} sketch />
    <Line pts={[[76, 80], [82, 88]]} sw={1.6} color={MP.sheen} jitter={0} />
    <ShinyCrown />
    {/* hooked beak, whispering out of the side of it */}
    <Shape pts={[[118, 70], [138, 70], [150, 78], [140, 82], [118, 84]]} fill={MP.leg} sw={3.8} tension={0.6} />
    {/* glowing, knowing eyes */}
    <Eye x={94} y={68} r={10.5} kind="sleepy" look={[0.7, 0.3]} lid="#9b7fe0" />
    <Eye x={114} y={67} r={8} kind="sleepy" look={[0.7, 0.3]} lid="#9b7fe0" />
    <Line pts={[[82, 54], [96, 58], [104, 56]]} sw={3.6} color="#cfc6ee" jitter={0.2} />
    <Line pts={[[110, 55], [118, 52], [124, 55]]} sw={3} color="#cfc6ee" jitter={0.2} />
    <Blush x={84} y={84} r={5} />
    {/* the ghostly court */}
    {SEVEN.map((g, i) => (
      <GhostPie key={i} x={g.x} y={g.y} s={g.s} rot={g.rot} flip={g.flip} eyes={g.eyes} ring={g.ring} opacity={0.88} />
    ))}
    {/* Kevin, getting told */}
    <GhostPie x={168} y={50} s={0.56} rot={-6} flip eyes="shock" />
    <Line pts={[[148, 64], [154, 60]]} sw={1.8} jitter={0} opacity={0.7} />
    <Line pts={[[150, 70], [157, 69]]} sw={1.8} jitter={0} opacity={0.7} />
    {!bare && (
      <>
        <Sparkle x={16} y={30} s={0.38} fill="#e3d6ff" />
        <Sparkle x={186} y={22} s={0.34} fill="#fff" />
      </>
    )}
  </>
);

// ───────────────────────────── 253 Fish & Lightning

/** A battered fish: golden crispy batter, tail fin poking out, steaming. Centred at 0,0, ~40 long. */
function BatteredFish({ x, y, rot = 0, s = 1, steam = true }: { x: number; y: number; rot?: number; s?: number; steam?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <Poly pts={[[16, 0], [26, -8], [24, 0], [26, 8]]} fill="#e8b04a" sw={2.6} />
      <Ink d="M-20,0 Q-16,-11 -2,-11 Q12,-11 18,0 Q12,10 -2,10 Q-16,10 -20,0Z" fill="#f4c56a" sw={3} />
      {/* crispy bobbles */}
      {[[-10, -9], [-2, -11], [7, -9], [13, -5]].map(([bx, by], i) => (
        <circle key={i} cx={bx} cy={by} r={2.2} fill="#f4c56a" stroke={INK} strokeWidth={1.4} />
      ))}
      <Scribble x={0} y={2} w={18} h={6} n={5} color="#b57a2a" opacity={0.6} rot={0} />
      <circle cx={-13} cy={-2} r={1.6} fill={INK} />
      {steam && (
        <>
          <Line pts={[[-6, -16], [-9, -22], [-5, -28]]} sw={1.8} opacity={0.5} />
          <Line pts={[[4, -16], [1, -23], [5, -29]]} sw={1.8} opacity={0.5} />
        </>
      )}
    </g>
  );
}

/** Spotty kingfisher head, facing right, centred at hx,hy, with an optional lightning crest. */
function KfHead({ hx, hy, r, crest }: { hx: number; hy: number; r: number; crest: 'spiky' | 'storm' }) {
  const k = r / 28;
  return (
    <g>
      {crest === 'spiky' ? (
        <>
          <Poly pts={[[hx - 26 * k, hy - 6 * k], [hx - 58 * k, hy - 24 * k], [hx - 28 * k, hy - 22 * k], [hx - 46 * k, hy - 44 * k], [hx - 10 * k, hy - 28 * k], [hx - 16 * k, hy - 50 * k], [hx + 10 * k, hy - 22 * k]]} fill={KF.blue} sw={3.4} />
          <g transform={`rotate(-50 ${hx - 26 * k} ${hy - 28 * k})`}><Bolt x={hx - 26 * k} y={hy - 28 * k} s={0.5 * k} /></g>
        </>
      ) : (
        <>
          {[[-30, -30, -40], [-16, -44, -18], [2, -50, 0], [18, -42, 20]].map(([dx, dy, rot], i) => (
            <g key={i}>
              <Bolt x={hx + dx * k} y={hy + dy * k} s={0.95 * k} rot={rot} />
            </g>
          ))}
          <Poly pts={[[hx - 28 * k, hy - 6 * k], [hx - 30 * k, hy - 26 * k], [hx - 14 * k, hy - 22 * k], [hx - 6 * k, hy - 36 * k], [hx + 4 * k, hy - 24 * k], [hx + 16 * k, hy - 30 * k], [hx + 16 * k, hy - 14 * k]]} fill={KF.blue} sw={3.4} />
        </>
      )}
      <Blob cx={hx} cy={hy} rx={r * 1.1} ry={r} fill={KF.blue} sketch />
      {[[-16, -14], [-4, -20], [8, -18], [-20, 0], [-10, -6]].map(([dx, dy], i) => (
        <circle key={i} cx={hx + dx * k} cy={hy + dy * k} r={2.4 * k} fill={KF.light} />
      ))}
      {/* orange cheek and white throat */}
      <Blob cx={hx + 12 * k} cy={hy + 10 * k} rx={13 * k} ry={7 * k} fill={KF.orange} sw={2.8} />
      <Blob cx={hx + 4 * k} cy={hy + 24 * k} rx={15 * k} ry={7 * k} fill="#ffffff" sw={2.8} />
    </g>
  );
}

const kingfisher2: Recipe = ({ bare }) => (
  <>
    <Aura id="mcj-kf2-aura" cx={104} cy={100} rx={96} ry={92} color="#fff36b" opacity={0.45} />
    {!bare && (
      <>
        <Bolt x={170} y={160} s={0.6} rot={20} />
        <Sparkle x={182} y={26} s={0.4} />
        <Sparkle x={150} y={188} s={0.35} fill="#fff" />
      </>
    )}
    {/* the sonic boom, rippling off behind */}
    {[60, 76, 92].map((rr, i) => {
      const pts: P[] = [];
      for (let t = 0; t <= 8; t++) {
        const a = ((128 + t * 13) * Math.PI) / 180;
        pts.push([92 + Math.cos(a) * rr, 122 + Math.sin(a) * rr * 0.82]);
      }
      return (
        <g key={i}>
          <Line pts={pts} sw={6 - i * 1.2} jitter={0} opacity={0.85 - i * 0.2} />
          <Line pts={pts} sw={2.6 - i * 0.5} color="#ffffff" jitter={0} opacity={0.9 - i * 0.2} />
        </g>
      );
    })}
    <Line pts={[[8, 112], [30, 112]]} sw={2.4} jitter={0} opacity={0.6} />
    <Line pts={[[14, 128], [34, 126]]} sw={2.4} jitter={0} opacity={0.6} />
    <BatteredFish x={180} y={82} rot={78} s={0.9} />
    <g transform="rotate(-20 100 112)">
      {/* tail, streaming back */}
      <Shape pts={[[54, 108], [14, 118], [8, 126], [18, 130], [12, 138], [56, 126]]} fill={KF.blue} sw={3.8} />
      <Line pts={[[20, 124], [50, 118]]} sw={1.8} color={KF.light} jitter={0} />
      {/* far wing, swept back below */}
      <Shape pts={[[96, 124], [70, 138], [40, 150], [26, 156], [38, 158], [28, 166], [48, 162], [44, 170], [62, 158], [92, 140]]} fill={KF.deep} sw={3.8} />
      {/* feet, tucked */}
      <Line pts={[[92, 140], [86, 148]]} sw={5} />
      <Line pts={[[92, 140], [86, 148]]} sw={2.6} color={KF.leg} jitter={0} />
      <Line pts={[[104, 140], [98, 150]]} sw={5} />
      <Line pts={[[104, 140], [98, 150]]} sw={2.6} color={KF.leg} jitter={0} />
      {/* sleek body: blue back, orange front */}
      <Blob cx={92} cy={114} rx={46} ry={30} fill={KF.blue} sketch />
      <Ink d="M58,122 Q80,148 124,136 Q140,124 136,108 Q110,126 58,122Z" fill={KF.orange} sw={3.2} />
      <Scribble x={100} y={132} w={22} h={6} n={5} color={KF.rust} opacity={0.5} rot={-10} />
      {/* near wing, raised and swept, with a lightning stripe and bolt-cut trailing edge */}
      <Shape pts={[[112, 102], [92, 80], [72, 58], [50, 40], [30, 32], [36, 44], [24, 46], [40, 56], [30, 62], [50, 68], [44, 78], [66, 84], [76, 100], [92, 112]]} fill={KF.blue} sw={4} />
      <Zap pts={[[100, 98], [84, 84], [80, 74], [66, 64], [60, 54], [44, 44]]} sw={3} />
      {[[70, 76], [84, 92], [56, 60]].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={2.4} fill={KF.light} />
      ))}
      <KfHead hx={140} hy={88} r={27} crest="spiky" />
      {/* long dagger beak with the catch: battered AND fried */}
      <Poly pts={[[160, 78], [198, 88], [160, 96]]} fill="#2f2c3a" sw={3.6} />
      <Line pts={[[164, 87], [186, 88]]} sw={1.4} color="#6a6680" jitter={0} />
      <Eye x={138} y={82} r={10} kind="wide" look={[0.7, 0]} brow={-3} />
      <Eye x={154} y={80} r={6.5} kind="wide" look={[0.7, 0]} brow={-3} />
      <Blush x={130} y={98} r={5} />
    </g>
    <Zap pts={[[60, 180], [70, 170], [64, 164], [76, 154]]} />
    <Zap pts={[[150, 30], [158, 40], [152, 44], [162, 54]]} />
  </>
);

// ───────────────────────────── 254 Chippy Thunder · the Storm Kingfisher

/** A crackling blue storm wing raised from the shoulder, drawn on the left; `flip` mirrors it. */
function StormWing({ flip }: { flip?: boolean }) {
  const secondaries: [number, number, number, number][] = [[48, 76, 160, 28], [56, 84, 146, 30], [64, 92, 131, 29], [72, 100, 116, 25]];
  const primaries: [number, number, number, number][] = [[48, 74, 190, 42], [46, 70, 202, 48], [44, 68, 214, 52], [44, 66, 226, 52], [44, 64, 238, 48], [46, 64, 250, 40]];
  const tips = primaries.map(([x, y, a, L]) => {
    const r = (a * Math.PI) / 180;
    return [x + Math.cos(r) * L, y + Math.sin(r) * L] as P;
  });
  return (
    <g transform={flip ? 'translate(200 0) scale(-1 1)' : undefined}>
      {secondaries.map(([x, y, a, L], i) => feather('s' + i, x, y, a, L, 17, i % 2 ? KF.deep : '#2a7cc8', KF.light))}
      {primaries.map(([x, y, a, L], i) => feather('p' + i, x, y, a, L, 18, i % 2 ? KF.blue : '#3aa0e8', KF.light))}
      {/* the arm, studded with turquoise spots and a lightning stripe */}
      <Shape pts={[[90, 106], [74, 92], [58, 78], [46, 64], [38, 68], [40, 80], [56, 92], [70, 106], [82, 118]]} fill={KF.blue} sw={4} tension={0.8} />
      <Zap pts={[[84, 106], [72, 98], [70, 90], [58, 82], [54, 74], [44, 70]]} sw={2.4} />
      {/* lightning crackling between the feather tips */}
      {tips.slice(0, -1).map((t, i) => {
        const u = tips[i + 1];
        const mx = (t[0] + u[0]) / 2 + (i % 2 ? 4 : -4);
        const my = (t[1] + u[1]) / 2 + (i % 2 ? -4 : 4);
        return <Zap key={'z' + i} pts={[t, [mx, my], u]} sw={1.8} />;
      })}
    </g>
  );
}

/** A salt shaker, tipped by `rot`. */
function Salt({ x, y, rot = 0, s = 1 }: { x: number; y: number; rot?: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <Ink d="M-8,-8 L8,-8 L9,14 Q0,17 -9,14Z" fill="#f4f6fb" sw={3} />
      <Ink d="M-8,-8 Q-8,-16 0,-16 Q8,-16 8,-8Z" fill="#c9ced9" sw={2.8} />
      {[[-3, -12], [0, -13], [3, -12]].map(([hx, hy], i) => (
        <circle key={i} cx={hx} cy={hy} r={0.9} fill={INK} />
      ))}
      <Scrawl x={0} y={7} size={7} text="S" font="Patrick Hand, cursive" />
    </g>
  );
}

/** A vinegar bottle (brown glass, cork-ish sprinkler top), tipped by `rot`. */
function Vinegar({ x, y, rot = 0, s = 1 }: { x: number; y: number; rot?: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <Ink d="M-8,-2 Q-8,-8 -4,-10 L-3,-18 L3,-18 L4,-10 Q8,-8 8,-2 L8,16 Q0,19 -8,16Z" fill="#b5651d" sw={3} />
      <Ink d="M-3.5,-18 L3.5,-18 L3,-23 L-3,-23Z" fill="#c9ced9" sw={2.2} offset={false} />
      <Ink d="M-6,2 L6,2 L6,11 L-6,11Z" fill="#fff3d6" sw={1.8} offset={false} />
      <Scrawl x={0} y={9.5} size={6.5} text="V" font="Patrick Hand, cursive" />
      <Line pts={[[-5, -4], [-5, 0]]} sw={1.4} color="#e9a060" jitter={0} />
    </g>
  );
}

/** Salt grains and vinegar drops raining down a column. */
function Seasoning({ x, y, w, h, seed = 1, salt = true, vinegar = true }: { x: number; y: number; w: number; h: number; seed?: number; salt?: boolean; vinegar?: boolean }) {
  let a = seed * 4271;
  const r = () => ((a = (a * 9301 + 49297) % 233280) / 233280);
  const out: ReactNode[] = [];
  for (let i = 0; i < 14; i++) {
    const gx = x + (r() - 0.5) * w;
    const gy = y + r() * h;
    if (salt && i % 2 === 0) out.push(<rect key={i} x={gx} y={gy} width={2.6} height={2.6} fill="#ffffff" stroke={INK} strokeWidth={1} transform={`rotate(${r() * 90} ${gx} ${gy})`} />);
    if (vinegar && i % 2 === 1) out.push(<Drop key={i} x={gx} y={gy} s={0.26} fill="#d9973f" />);
  }
  return <>{out}</>;
}

const kingfisher3: Recipe = ({ bare }) => (
  <>
    <Aura id="mcj-kf3-aura" cx={100} cy={100} rx={106} ry={104} color="#fff36b" opacity={0.55} />
    {!bare && <Ground x={100} y={194} w={90} />}
    <StormWing />
    <StormWing flip />
    {/* forked tail, with a bolt for a tip */}
    <Shape pts={[[88, 146], [82, 176], [94, 170], [100, 182], [106, 170], [118, 176], [112, 146]]} fill={KF.blue} sw={3.8} />
    <Line pts={[[100, 152], [100, 172]]} sw={1.6} color={KF.light} jitter={0} />
    {/* salt and vinegar raining off it */}
    <Seasoning x={64} y={168} w={26} h={26} seed={2} vinegar={false} />
    <Seasoning x={138} y={168} w={26} h={26} seed={5} salt={false} />
    {/* talons gripping the salt and the vinegar, both tipped right over */}
    <Line pts={[[88, 148], [80, 158]]} sw={6.4} />
    <Line pts={[[88, 148], [80, 158]]} sw={3.4} color={KF.leg} jitter={0} />
    <Line pts={[[112, 148], [120, 158]]} sw={6.4} />
    <Line pts={[[112, 148], [120, 158]]} sw={3.4} color={KF.leg} jitter={0} />
    <Salt x={72} y={164} rot={150} s={0.9} />
    <Vinegar x={130} y={164} rot={-150} s={0.9} />
    {[[78, 160], [122, 160]].map(([x, y], i) => (
      <Line key={i} pts={[[x - 4, y - 3], [x, y + 2], [x + 4, y - 3]]} sw={3} color={KF.leg} jitter={0} />
    ))}
    {/* the body: a blazing orange chest like a fryer at full whack */}
    <Blob cx={100} cy={120} rx={34} ry={36} fill={KF.blue} sketch pinch={0.14} />
    <Blob cx={100} cy={128} rx={26} ry={27} fill={KF.orange} />
    <Patch cx={100} cy={132} rx={15} ry={16} fill="#ffd27a" opacity={0.8} />
    <Bolt x={100} y={130} s={0.9} />
    <Scribble x={84} y={142} w={12} h={6} n={4} color={KF.rust} opacity={0.5} rot={60} />
    <Scribble x={116} y={142} w={12} h={6} n={4} color={KF.rust} opacity={0.5} rot={-60} />
    {/* head, crowned in lightning */}
    <KfHead hx={98} hy={70} r={26} crest="storm" />
    {/* great dagger beak with a battered fish, steaming */}
    <Poly pts={[[118, 62], [160, 72], [118, 80]]} fill="#2f2c3a" sw={3.8} />
    <Line pts={[[122, 71], [148, 72]]} sw={1.4} color="#6a6680" jitter={0} />
    <BatteredFish x={150} y={88} rot={70} s={0.85} />
    <Eye x={94} y={64} r={10.5} kind="wide" look={[0.6, 0.1]} brow={-3} />
    <Eye x={113} y={62} r={7.2} kind="wide" look={[0.6, 0.1]} brow={-3} />
    <Blush x={84} y={82} r={5} />
    {!bare && (
      <>
        <Zap pts={[[16, 160], [26, 150], [20, 144], [32, 132]]} />
        <Zap pts={[[184, 160], [174, 150], [180, 144], [168, 132]]} />
        <Sparkle x={100} y={14} s={0.36} fill="#fff" />
      </>
    )}
  </>
);

export const MC_J_RECIPES: Record<string, Recipe> = { magpie2, magpie3, kingfisher2, kingfisher3 };

// ───────────────────────────── 252 Seven Secrets · Rare · "Seven for a Secret"

const magpie3Rare: Scene = {
  w: 220,
  h: 200,
  title: 'Seven for a Secret',
  draw: () => (
    <>
      <Sky w={220} h={200} top="#1f1a46" bottom="#6a5aa8" />
      {/* the moon, huge */}
      <Blob cx={168} cy={44} rx={30} ry={30} fill="#fff6c4" sw={3.2} />
      <Tone d="M150,34 a6,5 0 1,0 12,0 a6,5 0 1,0 -12,0Z" fill="#efe2a0" />
      <Tone d="M172,58 a5,4 0 1,0 10,0 a5,4 0 1,0 -10,0Z" fill="#efe2a0" />
      <Cloud x={196} y={72} s={0.6} fill="#8a7ec0" />
      <Cloud x={30} y={24} s={0.7} fill="#7a6eb0" />
      {/* the city skyline: mills, chimneys and one very tall glass tower */}
      <Ink d="M-6,120 L-6,84 L20,84 L20,70 L40,70 L40,120Z" fill="#4a3f74" sw={2.8} />
      <Ink d="M26,70 L28,40 L34,40 L36,70Z" fill="#5a4e86" sw={2.4} />
      <Ink d="M44,120 L44,22 L58,14 L62,120Z" fill="#5d6aa8" sw={2.8} />
      {[30, 46, 62, 78, 94].map((y) => (
        <Line key={y} pts={[[46, y], [60, y]]} sw={1.2} jitter={0} opacity={0.5} />
      ))}
      <Ink d="M160,120 L160,90 L226,90 L226,120Z" fill="#4a3f74" sw={2.8} />
      <Ink d="M204,90 L206,62 L212,62 L214,90Z" fill="#5a4e86" sw={2.4} />
      <Windows x={6} y={92} cols={2} rows={2} dx={12} dy={12} w={5} h={6} fill="#ffe9a8" />
      <Windows x={166} y={98} cols={4} rows={1} dx={14} dy={0} w={5} h={6} fill="#ffe9a8" />
      {/* the shopping centre roof: a big glass barrel vault, lit from below */}
      <Ink d="M-6,206 L-6,132 L226,132 L226,206Z" fill="#8a8fa8" sw={3.4} />
      <Ink d="M-6,132 Q40,96 86,132Z" fill="#bfe4ff" sw={3} />
      <Ink d="M134,132 Q180,96 226,132Z" fill="#bfe4ff" sw={3} />
      {[8, 26, 44, 62].map((x, i) => (
        <Line key={'l' + i} pts={[[x + 6, 132], [x + 4 + (40 - x) * 0.1, 114 - Math.abs(40 - x) * -0.2]]} sw={1.4} jitter={0} opacity={0.6} />
      ))}
      {[148, 166, 184, 202].map((x, i) => (
        <Line key={'r' + i} pts={[[x + 6, 132], [x + 4 + (180 - x) * 0.1, 114]]} sw={1.4} jitter={0} opacity={0.6} />
      ))}
      <Line pts={[[-6, 142], [226, 142]]} sw={1.6} jitter={0} opacity={0.5} />
      {/* rooftop vents and a ladder rail */}
      <Ink d="M12,160 L32,160 L32,176 L12,176Z" fill="#a7abbf" sw={2.6} />
      <Ink d="M188,156 L206,156 L206,174 L188,174Z" fill="#a7abbf" sw={2.6} />
      {[16, 22, 28].map((x) => (
        <Line key={x} pts={[[x, 162], [x, 174]]} sw={1.2} jitter={0} />
      ))}
      <Rain x0={0} x1={220} y0={100} y1={200} n={14} len={7} seed={4} />
      {/* THE HOARD: everything shiny in the shops below */}
      <Hoard cx={110} y={204} w={200} h={62} seed={9} big />
      <Mon id="magpie3" x={30} y={0} s={0.8} />
      <Sparkle x={18} y={60} s={0.35} fill="#fff" />
      <Sparkle x={140} y={14} s={0.3} fill="#fff" />
    </>
  ),
};

// ───────────────────────────── 254 Chippy Thunder · Rare · "Cod Almighty"

/** A canal-side chippy: brick front, coloured fascia with its name, glowing window with fryers. */
function Chippy({ x, y, w, h, fascia, name, size = 8 }: { x: number; y: number; w: number; h: number; fascia: string; name: string; size?: number }) {
  return (
    <g>
      <Ink d={`M${x},${y} L${x + w},${y} L${x + w},${y + h} L${x},${y + h}Z`} fill="#c9765a" sw={3} />
      <Bricks x={x} y={y} w={w} h={h * 0.35} />
      <Ink d={`M${x - 2},${y + h * 0.34} L${x + w + 2},${y + h * 0.34} L${x + w + 2},${y + h * 0.54} L${x - 2},${y + h * 0.54}Z`} fill={fascia} sw={2.8} />
      <Scrawl x={x + w / 2} y={y + h * 0.5} size={size} text={name} fill="#fff3b0" />
      <Ink d={`M${x + 4},${y + h * 0.6} L${x + w - 4},${y + h * 0.6} L${x + w - 4},${y + h} L${x + 4},${y + h}Z`} fill="#ffe56b" sw={2.6} />
      <Line pts={[[x + 4, y + h * 0.82], [x + w - 4, y + h * 0.82]]} sw={1.4} jitter={0} />
      <Line pts={[[x + w * 0.3, y + h * 0.7], [x + w * 0.28, y + h * 0.64]]} sw={1.4} jitter={0} opacity={0.5} />
      <Line pts={[[x + w * 0.7, y + h * 0.7], [x + w * 0.72, y + h * 0.64]]} sw={1.4} jitter={0} opacity={0.5} />
    </g>
  );
}

/** A big forked lightning bolt from (x1,y1) to (x2,y2). */
function Strike({ x1, y1, x2, y2, seed = 1 }: { x1: number; y1: number; x2: number; y2: number; seed?: number }) {
  const pts: P[] = [];
  const n = 5;
  for (let i = 0; i <= n; i++) {
    const t = i / n;
    const off = i === 0 || i === n ? 0 : ((i + seed) % 2 ? 6 : -6);
    pts.push([x1 + (x2 - x1) * t + off, y1 + (y2 - y1) * t]);
  }
  return <Zap pts={pts} sw={3} />;
}

const kingfisher3Rare: Scene = {
  w: 220,
  h: 200,
  title: 'Cod Almighty',
  draw: () => (
    <>
      <Sky w={220} h={200} top="#211c4a" bottom="#5b4f9a" />
      <Cloud x={30} y={22} s={1} fill="#4a4278" />
      <Cloud x={190} y={18} s={1.1} fill="#4a4278" />
      <Cloud x={108} y={6} s={0.8} fill="#5a5290" />
      {/* the mills behind, with chimneys */}
      <Ink d="M-6,100 L-6,52 L60,52 L60,100Z" fill="#9a5642" sw={3} />
      <Bricks x={-6} y={52} w={66} h={48} />
      <Windows x={2} y={60} cols={4} rows={2} dx={14} dy={16} w={7} h={10} fill="#ffe9a8" />
      <Ink d="M44,52 L46,10 L56,10 L58,52Z" fill="#a85a42" sw={2.6} />
      <Ink d="M160,100 L160,56 L226,56 L226,100Z" fill="#9a5642" sw={3} />
      <Bricks x={160} y={56} w={66} h={44} />
      <Windows x={168} y={64} cols={4} rows={2} dx={14} dy={16} w={7} h={10} fill="#ffe9a8" />
      <Ink d="M166,56 L168,18 L178,18 L180,56Z" fill="#a85a42" sw={2.6} />
      {/* a row of chippies along the far bank, every one lit up: two each side of a ginnel, so the
          kingfisher can hover in the gap without blotting out a single name */}
      <Ink d="M74,100 L138,100 L138,152 L74,152Z" fill="#3a3263" sw={3} />
      <Ink d="M88,152 L88,118 Q106,104 124,118 L124,152Z" fill="#241f45" sw={2.6} />
      <Chippy x={-4} y={96} w={40} h={56} fascia="#3f8ac4" name="CHIPS" size={9} />
      <Chippy x={34} y={100} w={42} h={52} fascia="#d94848" name="FISH BAR" size={7} />
      <Chippy x={136} y={100} w={42} h={52} fascia="#3e9a5a" name="COD BLESS" size={6.4} />
      <Chippy x={178} y={96} w={46} h={56} fascia="#8a4fc0" name="BATTER UP" size={6.4} />
      {/* towpath and the canal */}
      <Ink d="M-6,152 L226,152 L226,162 L-6,162Z" fill="#c8bca6" sw={3} />
      {[20, 54, 88, 122, 156, 190].map((x) => (
        <Line key={x} pts={[[x, 153], [x, 161]]} sw={1.4} jitter={0} />
      ))}
      <Water y={162} w={220} h={200} fill="#3e5f8a" amp={1.8} period={16} />
      {/* reflections of the glowing shops */}
      {[16, 55, 157, 199].map((x) =>
        [170, 178, 186, 194].map((y, j) => <Line key={`${x}-${y}`} pts={[[x - 14 + j * 2, y], [x + 14 - j * 2, y]]} sw={2.4} color="#ffe56b" jitter={0} opacity={0.7 - j * 0.12} />),
      )}
      {/* battered fish leaping out of the canal */}
      <BatteredFish x={30} y={176} rot={-30} s={0.6} />
      <BatteredFish x={190} y={180} rot={210} s={0.6} />
      <BatteredFish x={112} y={186} rot={-60} s={0.5} steam={false} />
      <Line pts={[[18, 190], [24, 184]]} sw={1.6} jitter={0} opacity={0.6} />
      <Line pts={[[200, 192], [196, 186]]} sw={1.6} jitter={0} opacity={0.6} />
      {/* bolts off the wingtips powering every sign */}
      <Strike x1={18} y1={44} x2={22} y2={98} seed={1} />
      <Strike x1={202} y1={44} x2={196} y2={98} seed={2} />
      {/* salt and vinegar, everywhere */}
      <Seasoning x={40} y={30} w={60} h={70} seed={11} />
      <Seasoning x={182} y={30} w={60} h={70} seed={13} />
      <Seasoning x={110} y={140} w={200} h={50} seed={17} />
      <Mon id="kingfisher3" x={30} y={2} s={0.76} />
    </>
  ),
};

export const MC_J_SCENES: Record<string, Scene> = { 'magpie3-252': magpie3Rare, 'kingfisher3-254': kingfisher3Rare };
