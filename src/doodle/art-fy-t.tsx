// Set 2 Fylde evolution art: twelve stage 2s (Red Alert! … Duck Royalty).
import type { ReactNode } from 'react';
import type { Recipe } from './monsters';
import type { Scene } from './scenekit';
import {
  Blob, BirdLeg, Blush, Bolt, Drop, Eye, Flame, Ground, Icicle, Ink, Leaf, Line, Mouth, Pebble, Poly, Scribble, Shape, Snowflake, Sparkle, Stub, Swirl, Ticks, Wing, Wisp, blob, usePen,
} from './parts';

type P = [number, number];

// ───────────────────────────── little local helpers

/** A plain circle through the pen. `fill` omitted = ink. */
function Dot({ cx, cy, r, fill, ring, opacity }: { cx: number; cy: number; r: number; fill?: string; ring?: number; opacity?: number }) {
  const pen = usePen();
  return <circle cx={cx} cy={cy} r={r} fill={fill ? pen.fill(fill) : pen.ink} stroke={ring ? pen.ink : undefined} strokeWidth={ring} opacity={opacity} />;
}

/** An un-outlined glow (hidden under the red pen). */
function Glow({ d, cx, cy, r, fill, opacity = 0.5 }: { d?: string; cx?: number; cy?: number; r?: number; fill: string; opacity?: number }) {
  const pen = usePen();
  if (pen.redpen) return null;
  return d ? <path d={d} fill={fill} opacity={opacity} /> : <circle cx={cx} cy={cy} r={r} fill={fill} opacity={opacity} />;
}

/** A thick coloured tube with an ink outline. */
function Tube({ pts, w, fill, smoothIt = true }: { pts: P[]; w: number; fill: string; smoothIt?: boolean }) {
  return (
    <>
      <Line pts={pts} sw={w + 4.5} jitter={0} smoothIt={smoothIt} />
      <Line pts={pts} sw={w} color={fill} jitter={0} smoothIt={smoothIt} />
    </>
  );
}

/** Lettering that follows the pen. */
function Txt({ x, y, size, children, rot = 0, fill }: { x: number; y: number; size: number; children: ReactNode; rot?: number; fill?: string }) {
  const pen = usePen();
  return (
    <text x={x} y={y} fontSize={size} fontFamily="Permanent Marker, cursive" textAnchor="middle" fill={pen.redpen ? pen.ink : fill ?? pen.ink} transform={rot ? `rotate(${rot} ${x} ${y})` : undefined}>
      {children}
    </text>
  );
}

/** A dashed ink ellipse (motion blur). */
function DashRing({ cx, cy, rx, ry, sw = 1.8 }: { cx: number; cy: number; rx: number; ry: number; sw?: number }) {
  const pen = usePen();
  return <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="none" stroke={pen.ink} strokeWidth={sw} strokeDasharray="4 5" opacity={0.6} />;
}

/** A gust: a breezy curl. */
function Gust({ x, y, w }: { x: number; y: number; w: number }) {
  return <Line pts={[[x, y], [x + w * 0.6, y - 3], [x + w, y + 1], [x + w * 0.9, y + 7], [x + w * 0.75, y + 3]]} sw={2.6} jitter={0.3} />;
}

// ───────────────────────────── 305 RED ALERT! · zap · redshank2

const RS = { body: '#ab9c8a', belly: '#f3efe7', red: '#ff4f3a', bill: '#3a3546', wing: '#968774', dk: '#7d6e5e', zap: '#fff04d' };

const redshank2: Recipe = ({ bare }) => (
  <>
    {!bare && <Ground x={100} y={190} w={130} />}
    {/* the siren's light beams sweeping the prom */}
    <Glow d="M100,32 L10,4 L4,46 Z" fill={RS.zap} opacity={0.55} />
    <Glow d="M108,32 L196,2 L198,44 Z" fill={RS.zap} opacity={0.55} />
    {/* both wings flung out: ALARM */}
    <Poly pts={[[78, 94], [44, 72], [6, 62], [22, 78], [2, 86], [22, 96], [4, 108], [28, 110], [16, 124], [50, 120], [80, 124]]} fill={RS.wing} sw={4} />
    <Line pts={[[22, 106], [56, 116]]} sw={2.6} color="#fbfbff" jitter={0} />
    <Poly pts={[[122, 94], [156, 72], [194, 62], [178, 78], [198, 86], [178, 96], [196, 108], [172, 110], [184, 124], [150, 120], [120, 124]]} fill={RS.wing} sw={4} />
    <Line pts={[[178, 106], [144, 116]]} sw={2.6} color="#fbfbff" jitter={0} />
    <Bolt x={40} y={88} s={0.5} rot={-60} />
    <Bolt x={160} y={88} s={0.5} rot={60} />
    {/* the flashing warning-light legs */}
    <Line pts={[[82, 146], [74, 184]]} sw={18} color={RS.zap} jitter={0} opacity={0.55} />
    <Line pts={[[116, 146], [124, 184]]} sw={18} color={RS.zap} jitter={0} opacity={0.55} />
    <BirdLeg x={82} y={144} len={38} fill={RS.red} toe={8} lean={-8} />
    <BirdLeg x={116} y={144} len={38} fill={RS.red} toe={8} lean={8} />
    {[[79, 158], [76.5, 170], [119, 158], [121.5, 170]].map(([x, y], i) => (
      <Line key={i} pts={[[x - 5, y - 2], [x + 5, y + 2]]} sw={3.2} jitter={0} />
    ))}
    {/* tail */}
    <Shape pts={[[58, 116], [26, 106], [30, 134], [60, 138]]} fill={RS.body} />
    <Line pts={[[34, 116], [54, 122]]} sw={2} color="#fbfbff" jitter={0} />
    {/* chest puffed */}
    <Blob cx={100} cy={120} rx={46} ry={32} fill={RS.body} sketch />
    <Blob cx={104} cy={134} rx={30} ry={15} fill={RS.belly} sw={3} />
    {[[112, 128], [100, 138], [90, 130], [118, 140], [80, 122]].map(([x, y], i) => (
      <Dot key={i} cx={x} cy={y} r={2} fill={RS.dk} />
    ))}
    {/* head with a bigger siren */}
    <Blob cx={104} cy={66} rx={26} ry={24} fill={RS.body} sketch />
    <Poly pts={[[90, 46], [118, 46], [116, 53], [92, 53]]} fill="#6f6a7a" sw={3} />
    <Ink d="M92,46 Q92,22 104,22 Q116,22 116,46 Z" fill={RS.red} sw={3.2} />
    <Line pts={[[98, 30], [99, 38]]} sw={2.6} color="#ffd0c8" jitter={0} />
    <Ticks x={104} y={34} r={18} n={5} from={-170} to={-10} len={6} />
    {/* bill wide open, blaring upwards */}
    <Ink d="M124,60 L170,38 L170,62 L126,74 Z" fill="#5b2236" sw={3} offset={false} />
    <Poly pts={[[122, 54], [172, 34], [128, 64]]} fill={RS.bill} sw={3.4} />
    <Poly pts={[[122, 54], [142, 46], [144, 56], [126, 62]]} fill={RS.red} sw={2.6} />
    <Poly pts={[[126, 70], [172, 62], [126, 78]]} fill={RS.bill} sw={3.4} />
    <Eye x={96} y={66} r={10} kind="wide" look={[0.5, -0.4]} brow={4} />
    <Eye x={114} y={62} r={8} kind="wide" look={[0.5, -0.4]} brow={4} />
    <Blush x={92} y={84} r={5} />
    {/* the noise */}
    <Line pts={[[178, 34], [184, 48], [178, 62]]} sw={3.2} jitter={0.3} />
    <Line pts={[[188, 26], [196, 48], [188, 70]]} sw={3.2} jitter={0.3} />
    {!bare && (
      <>
        <Bolt x={26} y={150} s={0.8} rot={-14} />
        <Bolt x={176} y={152} s={0.7} rot={16} />
      </>
    )}
  </>
);

// ───────────────────────────── 306 EGRET FREEZE · frost · littleegret2

const EG = { white: '#ffffff', ice: '#c9f0ff', ice2: '#a9e2f7', slipper: '#ffe066', leg: '#2f2c3a' };

/** One long frost plume pointing at angle `a` (degrees). */
function Plume({ x, y, len, a, w = 10 }: { x: number; y: number; len: number; a: number; w?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${a})`}>
      <Ink d={`M0,0 Q${len * 0.45},${-w} ${len},0 Q${len * 0.55},${w * 0.4} ${len * 0.7},${w * 0.9} Q${len * 0.4},${w * 0.6} 0,0 Z`} fill={EG.ice} sw={3} />
      <Line pts={[[4, 0], [len * 0.9, -0.5]]} sw={1.8} color="#ffffff" jitter={0} />
    </g>
  );
}

const littleegret2: Recipe = ({ bare }) => (
  <>
    {!bare && <Ink d={blob(100, 186, 84, 9)} fill="#d3f1ff" sw={2.8} />}
    {/* a fan of frost plumes, like an ice cape */}
    <Plume x={80} y={110} len={84} a={-128} w={12} />
    <Plume x={80} y={112} len={88} a={-150} w={13} />
    <Plume x={80} y={114} len={80} a={-172} w={13} />
    <Plume x={80} y={118} len={74} a={168} w={12} />
    <Plume x={80} y={120} len={62} a={146} w={11} />
    <Snowflake x={26} y={42} s={0.7} />
    <Snowflake x={8} y={116} s={0.55} />
    {/* tucked leg, skate dangling */}
    <Line pts={[[92, 132], [78, 146], [90, 156]]} sw={4.5} />
    <Blob cx={96} cy={158} rx={11} ry={6} fill={EG.slipper} sw={3} rot={-10} />
    <Line pts={[[84, 166], [106, 162]]} sw={2.6} jitter={0} />
    {/* standing leg on an ice skate */}
    <Line pts={[[106, 134], [104, 158], [106, 176]]} sw={4.5} />
    <Blob cx={106} cy={178} rx={14} ry={7} fill={EG.slipper} sw={3.4} />
    <Blob cx={114} cy={173} rx={5} ry={5} fill="#fffaf0" sw={2.6} />
    <Line pts={[[90, 187], [124, 187]]} sw={3} jitter={0} />
    <Line pts={[[96, 184], [96, 187]]} sw={2.2} jitter={0} />
    <Line pts={[[116, 184], [116, 187]]} sw={2.2} jitter={0} />
    {/* body */}
    <Blob cx={102} cy={116} rx={40} ry={26} rot={-18} fill={EG.white} sketch />
    <Wing cx={96} cy={114} rx={28} ry={13} rot={-18} fill="#f1f5fa" feathers={3} featherColor="#9fc6d8" />
    <Icicle x={74} y={130} len={10} w={5} />
    <Icicle x={86} y={134} len={8} w={4} />
    {/* tall S-neck */}
    <Tube pts={[[126, 104], [142, 84], [126, 66], [132, 50]]} w={14} fill={EG.white} />
    <Blob cx={138} cy={44} rx={19} ry={16} fill={EG.white} sketch />
    {/* crown of ice crystals and two long head plumes */}
    <Plume x={126} y={36} len={60} a={196} w={8} />
    <Plume x={126} y={40} len={46} a={210} w={7} />
    <Poly pts={[[128, 32], [132, 16], [138, 30]]} fill={EG.ice2} sw={2.4} />
    <Poly pts={[[138, 29], [144, 18], [146, 31]]} fill={EG.ice} sw={2.4} />
    {/* dagger bill aimed at its reflection */}
    <Poly pts={[[150, 40], [196, 70], [148, 52]]} fill={EG.leg} sw={3.4} />
    <Dot cx={150} cy={46} r={3.4} fill="#ffe680" />
    <Eye x={136} y={42} r={9.5} kind="angry" look={[0.7, 0.6]} brow={-4} />
    <Mouth x={146} y={56} w={8} kind="smirk" />
    <Blush x={130} y={56} r={4.5} />
    {/* frost glare */}
    <Line pts={[[148, 56], [158, 116]]} sw={2.4} opacity={0.5} />
    <Line pts={[[156, 52], [178, 114]]} sw={2.4} opacity={0.5} />
    {/* the fish that looked: frozen solid */}
    <g transform="rotate(-6 166 150)">
      <Poly pts={[[138, 124], [194, 120], [196, 174], [140, 178]]} fill={EG.ice} sw={3.4} />
      <Shape pts={[[146, 150], [138, 140], [140, 160]]} fill="#ffb36b" />
      <Blob cx={166} cy={150} rx={20} ry={11} fill="#ffc27a" sw={2.8} />
      <Eye x={178} y={146} r={5} kind="wide" look={[0, -0.3]} />
      <Mouth x={184} y={156} w={6} kind="o" />
      <Line pts={[[144, 128], [154, 128]]} sw={2.2} color="#ffffff" jitter={0} />
      <Line pts={[[186, 126], [190, 134]]} sw={2.2} color="#ffffff" jitter={0} />
      <Icicle x={152} y={177} len={8} w={4} />
      <Icicle x={180} y={176} len={9} w={4} />
    </g>
    {!bare && (
      <>
        <Snowflake x={176} y={24} s={0.7} />
        <Snowflake x={30} y={166} s={0.6} />
      </>
    )}
  </>
);

// ───────────────────────────── 307 PORPOISE DRIVEN · splash · porpoise2

const PP = { back: '#7f8ea8', belly: '#e9eef6', fin: '#6b7a94', water: '#8fd3ff', wood: '#c9a173' };

const porpoise2: Recipe = ({ bare }) => (
  <>
    {/* the pier it is clearing in one go */}
    {!bare && <Ink d="M-4,186 Q50,178 100,184 Q150,190 204,182 L204,204 L-4,204 Z" fill="#bfe4ff" sw={2.8} />}
    <Poly pts={[[-4, 164], [204, 158], [204, 168], [-4, 174]]} fill={PP.wood} sw={3.2} />
    {[16, 62, 108, 154, 192].map((x) => (
      <Line key={x} pts={[[x, 170], [x, 192]]} sw={6} jitter={0.3} />
    ))}
    <Line pts={[[0, 150], [200, 144]]} sw={2.6} jitter={0.4} />
    {[10, 50, 90, 130, 170].map((x) => (
      <Line key={`r${x}`} pts={[[x, 150 - x * 0.03], [x, 166 - x * 0.03]]} sw={2.6} jitter={0.3} />
    ))}
    {/* the spray trail of its launch */}
    <Tube pts={[[-6, 150], [2, 104], [18, 66]]} w={9} fill={PP.water} />
    <Drop x={14} y={128} s={0.55} rot={-20} />
    <Drop x={30} y={98} s={0.45} rot={-10} />
    {/* the arcing leap */}
    <g transform="rotate(24 100 100)">
      <Shape pts={[[84, 74], [100, 40], [122, 72]]} fill={PP.fin} tension={0.5} />
      <Shape pts={[[38, 94], [6, 66], [16, 98], [4, 130], [38, 106]]} fill={PP.fin} tension={0.6} />
      <Blob cx={100} cy={100} rx={74} ry={33} fill={PP.back} sketch />
      <Blob cx={112} cy={115} rx={54} ry={14} fill={PP.belly} sw={0} />
      {/* racing stripes: it is DRIVEN */}
      <Line pts={[[40, 92], [96, 84], [146, 82]]} sw={7} color="#ff6b5a" jitter={0} />
      <Line pts={[[42, 101], [96, 93], [146, 91]]} sw={3.4} color="#ffffff" jitter={0} />
      <Shape pts={[[110, 118], [98, 146], [114, 146], [128, 122]]} fill={PP.fin} />
      <Eye x={150} y={90} r={10} kind="angry" look={[0.8, 0.1]} brow={-3} />
      <Eye x={167} y={93} r={8} kind="angry" look={[0.8, 0.1]} brow={3} />
      <Mouth x={160} y={110} w={18} kind="teeth" />
      <Blush x={142} y={110} r={5} />
      {/* blowhole fizzing */}
      <Tube pts={[[132, 70], [134, 56]]} w={5} fill={PP.water} />
      <Drop x={128} y={48} s={0.4} rot={-30} />
      <Drop x={142} y={48} s={0.4} rot={30} />
    </g>
    {/* speed lines */}
    <Line pts={[[44, 22], [74, 26]]} sw={2.8} jitter={0.4} />
    <Line pts={[[34, 38], [60, 44]]} sw={2.8} jitter={0.4} />
    <Line pts={[[150, 176], [176, 190]]} sw={2.4} jitter={0.4} opacity={0} />
    {!bare && (
      <>
        <Drop x={186} y={116} s={0.55} rot={40} />
        <Sparkle x={176} y={34} s={0.6} fill="#fff" />
        <Drop x={74} y={140} s={0.4} rot={10} />
      </>
    )}
  </>
);

// ───────────────────────────── 308 RAY OF DOOM · spook · thornbackray2

const TR = { body: '#d8c39a', spot: '#a88f62', ghost: '#ddd0fb', glow: '#ecff8a', thorn: '#f8ffd0' };

function GlowThorn({ x, y, s = 1, rot = 0 }: { x: number; y: number; s?: number; rot?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <Glow cx={0} cy={-1} r={9} fill={TR.glow} opacity={0.6} />
      <Poly pts={[[-4.5, 3], [0, -7], [4.5, 3]]} fill={TR.thorn} sw={2.2} />
    </g>
  );
}

/** A ghostly kite-tail bow. */
function Bow({ x, y, rot = 0 }: { x: number; y: number; rot?: number }) {
  return (
    <g transform={`rotate(${rot} ${x} ${y})`}>
      <Poly pts={[[x, y], [x - 10, y - 7], [x - 10, y + 7]]} fill={TR.ghost} sw={2.4} />
      <Poly pts={[[x, y], [x + 10, y - 7], [x + 10, y + 7]]} fill={TR.ghost} sw={2.4} />
    </g>
  );
}

const thornbackray2: Recipe = ({ bare }) => (
  <>
    {!bare && <Ground x={100} y={190} w={120} />}
    {/* the ghost-kite tail, with bows, curling away */}
    <Line pts={[[100, 140], [110, 164], [138, 170], [158, 188], [190, 184]]} sw={10} />
    <Line pts={[[100, 140], [110, 164], [138, 170], [158, 188], [190, 184]]} sw={4.6} color={TR.body} jitter={0} />
    <Bow x={128} y={168} rot={10} />
    <Bow x={176} y={186} rot={-8} />
    <GlowThorn x={108} y={156} s={0.7} rot={70} />
    <GlowThorn x={150} y={180} s={0.7} rot={40} />
    <g transform="rotate(-8 100 96)">
      {/* tattered ghost sheet trailing under the wings */}
      <Ink d="M8,92 L2,122 Q12,114 18,132 Q28,120 34,146 Q46,130 54,156 Q64,138 74,162 L100,150 L126,162 Q136,138 146,156 Q154,130 166,146 Q172,120 182,132 Q188,114 198,122 L192,92 Z" fill={TR.ghost} sw={3.4} />
      {/* the huge diamond body, wing tips curled up */}
      <Shape pts={[[100, 22], [136, 58], [182, 82], [196, 70], [192, 94], [140, 118], [100, 150], [60, 118], [8, 94], [4, 70], [18, 82], [64, 58]]} fill={TR.body} sketch tension={0.55} />
      {[[58, 96], [76, 80], [124, 80], [144, 96], [74, 116], [126, 116], [36, 92], [164, 92], [100, 132]].map(([x, y], i) => (
        <Blob key={i} cx={x} cy={y} rx={5} ry={4} fill={TR.spot} sw={0} />
      ))}
      <Scribble x={30} y={98} w={22} h={6} n={5} color="#8f7650" opacity={0.5} />
      <Scribble x={148} y={100} w={22} h={6} n={5} color="#8f7650" opacity={0.5} />
      {/* glowing thorns */}
      {[94, 108, 122, 136].map((y) => (
        <GlowThorn key={y} x={100} y={y} s={1.15} />
      ))}
      <GlowThorn x={80} y={98} s={0.9} rot={-20} />
      <GlowThorn x={120} y={98} s={0.9} rot={20} />
      <GlowThorn x={52} y={84} s={0.8} rot={-40} />
      <GlowThorn x={148} y={84} s={0.8} rot={40} />
      {/* glowing glare and a fanged grin */}
      <Glow cx={84} cy={62} r={17} fill={TR.glow} opacity={0.55} />
      <Glow cx={116} cy={62} r={17} fill={TR.glow} opacity={0.55} />
      <Eye x={84} y={62} r={12} kind="angry" look={[0, 0.3]} brow={-5} />
      <Eye x={116} y={62} r={12} kind="angry" look={[0, 0.3]} brow={5} />
      <Mouth x={100} y={84} w={24} kind="fangs" />
      <Blush x={68} y={80} r={5} />
      <Blush x={132} y={80} r={5} />
    </g>
    {!bare && (
      <>
        <Wisp x={24} y={30} s={0.75} rot={-12} />
        <Wisp x={180} y={26} s={0.6} rot={12} />
        <Wisp x={30} y={176} s={0.55} rot={-8} />
      </>
    )}
  </>
);

// ───────────────────────────── 309 TOE TORCHER · blaze · weever2

const WV = { body: '#f4d3a4', back: '#d9a878', fin: '#2f2c3a', sand: '#f2dcaa', metal: '#b8c0cc', skin: '#ffc9b0' };

const weever2: Recipe = ({ bare }) => (
  <>
    {/* bursting out of the sand */}
    <Ink d="M-4,204 L-4,176 Q20,160 40,170 Q54,150 72,166 Q92,156 110,176 Q120,186 126,204 Z" fill={WV.sand} sw={3.4} />
    {[[30, 150], [56, 138], [86, 146], [16, 160]].map(([x, y], i) => (
      <Dot key={i} cx={x} cy={y} r={2.6} fill={WV.sand} ring={1.6} />
    ))}
    <g transform="rotate(-18 100 130)">
      {/* tail */}
      <Shape pts={[[34, 144], [4, 116], [0, 132], [10, 148], [0, 164], [6, 172], [34, 156]]} fill={WV.back} />
      {/* the blowtorch fin, every spine ablaze */}
      <Shape pts={[[100, 116], [92, 70], [108, 84], [114, 56], [128, 80], [136, 50], [146, 80], [158, 62], [160, 104]]} fill={WV.fin} />
      <Flame x={92} y={72} s={0.7} rot={-14} />
      <Flame x={114} y={58} s={0.75} rot={-6} />
      <Flame x={158} y={64} s={0.7} rot={14} />
      <Poly pts={[[130, 62], [142, 62], [141, 52], [131, 52]]} fill={WV.metal} sw={2.8} />
      <Flame x={136} y={52} s={1} rot={2} />
      <Glow cx={136} cy={40} r={6} fill="#7fd3ff" opacity={0.8} />
      {/* bigger, tougher sandy body */}
      <Shape pts={[[30, 150], [54, 122], [110, 110], [156, 100], [188, 114], [196, 140], [180, 158], [110, 168], [48, 168]]} fill={WV.body} sketch />
      <Blob cx={124} cy={154} rx={50} ry={9} fill="#fff4e2" sw={0} />
      {[[66, 138], [86, 144], [106, 134], [126, 140]].map(([x, y], i) => (
        <Scribble key={i} x={x} y={y} w={12} h={6} n={4} rot={-60} color="#b9895c" opacity={0.6} />
      ))}
      {/* gill spine, now a little flamethrower */}
      <Poly pts={[[152, 134], [128, 146], [152, 142]]} fill={WV.fin} sw={2.6} />
      <Flame x={124} y={148} s={0.5} rot={-110} />
      {/* furious eyes on top */}
      <Eye x={162} y={104} r={11} kind="angry" look={[0.3, -0.6]} brow={-4} />
      <Eye x={182} y={110} r={9} kind="angry" look={[0.3, -0.6]} brow={4} />
      <Line pts={[[194, 126], [180, 136], [164, 132]]} sw={3.8} />
      <Poly pts={[[178, 134], [182, 129], [186, 133]]} fill="#fff" sw={1.6} />
      <Blush x={170} y={146} r={5} />
    </g>
    {/* a toe doing the hot-foot hop */}
    <g transform="rotate(-14 170 176)">
      <Blob cx={168} cy={178} rx={22} ry={11} fill={WV.skin} sw={3.2} />
      {[[188, 170, 5], [192, 178, 4.2], [190, 186, 3.6]].map(([x, y, r], i) => (
        <Blob key={i} cx={x} cy={y} rx={r} ry={r} fill={WV.skin} sw={2.4} />
      ))}
      <Blob cx={158} cy={186} rx={7} ry={3} fill="#ff6b4a" sw={0} />
    </g>
    <Line pts={[[150, 194], [146, 186], [152, 180]]} sw={2.2} opacity={0.5} />
    <Ticks x={170} y={178} r={26} n={3} from={-150} to={-40} len={6} />
    {!bare && (
      <>
        <Txt x={60} y={40} size={15} rot={-8} fill="#e0602a">HOT HOT!</Txt>
        <Flame x={22} y={70} s={0.5} rot={-20} />
      </>
    )}
  </>
);

// ───────────────────────────── 310 RAZOR BLADE · rock · razorclam2

const RC = { a: '#e6c99a', b: '#d1aa76', c: '#f0dcb6', sand: '#f2dcaa', pink: '#ffc7b8', tie: '#ff6b8a' };

const razorclam2: Recipe = ({ bare }) => (
  <>
    {/* a sliced sandcastle */}
    <Poly pts={[[8, 194], [48, 194], [46, 168], [10, 176]]} fill={RC.sand} sw={3} />
    <g transform="rotate(-18 28 150)">
      <Poly pts={[[10, 164], [46, 156], [44, 134], [38, 134], [38, 140], [32, 140], [32, 134], [24, 134], [24, 140], [18, 140], [18, 134], [12, 134]]} fill={RC.sand} sw={3} />
      <Line pts={[[30, 134], [30, 118]]} sw={2} jitter={0} />
      <Poly pts={[[30, 118], [42, 122], [30, 126]]} fill="#ff6b8a" sw={2} />
    </g>
    <Line pts={[[2, 176], [56, 158]]} sw={2} color="#fffaf0" jitter={0} />
    {/* and a tin of beans, opened */}
    <Poly pts={[[156, 194], [188, 194], [188, 162], [156, 162]]} fill="#ff8f5a" sw={3} />
    <Poly pts={[[156, 172], [188, 172], [188, 184], [156, 184]]} fill="#fffaf0" sw={2.2} />
    <Txt x={172} y={182} size={8} fill="#d7263d">BEANS</Txt>
    <g transform="rotate(34 178 146)">
      <Blob cx={178} cy={146} rx={17} ry={5} fill="#d6dae4" sw={2.6} />
    </g>
    {[[160, 154], [170, 148], [150, 140], [190, 150], [162, 132]].map(([x, y], i) => (
      <Blob key={i} cx={x} cy={y} rx={3.4} ry={2.4} fill="#ff8a3d" sw={1.6} rot={i * 40} />
    ))}
    {/* the blade erupting from the sand */}
    <g transform="rotate(16 100 110)">
      {/* siphons cocked like a crossguard */}
      <Tube pts={[[78, 66], [60, 60], [52, 48]]} w={9} fill={RC.pink} />
      <Tube pts={[[122, 66], [140, 60], [148, 48]]} w={9} fill={RC.pink} />
      <Dot cx={52} cy={46} r={2.6} />
      <Dot cx={148} cy={46} r={2.6} />
      <Ink d="M76,58 L100,12 L124,58 L126,180 Q100,190 74,180 Z" fill={RC.a} sketch />
      {[66, 114, 146].map((y, i) => (
        <Ink key={y} d={`M76,${y} Q88,${y - 4} 100,${y} Q114,${y + 4} 125,${y} L125,${y + 12} Q114,${y + 16} 100,${y + 12} Q88,${y + 8} 76,${y + 12} Z`} fill={i % 2 ? RC.c : RC.b} sw={1.6} />
      ))}
      {/* honed edges */}
      <Line pts={[[102, 16], [121, 54]]} sw={2.6} color="#fffaf0" jitter={0} />
      <Line pts={[[122, 60], [124, 174]]} sw={2.4} color="#fffaf0" jitter={0} />
      <Line pts={[[100, 128], [100, 182]]} sw={2.4} jitter={0.4} />
      <Dot cx={95} cy={140} r={2} fill="#fffaf0" ring={1.4} />
      <Dot cx={95} cy={160} r={2} fill="#fffaf0" ring={1.4} />
      {/* bigger bow tie */}
      <Poly pts={[[100, 112], [78, 100], [78, 124]]} fill={RC.tie} sw={3} />
      <Poly pts={[[100, 112], [122, 100], [122, 124]]} fill={RC.tie} sw={3} />
      <Blob cx={100} cy={112} rx={5} ry={6} fill={RC.tie} sw={2.6} />
      {/* the same posh face, now steely */}
      <Eye x={89} y={84} r={9} kind="shifty" lid={RC.b} look={[0.5, 0]} brow={-3} />
      <Eye x={111} y={84} r={9} kind="shifty" lid={RC.b} look={[0.5, 0]} brow={3} />
      <Mouth x={100} y={100} w={12} kind="smirk" />
      <Blush x={80} y={98} r={4.5} />
    </g>
    {/* the eruption */}
    <Ink d="M44,204 Q52,176 76,182 Q86,164 100,178 Q114,162 126,182 Q146,176 152,204 Z" fill={RC.sand} sw={3.6} />
    <Pebble x={66} y={160} r={5} fill="#cfb48c" />
    <Pebble x={140} y={156} r={4} fill="#bfa27a" />
    <Ticks x={100} y={178} r={40} n={5} from={-160} to={-20} len={7} />
    {/* the glint and the slash */}
    <Sparkle x={140} y={22} s={0.8} fill="#fffaf0" />
    <Line pts={[[164, 30], [184, 60], [186, 100]]} sw={3} jitter={0.3} />
    <Line pts={[[156, 44], [172, 70]]} sw={2.2} jitter={0.3} opacity={0.6} />
    {!bare && (
      <>
        <Pebble x={24} y={60} r={7} fill="#d8bb8c" />
        <Sparkle x={36} y={96} s={0.4} fill="#fffaf0" />
      </>
    )}
  </>
);

// ───────────────────────────── 311 WHELK FORTRESS · rock · whelk2

const WK = { shell: '#e3c18f', ridge: '#b88a5a', body: '#f6ead2', spot: '#cdb08a', stone: '#d6c3a0', dark: '#3a2f3a', water: '#8fd3ff' };

/** A crenellated stone tier. */
function Tier({ x, y, w, h, n }: { x: number; y: number; w: number; h: number; n: number }) {
  const step = w / (n * 2 - 1);
  const top: P[] = [];
  for (let i = 0; i < n * 2 - 1; i++) {
    const lx = x + i * step;
    if (i % 2 === 0) top.push([lx, y - 7], [lx + step, y - 7]);
    else top.push([lx, y], [lx + step, y]);
  }
  return (
    <g>
      <Poly pts={[[x, y + h], ...top, [x + w, y + h]]} fill={WK.shell} sw={3.6} />
      <Line pts={[[x + 2, y + h * 0.5], [x + w - 2, y + h * 0.5 - 2]]} sw={1.8} color={WK.ridge} jitter={0.4} />
      {Array.from({ length: n }, (_, i) => (
        <Line key={i} pts={[[x + step * (i * 2 + 0.6), y + 1], [x + step * (i * 2 + 0.6), y + h * 0.5 - 1]]} sw={1.6} color={WK.ridge} jitter={0.2} />
      ))}
    </g>
  );
}

const whelk2: Recipe = ({ bare }) => (
  <>
    {/* the waves knocking */}
    {!bare && (
      <>
        <Ink d="M-4,204 L-4,118 Q12,94 36,102 Q52,110 46,126 Q38,116 28,122 Q22,132 34,144 Q46,158 54,172 L50,204 Z" fill={WK.water} sw={3.4} />
        <Line pts={[[6, 126], [14, 114]]} sw={2.2} color="#fff" jitter={0} />
        <Txt x={40} y={92} size={11} rot={-12} fill="#3f6fd8">knock knock</Txt>
        <Drop x={58} y={100} s={0.5} rot={30} />
      </>
    )}
    {/* GO AWAY mat */}
    <Poly pts={[[40, 172], [186, 172], [196, 196], [30, 196]]} fill="#c98f5a" sw={3.4} />
    <Txt x={113} y={190} size={12} fill="#fff4dc">GO AWAY</Txt>
    <Blob cx={112} cy={166} rx={66} ry={12} fill={WK.body} sw={3.4} />
    {/* the fortress spire, tiers up to a flag */}
    <Line pts={[[154, 32], [154, 12]]} sw={2.6} jitter={0} />
    <Poly pts={[[154, 14], [176, 18], [154, 26]]} fill="#ff4f5e" sw={2.6} />
    <Poly pts={[[136, 50], [172, 50], [154, 26]]} fill={WK.shell} sw={3.6} />
    <Line pts={[[142, 44], [160, 36]]} sw={1.8} color={WK.ridge} jitter={0.3} />
    <Tier x={128} y={54} w={52} h={24} n={3} />
    <Tier x={110} y={80} w={84} h={28} n={4} />
    <Ink d="M154,62 L154,72" sw={4} offset={false} />
    <Poly pts={[[136, 90], [140, 90], [140, 100], [136, 100]]} fill={WK.dark} sw={1.6} />
    <Poly pts={[[166, 90], [170, 90], [170, 100], [166, 100]]} fill={WK.dark} sw={1.6} />
    {/* the great whorl, brickwork and all */}
    <Blob cx={120} cy={130} rx={66} ry={40} fill={WK.shell} sketch />
    {[[104, 104, 120, 102], [140, 104, 158, 106], [150, 126, 172, 128], [146, 150, 166, 146], [122, 160, 140, 158]].map(([a, b, c, d], i) => (
      <Line key={i} pts={[[a, b], [c, d]]} sw={1.8} color={WK.ridge} jitter={0.3} />
    ))}
    {[[112, 104, 112, 114], [150, 106, 150, 116], [160, 128, 160, 140], [156, 148, 156, 158]].map(([a, b, c, d], i) => (
      <Line key={`v${i}`} pts={[[a, b], [c, d]]} sw={1.8} color={WK.ridge} jitter={0.2} />
    ))}
    <Line pts={[[110, 120], [136, 112], [160, 120], [168, 138], [150, 154], [126, 150]]} sw={2.4} color={WK.ridge} jitter={0.4} />
    <Pebble x={176} y={120} r={6} fill={WK.stone} />
    <Pebble x={140} y={138} r={5} fill={WK.stone} />
    {/* the gatehouse: whelk behind a portcullis */}
    <Ink d="M52,164 L52,128 Q72,100 98,124 L100,164 Z" fill={WK.dark} sw={3.6} />
    <Blob cx={76} cy={146} rx={20} ry={15} fill={WK.body} sw={3} />
    <Eye x={68} y={142} r={7} kind="sleepy" lid={WK.spot} look={[0.3, 0]} />
    <Eye x={84} y={141} r={7} kind="sleepy" lid={WK.spot} look={[0.3, 0]} />
    <Mouth x={76} y={154} w={10} kind="smirk" />
    {[60, 70, 80, 90].map((x) => (
      <Line key={x} pts={[[x, 118], [x, 164]]} sw={3} jitter={0.2} />
    ))}
    <Line pts={[[54, 134], [98, 132]]} sw={2.6} jitter={0.2} />
    <Line pts={[[52, 152], [100, 152]]} sw={2.6} jitter={0.2} />
    {/* periscope siphon, keeping watch */}
    <Tube pts={[[96, 98], [88, 72], [90, 52]]} w={9} fill={WK.body} />
    <Poly pts={[[76, 46], [96, 46], [96, 58], [76, 58]]} fill={WK.body} sw={3} />
    <Blob cx={76} cy={52} rx={3} ry={5} fill="#8fe8ff" sw={2} />
    {!bare && (
      <>
        <Pebble x={186} y={60} r={6} fill="#cfb48c" />
        <Sparkle x={30} y={30} s={0.45} fill="#fffaf0" />
      </>
    )}
  </>
);

// ───────────────────────────── 312 SAND LASAGNE · sprout · lugworm2

const LW = { body: '#d98a78', dark: '#b8665a', light: '#f2b4a2', gill: '#e8383f', sand: '#ecd6a4', sauce: '#e8383f', weed: '#7fcf73', pasta: '#f2dcaa', crust: '#d9a860', wood: '#c98f5a' };

const lugworm2: Recipe = ({ bare }) => {
  const N = 18;
  const spine: { x: number; y: number; r: number; a: number }[] = [];
  for (let i = 0; i <= N; i++) {
    const t = i / N;
    spine.push({ x: 36 + Math.sin(t * Math.PI) * 30 + t * 30, y: 194 - t * 122, r: 11 + Math.pow(t, 0.7) * 14, a: 0 });
  }
  spine.forEach((s, i) => {
    const n = spine[Math.min(N, i + 1)], p = spine[Math.max(0, i - 1)];
    s.a = Math.atan2(n.y - p.y, n.x - p.x);
  });
  const gill = (x: number, y: number, ang: number, key: string) => {
    const c = Math.cos(ang), sn = Math.sin(ang);
    const at = (u: number, v: number): P => [x + c * u - sn * v, y + sn * u + c * v];
    const strokes: P[][] = [[at(0, 0), at(7, -1), at(13, 1)], [at(5, 0), at(8, -5)], [at(5, 0), at(8, 5)], [at(9, 0), at(13, -4)], [at(9, 0), at(13, 5)]];
    return (
      <g key={key}>
        {strokes.map((pts, j) => <Line key={j} pts={pts} sw={5} jitter={0} />)}
        {strokes.map((pts, j) => <Line key={j + 9} pts={pts} sw={2.4} color={LW.gill} jitter={0} />)}
      </g>
    );
  };
  const head = spine[N];
  // one wobbly lasagne layer between y0 (top) and y1 (bottom)
  const layer = (y0: number, y1: number, fill: string, key: string) => (
    <Ink key={key} d={`M110,${y1} L110,${y0} Q130,${y0 - 3} 150,${y0} Q170,${y0 + 3} 192,${y0 - 1} L192,${y1} Z`} fill={fill} sw={2.6} offset={false} />
  );
  return (
    <>
      {!bare && <Ground x={100} y={192} w={180} />}
      {/* the three-layer sand lasagne, steaming */}
      <Poly pts={[[100, 178], [200, 178], [194, 196], [106, 196]]} fill="#e7eef8" sw={3.4} />
      {layer(164, 180, LW.pasta, 'l1')}
      {layer(158, 166, LW.weed, 'l2')}
      {layer(144, 160, LW.pasta, 'l3')}
      {layer(138, 146, LW.sauce, 'l4')}
      {layer(122, 140, LW.pasta, 'l5')}
      <Ink d="M108,124 Q130,112 150,122 Q170,112 194,122 L192,128 Q150,124 110,128 Z" fill={LW.crust} sw={3} />
      <Drop x={128} y={152} s={0.4} fill={LW.sauce} />
      <Drop x={176} y={154} s={0.35} fill={LW.sauce} />
      <Leaf x={168} y={118} s={0.8} rot={-40} fill={LW.weed} />
      <Line pts={[[130, 108], [124, 98], [130, 88], [124, 78]]} sw={2.4} opacity={0.6} />
      <Line pts={[[164, 106], [170, 96], [164, 86], [170, 76]]} sw={2.4} opacity={0.6} />
      {/* back of the burrow */}
      <Ink d="M4,198 Q20,170 50,170 Q84,172 98,198 Z" fill={LW.sand} sw={3.6} />
      {/* the worm: big, proud, out of the burrow */}
      {spine.map((s, i) => <Dot key={`o${i}`} cx={s.x} cy={s.y} r={s.r + 2.5} />)}
      {spine.map((s, i) => <Dot key={`f${i}`} cx={s.x} cy={s.y} r={s.r} fill={i < 6 ? LW.dark : LW.body} />)}
      {spine.slice(4).map((s, i) => (
        <Glow key={`h${i}`} cx={s.x - s.r * 0.35} cy={s.y - s.r * 0.1} r={s.r * 0.35} fill={LW.light} opacity={0.6} />
      ))}
      {spine.slice(1, N - 1).map((s, i) => {
        const px = Math.cos(s.a + Math.PI / 2), py = Math.sin(s.a + Math.PI / 2);
        const bx = Math.cos(s.a) * 3, by = Math.sin(s.a) * 3;
        return <Line key={`c${i}`} pts={[[s.x + px * s.r * 0.85, s.y + py * s.r * 0.85], [s.x - bx, s.y - by], [s.x - px * s.r * 0.85, s.y - py * s.r * 0.85]]} sw={1.8} opacity={0.45} jitter={0} />;
      })}
      {[5, 7, 9, 11, 13].map((k) => {
        const s = spine[k];
        const px = Math.cos(s.a + Math.PI / 2), py = Math.sin(s.a + Math.PI / 2);
        return (
          <g key={`g${k}`}>
            {gill(s.x - px * (s.r + 1), s.y - py * (s.r + 1), s.a - Math.PI / 2 - 0.3, 'a')}
            {gill(s.x + px * (s.r + 1), s.y + py * (s.r + 1), s.a + Math.PI / 2 + 0.3, 'b')}
          </g>
        );
      })}
      <Ink d="M4,198 Q26,186 50,188 Q80,188 98,198 Z" fill={LW.sand} sw={3} />
      {/* chef's hat */}
      <Ink d={`M${head.x - 18},${head.y - 18} L${head.x + 16},${head.y - 22} L${head.x + 16},${head.y - 30} L${head.x - 18},${head.y - 26} Z`} fill="#fbfbff" sw={3} />
      <Blob cx={head.x - 12} cy={head.y - 36} rx={11} ry={10} fill="#fbfbff" sw={3} />
      <Blob cx={head.x + 10} cy={head.y - 38} rx={12} ry={10} fill="#fbfbff" sw={3} />
      <Blob cx={head.x - 1} cy={head.y - 44} rx={12} ry={10} fill="#fbfbff" sw={3} />
      {/* the wooden spoon of mystery sauce */}
      <Tube pts={[[head.x + 12, head.y + 14], [124, 92], [150, 100]]} w={4} fill={LW.wood} />
      <Blob cx={156} cy={102} rx={10} ry={6} fill={LW.wood} sw={3} rot={20} />
      <Blob cx={156} cy={101} rx={6} ry={3} fill={LW.sauce} sw={0} rot={20} />
      <Drop x={160} y={114} s={0.4} fill={LW.sauce} />
      <Eye x={head.x - 10} y={head.y + 2} r={9} kind="googly" look={[0.7, 0.4]} />
      <Eye x={head.x + 9} y={head.y} r={8.5} kind="googly" look={[0.7, 0.4]} />
      <Mouth x={head.x + 6} y={head.y + 15} w={12} kind="grin" />
      <Blush x={head.x - 16} y={head.y + 14} r={4.5} />
      {!bare && (
        <>
          <Txt x={160} y={66} size={11} rot={8} fill="#2f8a4a">chef's kiss</Txt>
          <Sparkle x={186} y={40} s={0.5} fill="#ffe9a8" />
          <Leaf x={20} y={70} s={0.9} rot={-30} fill={LW.weed} />
        </>
      )}
    </>
  );
};

// ───────────────────────────── 313 WIND-UP RACER · gust · sanderling2

const SN = { white: '#f6f6fa', grey: '#c7ccd8', dark: '#2f2c3a', key: '#ffd34d', goggle: '#8fe8ff', sky: '#e8f4ff' };

const sanderling2: Recipe = ({ bare }) => (
  <>
    {/* the little tornado it leaves behind */}
    <Ink d="M4,40 Q30,30 58,40 Q48,70 46,96 Q40,130 34,160 Q30,176 28,188 L22,188 Q18,150 12,110 Q8,70 4,40 Z" fill={SN.sky} sw={3} />
    {[[8, 48, 54], [12, 76, 46], [16, 106, 40], [20, 136, 34], [24, 164, 30]].map(([x, y, w], i) => (
      <Line key={i} pts={[[x, y], [x + w * 0.5, y + 6], [x + w * 0.9, y - 2]]} sw={2.4} jitter={0.3} />
    ))}
    {!bare && <Ground x={116} y={190} w={110} />}
    {/* speed lines */}
    {[[50, 92, 26], [44, 112, 30], [52, 132, 22]].map(([x, y, w], i) => (
      <Line key={i} pts={[[x, y], [x + w, y]]} sw={3} jitter={0.4} />
    ))}
    {/* the key, spinning like a propeller */}
    <DashRing cx={92} cy={50} rx={34} ry={9} sw={2.2} />
    <Line pts={[[96, 92], [92, 58]]} sw={4.5} />
    <Blob cx={74} cy={50} rx={15} ry={7} fill={SN.key} sw={3.2} />
    <Blob cx={110} cy={50} rx={15} ry={7} fill={SN.key} sw={3.2} />
    <Dot cx={92} cy={52} r={4} fill={SN.key} ring={2} />
    <Line pts={[[58, 40], [64, 36]]} sw={2.4} opacity={0.6} />
    <Line pts={[[126, 62], [120, 66]]} sw={2.4} opacity={0.6} />
    {/* wheel-blur legs */}
    {[84, 130].map((cx) => (
      <g key={cx}>
        <DashRing cx={cx} cy={160} rx={20} ry={20} sw={2.2} />
        {[-50, 0, 50, 110].map((a, i) => {
          const r = (a * Math.PI) / 180;
          return <Line key={i} pts={[[cx, 140], [cx + Math.sin(r) * 18, 140 + Math.cos(r) * 18 + 6]]} sw={3.4} jitter={0} opacity={i === 1 ? 1 : 0.45} />;
        })}
      </g>
    ))}
    <g transform="rotate(-4 110 110)">
      {/* tail */}
      <Shape pts={[[60, 104], [24, 94], [30, 112], [60, 120]]} fill={SN.grey} />
      {/* low streamlined body */}
      <Blob cx={108} cy={114} rx={54} ry={26} fill={SN.white} sketch />
      <Wing cx={96} cy={108} rx={36} ry={11} rot={-4} fill={SN.grey} feathers={3} />
      {/* racing number */}
      <Dot cx={118} cy={126} r={10} fill="#fffaf0" ring={2.6} />
      <Txt x={118} y={131} size={13} fill="#d7263d">1</Txt>
      {/* head out front, in goggles */}
      <Blob cx={160} cy={100} rx={23} ry={20} fill="#eef0f6" sketch />
      <Poly pts={[[178, 100], [200, 108], [178, 110]]} fill={SN.dark} sw={3} />
      <Line pts={[[140, 92], [176, 88]]} sw={3.4} color="#ff6b5a" jitter={0} />
      <Blob cx={164} cy={94} rx={11} ry={10} fill={SN.goggle} sw={3} />
      <Blob cx={148} cy={96} rx={9} ry={8.5} fill={SN.goggle} sw={3} />
      <Eye x={164} y={94} r={7.5} kind="wide" look={[0.8, 0]} brow={-3} />
      <Eye x={148} y={96} r={6} kind="wide" look={[0.8, 0]} />
      <Mouth x={176} y={116} w={8} kind="grin" />
      <Blush x={156} y={114} r={5} />
    </g>
    {/* sand kicked up */}
    <Dot cx={58} cy={176} r={2.6} fill="#f2dcaa" ring={1.6} />
    <Dot cx={46} cy={168} r={2} fill="#f2dcaa" ring={1.4} />
    {!bare && (
      <>
        <Swirl x={168} y={36} s={0.6} rot={-20} />
        <Gust x={150} y={160} w={34} />
      </>
    )}
  </>
);

// ───────────────────────────── 314 BRENT STORM · gust · brentgoose2

const BG = { body: '#7d726b', belly: '#aa9e94', black: '#2f2c3a', scarf: '#a6f0d2', wing: '#6c625b', back: '#574f4a', cloud: '#8a8ca3', cloud2: '#6d6f86' };

const brentgoose2: Recipe = ({ bare }) => (
  <>
    {/* rain off the back of the gale */}
    {!bare &&
      [[30, 30], [60, 18], [176, 120], [20, 120], [186, 160]].map(([x, y], i) => (
        <Line key={i} pts={[[x, y], [x - 6, y + 14]]} sw={2.4} jitter={0.2} opacity={0.6} />
      ))}
    {/* the storm cloud it rides in on */}
    <Ink d="M8,186 Q-2,164 18,156 Q20,138 42,142 Q54,124 76,136 Q92,124 110,136 Q130,124 146,138 Q168,132 174,150 Q198,152 194,174 Q200,192 176,194 L24,196 Q4,196 8,186 Z" fill={BG.cloud} sw={3.6} />
    <Line pts={[[30, 176], [70, 180], [110, 176]]} sw={2.4} opacity={0.4} />
    <Bolt x={150} y={180} s={0.7} rot={14} />
    {/* back wing raised high */}
    <Poly pts={[[96, 108], [72, 62], [42, 30], [12, 20], [24, 36], [6, 42], [26, 52], [10, 62], [32, 70], [18, 82], [46, 88], [70, 112]]} fill={BG.back} sw={4} />
    {/* white tail */}
    <Shape pts={[[56, 120], [26, 108], [24, 134], [56, 140]]} fill="#fbfbff" />
    {/* body */}
    <Blob cx={100} cy={120} rx={46} ry={27} fill={BG.body} sketch />
    <Blob cx={104} cy={134} rx={32} ry={11} fill={BG.belly} sw={0} />
    {/* tucked legs and the luggage tag */}
    <Line pts={[[92, 144], [80, 152]]} sw={4.5} />
    <Line pts={[[106, 145], [96, 154]]} sw={4.5} />
    <Poly pts={[[98, 154], [114, 158], [112, 168], [96, 164]]} fill="#fff35c" sw={2.4} />
    <Line pts={[[100, 160], [108, 162]]} sw={1.4} jitter={0} />
    {/* front wing, storm-swept */}
    <Poly pts={[[104, 106], [128, 62], [156, 32], [188, 20], [176, 36], [194, 42], [174, 52], [190, 62], [168, 68], [180, 82], [150, 86], [130, 112]]} fill={BG.wing} sw={4} />
    {[[140, 58, 156, 74], [128, 74, 146, 88], [158, 44, 172, 58]].map(([a, b, c, d], i) => (
      <Line key={i} pts={[[a, b], [c, d]]} sw={2} color="#d9d2cc" jitter={0.3} />
    ))}
    {/* scarf whipping back */}
    <Ink d="M140,112 Q110,100 80,104 Q56,94 30,100 Q16,94 6,98 L8,108 Q24,104 34,110 Q58,104 80,114 Q110,112 140,122 Z" fill={BG.scarf} sw={3} />
    <Line pts={[[50, 102], [52, 110]]} sw={2} color="#5cc79a" jitter={0} />
    <Line pts={[[96, 106], [98, 114]]} sw={2} color="#5cc79a" jitter={0} />
    {/* neck and head charging forward */}
    <Tube pts={[[132, 118], [150, 112], [160, 106]]} w={18} fill={BG.black} />
    <Line pts={[[146, 104], [150, 112], [146, 120]]} sw={3} color="#fbfbff" jitter={0} />
    <Blob cx={168} cy={100} rx={21} ry={18} fill={BG.black} sketch />
    <Poly pts={[[184, 96], [200, 104], [184, 110]]} fill={BG.black} sw={3.6} />
    <Eye x={164} y={96} r={8.5} kind="angry" look={[0.6, 0]} brow={-3} />
    <Eye x={180} y={95} r={6.5} kind="angry" look={[0.6, 0]} brow={3} />
    <Blob cx={162} cy={112} rx={5} ry={3} fill="#ff8fb1" sw={0} />
    {!bare && (
      <>
        <Swirl x={30} y={150} s={0.5} rot={180} />
        <Gust x={110} y={18} w={28} />
      </>
    )}
  </>
);

// ───────────────────────────── 315 SUN LOUNGER · blaze · sandlizard2

const SL = { green: '#9be38f', back: '#c29a6a', spot: '#5a4632', belly: '#e9f7c8', glass: '#bfeff0', glass2: '#8fd8e0' };

const sandlizard2: Recipe = ({ bare }) => (
  <>
    {!bare && (
      <>
        {/* a blazing sun and a smoking dune */}
        <Blob cx={30} cy={34} rx={18} ry={18} fill="#ffcf5a" sw={3.4} />
        <Ticks x={30} y={34} r={26} n={6} from={-180} to={130} len={6} />
        <Ink d="M100,150 Q140,106 204,110 L204,150 Z" fill="#f2dcaa" sw={3} />
        <Line pts={[[150, 104], [144, 92], [152, 82], [146, 70]]} sw={2.6} opacity={0.6} />
        <Line pts={[[176, 104], [182, 92], [176, 82], [182, 70]]} sw={2.6} opacity={0.6} />
        <Ground x={100} y={192} w={180} />
      </>
    )}
    {/* the melted-glass sun lounger, dripping */}
    <Line pts={[[30, 162], [24, 190]]} sw={4} />
    <Line pts={[[120, 162], [128, 190]]} sw={4} />
    <Line pts={[[156, 150], [164, 190]]} sw={4} />
    <Ink d="M14,148 Q70,154 140,150 L174,90 Q186,86 190,96 L160,166 Q90,172 18,166 Q6,158 14,148 Z" fill={SL.glass} sw={3.6} />
    <Line pts={[[24, 154], [100, 158]]} sw={2.4} color="#ffffff" jitter={0} />
    <Line pts={[[176, 98], [158, 140]]} sw={2.4} color="#ffffff" jitter={0} />
    <Drop x={48} y={176} s={0.45} fill={SL.glass2} />
    <Drop x={96} y={178} s={0.5} fill={SL.glass2} />
    <Drop x={150} y={174} s={0.4} fill={SL.glass2} />
    {/* tail draped off the end, tip ablaze */}
    <Tube pts={[[48, 144], [24, 140], [10, 124], [16, 104], [30, 102]]} w={13} fill={SL.back} />
    <Flame x={32} y={98} s={0.7} rot={40} />
    {/* crossed legs */}
    <Stub x={44} y={130} w={11} h={22} rot={-70} fill={SL.green} />
    <Stub x={50} y={140} w={11} h={22} rot={-100} fill={SL.green} />
    {/* reclining body with a flaming crest */}
    {[[70, 118, -20], [90, 112, -10], [110, 106, 0], [128, 100, 10]].map(([x, y, r], i) => (
      <Flame key={i} x={x} y={y} s={0.6} rot={r} />
    ))}
    <Blob cx={100} cy={132} rx={56} ry={20} rot={-10} fill={SL.green} sketch />
    <Ink d="M52,134 Q96,100 148,114 Q100,116 52,134 Z" fill={SL.back} sw={3} />
    {[[72, 124], [92, 116], [112, 112], [130, 112]].map(([x, y], i) => (
      <g key={i}>
        <Dot cx={x} cy={y} r={3.6} fill={SL.spot} ring={1.4} />
        <Dot cx={x} cy={y} r={1.3} fill="#fffaf0" />
      </g>
    ))}
    <Blob cx={104} cy={144} rx={36} ry={6} rot={-10} fill={SL.belly} sw={0} />
    {/* drink in hand */}
    <Stub x={128} y={128} w={11} h={22} rot={-150} fill={SL.green} />
    <Poly pts={[[118, 92], [138, 92], [134, 114], [122, 114]]} fill="#ffa64d" sw={3} />
    <Line pts={[[134, 94], [142, 76]]} sw={2.4} jitter={0} />
    <Ink d="M120,86 Q128,72 140,82 Z" fill="#ff6b8a" sw={2.4} />
    <Line pts={[[128, 82], [126, 94]]} sw={1.8} jitter={0} />
    {/* head back against the lounger, shades ON */}
    <Blob cx={160} cy={92} rx={28} ry={21} rot={-20} fill={SL.green} sketch />
    <Line pts={[[138, 84], [182, 72]]} sw={3} jitter={0} />
    <Ink d={blob(152, 84, 10, 7, { rot: -15 })} fill="#2f2c3a" sw={2.6} />
    <Ink d={blob(174, 78, 10, 7, { rot: -15 })} fill="#2f2c3a" sw={2.6} />
    <Line pts={[[148, 81], [152, 79]]} sw={1.8} color="#fff" jitter={0} />
    <Line pts={[[170, 75], [174, 73]]} sw={1.8} color="#fff" jitter={0} />
    <Line pts={[[156, 106], [170, 106], [184, 94]]} sw={3.4} />
    <Blush x={150} y={102} r={5} />
    {!bare && <Flame x={186} y={40} s={0.5} rot={14} />}
  </>
);

// ───────────────────────────── 316 DUCK ROYALTY · splash · shelduck2

const SD = { white: '#fbfbff', band: '#d0773f', head: '#2f6a52', bill: '#ff4f5e', dark: '#2f2c3a', water: '#8fd3ff', gold: '#ffd34d', shades: '#ff8ad8', coat: '#ffe066' };

const shelduck2: Recipe = ({ bare }) => (
  <>
    {!bare && <Ink d={blob(100, 186, 92, 9)} fill="#bfe4ff" sw={2.8} />}
    {/* the royal conker cape with ermine trim */}
    <Ink d="M112,96 Q66,110 40,180 L178,180 Q160,110 124,96 Z" fill={SD.band} sw={3.8} />
    <Ink d="M40,180 Q108,192 178,180 L176,170 Q108,182 44,170 Z" fill={SD.white} sw={3} />
    {[60, 88, 116, 144, 168].map((x) => (
      <Dot key={x} cx={x} cy={178} r={1.8} />
    ))}
    <BirdLeg x={92} y={164} len={16} fill="#ff9fb5" toe={7} lean={-2} />
    <BirdLeg x={116} y={164} len={16} fill="#ff9fb5" toe={7} lean={2} />
    {/* chest OUT */}
    <Blob cx={106} cy={134} rx={40} ry={36} fill={SD.white} sketch />
    <Ink d="M74,112 Q106,134 140,120 L142,134 Q106,148 72,126 Z" fill={SD.band} sw={3.2} />
    <Shape pts={[[70, 140], [92, 132], [102, 150], [76, 160]]} fill={SD.dark} />
    <Line pts={[[78, 148], [92, 142]]} sw={2.6} color="#3f9c7a" jitter={0} />
    {/* wing holding the signing pen */}
    <Shape pts={[[132, 130], [156, 138], [160, 150], [138, 154]]} fill={SD.white} />
    <Line pts={[[156, 152], [176, 128]]} sw={3} jitter={0} />
    <Ink d="M176,128 Q186,112 192,110 Q188,124 178,132 Z" fill="#fffaf0" sw={2.4} />
    {/* neck and head, chin up */}
    <Tube pts={[[110, 104], [114, 90]]} w={20} fill={SD.head} />
    <Blob cx={114} cy={68} rx={26} ry={24} fill={SD.head} sketch />
    <Line pts={[[96, 58], [104, 52]]} sw={2.6} color="#7fd6b0" jitter={0} />
    {/* crown */}
    <Poly pts={[[96, 50], [98, 28], [108, 42], [114, 22], [120, 42], [130, 28], [132, 50]]} fill={SD.gold} sw={3} />
    <Dot cx={114} cy={44} r={3} fill="#ff6b8a" ring={1.6} />
    <Dot cx={102} cy={46} r={2.2} fill="#8fe8ff" ring={1.4} />
    <Dot cx={126} cy={46} r={2.2} fill="#8fe8ff" ring={1.4} />
    {/* bill */}
    <Shape pts={[[134, 72], [164, 74], [168, 84], [136, 88]]} fill={SD.bill} tension={0.6} />
    <Blob cx={138} cy={66} rx={7} ry={6} fill={SD.bill} sw={3} />
    <Line pts={[[140, 82], [162, 80]]} sw={1.8} jitter={0} />
    {/* pop-star shades, ON */}
    <Blob cx={106} cy={70} rx={11} ry={8} fill={SD.shades} sw={3} />
    <Blob cx={128} cy={68} rx={10} ry={8} fill={SD.shades} sw={3} />
    <Line pts={[[117, 69], [118, 69]]} sw={3} jitter={0} />
    <Line pts={[[100, 67], [104, 64]]} sw={1.8} color="#fff" jitter={0} />
    <Line pts={[[122, 65], [126, 62]]} sw={1.8} color="#fff" jitter={0} />
    <Blush x={104} y={86} r={5} />
    {/* entourage: duckling in a mac with an umbrella */}
    <Line pts={[[24, 132], [30, 92]]} sw={2.6} jitter={0} />
    <Ink d="M6,96 Q30,70 54,92 Q48,88 42,94 Q36,88 30,94 Q24,88 18,94 Q12,88 6,96 Z" fill="#ff8fb1" sw={3} />
    <Blob cx={28} cy={158} rx={15} ry={14} fill={SD.coat} sw={3} />
    <Blob cx={28} cy={134} rx={11} ry={10} fill="#fff3d6" sw={3} />
    <Blob cx={26} cy={126} rx={8} ry={4} fill={SD.band} sw={0} />
    <Poly pts={[[38, 134], [46, 137], [38, 140]]} fill={SD.bill} sw={2} />
    <Dot cx={32} cy={132} r={1.8} />
    {/* and one holding out its autograph book */}
    <Blob cx={172} cy={170} rx={13} ry={12} fill="#fff3d6" sw={3} />
    <Blob cx={172} cy={150} rx={10} ry={9} fill="#fff3d6" sw={3} />
    <Blob cx={174} cy={143} rx={7} ry={3.5} fill={SD.band} sw={0} />
    <Poly pts={[[162, 150], [156, 153], [162, 155]]} fill={SD.bill} sw={2} />
    <Dot cx={168} cy={148} r={1.8} />
    <Poly pts={[[150, 158], [168, 156], [170, 170], [152, 172]]} fill="#fffaf0" sw={2.4} />
    <Line pts={[[154, 166], [158, 162], [162, 166], [166, 162]]} sw={1.6} jitter={0} />
    {!bare && (
      <>
        <Drop x={64} y={40} s={0.5} rot={-20} />
        <Drop x={168} y={40} s={0.5} rot={20} />
        <Sparkle x={150} y={22} s={0.55} />
        <Sparkle x={70} y={24} s={0.4} />
      </>
    )}
  </>
);

export const FY_T_RECIPES: Record<string, Recipe> = {
  redshank2, littleegret2, porpoise2, thornbackray2, weever2, razorclam2,
  whelk2, lugworm2, sanderling2, brentgoose2, sandlizard2, shelduck2,
};
export const FY_T_SCENES: Record<string, Scene> = {};
