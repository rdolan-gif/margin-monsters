// Evolution art (Set 2 pilot): the Bin Raider line.
//   fox  Bin Raider     → fox2 Bin Baron (bin-lid armour, bin-bag cape, kebab-skewer sword)
//                       → fox3 Wheelie Warlord (rides a blazing wheelie bin, mane of fire, bottle-cap crown)
import type { ReactNode } from 'react';
import type { Recipe } from './monsters';
import type { Scene } from './scenekit';
import { Blob, Eye, Flame, Ground, Ink, Line, Mouth, Poly, Scribble, Shape, Sparkle, Stub, Ticks, usePen } from './parts';
import { Bricks, Mon, Sky, Tone, Windows } from './scenekit';

type P = [number, number];

const FX = {
  fur: '#ff8f4a',
  fur3: '#ff7a35',
  cream: '#fffaf0',
  dark: '#3b3848',
  flameOut: '#ff5a36',
  flameMid: '#ffa23a',
  flameIn: '#ffe066',
  steel: '#c9ccd8',
};

// ───────────────────────────── shared bits

const sc = (pts: P[], s: number, dy = 0): P[] => pts.map(([x, y]) => [x * s, y * s + dy]);
const LICK: P[] = [[0, -34], [5, -22], [12, -12], [13, 0], [7, 9], [-7, 9], [-13, 0], [-10, -12], [-6, -6], [-4, -20]];

/** A big three-layer lick of fire (tip at the top before rotating). */
function Lick({ x, y, s = 1, rot = 0, outer = FX.flameOut }: { x: number; y: number; s?: number; rot?: number; outer?: string }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <Shape pts={LICK} fill={outer} sw={3.6} />
      <Shape pts={sc(LICK, 0.66, 3)} fill={FX.flameMid} sw={2.6} />
      <Shape pts={sc(LICK, 0.34, 5)} fill={FX.flameIn} sw={2} />
    </g>
  );
}

/** A wheelie-bin lid: a slab with a front lip and a handle notch. */
function BinLid({ x, y, w = 40, h = 16, rot = 0, fill = '#4a7d5a' }: { x: number; y: number; w?: number; h?: number; rot?: number; fill?: string }) {
  const hw = w / 2;
  const hh = h / 2;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot})`}>
      <Ink d={`M${-hw},${hh} Q${-hw - 2},${-hh} ${-hw + 6},${-hh - 2} L${hw - 6},${-hh - 2} Q${hw + 2},${-hh} ${hw},${hh} Z`} fill={fill} sw={3.6} />
      <Ink d={`M${-hw - 2},${hh - 2} L${hw + 2},${hh - 2} L${hw},${hh + 4} L${-hw},${hh + 4} Z`} fill={fill} sw={3} />
      <Line pts={[[-hw * 0.35, -hh + 3], [hw * 0.35, -hh + 3]]} sw={2.2} jitter={0} opacity={0.7} />
    </g>
  );
}

/** A crimped bottle cap. */
function Cap({ x, y, r = 7, fill = '#ffd34d', rot = 0 }: { x: number; y: number; r?: number; fill?: string; rot?: number }) {
  const pts: P[] = [];
  for (let i = 0; i < 18; i++) {
    const a = (i / 18) * Math.PI * 2 + (rot * Math.PI) / 180;
    const rr = i % 2 ? r * 0.84 : r;
    pts.push([x + Math.cos(a) * rr, y + Math.sin(a) * rr]);
  }
  return (
    <g>
      <Poly pts={pts} fill={fill} sw={2.2} />
      <circle cx={x} cy={y} r={r * 0.45} fill="none" stroke={usePen().ink} strokeWidth={1.4} opacity={0.6} />
    </g>
  );
}

/** A doner skewer: steel spike with chunks of meat, onion and pepper. */
function Skewer({ x0, y0, x1, y1, from = 0.3, to = 0.86, n = 6, s = 1 }: { x0: number; y0: number; x1: number; y1: number; from?: number; to?: number; n?: number; s?: number }) {
  const at = (t: number): P => [x0 + (x1 - x0) * t, y0 + (y1 - y0) * t];
  const ang = (Math.atan2(y1 - y0, x1 - x0) * 180) / Math.PI;
  const cols = ['#b5653c', '#fff6dc', '#8ad35a', '#b5653c', '#ff5a5a', '#9a5434'];
  const chunks: ReactNode[] = [];
  for (let i = 0; i < n; i++) {
    const [cx, cy] = at(from + ((to - from) * i) / Math.max(1, n - 1));
    chunks.push(<Blob key={i} cx={cx} cy={cy} rx={5.6 * s} ry={8.5 * s} rot={ang} fill={cols[i % cols.length]} sw={2.8} seed={i * 31 + 7} />);
  }
  const tip = at(1);
  return (
    <g>
      <Line pts={[[x0, y0], tip]} sw={6.5} jitter={0} />
      <Line pts={[[x0, y0], tip]} sw={2.6} color={FX.steel} jitter={0} />
      {chunks}
    </g>
  );
}

// ───────────────────────────── 203 BIN BARON (stage 2)

const fox2: Recipe = ({ bare }) => (
  <>
    {!bare && <Ground x={100} y={190} w={130} />}
    {/* bin-bag cape, knotted at the neck */}
    <Shape pts={[[72, 92], [128, 92], [150, 128], [160, 176], [140, 168], [124, 178], [100, 166], [78, 178], [60, 168], [40, 176], [52, 128]]} fill="#4a4759" sketch />
    <Line pts={[[58, 134], [52, 166]]} sw={2} color="#8d89a3" jitter={0} opacity={0.8} />
    <Line pts={[[146, 134], [150, 160]]} sw={2} color="#8d89a3" jitter={0} opacity={0.8} />
    {/* big bushy tail with a fiery tip */}
    <Shape pts={[[124, 162], [158, 160], [184, 132], [192, 92], [182, 58], [170, 96], [156, 128], [128, 142]]} fill={FX.fur} sketch />
    <Shape pts={[[178, 70], [184, 54], [194, 78], [190, 96], [184, 84]]} fill={FX.cream} sw={3.2} />
    <Lick x={184} y={56} s={0.95} rot={10} />
    {/* long legs in dark socks */}
    <Stub x={84} y={148} w={16} h={30} rot={6} fill={FX.dark} foot={FX.dark} />
    <Stub x={116} y={148} w={16} h={30} rot={-6} fill={FX.dark} foot={FX.dark} />
    {/* barrel chest */}
    <Shape pts={[[62, 100], [100, 90], [138, 100], [138, 130], [126, 160], [100, 168], [74, 160], [62, 130]]} fill={FX.fur} sketch />
    <Shape pts={[[80, 104], [100, 98], [120, 104], [120, 128], [112, 148], [106, 138], [100, 152], [94, 138], [88, 148], [80, 128]]} fill={FX.cream} />
    {/* the strap holding the armour on, with a bottle-cap buckle */}
    <Ink d="M66,104 L74,98 L136,152 L128,160 Z" fill="#8a5a3a" sw={3} />
    <Cap x={102} y={128} r={7.5} fill="#ffd34d" />
    {/* hand on hip */}
    <Stub x={140} y={106} w={14} h={26} rot={-40} fill={FX.fur} />
    <Stub x={156} y={126} w={13} h={22} rot={62} fill={FX.fur} />
    <Blob cx={134} cy={142} rx={8} ry={7} fill={FX.dark} sw={3.4} />
    {/* sword arm: the kebab skewer, raised */}
    <Stub x={62} y={106} w={14} h={24} rot={128} fill={FX.fur} />
    <Stub x={44} y={92} w={13} h={22} rot={172} fill={FX.fur} />
    <Skewer x0={36} y0={86} x1={54} y1={4} from={0.36} to={0.84} n={6} />
    <Blob cx={42} cy={70} rx={9} ry={8} fill={FX.dark} sw={3.4} />
    {/* bin-lid pauldrons */}
    <BinLid x={64} y={98} w={36} h={16} rot={-28} fill="#4a7d5a" />
    <BinLid x={136} y={98} w={36} h={16} rot={28} fill="#4a6fa8" />
    {/* head: taller ears, cheek ruffs, longer snout */}
    <Poly pts={[[70, 48], [62, 4], [96, 36]]} fill={FX.fur} />
    <Poly pts={[[130, 48], [138, 4], [104, 36]]} fill={FX.fur} />
    <Poly pts={[[73, 40], [67, 16], [87, 34]]} fill={FX.dark} sw={2} />
    <Poly pts={[[127, 40], [133, 16], [113, 34]]} fill={FX.dark} sw={2} />
    <Shape pts={[[70, 52], [48, 62], [62, 68], [46, 80], [66, 82], [74, 76]]} fill={FX.fur} sw={3.6} />
    <Shape pts={[[130, 52], [152, 62], [138, 68], [154, 80], [134, 82], [126, 76]]} fill={FX.fur} sw={3.6} />
    <Blob cx={100} cy={60} rx={36} ry={27} fill={FX.fur} sketch />
    <Shape pts={[[70, 68], [100, 60], [130, 68], [118, 86], [100, 94], [82, 86]]} fill={FX.cream} />
    <ellipse cx={100} cy={78} rx={6.5} ry={4.8} fill={usePen().ink} />
    {/* a nick out of the left ear (he's seen things) */}
    <Poly pts={[[64, 20], [70, 22], [65, 26]]} fill="#fdf2e2" sw={2} />
    <Eye x={86} y={56} r={8.5} kind="shifty" look={[0.6, 0.1]} brow={-3} />
    <Eye x={114} y={56} r={8.5} kind="shifty" look={[0.6, 0.1]} brow={3} />
    <Mouth x={101} y={86} w={18} kind="fangs" />
    {!bare && (
      <>
        <Flame x={22} y={150} s={0.55} rot={-10} />
        <Sparkle x={74} y={14} s={0.55} fill="#fff36b" />
        <Ticks x={100} y={60} r={50} n={3} from={-120} to={-60} len={8} />
      </>
    )}
  </>
);

// ───────────────────────────── 204 WHEELIE WARLORD (stage 3)

const MANE: [number, number, number][] = [
  // angle (deg), distance, scale: biggest at the back (left) because he's charging right
  [-200, 34, 1.0], [-172, 38, 1.25], [-148, 40, 1.35], [-124, 40, 1.3], [-102, 38, 1.2], [-80, 38, 1.15], [-56, 38, 1.05], [-32, 36, 0.9], [-8, 34, 0.75],
];

/** The blazing bin chariot (with its own terrified face). */
function Chariot() {
  return (
    <g transform="rotate(-7 100 160)">
      {/* fire pouring out of the back */}
      <Lick x={36} y={146} s={1.15} rot={-110} />
      <Lick x={40} y={172} s={0.95} rot={-98} />
      {/* handle bar */}
      <Ink d="M24,118 L46,120 L46,128 L24,126 Z" fill="#355a43" sw={3.2} />
      {/* body */}
      <Ink d="M48,124 L156,124 L147,186 L57,186 Z" fill="#4a7d5a" sw={4.5} />
      <Tone d="M52,128 L66,128 L71,182 L60,182 Z" fill="#355a43" opacity={0.7} />
      {[86, 106, 126].map((x) => (
        <Line key={x} pts={[[x, 134], [x - 1 + (x - 104) * 0.05, 178]]} sw={2} jitter={0.4} opacity={0.35} />
      ))}
      {/* rim */}
      <Ink d="M40,116 L164,116 L162,128 L42,128 Z" fill="#3f6e52" sw={4} />
      {/* scorch marks */}
      <Scribble x={130} y={164} w={12} h={8} n={5} color="#1d1a2b" opacity={0.5} rot={-60} />
      {/* the bin is NOT okay */}
      <Eye x={94} y={147} r={7.5} kind="wide" look={[-0.6, -0.3]} />
      <Eye x={116} y={147} r={7.5} kind="wide" look={[-0.6, -0.3]} />
      <Mouth x={105} y={168} w={20} kind="wobble" />
      <Shape pts={[[134, 136], [138, 144], [134, 148], [130, 144]]} fill="#8fd3ff" sw={2} />
      {/* wheels */}
      <Blob cx={54} cy={184} rx={14} ry={14} fill="#2e2b3a" sw={4} />
      <Blob cx={54} cy={184} rx={5} ry={5} fill={FX.steel} sw={2.4} />
      <Blob cx={140} cy={188} rx={7} ry={6} fill="#2e2b3a" sw={3.4} />
    </g>
  );
}

const fox3: Recipe = ({ bare }) => (
  <>
    {!bare && (
      <>
        <Ground x={104} y={195} w={150} />
        {[[2, 92], [0, 116]].map(([x, y], i) => (
          <Line key={i} pts={[[x, y], [x + 14, y - 1]]} sw={3} jitter={0.5} />
        ))}
        <Flame x={12} y={190} s={0.6} rot={-70} />
      </>
    )}
    {/* the tail: a streamer of fire out the back */}
    <Shape pts={[[70, 118], [40, 108], [16, 82], [6, 50], [26, 70], [36, 60], [44, 84], [74, 102]]} fill={FX.fur3} sketch />
    <Shape pts={[[6, 50], [14, 56], [22, 72], [12, 66]]} fill={FX.cream} sw={2.6} />
    <Lick x={8} y={48} s={1.1} rot={-30} />
    <Lick x={30} y={64} s={0.62} rot={-14} />
    {/* mane of fire behind the head */}
    <Blob cx={112} cy={48} rx={48} ry={42} fill={FX.flameOut} sw={4} />
    {MANE.map(([a, d, s], i) => {
      const r = (a * Math.PI) / 180;
      return <Lick key={i} x={112 + Math.cos(r) * (d + 5)} y={50 + Math.sin(r) * (d + 5)} s={s * 0.8} rot={a + 90} outer={i % 2 ? FX.flameOut : '#ff7a2e'} />;
    })}
    {/* body rising out of the bin */}
    <Shape pts={[[62, 124], [56, 96], [72, 80], [112, 72], [152, 80], [166, 98], [158, 124]]} fill={FX.fur3} sketch />
    {/* fur that's turned to flame on the chest */}
    <Shape pts={[[86, 124], [80, 102], [90, 108], [92, 88], [101, 104], [110, 84], [118, 104], [128, 88], [130, 108], [140, 102], [134, 124]]} fill={FX.flameIn} sw={3.4} />
    <Chariot />
    {/* lance arm: the flaming kebab skewer held high */}
    <Stub x={154} y={92} w={17} h={28} rot={-140} fill={FX.fur3} />
    <Skewer x0={166} y0={86} x1={196} y1={4} from={0.36} to={0.8} n={5} s={1.05} />
    <Lick x={195} y={14} s={0.55} rot={24} />
    <Blob cx={174} cy={66} rx={10} ry={9} fill={FX.dark} sw={3.6} />
    {/* shield arm: the bin lid, emblazoned */}
    <Stub x={66} y={96} w={16} h={22} rot={60} fill={FX.fur3} />
    <g transform="translate(34 118) rotate(-12)">
      <Ink d="M-22,-24 L22,-24 Q27,-24 27,-17 L25,22 Q25,28 19,28 L-19,28 Q-25,28 -25,22 L-27,-17 Q-27,-24 -22,-24 Z" fill="#4a6fa8" sw={4.5} />
      <Ink d="M-29,-30 L29,-30 L27,-23 L-27,-23 Z" fill="#3a588a" sw={3.4} />
      <Ink d="M-18,-17 L18,-17 L17,20 L-17,20 Z" fill="none" sw={2} opacity={0.45} />
      <Flame x={0} y={6} s={0.8} />
    </g>
    {/* head */}
    <Poly pts={[[82, 38], [68, -2], [104, 26]]} fill={FX.fur3} />
    <Poly pts={[[142, 38], [156, -2], [120, 26]]} fill={FX.fur3} />
    <Poly pts={[[84, 32], [74, 8], [96, 26]]} fill={FX.dark} sw={2} />
    <Poly pts={[[140, 32], [150, 8], [128, 26]]} fill={FX.dark} sw={2} />
    {/* flame-tufted cheeks */}
    <Shape pts={[[82, 48], [56, 48], [70, 56], [50, 68], [70, 70], [58, 84], [84, 76]]} fill={FX.fur3} sw={3.6} />
    <Shape pts={[[142, 48], [168, 48], [154, 56], [174, 68], [154, 70], [166, 84], [140, 76]]} fill={FX.fur3} sw={3.6} />
    <Blob cx={112} cy={52} rx={35} ry={27} fill={FX.fur3} sketch />
    <Shape pts={[[80, 60], [112, 54], [144, 60], [131, 80], [112, 88], [93, 80]]} fill={FX.cream} />
    <ellipse cx={112} cy={70} rx={7} ry={5} fill={usePen().ink} />
    <Eye x={97} y={48} r={9} kind="angry" look={[0.7, 0.1]} brow={-4} />
    <Eye x={127} y={48} r={9} kind="angry" look={[0.7, 0.1]} brow={4} />
    <Mouth x={113} y={79} w={24} kind="fangs" />
    {/* crown of bottle caps */}
    <Cap x={89} y={26} r={6.5} fill="#ff5a5a" rot={4} />
    <Cap x={100} y={20} r={7} fill="#ffd34d" rot={9} />
    <Cap x={112} y={18} r={7.5} fill={FX.steel} rot={2} />
    <Cap x={124} y={20} r={7} fill="#ffd34d" rot={13} />
    <Cap x={135} y={26} r={6.5} fill="#4fa86a" rot={7} />
    <Flame x={69} y={2} s={0.55} rot={-22} />
    <Flame x={155} y={2} s={0.55} rot={22} />
    {!bare && (
      <>
        <Sparkle x={184} y={110} s={0.55} />
        <Sparkle x={8} y={150} s={0.45} />
      </>
    )}
  </>
);

// ───────────────────────────── 204 Rare scene: "Midnight Bin Run"

function TumblingBin({ x, y, rot, fill, s = 1 }: { x: number; y: number; rot: number; fill: string; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <Ink d="M-11,-14 L11,-14 L9,14 L-9,14 Z" fill={fill} sw={2.8} />
      <Ink d="M-13,-18 L13,-18 L13,-13 L-13,-13 Z" fill={fill} sw={2.4} />
      <circle cx={-4} cy={-3} r={2.6} fill="#fff" stroke={usePen().ink} strokeWidth={1.4} />
      <circle cx={4} cy={-3} r={2.6} fill="#fff" stroke={usePen().ink} strokeWidth={1.4} />
      <circle cx={-4} cy={-3} r={1} fill={usePen().ink} />
      <circle cx={4} cy={-3} r={1} fill={usePen().ink} />
      <Blob cx={0} cy={6} rx={2.6} ry={3.2} fill="#5b2236" sw={1.6} />
      <Blob cx={-7} cy={15} rx={3} ry={3} fill="#2e2b3a" sw={1.8} />
    </g>
  );
}

function Terrace({ x, w, top, fill }: { x: number; w: number; top: number; fill: string }) {
  return (
    <g>
      <Poly pts={[[x - 2, top], [x + w + 2, top], [x + w - 4, top - 10], [x + 4, top - 10]]} fill="#3f4258" sw={2.6} />
      <Ink d={`M${x + w * 0.2},${top - 10} L${x + w * 0.2 + 8},${top - 10} L${x + w * 0.2 + 8},${top - 22} L${x + w * 0.2},${top - 22} Z`} fill="#8a4c3e" sw={2.2} />
      <Ink d={`M${x},${top} L${x + w},${top} L${x + w},150 L${x},150 Z`} fill={fill} sw={2.8} />
      <Bricks x={x} y={top} w={w} h={150 - top} row={6} opacity={0.3} />
    </g>
  );
}

const fox3Scene: Scene = {
  w: 220,
  h: 200,
  title: 'Midnight Bin Run',
  draw: () => (
    <>
      <Sky w={220} h={200} top="#141638" bottom="#4a2a5e" />
      {/* moon and stars */}
      <Blob cx={36} cy={24} rx={13} ry={13} fill="#fff6c8" sw={3} />
      <Blob cx={41} cy={21} rx={9} ry={10} fill="#1c1d44" sw={0} />
      {[[80, 14], [150, 10], [196, 28], [120, 30]].map(([x, y], i) => (
        <Sparkle key={i} x={x} y={y} s={0.28} fill="#fff6c8" />
      ))}
      {/* red-brick terraces, a fiery glow on the street */}
      <Terrace x={-6} w={64} top={64} fill="#a8604c" />
      <Terrace x={58} w={58} top={70} fill="#9a5544" />
      <Terrace x={116} w={60} top={62} fill="#a8604c" />
      <Terrace x={176} w={52} top={68} fill="#9a5544" />
      <Windows x={4} y={76} cols={3} rows={2} dx={18} dy={30} w={9} h={12} fill="#ffe9a0" />
      <Windows x={66} y={82} cols={3} rows={2} dx={17} dy={28} w={9} h={12} fill="#4a5276" />
      <Windows x={124} y={74} cols={3} rows={2} dx={18} dy={30} w={9} h={12} fill="#ffe9a0" />
      <Windows x={184} y={80} cols={2} rows={2} dx={18} dy={28} w={9} h={12} fill="#4a5276" />
      {/* a startled face at a window */}
      <circle cx={26.5} cy={112} r={2.6} fill="#ffd3b0" />
      <Tone d="M-6,120 Q110,96 226,120 L226,152 L-6,152 Z" fill="#ff8a3d" opacity={0.28} />
      {/* street lamp */}
      <Ink d="M198,60 L202,60 L203,160 L197,160 Z" fill="#4b4f68" sw={2.4} />
      <Ink d="M192,52 L208,52 L204,62 L196,62 Z" fill="#fff36b" sw={2.4} />
      {/* the road */}
      <Ink d="M-6,148 L226,148 L226,206 L-6,206 Z" fill="#4e5470" sw={3} />
      <Line pts={[[-6, 156], [226, 156]]} sw={2.2} jitter={0} />
      {[[10, 182], [52, 186], [150, 188], [196, 180]].map(([x, y], i) => (
        <Line key={i} pts={[[x, y], [x + 18, y]]} sw={3} color="#fff3b0" jitter={0.3} />
      ))}
      {/* the terrified bin lorry, fleeing */}
      <g transform="translate(150 108) rotate(3) scale(0.95)">
        <Ink d="M0,8 L40,8 L40,44 L0,44 Z" fill="#e9e6ef" sw={2.8} />
        <Ink d="M40,18 L58,18 L64,30 L64,44 L40,44 Z" fill="#ff9f3a" sw={2.8} />
        <Ink d="M44,22 L56,22 L60,30 L44,30 Z" fill="#bfe4ff" sw={2} />
        <Line pts={[[4, 26], [36, 26]]} sw={1.6} jitter={0} opacity={0.5} />
        <Blob cx={12} cy={46} rx={6} ry={6} fill="#2e2b3a" sw={2.4} />
        <Blob cx={50} cy={46} rx={6} ry={6} fill="#2e2b3a" sw={2.4} />
        <circle cx={8} cy={18} r={4.6} fill="#fff" stroke={usePen().ink} strokeWidth={1.8} />
        <circle cx={20} cy={18} r={4.6} fill="#fff" stroke={usePen().ink} strokeWidth={1.8} />
        <circle cx={9.5} cy={18} r={1.6} fill={usePen().ink} />
        <circle cx={21.5} cy={18} r={1.6} fill={usePen().ink} />
        <Blob cx={14} cy={32} rx={4} ry={5} fill="#5b2236" sw={2} />
        <Shape pts={[[30, 10], [33, 16], [30, 19], [27, 16]]} fill="#8fd3ff" sw={1.6} />
        <Ticks x={20} y={20} r={24} n={3} from={-150} to={-90} len={6} />
      </g>
      {/* trail of fire down the street */}
      <Lick x={14} y={160} s={0.75} rot={-80} />
      <Lick x={40} y={170} s={0.6} rot={-75} />
      <Flame x={6} y={186} s={0.6} rot={-60} />
      {/* bins scattering */}
      <TumblingBin x={16} y={40} rot={-30} fill="#4a6fa8" s={0.8} />
      <TumblingBin x={186} y={176} rot={24} fill="#8a6440" s={0.9} />
      <TumblingBin x={196} y={44} rot={150} fill="#3b3848" s={0.8} />
      <Ticks x={196} y={44} r={16} n={3} from={-40} to={40} len={5} />
      <Mon id="fox3" x={4} y={20} s={0.86} />
      {/* sparks */}
      <Sparkle x={210} y={150} s={0.45} />
      <Sparkle x={4} y={110} s={0.4} />
    </>
  ),
};

export const EVO_FOX_RECIPES: Record<string, Recipe> = { fox2, fox3 };
export const EVO_FOX_SCENES: Record<string, Scene> = { 'fox3-204': fox3Scene };
