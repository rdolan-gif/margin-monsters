// Set 2 Manchester evolution art: eight stage 2s.
// 265 Gale Crow (crow2), 266 Rave Rat (rat2), 267 Pip Shriek (bat2), 268 Lamp Lover (moth2),
// 269 Robin Blaze (robin2), 270 Honk Hurricane (canadagoose2), 271 Static Shocker (housemouse2),
// 272 Dragon Fryer (dragonfly2).
// Each keeps its base's colours and signature bits, just bigger, bolder and sillier.
import type { Recipe } from './monsters';
import type { Scene } from './scenekit';
import {
  Blob, BirdLeg, Blush, Bolt, Eye, Flame, Ground, INK, Ink, Leaf, Line, Mouth, Poly, Scribble, Shape, Sparkle, Stub, Wing, blob, usePen,
} from './parts';

type P = [number, number];

/** A soft un-outlined glow (vanishes under the red pen). */
function Glow({ cx, cy, r, fill, opacity = 0.4, ry }: { cx: number; cy: number; r: number; fill: string; opacity?: number; ry?: number }) {
  const pen = usePen();
  if (pen.redpen) return null;
  return <ellipse cx={cx} cy={cy} rx={r} ry={ry ?? r} fill={fill} opacity={opacity} />;
}

/** Hand-lettered marker text. */
function Txt({ x, y, s = 14, rot = 0, children, fill }: { x: number; y: number; s?: number; rot?: number; children: string; fill?: string }) {
  const pen = usePen();
  return (
    <text x={x} y={y} fontSize={s} fontFamily="Permanent Marker, cursive" textAnchor="middle" fill={fill ? pen.fill(fill) : pen.ink} stroke={fill ? pen.ink : undefined} strokeWidth={fill ? 0.8 : undefined} paintOrder="stroke" transform={rot ? `rotate(${rot} ${x} ${y})` : undefined}>
      {children}
    </text>
  );
}

/** An electric zig-zag spark: ink under a coloured core. */
function Spark({ pts, color = '#fff04d', sw = 5 }: { pts: P[]; color?: string; sw?: number }) {
  return (
    <>
      <Line pts={pts} sw={sw} smoothIt={false} jitter={0.3} />
      <Line pts={pts} sw={sw * 0.44} color={color} smoothIt={false} jitter={0} />
    </>
  );
}

/** A thick stroke with a coloured core (tails, cables, wires). */
function Cord({ pts, sw = 7, color, jitter = 1 }: { pts: P[]; sw?: number; color: string; jitter?: number }) {
  return (
    <>
      <Line pts={pts} sw={sw} jitter={jitter} />
      <Line pts={pts} sw={sw * 0.5} color={color} jitter={0} />
    </>
  );
}

function Heart({ x, y, s = 1, fill = '#ff6b8a' }: { x: number; y: number; s?: number; fill?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <Ink d="M0,6 C-11,-1 -8,-11 0,-5 C8,-11 11,-1 0,6Z" fill={fill} sw={2.6} offset={false} />
    </g>
  );
}

/** A musical quaver. */
function Quaver({ x, y, s = 1, rot = 0 }: { x: number; y: number; s?: number; rot?: number }) {
  const pen = usePen();
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <ellipse cx={0} cy={0} rx={5} ry={3.8} fill={pen.ink} transform="rotate(-20)" />
      <Line pts={[[4, -1], [4, -20]]} sw={2.6} jitter={0} />
      <Line pts={[[4, -20], [11, -14], [10, -8]]} sw={2.6} jitter={0} />
    </g>
  );
}

/** A see-through insect wing with a couple of vein lines. */
function GlassWing({ cx, cy, rx, ry, rot = 0, fill = '#eaf6ff', edge }: { cx: number; cy: number; rx: number; ry: number; rot?: number; fill?: string; edge?: string }) {
  return (
    <g transform={`rotate(${rot} ${cx} ${cy})`} opacity={0.94}>
      <Blob cx={cx} cy={cy} rx={rx} ry={ry} fill={fill} sw={3.4} wob={0.04} />
      {edge && <Ink d={blob(cx + rx * 0.62, cy, rx * 0.34, ry * 0.7, { wob: 0.08 })} fill={edge} sw={0} offset={false} />}
      <Line pts={[[cx - rx * 0.85, cy], [cx, cy - ry * 0.2], [cx + rx * 0.8, cy]]} sw={1.5} jitter={0} opacity={0.5} />
      <Line pts={[[cx - rx * 0.4, cy - ry * 0.1], [cx + rx * 0.1, cy + ry * 0.5]]} sw={1.2} jitter={0} opacity={0.4} />
      <Line pts={[[cx + rx * 0.2, cy - ry * 0.15], [cx + rx * 0.6, cy + ry * 0.45]]} sw={1.2} jitter={0} opacity={0.4} />
    </g>
  );
}

function Leg({ pts, fill = '#3b3848', sw = 5 }: { pts: P[]; fill?: string; sw?: number }) {
  return (
    <g>
      <Line pts={pts} sw={sw} jitter={0.4} smoothIt={false} />
      <Line pts={pts} sw={sw * 0.42} color={fill} jitter={0} smoothIt={false} />
    </g>
  );
}

// ───────────────────────────── 265 GALE CROW · gust

const CR = { body: '#34323f', wing: '#2a2836', hi: '#8d8aa3', beak: '#6a6680', cap: '#8a7b6a', jam: '#d7263d' };

/** A wind cloud with puffed-out cheeks, blowing as hard as it can (and losing). */
function PuffCloud({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <Ink d="M-26,12 C-40,12 -40,-6 -26,-6 C-26,-22 -4,-26 2,-12 C8,-24 30,-20 28,-4 C40,-4 40,14 26,12 Z" fill="#f2f6ff" sw={3.2} />
      <circle cx={-8} cy={-2} r={2.2} fill={INK} />
      <circle cx={6} cy={-3} r={2.2} fill={INK} />
      <Line pts={[[-12, -8], [-5, -6]]} sw={1.8} jitter={0} />
      <Line pts={[[3, -7], [10, -8]]} sw={1.8} jitter={0} />
      <Blob cx={-14} cy={5} rx={5} ry={4} fill="#ffc9d6" sw={2} />
      <Blob cx={14} cy={4} rx={5} ry={4} fill="#ffc9d6" sw={2} />
      <Blob cx={0} cy={6} rx={3} ry={3.4} fill="#5b2236" sw={2} />
      {/* sweating with the effort */}
      <path d="M22,-14 q3,5 0,7 q-3,-2 0,-7Z" fill="#8fd3ff" stroke={INK} strokeWidth={1.4} />
    </g>
  );
}

/** A loose feather tearing off in the gale. */
function LooseFeather({ x, y, rot = 0, s = 1 }: { x: number; y: number; rot?: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <Shape pts={[[-12, 0], [-4, -4], [8, -3], [13, 0], [8, 3], [-4, 4]]} fill={CR.wing} sw={2.6} tension={0.7} />
      <Line pts={[[-14, 0], [9, 0]]} sw={1.3} color={CR.hi} jitter={0} />
    </g>
  );
}

const crow2: Recipe = ({ bare }) => (
  <>
    {!bare && <Ground x={104} y={190} w={100} />}
    {/* the wind, giving it everything, and bending round it */}
    <PuffCloud x={30} y={30} s={0.85} />
    <Line pts={[[58, 26], [96, 22], [140, 24], [180, 34], [198, 44]]} sw={2.8} opacity={0.7} />
    <Line pts={[[2, 124], [22, 120]]} sw={2.6} opacity={0.6} />
    <Line pts={[[2, 168], [28, 164], [46, 170]]} sw={2.6} opacity={0.65} />
    <Line pts={[[156, 180], [180, 178], [198, 184]]} sw={2.4} opacity={0.6} />
    {!bare && (
      <>
        <Leaf x={186} y={160} s={0.6} rot={30} />
        <Leaf x={12} y={146} s={0.5} rot={-20} />
      </>
    )}
    {/* planted feet, braced: front foot dug in, back leg shoving */}
    <BirdLeg x={98} y={160} len={24} fill="#3b3848" toe={9} lean={-12} />
    <BirdLeg x={128} y={156} len={26} fill="#3b3848" toe={9} lean={20} />
    {/* the whole bird leant hard into it */}
    <g transform="translate(24 4) rotate(-22 100 170)">
      {/* streaming tail */}
      <Poly pts={[[128, 146], [172, 140], [192, 128], [184, 146], [196, 152], [172, 160], [126, 162]]} fill={CR.wing} sw={4} />
      <Line pts={[[140, 152], [182, 142]]} sw={1.8} color={CR.hi} jitter={0} />
      {/* back wing, flapping like a flag behind it */}
      <Poly pts={[[118, 96], [158, 70], [196, 62], [182, 78], [200, 88], [180, 96], [196, 110], [170, 114], [180, 128], [134, 128]]} fill={CR.wing} sw={4} />
      {[[150, 84, 188, 72], [150, 100, 188, 102], [146, 116, 172, 122]].map(([a, b, c, d], i) => (
        <Line key={i} pts={[[a, b], [c, d]]} sw={1.8} color={CR.hi} jitter={0.3} />
      ))}
      {/* big puffed chest */}
      <Blob cx={100} cy={128} rx={46} ry={44} rot={-6} fill={CR.body} sketch />
      <Poly pts={[[132, 108], [164, 98], [146, 114], [172, 116], [146, 126], [166, 138], [136, 138]]} fill={CR.body} sw={3.6} />
      <Scribble x={86} y={138} w={24} h={8} n={5} color={CR.hi} opacity={0.6} />
      {/* front wing tucked round its jam supply */}
      <Shape pts={[[78, 104], [52, 112], [40, 124], [46, 136], [80, 152], [92, 128]]} fill={CR.wing} />
      <Line pts={[[64, 120], [72, 142]]} sw={1.8} color={CR.hi} jitter={0} />
      <g transform="rotate(4 36 128)">
        <Ink d="M22,114 L50,114 L50,148 L22,148Z" fill={CR.jam} sw={3.6} />
        <Ink d="M20,106 L52,106 L52,114 L20,114Z" fill="#c9ced9" sw={3} />
        <Ink d="M25,122 L47,122 L47,138 L25,138Z" fill="#fff7ee" sw={2} offset={false} />
        <Txt x={36} y={134} s={9}>JAM</Txt>
      </g>
      {/* wing-tip fingers gripping the jar */}
      <Shape pts={[[44, 120], [58, 116], [60, 128], [46, 134]]} fill={CR.wing} sw={3.4} />
      {/* windswept head feathers, ripped straight back */}
      <Poly pts={[[106, 56], [156, 40], [128, 60], [164, 60], [124, 74], [104, 74]]} fill={CR.body} sw={3.4} />
      {/* head, chin up into it */}
      <Blob cx={86} cy={78} rx={32} ry={28} fill={CR.body} sketch />
      {/* huge pale beak, straight into the gale */}
      <Shape pts={[[60, 68], [18, 72], [6, 81], [18, 84], [60, 92]]} fill="#c3c0d4" sw={4} tension={0.4} />
      <Ink d="M58,82 L18,82 L10,82 L20,85 L58,91Z" fill="#8f8ba6" sw={0} offset={false} />
      <Line pts={[[56, 81], [14, 81]]} sw={2.6} jitter={0} />
      <Line pts={[[52, 73], [24, 76]]} sw={2.4} color="#f4f2ff" jitter={0} />
      {/* smug: the wind has lost */}
      <Eye x={78} y={76} r={10} kind="sleepy" look={[-0.7, 0.2]} lid={CR.body} />
      <Eye x={99} y={74} r={8} kind="sleepy" look={[-0.7, 0.2]} lid={CR.body} />
      <Line pts={[[66, 64], [88, 66]]} sw={3.6} jitter={0} />
      <Line pts={[[92, 64], [108, 62]]} sw={3.6} jitter={0} />
      <Blush x={98} y={92} r={5} />
      {/* the flat cap. stuck on with jam. it is staying */}
      <Ink d="M56,58 Q58,32 88,30 Q118,30 122,54 Q90,48 56,58Z" fill="#c9a571" sw={3.8} />
      <Ink d="M62,56 Q42,52 26,60 Q46,68 72,60Z" fill="#b48f5c" sw={3.4} />
      {[[70, 50, 76, 34], [84, 50, 88, 31], [98, 49, 102, 32], [112, 51, 114, 38]].map(([a, b, c, d], i) => (
        <Line key={'v' + i} pts={[[a, b], [c, d]]} sw={1.4} color="#7d5f3a" jitter={0} opacity={0.75} />
      ))}
      {[[62, 46, 118, 44], [68, 38, 112, 36]].map(([a, b, c, d], i) => (
        <Line key={'h' + i} pts={[[a, b], [c, d]]} sw={1.4} color="#7d5f3a" jitter={0} opacity={0.75} />
      ))}
      <Blob cx={89} cy={31} rx={4} ry={3} fill="#c9a571" sw={2.4} />
      {/* a fat smear of jam all round the band, dripping */}
      <Ink d="M56,58 Q90,46 122,54 L122,60 Q90,52 58,64Z" fill={CR.jam} sw={2.4} offset={false} />
      {[[64, 60, 10], [80, 56, 13], [98, 54, 9], [114, 56, 11]].map(([x, y, h], i) => (
        <path key={i} d={`M${x - 3.4},${y} q0,${h} 3.4,${h} q3.4,0 3.4,-${h}Z`} fill={CR.jam} stroke={INK} strokeWidth={1.6} />
      ))}
    </g>
    {/* feathers ripping off and streaming away downwind */}
    <LooseFeather x={184} y={170} rot={8} s={0.85} />
    <LooseFeather x={160} y={186} rot={-4} s={0.7} />
    <LooseFeather x={146} y={30} rot={-6} s={0.75} />
    <Line pts={[[150, 166], [170, 164]]} sw={2} opacity={0.55} />
    <Line pts={[[120, 186], [146, 184]]} sw={2} opacity={0.55} />
  </>
);

// ───────────────────────────── 266 RAVE RAT · zap

const RT = { fur: '#9b8471', dark: '#7d6857', belly: '#e3d2bd', pink: '#ffb3c1' };

function DiscoBall({ x, y, r, top = -6 }: { x: number; y: number; r: number; top?: number }) {
  return (
    <g>
      <Line pts={[[x, top], [x, y - r]]} sw={2.2} jitter={0} />
      <Blob cx={x} cy={y} rx={r} ry={r} fill="#d9dde8" sw={3} wob={0.03} />
      {[-0.5, 0, 0.5].map((k) => (
        <Line key={k} pts={[[x - r * 0.9, y + k * r], [x + r * 0.9, y + k * r]]} sw={1.2} jitter={0} opacity={0.5} />
      ))}
      <ellipse cx={x} cy={y} rx={r * 0.45} ry={r * 0.95} fill="none" stroke={INK} strokeWidth={1.2} opacity={0.5} />
      <rect x={x - r * 0.55} y={y - r * 0.55} width={r * 0.3} height={r * 0.3} fill="#fff" />
      <rect x={x + r * 0.15} y={y + r * 0.1} width={r * 0.25} height={r * 0.25} fill="#9be8ff" />
    </g>
  );
}

const rat2: Recipe = ({ bare }) => (
  <>
    {/* light beams off the disco balls */}
    <Glow cx={60} cy={110} r={30} ry={80} fill="#ff8aa8" opacity={0.18} />
    <Glow cx={150} cy={120} r={26} ry={80} fill="#9be8ff" opacity={0.2} />
    <DiscoBall x={26} y={28} r={13} />
    <DiscoBall x={176} y={36} r={15} />
    <DiscoBall x={150} y={18} r={9} />
    {/* speaker stack */}
    <Ink d="M4,92 L46,92 L46,186 L4,186Z" fill="#3b3848" sw={4} />
    <Blob cx={25} cy={116} rx={14} ry={14} fill="#55526a" sw={3} />
    <Blob cx={25} cy={116} rx={5} ry={5} fill="#d9dde8" sw={2.2} />
    <Blob cx={25} cy={160} rx={16} ry={16} fill="#55526a" sw={3} />
    <Blob cx={25} cy={160} rx={6} ry={6} fill="#d9dde8" sw={2.2} />
    {/* tail, plugged straight into the speakers */}
    <Cord pts={[[70, 150], [52, 140], [46, 120], [56, 100]]} sw={8} color={RT.pink} />
    <g transform="rotate(-150 58 96)">
      <Ink d="M50,90 L66,90 L66,102 L50,102Z" fill="#f4f1ea" sw={3} />
    </g>
    <Spark pts={[[46, 92], [38, 84], [44, 80], [36, 70]]} />
    {/* raised arm with a glow stick */}
    <Ink d="M70,112 Q56,90 48,68 L58,62 Q70,86 82,104Z" fill={RT.fur} sw={3.8} />
    <Blob cx={52} cy={62} rx={8} ry={7} fill={RT.pink} sw={3} />
    <Glow cx={48} cy={44} r={12} fill="#7dff8a" opacity={0.45} />
    <g transform="rotate(-18 50 46)">
      <Ink d="M46,28 L54,28 L54,62 L46,62Z" fill="#7dff8a" sw={3} />
    </g>
    {/* body, bigger and bopping */}
    <Blob cx={100} cy={130} rx={40} ry={38} fill={RT.fur} sketch pinch={0.15} />
    <Blob cx={106} cy={140} rx={24} ry={22} fill={RT.belly} />
    <Scribble x={74} y={120} w={16} h={7} n={4} color="#5d4a3a" opacity={0.5} />
    {/* glow-stick necklace */}
    <Line pts={[[80, 106], [102, 118], [128, 106]]} sw={5} jitter={0.4} />
    <Line pts={[[80, 106], [102, 118], [128, 106]]} sw={2.4} color="#ff8aff" jitter={0} />
    {/* massive static frizz */}
    <Poly pts={[[90, 62], [86, 30], [100, 50], [104, 22], [114, 46], [124, 20], [128, 46], [144, 30], [138, 60]]} fill={RT.fur} sw={3.8} />
    {/* ears */}
    <Blob cx={80} cy={62} rx={16} ry={17} fill={RT.fur} />
    <Blob cx={80} cy={63} rx={8} ry={9} fill={RT.pink} sw={2.4} />
    <Blob cx={146} cy={58} rx={14} ry={15} fill={RT.fur} />
    <Blob cx={146} cy={59} rx={7} ry={8} fill={RT.pink} sw={2.4} />
    {/* head and snout */}
    <Blob cx={110} cy={86} rx={33} ry={27} fill={RT.fur} sketch />
    <Shape pts={[[134, 76], [166, 88], [168, 98], [136, 106]]} fill={RT.fur} tension={0.6} />
    <Blob cx={168} cy={93} rx={6} ry={5} fill={RT.pink} sw={2.6} />
    {/* headphones */}
    <Line pts={[[78, 66], [92, 44], [118, 38], [142, 44], [150, 62]]} sw={7} jitter={0.4} />
    <Line pts={[[78, 66], [92, 44], [118, 38], [142, 44], [150, 62]]} sw={3} color="#ff5aa0" jitter={0} />
    <Blob cx={78} cy={72} rx={9} ry={12} fill="#ff5aa0" sw={3.4} />
    <Blob cx={150} cy={68} rx={8} ry={11} fill="#ff5aa0" sw={3.4} />
    {/* whiskers */}
    <Line pts={[[156, 88], [176, 72]]} sw={1.6} jitter={0.3} />
    <Line pts={[[158, 94], [184, 86]]} sw={1.6} jitter={0.3} />
    <Line pts={[[156, 100], [180, 104]]} sw={1.6} jitter={0.3} />
    {/* swirly party eyes */}
    <Eye x={106} y={82} r={11} kind="swirl" />
    <Eye x={130} y={80} r={8.5} kind="swirl" />
    <Mouth x={132} y={106} w={18} kind="teeth" />
    <Blush x={100} y={102} r={5.5} />
    {/* the decks */}
    <Ink d="M60,156 L198,156 L198,190 L60,190Z" fill="#3b3848" sw={4} />
    <Ink d="M60,156 L198,156 L198,162 L60,162Z" fill="#ff5aa0" sw={0} offset={false} />
    <Blob cx={96} cy={174} rx={24} ry={10} fill="#1d1a2b" sw={3} />
    <Blob cx={96} cy={174} rx={8} ry={3.5} fill="#fff04d" sw={1.8} />
    {[0, 1, 2].map((i) => (
      <Blob key={i} cx={134 + i * 9} cy={176} rx={3} ry={3} fill={['#7dff8a', '#ff8aff', '#9be8ff'][i]} sw={1.8} />
    ))}
    {/* paw on the record, scratching */}
    <Ink d="M122,128 Q130,148 112,164 L102,158 Q116,146 110,132Z" fill={RT.fur} sw={3.6} />
    <Blob cx={106} cy={164} rx={8} ry={6} fill={RT.pink} sw={3} />
    {/* and the kettle, on the decks, also raving */}
    <Ink d="M164,154 Q160,128 176,124 Q194,124 192,154Z" fill="#c9ced9" sw={3.6} />
    <Ink d="M164,134 L152,124 L156,120 L166,128Z" fill="#c9ced9" sw={3} />
    <Line pts={[[190, 134], [198, 140], [192, 150]]} sw={3.4} />
    <Ink d="M170,124 L188,124 L186,118 L172,118Z" fill="#3b3848" sw={2.6} />
    <Line pts={[[152, 116], [148, 106], [154, 98], [150, 88]]} sw={2.2} opacity={0.6} />
    <Bolt x={178} y={142} s={0.42} rot={10} />
    {!bare && (
      <>
        <Sparkle x={70} y={20} s={0.4} fill="#ff8aff" />
        <Sparkle x={188} y={110} s={0.35} fill="#9be8ff" />
        <Quaver x={10} y={78} s={0.7} rot={-10} />
      </>
    )}
  </>
);

// ───────────────────────────── 267 PIP SHRIEK · zap

const BT = { fur: '#9b7660', wing: '#7d5f52', web: '#b48f7c', pink: '#ffb3c1', belly: '#c9a48c' };

function shriekWing(s: 1 | -1) {
  const x = (v: number) => 100 + s * (v - 100);
  const pts: P[] = [[82, 104], [56, 44], [8, 26], [16, 50], [0, 64], [20, 76], [8, 96], [32, 96], [34, 114], [58, 110], [80, 124]];
  const fingers: P[][] = [[[74, 92], [16, 50]], [[74, 100], [20, 76]], [[76, 106], [32, 96]], [[80, 112], [58, 110]]];
  return (
    <g>
      <Poly pts={pts.map(([a, b]) => [x(a), b] as P)} fill={BT.web} sw={4} />
      <Line pts={[[x(84), 104], [x(56), 46], [x(8), 28]]} sw={3.6} />
      {fingers.map((f, i) => (
        <Line key={i} pts={f.map(([a, b]) => [x(a), b] as P)} sw={2.2} jitter={0.3} />
      ))}
      <Bolt x={x(10)} y={30} s={0.45} rot={s * -24} />
    </g>
  );
}

const bat2: Recipe = ({ bare }) => (
  <>
    {/* the tram wires: its new bandmates */}
    <Line pts={[[-6, 22], [60, 30], [140, 34], [206, 26]]} sw={2.6} jitter={0.2} />
    <Line pts={[[-6, 34], [60, 42], [140, 46], [206, 38]]} sw={2.6} jitter={0.2} />
    {!bare && <Ground x={100} y={190} w={60} />}
    {shriekWing(1)}
    {shriekWing(-1)}
    {/* the wires are vibrating along */}
    <Spark pts={[[22, 26], [28, 18], [32, 30], [38, 22]]} sw={4} />
    <Spark pts={[[164, 30], [170, 22], [174, 34], [180, 26]]} sw={4} />
    <Quaver x={46} y={16} s={0.6} rot={-10} />
    <Quaver x={154} y={14} s={0.55} rot={12} />
    {/* dangling toes */}
    <Line pts={[[90, 156], [86, 172]]} sw={3.4} />
    <Line pts={[[110, 156], [114, 172]]} sw={3.4} />
    <Blob cx={100} cy={132} rx={28} ry={30} fill={BT.fur} sketch />
    <Blob cx={100} cy={140} rx={16} ry={18} fill={BT.belly} />
    <Scribble x={88} y={118} w={22} h={6} n={5} color="#5d4a3a" opacity={0.5} />
    {/* gigantic ears with lightning tips */}
    <Poly pts={[[74, 84], [48, 18], [64, 34], [62, 20], [98, 72]]} fill={BT.fur} sw={4} />
    <Poly pts={[[126, 84], [152, 18], [136, 34], [138, 20], [102, 72]]} fill={BT.fur} sw={4} />
    <Poly pts={[[76, 76], [58, 36], [88, 70]]} fill={BT.pink} sw={2.2} />
    <Poly pts={[[124, 76], [142, 36], [112, 70]]} fill={BT.pink} sw={2.2} />
    <Blob cx={100} cy={92} rx={30} ry={24} fill={BT.fur} sketch />
    {/* static tuft */}
    <Poly pts={[[90, 70], [90, 56], [97, 66], [100, 52], [104, 66], [111, 56], [112, 72]]} fill={BT.fur} sw={3} />
    {/* eyes screwed up with effort */}
    <Eye x={86} y={86} r={9} kind="happy" />
    <Eye x={114} y={86} r={9} kind="happy" />
    <Line pts={[[74, 74], [90, 80]]} sw={3.6} jitter={0} />
    <Line pts={[[126, 74], [110, 80]]} sw={3.6} jitter={0} />
    <Blush x={76} y={98} r={5} />
    <Blush x={124} y={98} r={5} />
    {/* the SHRIEK */}
    <Blob cx={100} cy={106} rx={12} ry={11} fill="#5b2236" sw={3.4} />
    <Blob cx={100} cy={112} rx={6} ry={4} fill="#ff8aa8" sw={2} />
    <path d="M90,99 l3,7 l3,-7Z" fill="#fff" stroke={INK} strokeWidth={1.6} />
    <path d="M104,99 l3,7 l3,-7Z" fill="#fff" stroke={INK} strokeWidth={1.6} />
    {/* mic on a stand, wired straight into the tram wires */}
    <Cord pts={[[104, 186], [150, 188], [188, 178], [196, 130], [194, 70], [184, 38]]} sw={5} color="#55526a" />
    <Line pts={[[100, 188], [100, 140]]} sw={6} />
    <Line pts={[[100, 188], [100, 140]]} sw={2.4} color="#c9ced9" jitter={0} />
    <Line pts={[[84, 190], [100, 184], [116, 190]]} sw={4} />
    <Ink d="M94,140 L106,140 L104,126 L96,126Z" fill="#3b3848" sw={3} />
    <Blob cx={100} cy={122} rx={9} ry={8} fill="#c9ced9" sw={3} />
    <Line pts={[[93, 120], [107, 120]]} sw={1.4} jitter={0} opacity={0.6} />
    <Line pts={[[94, 124], [106, 124]]} sw={1.4} jitter={0} opacity={0.6} />
    {/* the sound waves, blasting out of the mic and down both sides, clear of the wings */}
    {[0, 1, 2].map((i) => {
      const r = 50 + i * 16;
      const arc = (side: 1 | -1): P[] =>
        Array.from({ length: 8 }, (_, k) => {
          const a = ((20 + k * 6.5) * Math.PI) / 180;
          const rr = r + (k % 2 ? 3.4 : -3.4);
          return [100 + side * rr * Math.cos(a), 116 + rr * Math.sin(a)] as P;
        });
      return (
        <g key={i} opacity={1 - i * 0.14}>
          <Spark pts={arc(-1)} sw={4.6 - i * 0.5} />
          <Spark pts={arc(1)} sw={4.6 - i * 0.5} />
        </g>
      );
    })}
    <Txt x={164} y={126} s={18} rot={-10} fill="#fff04d">SKREE!</Txt>
  </>
);

// ───────────────────────────── 268 LAMP LOVER · blaze

const MO = { fur: '#e8d8c0', wing: '#ffc9a8', wing2: '#ffb07a', post: '#3f4a6b', glass: '#fff3b0' };

/** A tiny fan-club moth. */
function MiniMoth({ x, y, rot = 0 }: { x: number; y: number; rot?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot})`}>
      <Blob cx={-5} cy={0} rx={6} ry={4.5} fill={MO.wing} sw={2} />
      <Blob cx={5} cy={0} rx={6} ry={4.5} fill={MO.wing} sw={2} />
      <Blob cx={0} cy={1} rx={2.4} ry={5} fill={MO.fur} sw={2} />
    </g>
  );
}

const moth2: Recipe = ({ bare }) => (
  <>
    {/* the glow: it IS the street lamp now */}
    <Glow cx={100} cy={44} r={64} fill="#fff36b" opacity={0.4} />
    <Glow cx={100} cy={44} r={34} fill="#fffbd0" opacity={0.6} />
    {/* the old lamp, off to one side, oblivious */}
    <Ink d="M178,190 L179,112 L185,112 L186,190Z" fill={MO.post} sw={3} />
    <Ink d="M172,190 L192,190 L188,180 L176,180Z" fill={MO.post} sw={2.8} />
    <Poly pts={[[172, 112], [192, 112], [189, 94], [175, 94]]} fill="#f4f1ea" sw={2.8} />
    <Poly pts={[[171, 95], [193, 95], [182, 86]]} fill={MO.post} sw={2.6} />
    {/* huge wings */}
    <Shape pts={[[94, 96], [56, 52], [14, 42], [2, 74], [14, 110], [92, 118]]} fill={MO.wing} sketch />
    <Shape pts={[[106, 96], [144, 52], [186, 42], [198, 74], [186, 110], [108, 118]]} fill={MO.wing} sketch />
    <Shape pts={[[94, 118], [44, 122], [24, 154], [52, 170], [92, 146]]} fill={MO.wing2} />
    <Shape pts={[[106, 118], [156, 122], [176, 154], [148, 170], [108, 146]]} fill={MO.wing2} />
    {/* glowing flame eye-spots */}
    {[[42, 82], [158, 82]].map(([x, y], i) => (
      <g key={i}>
        <Glow cx={x} cy={y} r={20} fill="#fff36b" opacity={0.5} />
        <Blob cx={x} cy={y} rx={16} ry={15} fill={MO.glass} sw={3} />
        <Flame x={x} y={y + 6} s={0.5} />
      </g>
    ))}
    <Scribble x={36} y={140} w={26} h={8} n={5} color="#c4602a" opacity={0.5} />
    <Scribble x={138} y={140} w={26} h={8} n={5} color="#c4602a" opacity={0.5} />
    {/* standing bolt upright on a lamppost base */}
    <Ink d="M78,190 L122,190 L114,170 L86,170Z" fill={MO.post} sw={3.6} />
    <Line pts={[[86, 180], [114, 180]]} sw={2} color="#7d8597" jitter={0} />
    <Blob cx={100} cy={128} rx={21} ry={44} fill={MO.fur} sketch />
    {[0, 1, 2, 3].map((i) => (
      <Line key={i} pts={[[82, 126 + i * 12], [100, 130 + i * 12], [118, 126 + i * 12]]} sw={2} color="#b8a07e" jitter={0.3} />
    ))}
    {/* little legs, hands clasped in love */}
    <Line pts={[[82, 112], [70, 120], [86, 126]]} sw={4.4} />
    <Line pts={[[118, 112], [130, 120], [114, 126]]} sw={4.4} />
    <Blob cx={100} cy={96} rx={22} ry={8} fill="#fff7ee" />
    <Blob cx={100} cy={80} rx={21} ry={17} fill={MO.fur} sketch />
    {/* feathery antennae curling out from under the lantern */}
    {([[[84, 66], [64, 54], [56, 36]], [[116, 66], [136, 54], [144, 36]]] as P[][]).map((pts, i) => (
      <g key={i}>
        <Line pts={pts} sw={2.8} />
        {[0.4, 0.7, 0.95].map((t) => {
          const [a, b] = pts[0];
          const [c, d] = pts[2];
          const px = a + (c - a) * t;
          const py = b + (d - b) * t;
          return <Line key={t} pts={[[px - 5, py + 1], [px, py - 3], [px + 5, py + 1]]} sw={1.8} jitter={0} />;
        })}
      </g>
    ))}
    {/* the lantern head */}
    <Ink d="M86,64 L114,64 L110,58 L90,58Z" fill={MO.post} sw={3} />
    <Poly pts={[[86, 58], [114, 58], [110, 28], [90, 28]]} fill={MO.glass} sw={3.4} />
    <Flame x={100} y={50} s={0.55} />
    <Poly pts={[[84, 29], [116, 29], [100, 16]]} fill={MO.post} sw={3.2} />
    {/* heart eyes, very pleased with itself */}
    <Heart x={92} y={80} s={0.85} />
    <Heart x={110} y={79} s={0.85} />
    <Mouth x={101} y={90} w={10} kind="grin" />
    <Blush x={84} y={90} r={4} />
    <Blush x={118} y={90} r={4} />
    {/* its new fan club */}
    <MiniMoth x={150} y={22} rot={-20} />
    <MiniMoth x={56} y={18} rot={20} />
    <MiniMoth x={30} y={180} rot={10} />
    {!bare && (
      <>
        <Heart x={140} y={180} s={0.5} />
        <Sparkle x={14} y={24} s={0.35} />
      </>
    )}
  </>
);

// ───────────────────────────── 269 ROBIN BLAZE · blaze

const RB = { body: '#a88466', dark: '#8a6a5a', breast: '#ff7a3d', bar: '#ff5a2a', hot: '#ffe066', frame: '#c9ced9' };

const robin2: Recipe = ({ bare }) => (
  <>
    {!bare && <Ground x={96} y={190} w={100} />}
    <BirdLeg x={84} y={166} len={18} fill={RB.dark} toe={8} />
    <BirdLeg x={112} y={166} len={18} fill={RB.dark} toe={8} />
    {/* cocky tail, tipped with flame */}
    <Shape pts={[[54, 128], [14, 92], [24, 80], [36, 92], [34, 70], [64, 112]]} fill={RB.dark} />
    <Flame x={26} y={70} s={0.5} rot={-40} />
    {/* round as a boiler */}
    <Blob cx={98} cy={118} rx={54} ry={54} fill={RB.body} sketch />
    <Blob cx={104} cy={164} rx={26} ry={9} fill="#fffaf0" sw={3} />
    {/* flame crest */}
    <Shape pts={[[78, 70], [74, 46], [84, 56], [88, 30], [98, 52], [108, 34], [112, 58], [122, 50], [118, 72]]} fill={RB.breast} />
    <Shape pts={[[88, 66], [90, 52], [96, 60], [104, 48], [108, 66]]} fill={RB.hot} sw={2.4} />
    {/* the three-bar fire chest */}
    <Glow cx={112} cy={126} r={50} fill="#ffb347" opacity={0.35} />
    <Blob cx={112} cy={124} rx={36} ry={38} fill={RB.breast} sketch />
    <Ink d="M86,98 L138,98 Q142,98 142,104 L142,148 Q142,154 136,154 L88,154 Q82,154 82,148 L82,104 Q82,98 86,98Z" fill={RB.frame} sw={3.6} />
    <Ink d="M88,104 L136,104 L136,148 L88,148Z" fill="#3b3848" sw={2.4} offset={false} />
    {[112, 126, 140].map((y, i) => (
      <g key={i}>
        <Ink d={`M90,${y - 5} L134,${y - 5} L134,${y + 3} L90,${y + 3}Z`} fill={RB.bar} sw={2.4} offset={false} />
        <Line pts={[[92, y - 1], [132, y - 1]]} sw={2.4} color={RB.hot} jitter={0} />
      </g>
    ))}
    {/* the face */}
    <Eye x={100} y={78} r={10} kind="googly" look={[0.6, 0.3]} brow={-2} />
    <Eye x={122} y={76} r={8} kind="googly" look={[0.6, 0.3]} brow={-2} />
    <Poly pts={[[136, 80], [156, 86], [136, 92]]} fill="#4a3f3a" sw={3.2} />
    <Blush x={98} y={94} r={5} />
    <Wing cx={56} cy={124} rx={14} ry={28} rot={14} fill={RB.dark} feathers={2} />
    {/* a full English, sizzling on its own chest */}
    <Ink d="M138,140 L148,136 L150,140 L140,146Z" fill={RB.dark} sw={3} />
    <Line pts={[[148, 140], [166, 136]]} sw={6} />
    <Line pts={[[148, 140], [166, 136]]} sw={2.4} color="#55526a" jitter={0} />
    <Blob cx={176} cy={130} rx={24} ry={14} fill="#3b3848" sw={3.6} rot={-6} />
    <Blob cx={176} cy={128} rx={19} ry={10} fill="#55526a" sw={2} rot={-6} />
    {/* egg, bacon, sausage, beans */}
    <Blob cx={168} cy={126} rx={8} ry={5} fill="#fff" sw={2.2} />
    <Blob cx={167} cy={125} rx={3} ry={2.6} fill="#ffcf2a" sw={1.8} />
    <Shape pts={[[176, 120], [190, 118], [192, 122], [178, 125]]} fill="#e2735a" sw={2} />
    <Blob cx={186} cy={131} rx={7} ry={3} fill="#a5573a" sw={2} rot={-10} />
    {[[176, 133], [179, 135], [174, 136]].map(([x, y], i) => (
      <circle key={i} cx={x} cy={y} r={1.8} fill="#e8632a" stroke={INK} strokeWidth={0.8} />
    ))}
    <Line pts={[[168, 112], [172, 104], [168, 96], [172, 88]]} sw={2} opacity={0.6} />
    <Line pts={[[182, 110], [186, 102], [182, 94]]} sw={2} opacity={0.6} />
    {!bare && (
      <>
        <Flame x={22} y={160} s={0.45} rot={-10} />
        <Sparkle x={170} y={40} s={0.4} fill="#ffcf8a" />
        <Sparkle x={150} y={170} s={0.35} fill="#ffcf8a" />
      </>
    )}
  </>
);

// ───────────────────────────── 270 HONK HURRICANE · gust

const CG = { body: '#bba58c', wing: '#8f7a64', feather: '#5c4b3c', black: '#2f2c3a', bill: '#3f3c4c', gust: '#b8f5dc' };

const canadagoose2: Recipe = ({ bare }) => (
  <>
    {!bare && <Ground x={74} y={190} w={100} />}
    {/* the honk: a whole hurricane, with half of Heaton Park in it */}
    <Glow cx={174} cy={100} r={32} ry={58} fill={CG.gust} opacity={0.6} />
    {([[30, 50, 0.5], [20, 36, 1.2], [11, 22, 2]] as [number, number, number][]).map(([rx, ry, off], i) => {
      const pts: P[] = [];
      for (let k = 0; k <= 14; k++) {
        const t = off + (k / 14) * Math.PI * 1.6;
        pts.push([174 + Math.cos(t) * rx, 104 + Math.sin(t) * ry]);
      }
      return <Line key={i} pts={pts} sw={3 - i * 0.4} opacity={0.85} />;
    })}
    {/* gust lines leaving its beak */}
    <Line pts={[[150, 44], [164, 34], [180, 28]]} sw={2.6} />
    <Line pts={[[156, 82], [166, 94], [164, 110]]} sw={2.6} />
    {/* a tree */}
    <g transform="rotate(64 190 34)">
      <Line pts={[[190, 50], [190, 32]]} sw={5} />
      <Blob cx={190} cy={26} rx={11} ry={10} fill="#8fd18a" sw={3} />
    </g>
    {/* a park bench */}
    <g transform="rotate(-34 178 136) translate(0 22)">
      <Ink d="M164,130 L194,130 L194,136 L164,136Z" fill="#c98a4a" sw={2.6} />
      <Ink d="M164,122 L194,122 L194,127 L164,127Z" fill="#c98a4a" sw={2.6} />
      <Line pts={[[168, 136], [168, 144]]} sw={2.6} jitter={0} />
      <Line pts={[[190, 136], [190, 144]]} sw={2.6} jitter={0} />
    </g>
    {/* the sign */}
    <g transform="rotate(16 172 112)">
      <Line pts={[[172, 118], [172, 132]]} sw={3} jitter={0} />
      <Ink d="M154,104 L192,104 L192,118 L154,118Z" fill="#fff" sw={2.4} />
      <text x={173} y={114} fontSize={7} fontFamily="Patrick Hand, cursive" textAnchor="middle" fill={INK}>HEATON PK</text>
    </g>
    {/* somebody's brolly */}
    <g transform="rotate(-140 186 112) translate(-10 30)">
      <Ink d="M174,112 Q177,102 181,108 Q185,100 188,108 Q192,102 198,112Z" fill="#ff8aa8" sw={2.4} />
      <Line pts={[[186, 112], [186, 124]]} sw={2.2} jitter={0} />
    </g>
    <Leaf x={150} y={120} s={0.6} rot={-60} />
    <Leaf x={194} y={60} s={0.5} rot={40} />
    {/* black tail */}
    <Shape pts={[[30, 134], [2, 120], [6, 140], [30, 154]]} fill={CG.black} />
    {/* raised wing, flung up and back like a sail */}
    <Shape pts={[[64, 128], [44, 84], [26, 50], [12, 22], [30, 30], [52, 46], [72, 64], [92, 92], [100, 118], [86, 112], [84, 124], [74, 116], [72, 128]]} fill={CG.wing} tension={0.7} />
    <Shape pts={[[12, 22], [30, 30], [40, 40], [24, 44], [18, 34]]} fill={CG.black} sw={3} />
    {[[30, 46, 70, 116], [44, 52, 80, 112], [58, 62, 90, 110]].map(([a, b, c, d], i) => (
      <Line key={i} pts={[[a, b], [c, d]]} sw={2} color={CG.feather} jitter={0.4} />
    ))}
    <BirdLeg x={62} y={168} len={18} fill="#3a3746" toe={9} lean={-4} />
    <BirdLeg x={92} y={168} len={18} fill="#3a3746" toe={9} lean={4} />
    {/* big brick of a body */}
    <Blob cx={74} cy={144} rx={52} ry={30} fill={CG.body} sketch />
    <Blob cx={88} cy={162} rx={30} ry={10} fill="#f4eee2" sw={3} />
    <Wing cx={64} cy={140} rx={34} ry={14} rot={-6} fill={CG.wing} feathers={3} featherColor={CG.feather} />
    {/* neck like a fire hose */}
    <Ink d="M92,136 Q118,110 104,78 L124,70 Q142,108 118,146Z" fill={CG.black} />
    <Blob cx={118} cy={60} rx={24} ry={19} fill={CG.black} sketch />
    <Shape pts={[[104, 64], [120, 60], [128, 74], [110, 82]]} fill="#ffffff" sw={3} />
    {/* HONK: bill flung wide open */}
    <Poly pts={[[132, 52], [162, 36], [166, 46], [136, 60]]} fill={CG.bill} sw={3.4} />
    <Poly pts={[[136, 62], [134, 56], [160, 44], [164, 78], [134, 70]]} fill="#5b2236" sw={3} />
    <Poly pts={[[134, 68], [164, 78], [160, 86], [132, 74]]} fill={CG.bill} sw={3.4} />
    <Blob cx={150} cy={66} rx={6} ry={3.6} fill="#ff8aa8" sw={2} rot={20} />
    <Eye x={114} y={52} r={9} kind="angry" look={[0.6, -0.2]} brow={5} />
    <Blush x={124} y={74} r={4.5} />
    <Txt x={64} y={190} s={20} rot={-6} fill={CG.gust}>HONK!!</Txt>
  </>
);

// ───────────────────────────── 271 STATIC SHOCKER · zap

const HM = { fur: '#b8ada1', belly: '#efe4d6', pink: '#ffb3c1' };

function staticFur(cx: number, cy: number, rx: number, ry: number, n: number): P[] {
  const pts: P[] = [];
  for (let i = 0; i < n * 2; i++) {
    const a = (i / (n * 2)) * Math.PI * 2;
    const k = i % 2 ? 1 : 1.2 + ((i * 7) % 5) * 0.03;
    pts.push([cx + Math.cos(a) * rx * k, cy + Math.sin(a) * ry * k]);
  }
  return pts;
}
const SHOCK_BALL = staticFur(100, 112, 62, 56, 22);

function Sock({ x, y, rot, fill, stripe, s = 1 }: { x: number; y: number; rot: number; fill: string; stripe?: string; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <Ink d="M-7,-14 L7,-14 L7,8 Q15,10 15,16 Q13,22 2,20 L-7,16Z" fill={fill} sw={2.8} />
      {stripe && <Line pts={[[-7, -8], [7, -8]]} sw={2.6} color={stripe} jitter={0} />}
      {stripe && <Line pts={[[-7, -2], [7, -2]]} sw={2.6} color={stripe} jitter={0} />}
    </g>
  );
}

const housemouse2: Recipe = ({ bare }) => (
  <>
    {!bare && <Ground x={100} y={190} w={100} />}
    {/* tail, plugged in and fizzing */}
    <Cord pts={[[52, 160], [26, 172], [12, 156], [14, 134]]} sw={7} color={HM.pink} />
    <Ink d="M6,134 L22,134 L20,122 L8,122Z" fill="#f4f1ea" sw={3} offset={false} />
    <Line pts={[[11, 122], [11, 112]]} sw={3.2} jitter={0} />
    <Line pts={[[17, 122], [17, 112]]} sw={3.2} jitter={0} />
    <Spark pts={[[14, 108], [8, 100], [16, 96], [10, 86]]} />
    {/* ears */}
    <Blob cx={46} cy={50} rx={24} ry={24} fill={HM.fur} sketch />
    <Blob cx={46} cy={50} rx={14} ry={14} fill={HM.pink} sw={2.6} />
    <Blob cx={154} cy={50} rx={24} ry={24} fill={HM.fur} sketch />
    <Blob cx={154} cy={50} rx={14} ry={14} fill={HM.pink} sw={2.6} />
    <Stub x={80} y={170} w={16} h={14} fill={HM.fur} foot={HM.pink} />
    <Stub x={120} y={170} w={16} h={14} fill={HM.fur} foot={HM.pink} />
    {/* one big ball of static fur */}
    <Glow cx={100} cy={112} r={80} ry={72} fill="#fff04d" opacity={0.25} />
    <Poly pts={SHOCK_BALL} fill={HM.fur} sw={3.8} />
    <Blob cx={100} cy={132} rx={34} ry={26} fill={HM.belly} sw={3} />
    {/* every sock in Manchester */}
    <Sock x={44} y={96} rot={-70} fill="#8fd3ff" stripe="#ff6b8a" />
    <Sock x={52} y={150} rot={-130} fill="#fff36b" />
    <Sock x={150} y={150} rot={130} fill="#c58cff" stripe="#fff" />
    <Sock x={158} y={98} rot={74} fill="#ff8aa8" stripe="#fff36b" />
    <Sock x={100} y={176} rot={180} fill="#9be38f" stripe="#3b3848" s={0.9} />
    <Sock x={78} y={60} rot={-24} fill="#ffb07a" s={0.85} />
    <Sock x={124} y={58} rot={30} fill="#f4f1ea" stripe="#8fd3ff" s={0.85} />
    {/* manic face */}
    <Eye x={84} y={98} r={12} kind="wide" look={[0.2, 0]} brow={-3} />
    <Eye x={116} y={98} r={12} kind="wide" look={[-0.2, 0]} brow={3} />
    <Blob cx={100} cy={114} rx={6} ry={4.5} fill="#ff7a9a" sw={2.6} />
    <Ink d="M80,120 Q100,142 120,120 Q100,128 80,120Z" fill="#5b2236" sw={3.2} offset={false} />
    <rect x={95} y={121} width={10} height={6} fill="#fff" stroke={INK} strokeWidth={1.8} />
    <Blush x={70} y={116} r={6} />
    <Blush x={130} y={116} r={6} />
    <Line pts={[[78, 112], [68, 106], [62, 112], [50, 106]]} sw={2.2} smoothIt={false} jitter={0} />
    <Line pts={[[78, 118], [68, 120], [62, 114], [50, 120]]} sw={2.2} smoothIt={false} jitter={0} />
    <Line pts={[[122, 112], [132, 106], [138, 112], [150, 106]]} sw={2.2} smoothIt={false} jitter={0} />
    <Line pts={[[122, 118], [132, 120], [138, 114], [150, 120]]} sw={2.2} smoothIt={false} jitter={0} />
    {/* "can I have my sock back?" ZAP */}
    <Ink d="M206,124 L184,128 Q176,128 176,134 Q176,138 182,138 L178,140 Q174,144 180,146 L206,146Z" fill="#ffd9b8" sw={3} />
    <Spark pts={[[174, 132], [168, 122], [176, 118], [166, 108]]} />
    <Spark pts={[[174, 140], [166, 146], [172, 152], [164, 160]]} />
    <Txt x={182} y={176} s={15} rot={10} fill="#fff04d">ZAP!</Txt>
    <Spark pts={[[100, 40], [94, 30], [102, 26], [96, 14]]} />
    {!bare && <Bolt x={26} y={24} s={0.55} rot={-20} />}
  </>
);

// ───────────────────────────── 272 DRAGON FRYER · blaze

const DF = { body: '#ff7a45', scale: '#c4532a', tip: '#ffcf5a', wing: '#fff0e0', eye: '#4fc3b0', edge: '#ffc28a' };

/** Offsets a centre line into a tapering outline (w0 wide at the start, w1 at the end). */
function taper(c: P[], w0: number, w1: number): { outline: P[]; left: P[]; right: P[]; norms: P[] } {
  const n = c.length;
  const norms: P[] = c.map((_, i) => {
    const [ax, ay] = c[Math.max(0, i - 1)];
    const [bx, by] = c[Math.min(n - 1, i + 1)];
    const dx = bx - ax;
    const dy = by - ay;
    const l = Math.hypot(dx, dy) || 1;
    return [-dy / l, dx / l];
  });
  const half = (i: number) => (w0 + (w1 - w0) * (i / (n - 1))) / 2;
  const left = c.map(([x, y], i) => [x + norms[i][0] * half(i), y + norms[i][1] * half(i)] as P);
  const right = c.map(([x, y], i) => [x - norms[i][0] * half(i), y - norms[i][1] * half(i)] as P);
  return { outline: [...left, ...right.slice().reverse()], left, right, norms };
}

const DF_TAIL: P[] = [[108, 100], [124, 118], [136, 138], [144, 158], [154, 174], [170, 182], [184, 178]];
const DF_BODY = taper(DF_TAIL, 40, 12);

const dragonfly2: Recipe = ({ bare }) => (
  <>
    {!bare && <Ground x={104} y={192} w={130} />}
    {/* four huge wings, scorched at the tips */}
    <g transform="scale(-1 1) translate(-200 0)">
      <GlassWing cx={142} cy={34} rx={44} ry={14} rot={-30} fill={DF.wing} edge={DF.edge} />
    </g>
    <GlassWing cx={148} cy={42} rx={58} ry={19} rot={-24} fill={DF.wing} edge={DF.edge} />
    <GlassWing cx={154} cy={88} rx={46} ry={16} rot={10} fill={DF.wing} edge={DF.edge} />
    {/* a ridge of dragon spikes all down the back of the tail */}
    {DF_BODY.right.slice(1, -1).map(([x, y], i) => {
      const [nx, ny] = DF_BODY.norms[i + 1];
      const L = 17 - i * 1.8;
      return <Poly key={i} pts={[[x - ny * 6 + nx * 2, y + nx * 6 + ny * 2], [x - nx * L - ny * 3, y - ny * L + nx * 3], [x + ny * 6 + nx * 2, y - nx * 6 + ny * 2]]} fill={DF.tip} sw={3} />;
    })}
    {/* the fat, armoured, segmented tail */}
    <Shape pts={DF_BODY.outline} fill={DF.body} sw={4.2} tension={0.7} />
    {DF_TAIL.slice(1, -1).map(([x, y], i) => {
      const [nx, ny] = DF_BODY.norms[i + 1];
      const h = (40 + (12 - 40) * ((i + 1) / (DF_TAIL.length - 1))) / 2;
      return (
        <g key={i}>
          <Line pts={[[x + nx * h * 0.9, y + ny * h * 0.9], [x - ny * 3, y + nx * 3], [x - nx * h * 0.9, y - ny * h * 0.9]]} sw={2.4} jitter={0} />
          <path d={`M${x - nx * h * 0.5 + ny * 5},${y - ny * h * 0.5 - nx * 5} q${-nx * 3},${-ny * 3} ${-ny * 6},${nx * 6}`} fill="none" stroke={DF.scale} strokeWidth={2.2} strokeLinecap="round" />
          <path d={`M${x + nx * h * 0.3 + ny * 5},${y + ny * h * 0.3 - nx * 5} q${-nx * 3},${-ny * 3} ${-ny * 6},${nx * 6}`} fill="none" stroke={DF.scale} strokeWidth={2.2} strokeLinecap="round" />
        </g>
      );
    })}
    {/* pale belly plates down the underside */}
    {DF_BODY.left.slice(1, -2).map(([x, y], i) => (
      <Blob key={i} cx={x - DF_BODY.norms[i + 1][0] * 5} cy={y - DF_BODY.norms[i + 1][1] * 5} rx={5 - i * 0.6} ry={3.4 - i * 0.3} fill={DF.tip} sw={1.8} />
    ))}
    <Flame x={188} y={170} s={0.55} rot={70} />
    {/* chunky scaled thorax */}
    <Blob cx={106} cy={98} rx={30} ry={26} fill={DF.body} sketch />
    {[[94, 88], [106, 85], [118, 88], [100, 100], [112, 100], [106, 112], [118, 111]].map(([x, y], i) => (
      <path key={i} d={`M${x - 5},${y} q5,6 10,0`} fill="none" stroke={DF.scale} strokeWidth={2.4} strokeLinecap="round" />
    ))}
    <Poly pts={[[96, 74], [102, 62], [108, 74]]} fill={DF.tip} sw={2.8} />
    <Poly pts={[[110, 74], [118, 64], [122, 78]]} fill={DF.tip} sw={2.8} />
    {/* stout clawed legs holding the fryer basket */}
    <Leg pts={[[94, 118], [86, 134], [76, 140]]} sw={6} />
    <Leg pts={[[108, 120], [104, 138], [84, 148]]} sw={6} />
    <Line pts={[[84, 144], [60, 150]]} sw={6} />
    <Line pts={[[84, 144], [60, 150]]} sw={2.4} color="#c9ced9" jitter={0} />
    {/* fish and chips, frying in mid-air */}
    {[[28, 136], [36, 132], [46, 134], [54, 134], [20, 140]].map(([x, y], i) => (
      <g key={i} transform={`rotate(${(i - 2) * 12} ${x} ${y + 8})`}>
        <Ink d={`M${x - 3},${y + 14} L${x - 3},${y} L${x + 3},${y} L${x + 3},${y + 14}Z`} fill="#ffd66b" sw={2.2} />
      </g>
    ))}
    <Ink d="M12,148 L62,148 L58,178 L16,178Z" fill="#8d8aa3" sw={3.4} opacity={0.95} />
    {[22, 32, 42, 52].map((x) => (
      <Line key={x} pts={[[x, 150], [x - 1, 176]]} sw={1.6} jitter={0} opacity={0.7} />
    ))}
    {/* battered fish, flopping over the edge */}
    <g transform="rotate(-24 52 146)">
      <Shape pts={[[30, 146], [44, 138], [62, 140], [72, 134], [74, 154], [62, 150], [44, 154]]} fill="#e8b04a" sw={3} />
      <Scribble x={38} y={142} w={18} h={5} n={4} color="#b8742a" opacity={0.6} />
    </g>
    {[158, 168].map((y) => (
      <Line key={y} pts={[[14, y], [60, y]]} sw={1.6} jitter={0} opacity={0.7} />
    ))}
    {/* the fire it fries with: straight out of its jaws */}
    <Shape pts={[[30, 100], [44, 106], [42, 118], [56, 126], [44, 130], [42, 142], [32, 132], [22, 142], [18, 126], [6, 128], [12, 114], [20, 104]]} fill="#ff9f5a" sw={3.6} />
    <Shape pts={[[30, 108], [36, 116], [34, 126], [26, 122], [20, 128], [16, 118], [22, 110]]} fill="#ffe066" sw={2.4} />
    {/* big swept-back dragon horns */}
    <Shape pts={[[52, 56], [36, 40], [24, 18], [46, 32], [66, 50]]} fill={DF.tip} sw={3.6} tension={0.5} />
    <Shape pts={[[96, 50], [112, 30], [134, 18], [122, 38], [104, 60]]} fill={DF.tip} sw={3.6} tension={0.5} />
    <Line pts={[[40, 36], [48, 40]]} sw={1.6} color={DF.scale} jitter={0} />
    <Line pts={[[118, 32], [112, 40]]} sw={1.6} color={DF.scale} jitter={0} />
    {/* cheek frill */}
    <Poly pts={[[96, 76], [118, 70], [108, 82], [120, 88], [100, 92]]} fill={DF.tip} sw={3} />
    {/* bigger head with a proper dragon snout */}
    <Blob cx={72} cy={78} rx={33} ry={26} fill={DF.body} sketch />
    <Shape pts={[[52, 72], [30, 80], [18, 90], [22, 102], [42, 104], [62, 98]]} fill={DF.body} sw={3.8} tension={0.7} />
    <circle cx={26} cy={88} r={2} fill={INK} />
    <circle cx={33} cy={86} r={2} fill={INK} />
    <path d="M68,88 q4,4 8,0 M76,96 q4,4 8,0" fill="none" stroke={DF.scale} strokeWidth={2.2} strokeLinecap="round" />
    <Blob cx={58} cy={58} rx={18} ry={17} fill={DF.eye} sw={3.6} />
    <Blob cx={90} cy={56} rx={18} ry={17} fill={DF.eye} sw={3.6} />
    <circle cx={55} cy={61} r={7.4} fill={INK} />
    <circle cx={87} cy={59} r={7.4} fill={INK} />
    <circle cx={53} cy={58} r={2.6} fill="#fff" />
    <circle cx={85} cy={56} r={2.6} fill="#fff" />
    {/* one fine eyebrow, one very singed eyebrow */}
    <Line pts={[[90, 37], [106, 42]]} sw={3.6} />
    <Line pts={[[40, 42], [44, 38], [48, 42], [52, 37], [56, 41]]} sw={2.4} smoothIt={false} jitter={0} />
    <Line pts={[[46, 34], [42, 26], [48, 20]]} sw={2} opacity={0.5} />
    {/* paper chippy hat, perched between the horns */}
    <Ink d="M62,38 L88,35 L85,14 L64,17Z" fill="#fff" sw={3.2} />
    <Ink d="M62,38 L88,35 L87,29 L62,32Z" fill="#8fd3ff" sw={2.4} offset={false} />
    {/* toothy grin with fangs */}
    <Ink d="M24,100 Q44,110 68,100 Q46,104 24,100Z" fill="#5b2236" sw={3} offset={false} />
    <path d="M36,103 l2,5 l3,-5Z M54,103 l2,5 l3,-5Z" fill="#fff" stroke={INK} strokeWidth={1.4} />
    <Blush x={90} y={84} r={5} />
    {!bare && <Sparkle x={186} y={128} s={0.4} fill="#ffcf8a" />}
  </>
);

export const MC_M_RECIPES: Record<string, Recipe> = { crow2, rat2, bat2, moth2, robin2, canadagoose2, housemouse2, dragonfly2 };
export const MC_M_SCENES: Record<string, Scene> = {};
