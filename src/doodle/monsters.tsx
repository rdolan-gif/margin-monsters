// Monster recipes. Each one is hand-placed from the parts library so it has its own personality:
// pose, quirks, palette and an element add-on. Page is 200×200 with the feet around y=186.
import type { ReactNode } from 'react';
import {
  Blob, BirdLeg, Blush, Bolt, Drop, Eye, Flame, Ground, Icicle, Ink, Leaf, Line, Mouth, Pebble, Poly, Scribble, Shape, Snowflake, Sparkle, Stub, Swirl, Ticks, Wing, Wisp, blob, usePen,
} from './parts';

export type Recipe = (p: { bare?: boolean }) => ReactNode;

// ───────────────────────────── 001 JACKDAW (the flagship)

/** A plain un-outlined tone patch (goes through the pen, so the red pen pales it). */
function Belly(p: { cx: number; cy: number; rx: number; ry: number; fill: string }) {
  const pen = usePen();
  return <ellipse cx={p.cx} cy={p.cy} rx={p.rx} ry={p.ry} fill={pen.fill(p.fill)} />;
}

const JD = { body: '#4a4759', wing: '#3d3a4c', nape: '#b9bdcc', beak: '#3a3746', leg: '#35323f' };

export interface JackdawPose {
  /** What's tucked under the front wing. */
  hold?: 'tray' | 'stars' | 'none';
  /** Wings cocked on the hips, or flung up in a ta-da. */
  wings?: 'hip' | 'up';
  /** What's clamped in the beak. */
  beak?: 'chip' | 'key' | 'pen' | 'none';
  /** Smug side-eye, or wide-eyed glee. */
  eyes?: 'shifty' | 'glee';
  keyring?: boolean;
  /** Ground shadow, wisps and sparkles (off when a scene supplies its own). */
  extras?: boolean;
}

/** Snatchdaw, poseable. Same bird on every card: grey nape, black cap, pale eyes, stubby beak. */
export function Jackdaw({ hold = 'tray', wings = 'hip', beak = 'chip', eyes = 'shifty', keyring = true, extras = true }: JackdawPose) {
  return (
    <>
      {extras && <Ground x={98} y={189} w={84} />}
      {/* tail */}
      <Shape pts={[[62, 138], [30, 166], [38, 176], [52, 172], [72, 156]]} fill={JD.wing} />
      <Line pts={[[40, 168], [58, 152]]} sw={1.8} color="#8d8aa3" jitter={0} />
      {keyring && wings === 'hip' && (
        <g>
          <Line pts={[[54, 146], [50, 156]]} sw={2.4} />
          <circle cx={49} cy={160} r={5.5} fill="none" stroke="#1d1a2b" strokeWidth={2.6} />
          <g transform="rotate(18 46 166)">
            <Ink d="M42,164 h8 v14 h-3 v-3 h-2 v3 h-3 Z" fill="#ffd34d" sw={2.2} offset={false} />
            <circle cx={46} cy={163} r={4.6} fill="#ffd34d" stroke="#1d1a2b" strokeWidth={2.2} />
            <circle cx={46} cy={163} r={1.5} fill="#1d1a2b" />
          </g>
          <g transform="rotate(-24 54 166)">
            <Ink d="M51,165 h6 v12 h-2.5 v-2.5 h-1.5 v2.5 h-2 Z" fill="#dfe3ee" sw={2.2} offset={false} />
            <circle cx={54} cy={164} r={4} fill="#dfe3ee" stroke="#1d1a2b" strokeWidth={2.2} />
          </g>
        </g>
      )}
      {wings === 'hip' ? (
        <Wing cx={60} cy={120} rx={13} ry={27} rot={14} fill={JD.wing} feathers={2} featherColor="#8d8aa3" />
      ) : (
        <Wing cx={46} cy={94} rx={12} ry={30} rot={58} fill={JD.wing} feathers={3} featherColor="#8d8aa3" />
      )}
      {/* legs */}
      <BirdLeg x={84} y={164} len={17} fill={JD.leg} toe={7} lean={-2} />
      <BirdLeg x={110} y={164} len={17} fill={JD.leg} toe={7} lean={2} />
      {/* body */}
      <Blob cx={97} cy={124} rx={43} ry={46} fill={JD.body} sketch pinch={0.25} />
      <Belly cx={102} cy={136} rx={24} ry={26} fill="#5a576c" />
      <Scribble x={90} y={128} w={24} h={9} n={6} color="#9d9ab4" opacity={0.6} />
      <Scribble x={74} y={100} w={14} h={7} n={4} color="#9d9ab4" opacity={0.45} rot={30} />
      {hold === 'tray' && (
        <>
          {/* a whole tray of stolen chips, tucked under the wing */}
          <g transform="rotate(-10 156 140)">
            {[[140, 118, -12], [148, 114, -4], [156, 116, 6], [163, 118, 14], [152, 120, 0]].map(([x, y, r], i) => (
              <g key={i} transform={`rotate(${r} ${x} ${y})`}>
                <Ink d={`M${x - 3.5},${y - 14} h7 v22 h-7 Z`} fill="#ffd66b" sw={2.6} offset={false} />
              </g>
            ))}
            <Shape pts={[[132, 126], [176, 124], [170, 158], [138, 160]]} fill="#fffaf0" tension={0.3} />
            <Line pts={[[142, 128], [146, 158]]} sw={3.4} color="#ff6b6b" jitter={0} />
            <Line pts={[[154, 127], [155, 159]]} sw={3.4} color="#ff6b6b" jitter={0} />
            <Line pts={[[166, 126], [163, 158]]} sw={3.4} color="#ff6b6b" jitter={0} />
          </g>
          {extras && (
            <>
              <Line pts={[[168, 100], [164, 92], [169, 85], [165, 78]]} sw={2} jitter={0.4} opacity={0.5} />
              <Line pts={[[178, 104], [175, 97], [179, 91]]} sw={1.8} jitter={0.4} opacity={0.45} />
            </>
          )}
        </>
      )}
      {hold === 'stars' && (
        <g transform="rotate(-12 154 140)">
          {/* the teacher's sheet of gold star stickers */}
          <Shape pts={[[132, 118], [176, 116], [178, 162], [134, 164]]} fill="#fffaf0" tension={0.2} />
          {[[144, 128], [160, 127], [145, 144], [161, 143], [146, 157]].map(([x, y], i) => (
            <Sparkle key={i} x={x} y={y} s={0.55} fill="#ffd34d" />
          ))}
          <Line pts={[[156, 152], [170, 158]]} sw={1.6} jitter={0.4} opacity={0.5} />
        </g>
      )}
      {wings === 'hip' ? (
        <Wing cx={130} cy={126} rx={12} ry={25} rot={-36} fill={JD.wing} feathers={2} featherColor="#8d8aa3" />
      ) : (
        <Wing cx={150} cy={100} rx={12} ry={30} rot={-58} fill={JD.wing} feathers={3} featherColor="#8d8aa3" />
      )}
      {/* head: silver-grey nape, black cap and face */}
      <Blob cx={102} cy={64} rx={37} ry={34} fill={JD.nape} sketch />
      <Scribble x={74} y={66} w={14} h={8} n={4} color="#7f8496" opacity={0.5} rot={60} />
      <Shape
        pts={[[86, 40], [104, 30], [124, 34], [138, 48], [141, 66], [136, 84], [122, 95], [110, 94], [112, 80], [108, 64], [98, 52], [84, 48]]}
        fill={JD.body}
        sw={4.2}
      />
      {eyes === 'shifty' ? (
        <>
          {/* silver brows: the cheeky one is up */}
          <Line pts={[[100, 43], [109, 39], [118, 42]]} sw={3} color={JD.nape} jitter={0.3} />
          <Line pts={[[126, 44], [133, 41], [138, 45]]} sw={2.6} color={JD.nape} jitter={0.3} />
          {/* those famous pale eyes, side-eyeing your chips */}
          <Eye x={110} y={58} r={12.5} kind="shifty" pale look={[0.75, 0.2]} lid={JD.body} />
          <Eye x={132} y={57} r={8} kind="shifty" pale look={[0.75, 0.2]} lid={JD.body} />
        </>
      ) : (
        <>
          {/* both brows up: it's found something SHINY */}
          <Line pts={[[98, 40], [108, 33], [119, 37]]} sw={3} color={JD.nape} jitter={0.3} />
          <Line pts={[[125, 38], [133, 33], [140, 39]]} sw={2.6} color={JD.nape} jitter={0.3} />
          <Eye x={110} y={56} r={13} kind="wide" pale look={[0.3, -0.35]} />
          <Eye x={132} y={55} r={8.5} kind="wide" pale look={[0.3, -0.35]} />
          <Sparkle x={118} y={50} s={0.28} fill="#fff" />
        </>
      )}
      <Blush x={88} y={78} r={6.5} />
      {/* beak */}
      <Poly pts={[[134, 66], [160, 73], [135, 81]]} fill={JD.beak} sw={4} />
      <Line pts={[[138, 72], [152, 73]]} sw={1.6} color="#8d8aa3" jitter={0} />
      {beak === 'chip' && (
        <g transform="rotate(-8 162 74)">
          <Ink d="M146,66 L176,66 Q178,72 176,78 L146,80 Z" fill="#ffd66b" sw={3.4} />
          <path d="M176,66 q-4,2 -2,5 q3,2 0,5" fill="#fdf8e8" stroke="#1d1a2b" strokeWidth={2.4} />
          <Line pts={[[152, 71], [166, 70]]} sw={1.6} color="#e0a83c" jitter={0} />
        </g>
      )}
      {beak === 'key' && (
        <g transform="rotate(-14 162 74)">
          <Ink d="M150,70 h26 v4 h-3 v5 h-3 v-5 h-3 v4 h-3 v-4 h-14 Z" fill="#ffd34d" sw={2.6} offset={false} />
          <circle cx={183} cy={72} r={7.5} fill="#ffd34d" stroke="#1d1a2b" strokeWidth={2.8} />
          <circle cx={183} cy={72} r={2.6} fill="#1d1a2b" />
          <Sparkle x={190} y={60} s={0.45} fill="#fff" />
        </g>
      )}
      {beak === 'pen' && (
        <g transform="rotate(-18 160 74)">
          {/* the teacher's own red biro */}
          <Ink d="M146,69 L192,69 L192,77 L146,77 Z" fill="#ff5a5a" sw={2.8} />
          <Ink d="M192,69 L202,73 L192,77 Z" fill="#fffaf0" sw={2.4} offset={false} />
          <Ink d="M156,66 L170,66 L170,69 L156,69 Z" fill="#ff5a5a" sw={2} offset={false} />
        </g>
      )}
      <Line pts={[[129, 84], [134, 86], [139, 83]]} sw={2.4} color={JD.nape} jitter={0.2} />
      {extras && (
        <>
          {/* spooky little accomplices */}
          <Wisp x={36} y={64} s={0.95} rot={-12} />
          <Wisp x={174} y={136} s={0.7} rot={14} />
          <Sparkle x={63} y={176} s={0.55} />
          <Sparkle x={26} y={36} s={0.45} fill="#e3d6ff" />
        </>
      )}
    </>
  );
}

const jackdaw: Recipe = () => <Jackdaw />;

// ───────────────────────────── Cornwall

const chough: Recipe = () => (
  <>
    <Ground x={100} y={188} w={70} />
    <Shape pts={[[70, 140], [44, 168], [56, 174], [78, 156]]} fill="#2f2c3a" />
    <BirdLeg x={88} y={166} len={16} fill="#ff4f3a" />
    <BirdLeg x={110} y={166} len={16} fill="#ff4f3a" />
    <Blob cx={100} cy={128} rx={38} ry={42} fill="#3b3848" sketch pinch={0.2} />
    <Scribble x={88} y={124} w={22} h={9} color="#8d8aa3" opacity={0.6} />
    <Wing cx={76} cy={124} rx={12} ry={24} rot={20} fill="#2f2c3a" feathers={2} featherColor="#8d8aa3" />
    <Blob cx={104} cy={72} rx={30} ry={28} fill="#3b3848" sketch />
    {/* long curved red-hot beak */}
    <Shape pts={[[128, 70], [150, 74], [170, 88], [176, 102], [168, 96], [150, 84], [128, 82]]} fill="#ff5a3c" tension={0.7} />
    <Line pts={[[150, 78], [168, 94]]} sw={1.6} color="#ffd1a8" jitter={0} />
    <Flame x={178} y={92} s={0.7} rot={30} />
    <Eye x={110} y={66} r={11} kind="googly" look={[0.6, 0.2]} />
    <Eye x={128} y={62} r={7} kind="googly" look={[0.6, 0.2]} />
    <Line pts={[[98, 50], [116, 54]]} sw={3} color="#c9c6d6" />
    <Blush x={98} y={84} />
    <Ticks x={176} y={96} r={14} n={3} from={-60} to={40} />
    <Flame x={100} y={40} s={0.75} rot={-6} />
  </>
);

const puffin: Recipe = ({ bare }) => (
  <>
    {!bare && <Ground x={100} y={188} w={70} />}
    <Stub x={86} y={166} w={12} h={10} fill="#ff8a3d" foot="#ff8a3d" />
    <Stub x={114} y={166} w={12} h={10} fill="#ff8a3d" foot="#ff8a3d" />
    <Blob cx={100} cy={126} rx={44} ry={46} fill="#3b3848" sketch pinch={0.15} />
    <Blob cx={102} cy={136} rx={30} ry={33} fill="#fffaf0" />
    <Wing cx={58} cy={126} rx={11} ry={24} rot={30} fill="#2f2c3a" feathers={2} featherColor="#8d8aa3" />
    <Wing cx={146} cy={126} rx={11} ry={24} rot={-30} fill="#2f2c3a" feathers={2} featherColor="#8d8aa3" />
    {/* white face disc with puffed cheeks */}
    <Blob cx={100} cy={76} rx={34} ry={30} fill="#3b3848" sketch />
    <Blob cx={100} cy={80} rx={28} ry={22} fill="#f4f1ea" />
    <Blob cx={78} cy={86} rx={12} ry={11} fill="#f4f1ea" />
    <Blob cx={122} cy={86} rx={12} ry={11} fill="#f4f1ea" />
    <Eye x={88} y={74} r={8.5} kind="googly" look={[0.3, -0.2]} />
    <Eye x={112} y={74} r={8.5} kind="googly" look={[-0.3, -0.2]} />
    <Line pts={[[82, 64], [88, 62], [94, 66]]} sw={2.6} />
    <Line pts={[[106, 66], [112, 62], [118, 64]]} sw={2.6} />
    {/* stripy parrot beak, blowing */}
    <Shape pts={[[92, 84], [110, 84], [114, 96], [100, 104], [88, 96]]} fill="#ff8a3d" tension={0.6} />
    <Line pts={[[92, 92], [110, 92]]} sw={2.2} color="#fff3b0" jitter={0} />
    <Line pts={[[94, 86], [108, 86]]} sw={2.4} color="#5e6b8a" jitter={0} />
    <Blush x={78} y={90} r={5} />
    <Blush x={122} y={90} r={5} />
    {/* the huff */}
    <Swirl x={128} y={108} s={0.9} rot={-10} />
    <Line pts={[[118, 100], [150, 100], [176, 96]]} sw={3} />
    <Line pts={[[118, 108], [146, 114], [172, 116]]} sw={2.6} />
    <Line pts={[[122, 94], [150, 86], [168, 78]]} sw={2.4} opacity={0.7} />
  </>
);

const seal: Recipe = () => (
  <>
    <Ground x={100} y={186} w={110} />
    {/* tail flippers */}
    <Shape pts={[[48, 170], [22, 158], [28, 178], [46, 182]]} fill="#a5aec0" />
    <Ink d={blob(100, 148, 62, 36, { rot: -8, wob: 0.04 })} fill="#b9c2d4" sketch />
    <ellipse cx={106} cy={160} rx={40} ry={18} fill="#d6dce8" />
    {[[70, 140], [92, 132], [128, 142], [78, 158], [140, 158]].map(([x, y], i) => (
      <circle key={i} cx={x} cy={y} r={3} fill="#6f7891" opacity={0.6} />
    ))}
    <Blob cx={132} cy={104} rx={34} ry={30} fill="#b9c2d4" sketch />
    <Blob cx={140} cy={116} rx={16} ry={11} fill="#e3e8f2" />
    <Eye x={124} y={96} r={11} kind="googly" look={[0.2, 0.1]} />
    <Eye x={150} y={96} r={11} kind="googly" look={[0.2, 0.1]} />
    <ellipse cx={140} cy={112} rx={5} ry={3.5} fill="#1d1a2b" />
    <Mouth x={140} y={120} w={14} kind="grin" />
    {[[-1, 0], [-1, 6], [1, 0], [1, 6]].map(([s, dy], i) => (
      <Line key={i} pts={[[140 + s * 10, 115 + dy], [140 + s * 26, 112 + dy * 1.4]]} sw={1.6} jitter={0.3} />
    ))}
    <Blush x={118} y={112} />
    <Blush x={162} y={112} />
    {/* the flipper "thumbs up" */}
    <Shape pts={[[76, 136], [64, 108], [58, 92], [66, 88], [72, 104], [84, 120], [92, 136]]} fill="#a5aec0" />
    <Icicle x={60} y={86} len={-14} w={6} />
    <Icicle x={110} y={128} len={12} />
    <Icicle x={152} y={126} len={10} w={5} />
    <Snowflake x={40} y={60} s={1.1} />
    <Snowflake x={176} y={52} s={0.8} />
    <Sparkle x={52} y={78} s={0.5} fill="#d3f1ff" />
  </>
);

const shark: Recipe = ({ bare }) => (
  <>
    {!bare && <Ink d="M0,170 Q20,160 40,170 T80,170 T120,170 T160,170 T200,170 L200,200 L0,200Z" fill="#8fd3ff" sw={3.6} />}
    {/* tail */}
    <Shape pts={[[36, 128], [8, 100], [14, 130], [6, 160], [40, 140]]} fill="#8d95ad" />
    {/* massive body */}
    <Ink d={blob(98, 128, 70, 44, { wob: 0.03 })} fill="#a6aec4" sketch />
    <Shape pts={[[82, 88], [96, 52], [110, 88]]} fill="#8d95ad" tension={0.4} />
    <ellipse cx={100} cy={150} rx={52} ry={18} fill="#c9cfdd" />
    {/* gills */}
    {[0, 1, 2, 3].map((i) => (
      <Line key={i} pts={[[118 - i * 8, 106], [114 - i * 8, 128], [118 - i * 8, 146]]} sw={2.4} jitter={0.4} />
    ))}
    {/* the GOB */}
    <Ink d="M138,104 Q188,102 192,128 Q186,160 140,156 Q150,130 138,104Z" fill="#5b2236" sw={4.4} />
    <Ink d="M146,116 Q176,118 180,132 Q170,146 150,146 Q156,130 146,116Z" fill="#ff8aa8" sw={2.6} offset={false} />
    {/* a lilo, mid-gobble */}
    <g transform="rotate(-14 170 130)">
      <Shape pts={[[150, 122], [196, 122], [198, 136], [152, 136]]} fill="#ffd34d" tension={0.3} />
      <Line pts={[[160, 124], [160, 134]]} sw={1.6} jitter={0} />
      <Line pts={[[172, 124], [172, 134]]} sw={1.6} jitter={0} />
      <Line pts={[[184, 124], [184, 134]]} sw={1.6} jitter={0} />
    </g>
    <Eye x={136} y={96} r={10} kind="wide" look={[0.5, -0.3]} />
    <Blush x={126} y={110} />
    {!bare && (
      <>
        <Drop x={84} y={36} s={0.9} rot={-10} />
        <Drop x={118} y={26} s={0.65} rot={14} />
        <Drop x={30} y={70} s={0.6} />
      </>
    )}
    <Ticks x={160} y={92} r={18} n={3} from={-120} to={-40} />
  </>
);

const crab: Recipe = () => (
  <>
    <Ground x={100} y={186} w={130} />
    {/* eight spindly legs */}
    {[-1, 1].map((s) =>
      [0, 1, 2, 3].map((i) => {
        const x0 = 100 + s * 24;
        const y0 = 128 + i * 7;
        const kx = 100 + s * (54 + i * 6);
        const ky = 94 + i * 14;
        const ex = 100 + s * (70 + i * 6);
        const ey = 184;
        return (
          <g key={`${s}${i}`}>
            <Line pts={[[x0, y0], [kx, ky], [ex, ey]]} sw={8} smoothIt={false} jitter={0.6} />
            <Line pts={[[x0, y0], [kx, ky], [ex, ey]]} sw={4} color="#f08a6c" smoothIt={false} jitter={0} />
          </g>
        );
      }),
    )}
    {/* spiky shell */}
    <Poly pts={[[64, 130], [70, 108], [80, 112], [86, 94], [96, 102], [104, 88], [112, 102], [122, 94], [126, 112], [136, 108], [138, 130], [124, 152], [76, 152]]} fill="#f6a183" sw={4.4} />
    <Pebble x={86} y={132} r={6} fill="#d9cdb5" />
    <Pebble x={118} y={136} r={7} fill="#c8bfa8" />
    <Pebble x={102} y={120} r={5} fill="#e6dccb" />
    {/* eye stalks */}
    <Line pts={[[92, 104], [86, 76]]} sw={4} />
    <Line pts={[[110, 104], [118, 72]]} sw={4} />
    <Eye x={84} y={70} r={9} kind="googly" look={[0.5, 0.4]} />
    <Eye x={120} y={66} r={9} kind="googly" look={[-0.6, 0.4]} />
    <Mouth x={100} y={142} w={18} kind="wobble" />
    {/* one big claw, one tiny claw */}
    <Shape pts={[[30, 84], [44, 64], [62, 70], [56, 84], [64, 96], [44, 104]]} fill="#f6a183" />
    <Line pts={[[56, 84], [44, 82]]} sw={3} />
    <Shape pts={[[160, 96], [170, 88], [178, 94], [172, 102]]} fill="#f6a183" sw={3.2} />
    <Ticks x={46} y={80} r={22} n={3} from={-170} to={-100} />
  </>
);

const adder: Recipe = () => {
  const coil = 'M40,170 Q30,150 60,146 Q120,140 150,152 Q176,164 150,176 Q110,188 60,180 Q34,176 40,170Z';
  return (
    <>
      <Ground x={100} y={188} w={130} />
      <Ink d={coil} fill="#d8c79a" sketch />
      <Ink d="M64,150 Q98,138 124,146 Q146,152 140,162 Q110,170 74,166 Q56,160 64,150Z" fill="#cbb987" />
      {/* zig-zag back pattern */}
      <Line pts={[[50, 168], [60, 160], [70, 170], [80, 160], [90, 170], [100, 160], [110, 170], [120, 160], [130, 170], [140, 162]]} sw={4} smoothIt={false} jitter={0.4} />
      {/* neck rises up */}
      <Ink d="M120,150 Q130,110 112,86 Q100,70 110,54 L132,56 Q126,74 140,96 Q156,126 142,154Z" fill="#d8c79a" />
      <Line pts={[[126, 140], [134, 128], [124, 118], [132, 106], [122, 94]]} sw={3.6} smoothIt={false} jitter={0.4} />
      {/* head */}
      <Blob cx={118} cy={46} rx={28} ry={20} fill="#d8c79a" sketch />
      <Poly pts={[[104, 34], [118, 40], [132, 34], [122, 48], [114, 48]]} fill="#3b3848" sw={2.6} />
      <Eye x={106} y={44} r={8} kind="angry" look={[-0.2, 0.3]} brow={-3} />
      <Eye x={130} y={44} r={8} kind="angry" look={[-0.2, 0.3]} brow={3} />
      <Mouth x={118} y={58} w={20} kind="fangs" />
      <Line pts={[[118, 64], [118, 74], [112, 80]]} sw={2.4} color="#ff4f6d" jitter={0} />
      <Line pts={[[118, 74], [124, 80]]} sw={2.4} color="#ff4f6d" jitter={0} />
      <Bolt x={70} y={60} s={1} rot={-14} />
      <Bolt x={164} y={30} s={0.7} rot={16} />
      <Ticks x={118} y={46} r={34} n={4} from={-150} to={-30} len={8} />
      {/* the sun it is cross about */}
      <circle cx={30} cy={30} r={14} fill="#fff06b" stroke="#1d1a2b" strokeWidth={3} />
    </>
  );
};

// ───────────────────────────── Manchester

const bee: Recipe = ({ bare }) => (
  <>
    {!bare && <Ground x={100} y={190} w={70} />}
    {/* wings */}
    <Blob cx={66} cy={62} rx={26} ry={18} rot={-30} fill="#e9f7ff" />
    <Blob cx={134} cy={62} rx={26} ry={18} rot={30} fill="#e9f7ff" />
    <Line pts={[[58, 66], [72, 58]]} sw={1.6} jitter={0} />
    <Line pts={[[142, 66], [128, 58]]} sw={1.6} jitter={0} />
    {/* little legs */}
    <Stub x={86} y={160} w={9} h={18} fill="#3b3848" foot="#3b3848" />
    <Stub x={114} y={160} w={9} h={18} fill="#3b3848" foot="#3b3848" />
    {/* stripy body */}
    <Blob cx={100} cy={124} rx={44} ry={44} fill="#ffd23f" sketch />
    <Ink d="M60,112 Q100,100 140,112 L142,126 Q100,116 58,128Z" fill="#3b3848" sw={3.4} offset={false} />
    <Ink d="M62,146 Q100,136 138,146 L132,158 Q100,150 68,160Z" fill="#3b3848" sw={3.4} offset={false} />
    {/* flat cap (it's a grafter) */}
    <Blob cx={100} cy={78} rx={34} ry={30} fill="#ffd23f" sketch />
    <Ink d="M64,66 Q70,40 102,40 Q132,42 136,62 Q148,64 150,70 Q120,74 64,70Z" fill="#8a7b6a" sw={4} />
    <Line pts={[[78, 50], [120, 48]]} sw={1.6} jitter={0.5} opacity={0.6} />
    {/* antennae poking through the cap */}
    <Line pts={[[86, 44], [78, 22]]} sw={3} />
    <Line pts={[[114, 44], [124, 22]]} sw={3} />
    <circle cx={77} cy={20} r={5} fill="#3b3848" stroke="#1d1a2b" strokeWidth={2} />
    <circle cx={125} cy={20} r={5} fill="#3b3848" stroke="#1d1a2b" strokeWidth={2} />
    <Eye x={88} y={82} r={10} kind="googly" look={[0.4, 0.1]} />
    <Eye x={114} y={82} r={10} kind="googly" look={[0.4, 0.1]} />
    <Mouth x={102} y={98} w={16} kind="grin" />
    <Blush x={76} y={96} />
    <Blush x={126} y={96} />
    {/* arm holding a brew */}
    <Stub x={146} y={116} w={10} h={18} rot={-60} fill="#3b3848" />
    <Ink d="M156,98 h20 l-2,24 h-16Z" fill="#fff" sw={3.4} />
    <Ink d="M176,104 q8,0 8,7 q0,7 -8,7" fill="none" sw={3} />
    <Line pts={[[162, 92], [160, 84], [164, 78]]} sw={1.8} opacity={0.55} jitter={0.3} />
    <Line pts={[[170, 92], [168, 84], [172, 78]]} sw={1.8} opacity={0.55} jitter={0.3} />
    {!bare && (
      <>
        <Leaf x={36} y={140} s={1.1} rot={-30} />
        <Leaf x={26} y={110} s={0.8} rot={10} />
      </>
    )}
    {/* raindrops: it is Manchester */}
    {!bare && (
      <>
        <Drop x={168} y={36} s={0.55} />
        <Drop x={30} y={40} s={0.5} />
      </>
    )}
  </>
);

const pigeon: Recipe = () => (
  <>
    {/* tram roof */}
    <Ink d="M0,170 L200,170 L200,200 L0,200Z" fill="#ffe14d" sw={4} />
    <Line pts={[[0, 178], [200, 178]]} sw={2} jitter={0.5} />
    <Line pts={[[40, 170], [70, 130], [100, 118]]} sw={3} smoothIt={false} jitter={0} />
    <Line pts={[[100, 118], [200, 104]]} sw={3} jitter={0} />
    <BirdLeg x={88} y={150} len={16} fill="#ff8aa8" />
    <BirdLeg x={112} y={150} len={16} fill="#ff8aa8" />
    <Shape pts={[[56, 124], [26, 132], [32, 144], [60, 140]]} fill="#7d86a1" />
    <Blob cx={98} cy={122} rx={40} ry={34} fill="#a7b0c8" sketch />
    {/* iridescent neck */}
    <Blob cx={112} cy={94} rx={22} ry={18} fill="#9ad9b5" />
    <Scribble x={100} y={92} w={22} h={6} color="#b38be6" opacity={0.8} sw={2.2} />
    <Wing cx={86} cy={122} rx={24} ry={14} rot={-8} fill="#8d97b2" feathers={3} />
    <Blob cx={120} cy={70} rx={24} ry={22} fill="#a7b0c8" sketch />
    <Poly pts={[[140, 70], [156, 76], [140, 80]]} fill="#3b3848" sw={3} />
    <circle cx={140} cy={68} r={3.4} fill="#fff" stroke="#1d1a2b" strokeWidth={1.6} />
    <Eye x={124} y={66} r={9} kind="swirl" />
    <Eye x={108} y={66} r={7} kind="swirl" />
    <Blush x={120} y={84} r={5} />
    {/* sparking off the overhead wire */}
    <Bolt x={150} y={34} s={1} rot={10} />
    <Bolt x={100} y={20} s={0.6} rot={-20} />
    <Ticks x={120} y={66} r={30} n={4} from={-160} to={-40} />
  </>
);

const slug: Recipe = () => (
  <>
    <Ground x={100} y={182} w={150} />
    <Ink d="M24,176 Q30,146 70,144 Q104,140 118,110 Q128,84 150,86 Q176,90 176,122 Q174,160 150,176 Z" fill="#c9a77f" sketch />
    <Ink d="M40,170 Q70,158 112,156 Q150,152 160,168" fill="none" sw={2.4} />
    <Scribble x={56} y={154} w={40} h={8} n={8} color="#8a6a45" opacity={0.6} />
    {/* stalk eyes */}
    <Line pts={[[142, 92], [130, 54]]} sw={4} />
    <Line pts={[[160, 92], [170, 58]]} sw={4} />
    <Eye x={128} y={50} r={10} kind="sleepy" look={[0, 0.3]} />
    <Eye x={172} y={52} r={10} kind="sleepy" look={[0, 0.3]} />
    <Mouth x={156} y={128} w={18} kind="smirk" />
    <Blush x={140} y={120} />
    {/* a tiny brolly */}
    <Line pts={[[86, 140], [84, 88]]} sw={3} />
    <Ink d="M52,92 Q84,48 118,90 Q110,84 102,90 Q94,84 86,90 Q78,84 70,90 Q62,84 52,92Z" fill="#c9f0ff" />
    {/* drizzle (frosty drizzle) */}
    {[[30, 30], [60, 20], [100, 26], [130, 14], [180, 22], [30, 80], [190, 90]].map(([x, y], i) => (
      <Line key={i} pts={[[x, y], [x - 4, y + 12]]} sw={2.4} jitter={0} />
    ))}
    <Snowflake x={40} y={120} s={0.8} />
    <Icicle x={176} y={140} len={14} />
    <Icicle x={60} y={168} len={-0.1} />
  </>
);

const fox: Recipe = () => (
  <>
    <Ground x={100} y={188} w={100} />
    {/* bushy tail, on fire */}
    <Shape pts={[[130, 150], [168, 120], [186, 90], [178, 140], [150, 170]]} fill="#ff8f4a" />
    <Shape pts={[[176, 98], [186, 84], [190, 100]]} fill="#fffaf0" sw={3} />
    <Flame x={184} y={82} s={0.85} rot={20} />
    <Stub x={82} y={160} w={13} h={18} fill="#3b3848" />
    <Stub x={118} y={160} w={13} h={18} fill="#3b3848" />
    <Blob cx={100} cy={136} rx={36} ry={36} fill="#ff8f4a" sketch />
    <Blob cx={100} cy={146} rx={20} ry={22} fill="#fffaf0" />
    {/* ears */}
    <Poly pts={[[66, 64], [68, 26], [92, 52]]} fill="#ff8f4a" />
    <Poly pts={[[134, 64], [132, 26], [108, 52]]} fill="#ff8f4a" />
    <Poly pts={[[72, 56], [72, 36], [84, 50]]} fill="#3b3848" sw={2} />
    <Poly pts={[[128, 56], [128, 36], [116, 50]]} fill="#3b3848" sw={2} />
    <Blob cx={100} cy={80} rx={38} ry={30} fill="#ff8f4a" sketch />
    <Shape pts={[[70, 90], [100, 82], [130, 90], [116, 108], [100, 114], [84, 108]]} fill="#fffaf0" />
    <ellipse cx={100} cy={100} rx={6} ry={4.5} fill="#1d1a2b" />
    <Eye x={86} y={76} r={9} kind="shifty" look={[0.7, 0]} />
    <Eye x={114} y={76} r={9} kind="shifty" look={[0.7, 0]} />
    <Mouth x={100} y={108} w={16} kind="fangs" />
    {/* the stolen kebab */}
    <g transform="rotate(-20 52 130)">
      <Ink d="M30,118 Q52,104 74,118 L68,146 Q52,152 36,146Z" fill="#fff6dc" sw={3.6} />
      <Line pts={[[38, 124], [66, 124]]} sw={3} color="#8ad35a" jitter={0.4} />
      <Line pts={[[38, 130], [66, 130]]} sw={3} color="#b5653c" jitter={0.4} />
      <Line pts={[[40, 136], [64, 136]]} sw={3} color="#ff5a5a" jitter={0.4} />
    </g>
    <Stub x={70} y={124} w={11} h={16} rot={60} fill="#ff8f4a" />
    <Ticks x={100} y={80} r={46} n={5} from={-170} to={-10} len={8} />
  </>
);

const squirrel: Recipe = () => (
  <>
    <Ground x={100} y={188} w={90} />
    {/* huge leafy tail */}
    <Ink d="M120,170 Q186,170 180,104 Q176,40 136,30 Q170,70 150,110 Q140,140 116,150Z" fill="#b8bccb" sketch />
    <Scribble x={150} y={70} w={20} h={12} color="#7f8496" opacity={0.6} rot={70} />
    <Leaf x={152} y={36} s={1} rot={-50} />
    <Leaf x={174} y={74} s={0.9} rot={20} />
    <Stub x={84} y={164} w={14} h={14} fill="#a1a6b8" foot="#a1a6b8" />
    <Stub x={110} y={164} w={14} h={14} fill="#a1a6b8" foot="#a1a6b8" />
    <Blob cx={96} cy={136} rx={32} ry={36} fill="#b8bccb" sketch />
    <Blob cx={96} cy={144} rx={20} ry={24} fill="#f4f1ea" />
    {/* clutching a conker */}
    <Blob cx={96} cy={126} rx={14} ry={13} fill="#9b4f25" />
    <Line pts={[[90, 122], [96, 119]]} sw={2} color="#e8b089" jitter={0} />
    <Stub x={78} y={122} w={10} h={14} rot={-70} fill="#a1a6b8" />
    <Stub x={114} y={122} w={10} h={14} rot={70} fill="#a1a6b8" />
    {/* head */}
    <Poly pts={[[70, 64], [70, 36], [86, 56]]} fill="#b8bccb" />
    <Poly pts={[[122, 64], [124, 36], [106, 56]]} fill="#b8bccb" />
    <Blob cx={96} cy={78} rx={30} ry={26} fill="#b8bccb" sketch />
    <Eye x={84} y={74} r={10} kind="wide" look={[0.4, -0.5]} />
    <Eye x={108} y={74} r={10} kind="wide" look={[-0.4, -0.5]} />
    <ellipse cx={96} cy={88} rx={4} ry={3} fill="#1d1a2b" />
    <Mouth x={96} y={94} w={10} kind="teeth" />
    <Blush x={72} y={88} />
    <Blush x={120} y={88} />
    {/* bonk */}
    <Blob cx={58} cy={30} rx={9} ry={8} fill="#9b4f25" />
    <Ticks x={58} y={30} r={10} n={4} from={0} to={270} len={5} />
  </>
);

const peregrine: Recipe = ({ bare }) => (
  <>
    {/* diving! speed lines */}
    {!bare && [30, 50, 70, 150, 170].map((x, i) => (
      <Line key={i} pts={[[x, 10 + i * 6], [x - 6, 60 + i * 6]]} sw={2.6} opacity={0.5} />
    ))}
    {/* swept wings */}
    <Shape pts={[[86, 100], [30, 60], [16, 40], [50, 52], [90, 84]]} fill="#7b86a6" />
    <Shape pts={[[114, 100], [170, 60], [184, 40], [150, 52], [110, 84]]} fill="#7b86a6" />
    <Line pts={[[40, 54], [52, 66]]} sw={2} jitter={0} />
    <Line pts={[[160, 54], [148, 66]]} sw={2} jitter={0} />
    {/* tail up top */}
    <Shape pts={[[90, 70], [88, 30], [112, 30], [110, 70]]} fill="#6c7697" tension={0.4} />
    <Ink d={blob(100, 110, 28, 40, { wob: 0.04 })} fill="#7b86a6" sketch />
    <Blob cx={100} cy={124} rx={18} ry={22} fill="#f4f1ea" />
    {[[-1, 116], [1, 116], [0, 126], [-1, 134], [1, 134]].map(([s, y], i) => (
      <Line key={i} pts={[[100 + s * 8 - 3, y], [100 + s * 8 + 3, y]]} sw={2} jitter={0} />
    ))}
    {/* head pointing down, like a falling stone */}
    <Blob cx={100} cy={156} rx={22} ry={20} fill="#4a5470" sketch />
    <Blob cx={92} cy={160} rx={8} ry={9} fill="#f4f1ea" />
    <Blob cx={108} cy={160} rx={8} ry={9} fill="#f4f1ea" />
    <Eye x={92} y={158} r={7} kind="angry" look={[0, 0.6]} brow={-2} />
    <Eye x={108} y={158} r={7} kind="angry" look={[0, 0.6]} brow={2} />
    <Poly pts={[[94, 170], [106, 170], [100, 184]]} fill="#ffd34d" sw={3} />
    {!bare && (
      <>
        <Pebble x={52} y={170} r={9} />
        <Pebble x={150} y={176} r={7} />
        <Pebble x={170} y={150} r={5} />
      </>
    )}
  </>
);

const spider: Recipe = () => (
  <>
    {/* the bath */}
    <Ink d="M6,140 L194,140 Q190,196 100,196 Q10,196 6,140Z" fill="#fffaf0" sw={4} />
    <circle cx={100} cy={172} r={8} fill="#c9cdd8" stroke="#1d1a2b" strokeWidth={3} />
    <Line pts={[[94, 172], [106, 172]]} sw={2} jitter={0} />
    {[-1, 1].map((s) =>
      [0, 1, 2, 3].map((i) => (
        <Line key={`${s}${i}`} pts={[[100 + s * 14, 96 + i * 8], [100 + s * (44 + i * 4), 70 + i * 18], [100 + s * (58 + i * 6), 124 + i * 4]]} sw={4.6} jitter={0.5} />
      )),
    )}
    <Blob cx={100} cy={102} rx={24} ry={26} fill="#5a4a66" sketch />
    <Blob cx={100} cy={74} rx={20} ry={16} fill="#5a4a66" />
    <Eye x={90} y={72} r={8} kind="googly" look={[-0.3, 0.2]} />
    <Eye x={110} y={72} r={8} kind="googly" look={[0.3, 0.2]} />
    <Eye x={84} y={60} r={4.6} kind="googly" />
    <Eye x={116} y={60} r={4.6} kind="googly" />
    <Mouth x={100} y={86} w={14} kind="cat" />
    {/* a tiny towel on its head */}
    <Ink d="M80,62 Q100,46 120,62 Q122,52 100,46 Q78,52 80,62Z" fill="#ffb3cf" sw={3} />
    <Wisp x={40} y={40} s={0.9} />
    <Wisp x={164} y={30} s={0.8} rot={10} />
    <Line pts={[[100, 128], [100, 136]]} sw={2} opacity={0.5} />
  </>
);

// ───────────────────────────── Fleetwood & Blackpool

const starling: Recipe = ({ bare }) => {
  // a body that is half bird, half murmuration
  const dots: [number, number, number][] = [];
  for (let i = 0; i < 46; i++) {
    const a = i * 0.62;
    const r = 30 + i * 1.65;
    dots.push([100 + Math.cos(a) * r * 1.1, 104 + Math.sin(a) * r * 0.8, 2.6 + (i % 3) * 0.6]);
  }
  return (
    <>
      {!bare && dots.map(([x, y, r], i) => (
        <path key={i} d={`M${x - r * 1.6},${y} q${r * 0.8},${-r * 1.2} ${r * 1.6},0 q${r * 0.8},${-r * 1.2} ${r * 1.6},0`} fill="none" stroke="#1d1a2b" strokeWidth={1.8} strokeLinecap="round" opacity={0.85} />
      ))}
      {!bare && <Swirl x={34} y={150} s={0.9} rot={20} />}
      {!bare && <Swirl x={160} y={36} s={0.7} rot={-160} />}
      <BirdLeg x={92} y={150} len={14} fill="#ff9fb5" />
      <BirdLeg x={110} y={150} len={14} fill="#ff9fb5" />
      <Blob cx={100} cy={118} rx={36} ry={36} fill="#3f4a6b" sketch />
      {/* the starry speckles */}
      {[[84, 104], [100, 98], [116, 108], [90, 124], [110, 128], [100, 140], [78, 126], [122, 120]].map(([x, y], i) => (
        <Sparkle key={i} x={x} y={y} s={0.26} fill="#fff" />
      ))}
      <Ink d="M68,112 Q90,100 112,116 Q120,124 126,120" fill="none" sw={2} />
      <Blob cx={102} cy={76} rx={26} ry={24} fill="#3f4a6b" sketch />
      <Scribble x={84} y={70} w={30} h={8} color="#7fe3c5" opacity={0.85} sw={2.4} />
      <Scribble x={86} y={84} w={20} h={6} color="#c58cff" opacity={0.8} sw={2.2} />
      <Poly pts={[[122, 76], [148, 80], [122, 86]]} fill="#ffd34d" sw={3} />
      <Eye x={110} y={70} r={9} kind="happy" />
      <Eye x={92} y={72} r={8} kind="happy" />
      <Blush x={100} y={88} r={5} />
    </>
  );
};

const gull: Recipe = ({ bare }) => (
  <>
    {!bare && <Ground x={100} y={188} w={80} />}
    <Shape pts={[[56, 120], [22, 112], [30, 132], [60, 138]]} fill="#3b3848" />
    <BirdLeg x={86} y={164} len={16} fill="#ffb3a3" toe={8} />
    <BirdLeg x={112} y={164} len={16} fill="#ffb3a3" toe={8} />
    <Blob cx={100} cy={124} rx={44} ry={44} fill="#fbfbff" sketch />
    {/* the chip-shop fryer belly */}
    <Ink d="M72,114 L128,114 L132,160 Q100,168 68,160Z" fill="#c9ced9" sw={3.6} />
    <Ink d="M76,118 L124,118 L122,132 L78,132Z" fill="#ffb04d" sw={2.6} offset={false} />
    <Line pts={[[82, 124], [90, 120], [98, 126], [106, 120], [114, 126], [120, 120]]} sw={2} color="#ffe066" jitter={0} />
    <Line pts={[[80, 142], [120, 142]]} sw={2.4} jitter={0.4} />
    <Line pts={[[80, 150], [120, 150]]} sw={2.4} jitter={0.4} />
    <Wing cx={70} cy={112} rx={24} ry={14} rot={30} fill="#c0c8da" feathers={3} />
    <Wing cx={134} cy={108} rx={14} ry={24} rot={-20} fill="#c0c8da" feathers={2} />
    {/* head */}
    <Blob cx={104} cy={70} rx={30} ry={28} fill="#fbfbff" sketch />
    <Shape pts={[[128, 70], [168, 74], [170, 82], [132, 86]]} fill="#ffd34d" tension={0.5} />
    <circle cx={160} cy={82} r={3.6} fill="#ff4f3a" />
    <Eye x={110} y={62} r={10} kind="angry" look={[0.6, 0.2]} brow={3} />
    <Eye x={132} y={60} r={6} kind="angry" look={[0.6, 0.2]} brow={2} />
    {/* the stolen cod */}
    <g transform="rotate(14 166 100)">
      <Ink d="M146,92 Q170,82 192,96 Q170,110 146,100Z" fill="#ffcf73" sw={3.2} />
      <Poly pts={[[146, 96], [138, 88], [138, 106]]} fill="#ffcf73" sw={3} />
      <Scribble x={156} y={92} w={26} h={6} n={6} color="#c97a1e" opacity={0.7} />
    </g>
    {!bare && (
      <>
        <Flame x={74} y={186} s={0.7} />
        <Flame x={128} y={186} s={0.55} />
        <Flame x={36} y={60} s={0.8} rot={-14} />
      </>
    )}
  </>
);

const donkey: Recipe = () => (
  <>
    <Ground x={100} y={188} w={120} />
    {/* legs */}
    {[52, 74, 122, 146].map((x, i) => (
      <Stub key={i} x={x} y={146} w={14} h={30} fill="#c7b6a3" foot="#5a4a3a" />
    ))}
    {/* body is a stick of rock */}
    <Ink d="M30,118 Q30,96 52,96 L150,96 Q170,96 170,118 Q170,148 150,150 L52,150 Q30,150 30,118Z" fill="#ff9cc9" sketch />
    <Ink d="M42,98 Q36,122 46,148 M70,96 Q64,122 72,150 M100,96 Q94,122 102,150 M130,96 Q124,122 132,150" fill="none" sw={4} />
    <Shape pts={[[150, 98], [166, 104], [168, 140], [152, 148]]} fill="#fffaf0" sw={3.4} />
    <text x={159} y={126} fontSize={7} fontFamily="Patrick Hand, cursive" fill="#d7263d" textAnchor="middle" transform="rotate(90 159 124)">BLACKPOOL</text>
    {/* tail */}
    <Line pts={[[30, 110], [14, 120], [12, 140]]} sw={3.4} />
    <Blob cx={12} cy={144} rx={5} ry={7} fill="#5a4a3a" />
    {/* head */}
    <Blob cx={46} cy={64} rx={10} ry={24} rot={-18} fill="#c7b6a3" />
    <Blob cx={70} cy={58} rx={10} ry={24} rot={14} fill="#c7b6a3" />
    <Ink d={blob(58, 92, 28, 30, { wob: 0.03 })} fill="#c7b6a3" sketch />
    <Blob cx={58} cy={112} rx={22} ry={14} fill="#efe4d6" />
    <circle cx={50} cy={112} r={2.6} fill="#1d1a2b" />
    <circle cx={66} cy={112} r={2.6} fill="#1d1a2b" />
    <Eye x={48} y={88} r={8} kind="sleepy" look={[0, 0.3]} />
    <Eye x={68} y={88} r={8} kind="sleepy" look={[0, 0.3]} />
    <Mouth x={58} y={120} w={18} kind="teeth" />
    {/* kiss-me-quick hat */}
    <Ink d="M32,70 Q58,56 84,70 Q78,52 58,50 Q38,52 32,70Z" fill="#fff35c" sw={3.4} />
    <Pebble x={176} y={176} r={7} />
    <Pebble x={190} y={160} r={5} />
  </>
);

const toad: Recipe = () => (
  <>
    {/* puddle */}
    <Ink d={blob(100, 178, 86, 14, { wob: 0.03 })} fill="#8fd3ff" sw={3.4} />
    {/* back legs */}
    <Blob cx={56} cy={156} rx={22} ry={14} fill="#a8b46e" />
    <Blob cx={144} cy={156} rx={22} ry={14} fill="#a8b46e" />
    <Blob cx={100} cy={128} rx={52} ry={40} fill="#b6c27a" sketch />
    {/* the famous yellow stripe */}
    <Line pts={[[100, 92], [100, 128]]} sw={9} jitter={0.5} />
    <Line pts={[[100, 92], [100, 128]]} sw={5} color="#fff06b" jitter={0} />
    {[[70, 120], [128, 116], [80, 144], [122, 146], [140, 132], [62, 136]].map(([x, y], i) => (
      <Blob key={i} cx={x} cy={y} rx={5} ry={4} fill="#8f9a54" sw={2.4} />
    ))}
    {/* the throat sac, mid-NATTER */}
    <Blob cx={100} cy={118} rx={26} ry={18} fill="#f3e9b6" sketch />
    <Mouth x={100} y={104} w={44} kind="wobble" />
    <Blob cx={78} cy={84} rx={16} ry={15} fill="#b6c27a" sketch />
    <Blob cx={122} cy={84} rx={16} ry={15} fill="#b6c27a" sketch />
    <Eye x={78} y={82} r={10} kind="googly" look={[0.2, -0.3]} />
    <Eye x={122} y={82} r={10} kind="googly" look={[-0.2, -0.3]} />
    {/* front feet */}
    <Blob cx={74} cy={164} rx={12} ry={6} fill="#a8b46e" />
    <Blob cx={126} cy={164} rx={12} ry={6} fill="#a8b46e" />
    {/* NATTER NATTER */}
    <Ticks x={100} y={112} r={40} n={5} from={-170} to={-10} len={10} />
    <Drop x={30} y={60} s={0.7} />
    <Drop x={172} y={56} s={0.6} rot={20} />
    <Drop x={160} y={26} s={0.45} />
  </>
);

const shrimp: Recipe = () => (
  <>
    {/* the pot of butter */}
    <Ink d="M38,120 L162,120 L152,186 Q100,194 48,186Z" fill="#fff5c2" sw={4.2} />
    <Ink d="M30,112 Q100,98 170,112 L170,124 Q100,112 30,124Z" fill="#ffe680" sw={3.8} />
    <Scribble x={60} y={150} w={80} h={8} n={10} color="#e0b83c" opacity={0.55} />
    {/* curled shrimp body poking out */}
    <Ink d="M64,118 Q50,82 80,62 Q112,44 138,60 Q154,72 146,92 Q138,104 124,96 Q132,80 116,74 Q96,70 88,88 Q82,104 96,118Z" fill="#e9b48f" sketch />
    {[0, 1, 2, 3].map((i) => (
      <Line key={i} pts={[[78 + i * 14, 68 - (i === 3 ? 0 : i * 3)], [86 + i * 14, 84 - i * 2]]} sw={2.4} jitter={0.3} />
    ))}
    <Shape pts={[[146, 90], [164, 84], [170, 98], [152, 102]]} fill="#e9b48f" sw={3.4} />
    {/* antennae */}
    <Line pts={[[64, 96], [36, 60], [30, 26]]} sw={2.4} />
    <Line pts={[[66, 92], [48, 48], [56, 18]]} sw={2.4} />
    <Eye x={74} y={92} r={8} kind="wide" look={[-0.4, -0.2]} />
    <Eye x={92} y={100} r={6} kind="wide" look={[-0.4, -0.2]} />
    <Mouth x={78} y={108} w={10} kind="wobble" />
    <Icicle x={44} y={124} len={14} />
    <Icicle x={98} y={124} len={10} w={5} />
    <Icicle x={150} y={124} len={16} />
    <Snowflake x={172} y={40} s={0.9} />
    <Snowflake x={140} y={20} s={0.6} />
    <Ticks x={84} y={96} r={22} n={3} from={-200} to={-120} />
  </>
);

const goose: Recipe = () => (
  <>
    <Ground x={100} y={188} w={90} />
    {/* pink feet! */}
    <Line pts={[[88, 158], [86, 178]]} sw={4.4} />
    <Line pts={[[110, 158], [112, 178]]} sw={4.4} />
    <Poly pts={[[72, 186], [86, 176], [100, 186]]} fill="#ff8fc2" sw={3.4} />
    <Poly pts={[[100, 186], [112, 176], [126, 186]]} fill="#ff8fc2" sw={3.4} />
    <Shape pts={[[150, 122], [178, 112], [176, 132], [152, 140]]} fill="#7b6e64" />
    <Ink d={blob(110, 132, 48, 32, { wob: 0.04 })} fill="#c6b9ab" sketch />
    <Blob cx={100} cy={146} rx={34} ry={14} fill="#efe6dc" />
    <Wing cx={124} cy={124} rx={30} ry={14} rot={-6} fill="#9e9184" feathers={4} />
    {/* long neck */}
    <Ink d="M72,124 Q58,96 66,66 Q72,48 82,52 Q78,80 92,118Z" fill="#6d5f55" />
    <Blob cx={76} cy={46} rx={20} ry={16} fill="#6d5f55" sketch />
    <Shape pts={[[58, 46], [32, 48], [30, 56], [58, 56]]} fill="#ff8fc2" tension={0.5} />
    <Line pts={[[34, 52], [56, 52]]} sw={1.6} jitter={0} />
    <Eye x={78} y={42} r={8} kind="googly" look={[-0.6, 0]} />
    {/* HONK */}
    <Ticks x={30} y={52} r={10} n={3} from={-220} to={-140} len={9} />
    <text x={26} y={28} fontSize={18} fontFamily="Permanent Marker, cursive" fill="#1d1a2b" transform="rotate(-12 26 28)">HONK</text>
    <Leaf x={150} y={176} s={1} rot={-20} />
    <Leaf x={34} y={160} s={0.9} rot={-140} />
    <Leaf x={168} y={78} s={0.7} rot={30} />
  </>
);

const jelly: Recipe = () => (
  <>
    {/* the tide, miles away */}
    <Line pts={[[0, 186], [200, 186]]} sw={2.4} />
    <Line pts={[[150, 30], [190, 30]]} sw={2} opacity={0.4} />
    {/* tentacles */}
    {[0, 1, 2, 3, 4].map((i) => (
      <Line key={i} pts={[[64 + i * 18, 120], [60 + i * 18, 140], [70 + i * 18, 158], [62 + i * 18, 178]]} sw={3.4} />
    ))}
    <Ink d="M30,118 Q30,48 100,46 Q170,48 170,118 Q150,128 130,118 Q115,130 100,118 Q85,130 70,118 Q50,128 30,118Z" fill="#e3e0ff" sketch />
    {/* the four moon rings */}
    {[[80, 72], [120, 72], [80, 100], [120, 100]].map(([x, y], i) => (
      <Blob key={i} cx={x} cy={y} rx={10} ry={9} fill="#c7b3ff" sw={2.8} />
    ))}
    <Eye x={88} y={88} r={9} kind="sleepy" look={[0, 0.3]} />
    <Eye x={112} y={88} r={9} kind="sleepy" look={[0, 0.3]} />
    <Mouth x={100} y={106} w={12} kind="o" />
    <Blush x={74} y={102} />
    <Blush x={126} y={102} />
    {/* a little moon */}
    <Ink d="M168,20 Q150,32 160,50 Q172,64 188,52 Q170,52 166,38 Q164,28 168,20Z" fill="#fff6a8" sw={3} />
    <Wisp x={30} y={36} s={0.75} rot={-8} />
    <Sparkle x={58} y={18} s={0.45} />
  </>
);

export const RECIPES: Record<string, Recipe> = {
  jackdaw, chough, puffin, seal, shark, crab, adder,
  bee, pigeon, slug, fox, squirrel, peregrine, spider,
  starling, gull, donkey, toad, shrimp, goose, jelly,
};
