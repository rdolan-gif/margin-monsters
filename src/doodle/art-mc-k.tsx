// Set 2 Manchester evolution art (batch K).
//   hedgehog Pebbledash → hedgehog2 Stone Roller (a pebbledashed boulder, rolling, still asleep)
//                       → hedgehog3 Pebble Tank (armoured hedgehog the size of a semi: chimney, dish, the lot)
//   heron Frozen Stiff  → heron2 Ice Stalker (ice-shard crest and cloak, freezes the canal… forgets why)
//                       → heron3 Glacier Heron (stood still so long it became a glacier; climbers' flag on its back)
import type { ReactNode } from 'react';
import type { Recipe } from './monsters';
import type { Scene } from './scenekit';
import { Bricks, Mon, Sky, Tone, Windows } from './scenekit';
import { Blob, Blush, Eye, Ground, INK, Icicle, Ink, Line, Mouth, Pebble, Poly, Scribble, Shape, Snowflake, Sparkle, Stub, Ticks, blob, usePen } from './parts';

type P = [number, number];

const HH = {
  spine: '#c2ad8c',
  spine3: '#b9a27f',
  face: '#e9c9a0',
  foot: '#b48a66',
  nose: '#2f2c3a',
  peb: ['#e6dccb', '#d9cdb5', '#c8bfa8'],
  armour: '#8f8778',
  armourDark: '#6f6859',
};
const HR = {
  body: '#b7c0cf',
  wing: '#9aa3b6',
  wingDark: '#5f6a82',
  white: '#eef1f6',
  neck: '#e8ecf3',
  crest: '#2f2c3a',
  beak: '#f2c94c',
  leg: '#d8bf7a',
  ice: '#d3f1ff',
  ice2: '#a9dcef',
  ice3: '#7fc2dd',
  frost: '#93dbea',
};

// ───────────────────────────── shared bits

/** Plain text in the pen's ink. */
function Scrawl({ x, y, size, text, rot = 0, fill }: { x: number; y: number; size: number; text: string; rot?: number; fill?: string }) {
  const pen = usePen();
  return (
    <text x={x} y={y} fontSize={size} fontFamily="Permanent Marker, cursive" textAnchor="middle" fill={fill ? pen.fill(fill) : pen.ink} stroke={fill ? pen.ink : undefined} strokeWidth={fill ? 0.7 : undefined} transform={rot ? `rotate(${rot} ${x} ${y})` : undefined}>
      {text}
    </text>
  );
}

/** A ring of spikes round an ellipse, from angle a0 to a1 (degrees). */
function spikeRing(cx: number, cy: number, rx: number, ry: number, a0: number, a1: number, n: number, inner = 0.82): P[] {
  const pts: P[] = [];
  for (let i = 0; i <= n * 2; i++) {
    const a = ((a0 + ((a1 - a0) * i) / (n * 2)) * Math.PI) / 180;
    const r = i % 2 ? 1 : inner;
    pts.push([cx + Math.cos(a) * rx * r, cy + Math.sin(a) * ry * r]);
  }
  return pts;
}

/** Deterministic scatter of points in a box. */
function scatter(x0: number, y0: number, x1: number, y1: number, n: number, seed: number): P[] {
  let a = seed * 7919 + 13;
  const r = () => ((a = (a * 9301 + 49297) % 233280) / 233280);
  const out: P[] = [];
  for (let i = 0; i < n; i++) out.push([x0 + r() * (x1 - x0), y0 + r() * (y1 - y0)]);
  return out;
}

/** Pebbledash dots: tiny ink specks. */
function Dash({ pts, r = 1.5, opacity = 0.5 }: { pts: P[]; r?: number; opacity?: number }) {
  const pen = usePen();
  return (
    <>
      {pts.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={r * (0.7 + (i % 3) * 0.25)} fill={pen.ink} opacity={opacity} />
      ))}
    </>
  );
}

/** A wheelie bin, tumbling. */
function Bin({ x, y, rot = 0, s = 1, fill = '#4a7d5a' }: { x: number; y: number; rot?: number; s?: number; fill?: string }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <Ink d="M-11,-14 L11,-14 L9,15 L-9,15 Z" fill={fill} sw={2.8} />
      <Ink d="M-13,-19 L14,-19 L13,-13 L-13,-13 Z" fill={fill} sw={2.4} />
      <Line pts={[[-4, -6], [-4, 10]]} sw={1.4} jitter={0} opacity={0.4} />
      <Line pts={[[4, -6], [4, 10]]} sw={1.4} jitter={0} opacity={0.4} />
      <Blob cx={-7} cy={16} rx={3.2} ry={3.2} fill="#2e2b3a" sw={1.8} />
    </g>
  );
}

/** A little fish (for freezing). */
function Fish({ x, y, s = 1, rot = 0, fill = '#ffb98a' }: { x: number; y: number; s?: number; rot?: number; fill?: string }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <Ink d="M-14,0 Q0,-10 14,0 Q0,10 -14,0Z" fill={fill} sw={3} />
      <Poly pts={[[-13, 0], [-22, -7], [-22, 7]]} fill={fill} sw={2.6} />
      <circle cx={7} cy={-1.5} r={2.6} fill="#fff" stroke={INK} strokeWidth={1.2} />
      <circle cx={7.5} cy={-1.5} r={1.2} fill={INK} />
      <Line pts={[[11, 3], [13, 2]]} sw={1.4} jitter={0} />
    </g>
  );
}

/** A clear block of ice with something trapped inside. */
function IceBlock({ x, y, w, h, rot = 0, children }: { x: number; y: number; w: number; h: number; rot?: number; children?: ReactNode }) {
  const pen = usePen();
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot})`}>
      {children}
      <path d={`M${-w / 2},${-h / 2} L${w / 2 - 3},${-h / 2 - 2} L${w / 2},${h / 2} L${-w / 2 + 2},${h / 2 + 1} Z`} fill={pen.redpen ? 'none' : '#cfefff'} opacity={0.55} />
      <Ink d={`M${-w / 2},${-h / 2} L${w / 2 - 3},${-h / 2 - 2} L${w / 2},${h / 2} L${-w / 2 + 2},${h / 2 + 1} Z`} fill="none" sw={2.6} offset={false} />
      <Line pts={[[-w / 2 + 4, -h / 2 + 4], [-w / 2 + 9, -h / 2 + 3]]} sw={2} color="#ffffff" jitter={0} />
    </g>
  );
}

// ───────────────────────────── 255 STONE ROLLER (stage 2)

const ROLL_BALL = spikeRing(92, 110, 76, 74, 0, 360, 17, 0.8);
const ROLL_PEBBLES: [number, number, number][] = [
  [52, 80, 8], [84, 62, 9], [118, 72, 7], [40, 116, 7], [70, 106, 10], [104, 98, 8], [56, 148, 9], [88, 138, 7], [118, 124, 6], [126, 158, 6], [36, 90, 5], [76, 168, 6],
];

const hedgehog2: Recipe = ({ bare }) => (
  <>
    {!bare && (
      <>
        <Ground x={104} y={190} w={150} />
        {/* a dented wheelie bin and the postie's cap, flying */}
        <Bin x={176} y={46} rot={38} s={0.95} fill="#4a7d5a" />
        <Ticks x={176} y={46} r={20} n={3} from={-60} to={20} len={6} />
        <g transform="translate(26 24) rotate(-24)">
          <Ink d="M-11,2 Q-11,-10 0,-11 Q11,-10 11,2 Z" fill="#3e5ba8" sw={2.6} />
          <Ink d="M-2,2 L16,2 Q16,6 10,6 L-2,6 Z" fill="#2c2f45" sw={2.2} />
          <Blob cx={0} cy={-4} rx={3} ry={2.4} fill="#ffd34d" sw={1.4} />
        </g>
        <g transform="translate(50 12) rotate(16)">
          <Poly pts={[[-8, -5], [8, -5], [8, 5], [-8, 5]]} fill="#fffaf0" sw={2} />
          <Line pts={[[-8, -5], [0, 1], [8, -5]]} sw={1.4} jitter={0} />
        </g>
        {/* dust kicked up behind */}
        <Blob cx={14} cy={176} rx={12} ry={8} fill="#e4dccb" sw={2.6} />
        <Blob cx={28} cy={184} rx={9} ry={6} fill="#e4dccb" sw={2.4} />
        <Pebble x={180} y={184} r={5} fill={HH.peb[0]} />
        <Pebble x={192} y={176} r={3.5} fill={HH.peb[2]} />
      </>
    )}
    {/* speed lines */}
    {[[4, 72], [0, 100], [2, 128]].map(([x, y], i) => (
      <Line key={i} pts={[[x, y], [x + 14, y - 1]]} sw={3} jitter={0.4} />
    ))}
    {/* little feet, mid-roll */}
    <Stub x={76} y={170} w={14} h={14} rot={30} fill={HH.foot} foot={HH.foot} />
    <Stub x={110} y={172} w={14} h={14} rot={-24} fill={HH.foot} foot={HH.foot} />
    {/* the boulder: curled-up pebbledash */}
    <Poly pts={ROLL_BALL} fill={HH.spine} sw={4.6} />
    <Ink d={blob(92, 110, 58, 56, { wob: 0.05, seed: 4 })} fill="#cbb796" sw={2} offset={false} opacity={0.9} />
    {/* roll lines */}
    <Line pts={[[44, 64], [70, 44], [104, 40], [132, 52]]} sw={2.4} jitter={0.3} opacity={0.55} />
    <Line pts={[[34, 132], [44, 160], [66, 176]]} sw={2.4} jitter={0.3} opacity={0.55} />
    {ROLL_PEBBLES.map(([x, y, r], i) => (
      <Pebble key={i} x={x} y={y} r={r} fill={HH.peb[i % 3]} />
    ))}
    <Dash pts={scatter(36, 60, 140, 170, 34, 3)} />
    {/* face, tucked round the front */}
    <Blob cx={148} cy={128} rx={32} ry={29} rot={-8} fill={HH.face} sketch />
    <Blob cx={134} cy={102} rx={8} ry={7} fill={HH.face} sw={3} />
    <Shape pts={[[166, 116], [192, 124], [196, 134], [170, 144]]} fill={HH.face} tension={0.6} />
    <Blob cx={195} cy={129} rx={6} ry={5.5} fill={HH.nose} sw={2.6} />
    {/* stone brow plate: it's tougher now */}
    <Shape pts={[[134, 108], [170, 106], [176, 114], [138, 118]]} fill={HH.armour} sw={3} />
    {/* still asleep, still smug */}
    <Eye x={150} y={124} r={9} kind="sleepy" look={[0.3, 0.3]} lid={HH.face} />
    <Eye x={170} y={122} r={7} kind="sleepy" look={[0.3, 0.3]} lid={HH.face} />
    <Mouth x={170} y={146} w={14} kind="smirk" />
    <Blush x={146} y={142} r={6} />
    {/* Zs trailing out behind, like exhaust */}
    <Scrawl x={34} y={46} size={14} text="z" rot={-20} />
    <Scrawl x={18} y={34} size={18} text="Z" rot={-24} />
    {!bare && <Sparkle x={150} y={30} s={0.45} fill="#fff36b" />}
  </>
);

// ───────────────────────────── 256 PEBBLE TANK (stage 3)

const TANK_RIM = (() => {
  const pts: P[] = [[14, 176]];
  pts.push(...spikeRing(98, 172, 92, 148, 182, 336, 11, 0.8));
  pts.push([170, 150], [150, 178]);
  return pts;
})();
const TANK_BACK = (() => {
  // a second rank, half a spike out of step so it shows between the front ones
  const pts: P[] = [[10, 180]];
  pts.push(...spikeRing(98, 174, 100, 158, 175, 343, 12, 0.76));
  pts.push([178, 150], [150, 182]);
  return pts;
})();

const TANK_PEBBLES: [number, number, number][] = [
  [30, 140, 8], [26, 164, 7], [56, 150, 10], [74, 168, 7], [120, 160, 6], [48, 124, 6],
];

/** Rows of roof slates over a region (just the scallop lines). */
function Slates({ rows }: { rows: [number, number, number][] }) {
  return (
    <>
      {rows.map(([x0, x1, y], j) => {
        const out: ReactNode[] = [];
        for (let x = x0 + (j % 2 ? 5 : 0); x < x1 - 4; x += 10) out.push(<Line key={x} pts={[[x, y], [x + 5, y + 3], [x + 10, y]]} sw={1.6} jitter={0} opacity={0.55} />);
        return <g key={j}>{out}</g>;
      })}
    </>
  );
}

const hedgehog3: Recipe = ({ bare }) => (
  <>
    {!bare && (
      <>
        <Ground x={100} y={192} w={186} />
        {/* the pavement cracking under it */}
        <Line pts={[[30, 192], [20, 198], [8, 196]]} sw={2} jitter={0.4} />
        <Line pts={[[176, 192], [188, 197], [198, 194]]} sw={2} jitter={0.4} />
        <Pebble x={190} y={98} r={4} fill={HH.peb[0]} />
        <Pebble x={196} y={176} r={5} fill={HH.peb[1]} />
      </>
    )}
    {/* stone pillar legs with claws */}
    <Stub x={52} y={158} w={34} h={26} fill={HH.foot} foot={HH.armourDark} />
    <Stub x={128} y={160} w={34} h={26} fill={HH.foot} foot={HH.armourDark} />
    {[[40, 188], [52, 189], [64, 188], [116, 190], [128, 191], [140, 190]].map(([x, y], i) => (
      <Poly key={i} pts={[[x - 3.5, y - 2], [x + 3.5, y - 2], [x + 1, y + 6]]} fill="#fffaf0" sw={2} />
    ))}
    {/* the back: two ranks of pebbledash spikes the size of garden walls */}
    <Poly pts={TANK_BACK} fill="#a48f6c" sw={4.6} />
    <Poly pts={TANK_RIM} fill={HH.spine3} sw={5} />
    <Ink d="M22,176 Q20,80 98,58 Q166,56 168,150 Z" fill={HH.spine} sw={1} offset={false} opacity={0.9} />
    <Dash pts={scatter(24, 124, 160, 178, 34, 7)} />
    {/* a slate roof over the top of it, with guttering */}
    <Ink d="M30,122 Q40,70 98,62 Q150,62 162,108 Q130,96 96,98 Q56,102 30,122 Z" fill="#7a7488" sw={3.6} />
    <Slates rows={[[60, 132, 72], [44, 150, 82], [36, 156, 92], [32, 112, 102]]} />
    <Line pts={[[30, 124], [56, 104], [96, 100], [130, 99], [162, 110]]} sw={7} jitter={0} />
    <Line pts={[[30, 124], [56, 104], [96, 100], [130, 99], [162, 110]]} sw={3.4} color="#fffaf0" jitter={0} />
    {/* chimney stack: it IS the size of a semi */}
    <Ink d="M84,70 L84,30 L106,30 L106,70 Z" fill="#a8604c" sw={3.4} />
    <Bricks x={84} y={30} w={22} h={38} row={6} opacity={0.35} />
    <Ink d="M80,32 L110,32 L110,25 L80,25 Z" fill="#8a4c3e" sw={2.8} />
    <Ink d="M86,25 L86,17 L93,17 L93,25 Z" fill="#c8553d" sw={2.4} />
    <Ink d="M97,25 L97,19 L104,19 L104,25 Z" fill="#c8553d" sw={2.4} />
    {/* drainpipe */}
    <Ink d="M38,118 L44,118 L44,176 L38,176 Z" fill="#fffaf0" sw={2.4} />
    <Line pts={[[36, 140], [46, 140]]} sw={2} jitter={0} />
    <Line pts={[[36, 160], [46, 160]]} sw={2} jitter={0} />
    {TANK_PEBBLES.map(([x, y, r], i) => (
      <Pebble key={i} x={x} y={y} r={r} fill={HH.peb[i % 3]} />
    ))}
    {/* satellite dish bolted on, as you do */}
    <g transform="translate(50 78) rotate(-34)">
      <Line pts={[[0, 6], [0, 16]]} sw={3} jitter={0} />
      <Ink d="M-12,0 Q0,12 12,0 Z" fill="#e9e6ef" sw={2.8} />
      <Line pts={[[0, 4], [0, -6]]} sw={2} jitter={0} />
      <circle cx={0} cy={-7} r={1.8} fill={INK} />
    </g>
    {/* the bay window, with nets */}
    <Ink d="M70,114 L118,114 L114,150 L74,150 Z" fill="#fffaf0" sw={3.4} />
    <Ink d="M76,119 L112,119 L110,144 L78,144 Z" fill="#bfe4ff" sw={2.6} />
    <Line pts={[[88, 119], [88.5, 144]]} sw={2} jitter={0} />
    <Line pts={[[100, 119], [99.5, 144]]} sw={2} jitter={0} />
    <Ink d="M77,131 Q82,135 88,131 Q94,135 100,131 Q105,135 111,131 L110,143 L78,143 Z" fill="#ffffff" sw={1.4} offset={false} />
    <Ink d="M70,108 L118,108 L122,114 L66,114 Z" fill="#6f6859" sw={2.6} />
    {/* face: enormous, just waking up */}
    <Blob cx={160} cy={142} rx={36} ry={33} rot={-6} fill={HH.face} sketch />
    <Blob cx={142} cy={112} rx={10} ry={9} fill={HH.face} sw={3.2} />
    <Shape pts={[[180, 128], [198, 136], [199, 150], [182, 158]]} fill={HH.face} tension={0.6} />
    <Blob cx={194} cy={142} rx={6} ry={7} fill={HH.nose} sw={2.6} />
    {/* stone helmet brow */}
    <Shape pts={[[132, 120], [176, 114], [186, 124], [140, 130]]} fill={HH.armour} sw={3.2} />
    <Blob cx={150} cy={124} rx={2.2} ry={2.2} fill="#c9c2b0" sw={1.6} />
    <Blob cx={172} cy={121} rx={2.2} ry={2.2} fill="#c9c2b0" sw={1.6} />
    {/* one eye open. that's all you get */}
    <Eye x={154} y={138} r={10} kind="sleepy" look={[0.3, 0.2]} lid={HH.face} />
    <Eye x={176} y={136} r={8} kind="wide" look={[0.4, 0.2]} />
    <Blob cx={172} cy={162} rx={8} ry={6.5} fill="#7a2a3a" sw={3} />
    <Blush x={148} y={156} r={6.5} />
    {/* snore smoke from the chimney */}
    <Scrawl x={118} y={26} size={14} text="z" rot={-12} />
    <Scrawl x={134} y={20} size={18} text="Z" rot={-12} />
    {/* the rattle */}
    <Ticks x={98} y={110} r={98} n={4} from={-170} to={-120} len={7} />
    <Ticks x={98} y={110} r={98} n={3} from={-40} to={-12} len={7} />
  </>
);

// ───────────────────────────── 257 ICE STALKER (stage 2)

const heron2: Recipe = ({ bare }) => (
  <>
    {!bare && (
      <>
        {/* the canal, freezing outward from its feet */}
        <Ink d={blob(104, 184, 90, 10, { wob: 0.03 })} fill="#dcf6fb" sw={3} />
        {[[20, 184], [178, 182]].map(([x, y], i) => (
          <Line key={i} pts={[[x, y], [x + 8, y - 2], [x + 14, y + 2]]} sw={1.6} jitter={0} opacity={0.6} />
        ))}
        <Fish x={160} y={186} s={0.45} rot={-8} />
        <Snowflake x={26} y={36} s={0.8} />
        <Snowflake x={186} y={108} s={0.6} />
      </>
    )}
    {/* ice crystals sprouting where it stands */}
    {[[78, 184, 18, -16], [92, 186, 24, -4], [118, 186, 22, 8], [132, 184, 15, 20]].map(([x, y, l, r], i) => (
      <g key={i} transform={`rotate(${r} ${x} ${y})`}>
        <Poly pts={[[x - 4, y], [x, y - l], [x + 4, y]]} fill={HR.ice} sw={2.6} />
      </g>
    ))}
    {/* tail plumes, frozen into blades */}
    <Poly pts={[[64, 118], [22, 140], [40, 142], [26, 156], [54, 146], [72, 132]]} fill={HR.wing} sw={3.6} />
    {/* longer, meaner legs */}
    <BirdLegIce x={94} y={128} len={56} lean={-3} />
    <BirdLegIce x={114} y={128} len={56} lean={3} />
    <Blob cx={98} cy={110} rx={44} ry={28} rot={-18} fill={HR.body} sketch />
    {/* wing held like a cloak, hem hung with icicles */}
    <Shape pts={[[56, 98], [80, 86], [118, 96], [124, 114], [110, 132], [86, 140], [60, 136], [48, 118]]} fill={HR.wing} sketch />
    {[[66, 104], [84, 100], [102, 106]].map(([x, y], i) => (
      <Line key={i} pts={[[x - 6, y + 6], [x, y + 13], [x + 6, y + 6]]} sw={2.2} jitter={0.4} color={HR.wingDark} />
    ))}
    {[[60, 134, 14], [72, 138, 20], [86, 139, 12], [100, 135, 18], [112, 128, 11]].map(([x, y, l], i) => (
      <Icicle key={i} x={x} y={y} len={l} w={6} />
    ))}
    {/* crystal shoulder */}
    <Poly pts={[[70, 92], [60, 70], [76, 86]]} fill={HR.ice} sw={2.8} />
    <Poly pts={[[78, 90], [76, 62], [88, 88]]} fill={HR.ice2} sw={2.8} />
    <Poly pts={[[88, 90], [96, 70], [96, 92]]} fill={HR.ice} sw={2.8} />
    <Scribble x={58} y={112} w={26} h={8} n={6} color={HR.frost} opacity={0.9} sw={2.4} />
    {/* frost-beard chest plumes */}
    <Shape pts={[[120, 96], [138, 108], [138, 126], [132, 120], [128, 138], [122, 124], [116, 134], [112, 118]]} fill={HR.white} />
    <Icicle x={132} y={124} len={10} w={4} />
    <Icicle x={124} y={130} len={8} w={4} />
    {/* taller S-neck */}
    <Ink d="M112,104 Q142,92 130,72 Q118,56 128,40 L146,42 Q134,56 146,72 Q160,98 130,114Z" fill={HR.neck} />
    <Line pts={[[137, 60], [139, 72], [144, 84]]} sw={2.2} jitter={0.3} opacity={0.7} />
    {/* head */}
    <Blob cx={140} cy={38} rx={20} ry={15} fill={HR.white} sketch />
    {/* the crest has grown into icicle plumes */}
    <Shape pts={[[124, 34], [138, 26], [156, 32], [140, 36]]} fill={HR.crest} sw={3} />
    <Poly pts={[[126, 30], [84, 18], [92, 24], [70, 30], [100, 32], [88, 40], [126, 36]]} fill={HR.ice2} sw={3} />
    <Blob cx={138} cy={24} rx={11} ry={4.5} fill="#ffffff" sw={2.6} />
    {/* beak with an ice-spear tip */}
    <Poly pts={[[154, 34], [178, 40], [154, 50]]} fill={HR.beak} sw={3.4} />
    <Poly pts={[[176, 39.5], [199, 44], [176, 46]]} fill={HR.ice} sw={3} />
    <Line pts={[[156, 42], [176, 43]]} sw={1.6} jitter={0} />
    <Icicle x={166} y={46} len={12} w={5} />
    <Eye x={144} y={38} r={8} kind="wide" look={[0.1, -0.6]} />
    <Blush x={136} y={48} r={5} />
    {/* …why did it come here again? */}
    <Scrawl x={170} y={22} size={18} text="?" rot={12} fill={HR.ice} />
    {/* freezing breath */}
    <Scribble x={178} y={56} w={18} h={6} n={5} color={HR.frost} opacity={0.9} sw={2.2} rot={20} />
    {!bare && <Sparkle x={58} y={58} s={0.45} fill="#d3f1ff" />}
  </>
);

/** A long heron leg, frosted at the knee. */
function BirdLegIce({ x, y, len, lean }: { x: number; y: number; len: number; lean: number }) {
  const pen = usePen();
  const col = pen.redpen ? pen.ink : HR.leg;
  const fx = x + lean;
  const fy = y + len;
  const kx = x + lean * 0.5;
  const ky = y + len * 0.5;
  return (
    <g>
      <Line pts={[[x, y], [fx, fy]]} sw={7.5} jitter={0.5} />
      <Line pts={[[x, y], [fx, fy]]} sw={3.4} color={col} jitter={0} />
      {[-1, 0, 1].map((k) => (
        <g key={k}>
          <Line pts={[[fx, fy], [fx + k * 10 + 3, fy + 2]]} sw={6.5} jitter={0.3} />
          <Line pts={[[fx, fy], [fx + k * 10 + 3, fy + 2]]} sw={2.8} color={col} jitter={0} />
        </g>
      ))}
      <Blob cx={kx} cy={ky} rx={5.5} ry={4} fill={HR.ice} sw={2.4} />
    </g>
  );
}

// ───────────────────────────── 258 GLACIER HERON (stage 3)

/** An ice pillar leg with a frozen knee and claw-crystal feet. */
function PillarLeg({ x, y, foot }: { x: number; y: number; foot: number }) {
  return (
    <g>
      <Poly pts={[[x - 6, y], [x + 6, y], [x + 8, foot], [x - 8, foot]]} fill={HR.ice2} sw={3.6} />
      <Line pts={[[x - 2, y + 6], [x - 3, foot - 6]]} sw={2} color="#ffffff" jitter={0} opacity={0.9} />
      <Poly pts={[[x - 9, y + 16], [x + 9, y + 14], [x + 10, y + 24], [x - 10, y + 24]]} fill={HR.ice} sw={3} />
      <Line pts={[[x + 2, y + 1], [x + 3, y + 12]]} sw={4} color={HR.leg} jitter={0} />
    </g>
  );
}

const heron3: Recipe = ({ bare }) => (
  <>
    {!bare && (
      <>
        <Snowflake x={186} y={150} s={0.7} />
        <Snowflake x={20} y={140} s={0.6} />
        <Sparkle x={178} y={98} s={0.4} fill="#d3f1ff" />
      </>
    )}
    {/* the ice floe it grew out of */}
    <Ink d={blob(100, 184, 90, 12, { wob: 0.05, seed: 8 })} fill="#e6f8fd" sw={3.6} />
    {[[30, 192, 10], [58, 196, 14], [146, 196, 12], [172, 192, 9]].map(([x, y, l], i) => (
      <Icicle key={i} x={x} y={y - 4} len={l} w={7} />
    ))}
    {/* left wing: a raised ice shelf, mantling */}
    <Poly pts={[[70, 96], [40, 70], [6, 28], [16, 60], [4, 66], [24, 84], [10, 94], [36, 104], [30, 116], [66, 116]]} fill={HR.ice} sw={4} />
    <Poly pts={[[70, 96], [40, 70], [22, 46], [34, 80], [58, 100]]} fill={HR.wing} sw={3} />
    {[[20, 92, 12], [34, 106, 14], [52, 116, 10]].map(([x, y, l], i) => (
      <Icicle key={i} x={x} y={y} len={l} w={6} />
    ))}
    <Line pts={[[22, 62], [36, 78]]} sw={1.8} jitter={0} opacity={0.6} />
    {/* right wing: a drooping shelf of glacier */}
    <Poly pts={[[128, 104], [162, 102], [196, 116], [182, 120], [190, 130], [164, 128], [134, 132]]} fill={HR.ice} sw={4} />
    {[[150, 130, 14], [166, 129, 10], [182, 125, 12]].map(([x, y, l], i) => (
      <Icicle key={i} x={x} y={y} len={l} w={6} />
    ))}
    {/* pillar legs */}
    <PillarLeg x={84} y={138} foot={184} />
    <PillarLeg x={114} y={138} foot={184} />
    {/* the glacier body: faceted, crevassed */}
    <Poly pts={[[56, 98], [82, 78], [120, 80], [144, 104], [136, 136], [104, 150], [72, 146], [50, 124]]} fill={HR.ice2} sw={4.6} />
    <Poly pts={[[82, 78], [120, 80], [112, 104], [86, 100]]} fill={HR.ice} sw={2.4} />
    <Poly pts={[[56, 98], [82, 78], [86, 100], [64, 122]]} fill={HR.ice3} sw={2.4} />
    <Poly pts={[[112, 104], [144, 104], [136, 136], [118, 128]]} fill={HR.ice3} sw={2.4} />
    {/* a fish, frozen mid-thought */}
    <g opacity={0.85}>
      <Fish x={98} y={122} s={0.7} rot={-14} />
    </g>
    <Line pts={[[66, 128], [76, 136], [74, 142]]} sw={2} jitter={0.3} opacity={0.6} />
    <Line pts={[[120, 140], [126, 132]]} sw={2} jitter={0.3} opacity={0.6} />
    {/* a whole mountain range grown on its back, with a climbers' flag on the summit */}
    <Poly pts={[[54, 100], [62, 74], [72, 84], [88, 44], [102, 72], [112, 62], [124, 86], [120, 96], [80, 92]]} fill={HR.ice2} sw={3.6} />
    <Poly pts={[[88, 44], [96, 58], [91, 56], [86, 62], [82, 56]]} fill="#ffffff" sw={2.2} />
    <Poly pts={[[62, 74], [66, 82], [61, 84], [58, 82]]} fill="#ffffff" sw={2} />
    <Poly pts={[[112, 62], [117, 72], [112, 70], [108, 72]]} fill="#ffffff" sw={2} />
    <Line pts={[[88, 46], [88, 24]]} sw={2.6} jitter={0} />
    <Poly pts={[[88, 24], [106, 28], [89, 34]]} fill="#ff5a5a" sw={2.4} />
    <Shape pts={[[54, 100], [68, 90], [90, 86], [114, 86], [126, 92], [112, 98], [90, 94], [70, 98], [58, 106]]} fill="#ffffff" sw={3} />
    {/* the neck, still (just about) feathered */}
    <Ink d="M112,98 Q148,86 134,62 Q122,46 132,32 L152,34 Q140,48 152,64 Q168,94 134,112Z" fill={HR.neck} />
    <Ink d="M118,96 Q146,86 136,70 L150,66 Q162,90 134,106Z" fill={HR.ice} sw={2.6} offset={false} />
    <Line pts={[[140, 48], [143, 58], [149, 70]]} sw={2.2} jitter={0.3} opacity={0.7} />
    {/* head */}
    <Blob cx={146} cy={32} rx={20} ry={15} fill={HR.white} sketch />
    <Shape pts={[[130, 28], [144, 21], [162, 26], [146, 30]]} fill={HR.crest} sw={3} />
    {/* crest of glacier spikes */}
    <Poly pts={[[132, 24], [96, 14], [108, 22], [86, 26], [112, 30], [100, 38], [132, 32]]} fill={HR.ice} sw={3} />
    {/* the drift of snow it never brushed off */}
    <Blob cx={144} cy={20} rx={13} ry={5.5} fill="#ffffff" sw={2.6} />
    {/* beak: frozen through, a lance of ice */}
    <Poly pts={[[160, 28], [184, 34], [160, 44]]} fill={HR.beak} sw={3.4} />
    <Poly pts={[[182, 33], [199, 38], [182, 40]]} fill={HR.ice} sw={3} />
    <Line pts={[[162, 36], [182, 37]]} sw={1.6} jitter={0} />
    <Icicle x={170} y={40} len={14} w={5} />
    <Icicle x={180} y={38} len={9} w={4} />
    {/* unblinking. since Tuesday. of which year? */}
    <Eye x={150} y={31} r={8.5} kind="wide" look={[0.8, 0.3]} />
    <Line pts={[[142, 22], [158, 24]]} sw={3} color={HR.frost} jitter={0.3} />
    <Blush x={140} y={42} r={5} />
    {/* the cold rolling off it */}
    <Scribble x={164} y={50} w={22} h={6} n={6} color={HR.frost} opacity={0.9} sw={2.4} rot={14} />
  </>
);

// ───────────────────────────── 256 Rare scene: the street wakes up

/** A pebbledashed semi (half of one) with a hipped roof and a bay. */
function Semi({ x, w, top, wall = '#ddd2bb', roof = '#6f5f5c', door = '#c8553d', lit, face, rot = 0, seed = 1 }: { x: number; w: number; top: number; wall?: string; roof?: string; door?: string; lit?: boolean; face?: boolean; rot?: number; seed?: number }) {
  const base = 150;
  return (
    <g transform={rot ? `rotate(${rot} ${x + w / 2} ${base})` : undefined}>
      <Poly pts={[[x - 4, top], [x + w + 4, top], [x + w - 8, top - 22], [x + 8, top - 22]]} fill={roof} sw={2.8} />
      <Ink d={`M${x + w * 0.6},${top - 22} L${x + w * 0.6 + 9},${top - 22} L${x + w * 0.6 + 9},${top - 34} L${x + w * 0.6},${top - 34} Z`} fill="#a8604c" sw={2.2} />
      <Ink d={`M${x},${top} L${x + w},${top} L${x + w},${base} L${x},${base} Z`} fill={wall} sw={2.8} />
      <Dash pts={scatter(x + 3, top + 3, x + w - 3, base - 3, Math.round(w / 3), seed)} r={1} opacity={0.35} />
      <Windows x={x + 6} y={top + 8} cols={2} rows={1} dx={w - 22} dy={0} w={10} h={11} fill={lit ? '#ffe9a0' : '#bfe4ff'} />
      {/* bay window */}
      <Ink d={`M${x + 4},${top + 30} L${x + 24},${top + 30} L${x + 26},${base - 6} L${x + 2},${base - 6} Z`} fill="#fffaf0" sw={2.4} />
      <Windows x={x + 6} y={top + 34} cols={2} rows={1} dx={9} dy={0} w={7} h={10} fill={lit ? '#ffe9a0' : '#bfe4ff'} />
      {face && (
        <>
          <circle cx={x + 9.5} cy={top + 40} r={2.4} fill="#ffd3b0" />
          <circle cx={x + 9.5} cy={top + 37.5} r={2.6} fill="#ff8ab0" />
        </>
      )}
      <Ink d={`M${x + w - 14},${top + 30} L${x + w - 4},${top + 30} L${x + w - 4},${base} L${x + w - 14},${base} Z`} fill={door} sw={2.4} />
    </g>
  );
}

const hedgehog3Scene: Scene = {
  w: 220,
  h: 200,
  title: 'Stockport Wakes Up',
  draw: () => (
    <>
      <Sky w={220} h={200} top="#7f93bd" bottom="#f6d6c0" />
      {/* last of the winter frost on the hills */}
      <Ink d="M-6,96 Q50,74 110,88 Q170,70 226,90 L226,140 L-6,140 Z" fill="#c9d6c2" sw={2.6} />
      <Ink d="M-6,96 Q20,86 44,88 Q30,94 -6,102 Z" fill="#ffffff" sw={1.6} offset={false} />
      {/* the row of semis, shaking */}
      <Semi x={-14} w={52} top={100} wall="#f1e9da" lit face seed={2} rot={-3} />
      <Semi x={172} w={56} top={98} wall="#f1e9da" door="#4a7d5a" seed={5} rot={3} />
      {/* a roof tile coming off */}
      <Poly pts={[[64, 64], [74, 60], [76, 66], [66, 70]]} fill="#6f5f5c" sw={2} />
      <Poly pts={[[192, 52], [200, 50], [202, 56], [194, 58]]} fill="#6f5f5c" sw={2} />
      <Ticks x={60} y={126} r={30} n={3} from={-170} to={-120} len={6} />
      <Ticks x={196} y={124} r={34} n={3} from={-60} to={-10} len={6} />
      {/* pavement and road */}
      <Ink d="M-6,148 L226,148 L226,166 L-6,166 Z" fill="#c9c6cf" sw={2.8} />
      <Ink d="M-6,166 L226,166 L226,206 L-6,206 Z" fill="#7b7f94" sw={2.8} />
      {[[8, 186], [70, 190], [150, 190], [200, 184]].map(([x, y], i) => (
        <Line key={i} pts={[[x, y], [x + 18, y]]} sw={3} color="#fff3b0" jitter={0.3} />
      ))}
      {/* the big lad, in the gap where number 14 used to be */}
      <Mon id="hedgehog3" x={34} y={20} s={0.84} />
      {/* bins going everywhere */}
      <Bin x={20} y={154} rot={-28} s={0.85} fill="#4a7d5a" />
      <Bin x={42} y={176} rot={74} s={0.8} fill="#3b3848" />
      <Bin x={196} y={164} rot={20} s={0.85} fill="#4a6fa8" />
      <Bin x={174} y={186} rot={-96} s={0.75} fill="#8a6440" />
      {/* a car, alarm going */}
      <g transform="translate(120 186) rotate(-4)">
        <Ink d="M-26,6 L-24,-4 L-14,-6 L-8,-14 L12,-14 L18,-6 L26,-4 L26,6 Z" fill="#ff8a6b" sw={2.6} />
        <Ink d="M-6,-12 L10,-12 L14,-6 L-10,-6 Z" fill="#bfe4ff" sw={1.8} />
        <Blob cx={-14} cy={7} rx={5} ry={5} fill="#2e2b3a" sw={2.2} />
        <Blob cx={15} cy={7} rx={5} ry={5} fill="#2e2b3a" sw={2.2} />
      </g>
      <Scrawl x={142} y={170} size={9} text="WEE-OO" rot={-6} />
      <Scrawl x={34} y={34} size={18} text="RATTLE" rot={-10} fill="#fff6c8" />
      <Scrawl x={188} y={30} size={14} text="rattle" rot={10} />
    </>
  ),
};

// ───────────────────────────── 258 Rare scene: the big freeze on the canal

function Mill({ x, w, top, fill = '#a8604c', lit = '#ffe9a0', rows = 4 }: { x: number; w: number; top: number; fill?: string; lit?: string; rows?: number }) {
  return (
    <g>
      <Ink d={`M${x},${top} L${x + w},${top} L${x + w},150 L${x},150 Z`} fill={fill} sw={3} />
      <Bricks x={x} y={top} w={w} h={150 - top} row={6} opacity={0.25} />
      <Ink d={`M${x - 3},${top} L${x + w + 3},${top} L${x + w + 3},${top - 4} L${x - 3},${top - 4} Z`} fill="#ffffff" sw={2.2} />
      <Windows x={x + 5} y={top + 8} cols={Math.floor((w - 6) / 11)} rows={rows} dx={11} dy={16} w={7} h={10} fill={lit} />
    </g>
  );
}

const heron3Scene: Scene = {
  w: 220,
  h: 200,
  title: 'Big Freeze on the Rochdale Canal',
  draw: () => (
    <>
      <Sky w={220} h={200} top="#a9c7de" bottom="#f2fbff" />
      {/* mill chimney */}
      <Ink d="M18,-6 L30,-6 L34,80 L14,80 Z" fill="#9a5544" sw={3} />
      <Ink d="M15,4 L33,4 L33,10 L15,10 Z" fill="#ffffff" sw={2} />
      {/* red-brick mills either side */}
      <Mill x={-8} w={62} top={56} />
      <Mill x={166} w={62} top={48} fill="#9a5544" lit="#cfe0ee" rows={5} />
      {/* towpaths */}
      <Ink d="M-6,130 L60,130 L46,150 L-6,150 Z" fill="#d6d2dc" sw={2.6} />
      <Ink d="M226,130 L162,130 L176,150 L226,150 Z" fill="#d6d2dc" sw={2.6} />
      {/* the canal, frozen solid */}
      <Ink d="M-6,148 L226,148 L226,206 L-6,206 Z" fill="#dff4fb" sw={3} />
      {[[10, 170, 34, 166, 40, 176], [150, 186, 166, 180, 186, 188], [58, 194, 74, 188, 92, 196], [170, 160, 186, 164, 204, 158]].map(([a, b, c, d, e, f], i) => (
        <Line key={i} pts={[[a, b], [c, d], [e, f]]} sw={1.6} jitter={0.3} opacity={0.6} />
      ))}
      {/* a narrowboat, stuck */}
      <g transform="translate(26 162) rotate(-6)">
        <Ink d="M-28,4 L30,4 L36,-4 L-30,-4 Z" fill="#2f6a4f" sw={2.6} />
        <Ink d="M-22,-4 L22,-4 L22,-16 L-22,-16 Z" fill="#b5453c" sw={2.6} />
        <Windows x={-18} y={-13} cols={4} rows={1} dx={10} dy={0} w={6} h={5} fill="#ffe9a0" />
        <Line pts={[[-22, -16], [22, -16]]} sw={2} color="#ffd34d" jitter={0} />
        <Blob cx={-12} cy={-20} rx={8} ry={3} fill="#ffffff" sw={1.8} />
        <Ink d="M14,-16 L14,-24 L18,-24 L18,-16 Z" fill="#2f2c3a" sw={1.8} />
      </g>
      {/* fish frozen mid-leap */}
      <IceBlock x={176} y={156} w={26} h={22} rot={8}>
        <Fish x={0} y={0} s={0.55} rot={-40} />
      </IceBlock>
      <IceBlock x={202} y={176} w={20} h={18} rot={-6}>
        <Fish x={0} y={0} s={0.4} rot={-60} fill="#9ad3a4" />
      </IceBlock>
      <IceBlock x={150} y={190} w={18} h={16} rot={4}>
        <Fish x={0} y={0} s={0.38} rot={-20} />
      </IceBlock>
      {/* the glacier itself */}
      <Mon id="heron3" x={20} y={2} s={0.94} />
      {/* snowing */}
      {[[60, 20, 0.5], [196, 20, 0.6], [110, 6, 0.4], [206, 96, 0.45], [8, 110, 0.5], [190, 140, 0.4]].map(([x, y, s], i) => (
        <Snowflake key={i} x={x} y={y} s={s} />
      ))}
      <Tone d="M-6,148 L226,148 L226,156 L-6,156 Z" fill="#ffffff" opacity={0.6} />
    </>
  ),
};

export const MC_K_RECIPES: Record<string, Recipe> = { hedgehog2, hedgehog3, heron2, heron3 };
export const MC_K_SCENES: Record<string, Scene> = { 'hedgehog3-256': hedgehog3Scene, 'heron3-258': heron3Scene };
