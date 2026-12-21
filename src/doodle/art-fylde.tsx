// Doodle recipes and scene art for the new fylde monsters (milestone 2).
import type { ReactNode } from 'react';
import type { Recipe } from './monsters';
import type { Scene } from './scenekit';
import {
  Blob, BirdLeg, Blush, Bolt, Drop, Eye, Flame, Ground, Icicle, Ink, Leaf, Line, Mouth, Pebble, Poly, Scribble, Shape, Snowflake, Sparkle, Stub, Swirl, Ticks, Wing, Wisp, blob, usePen,
} from './parts';
import { Boat, Cloud, FarGull, LatticeTower, Mon, Note, Ripples, Sky, Sun, Tone, Water, Windows } from './scenekit';

type P = [number, number];

/** A plain circle through the pen. `fill` omitted = ink; `ring` adds an ink outline; `glow` hides under the red pen. */
function Dot({ cx, cy, r, fill, ring, glow, opacity }: { cx: number; cy: number; r: number; fill?: string; ring?: number; glow?: boolean; opacity?: number }) {
  const pen = usePen();
  if (glow && pen.redpen) return null;
  return <circle cx={cx} cy={cy} r={r} fill={fill ? pen.fill(fill) : pen.ink} stroke={ring ? pen.ink : undefined} strokeWidth={ring} opacity={opacity} />;
}

/** A dashed ink ellipse (motion blur). */
function DashRing({ cx, cy, rx, ry }: { cx: number; cy: number; rx: number; ry: number }) {
  const pen = usePen();
  return <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="none" stroke={pen.ink} strokeWidth={1.8} strokeDasharray="4 5" opacity={0.6} />;
}

/** A flat un-outlined tone patch that goes through the pen (pales under the red pen). */
function Patch({ cx, cy, rx, ry, fill, rot = 0 }: { cx: number; cy: number; rx: number; ry: number; fill: string; rot?: number }) {
  const pen = usePen();
  return <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill={pen.fill(fill)} transform={rot ? `rotate(${rot} ${cx} ${cy})` : undefined} />;
}

/** A thick coloured tube with an ink outline (worm bodies, arms, sand casts). */
function Tube({ pts, w, fill }: { pts: P[]; w: number; fill: string }) {
  return (
    <>
      <Line pts={pts} sw={w + 4.5} jitter={0} />
      <Line pts={pts} sw={w} color={fill} jitter={0} />
    </>
  );
}

/** Lettering that follows the pen. */
function Txt({ x, y, size, children, rot = 0, font = 'Permanent Marker, cursive', fill }: { x: number; y: number; size: number; children: ReactNode; rot?: number; font?: string; fill?: string }) {
  const pen = usePen();
  return (
    <text x={x} y={y} fontSize={size} fontFamily={font} textAnchor="middle" fill={pen.redpen ? pen.ink : fill ?? pen.ink} transform={rot ? `rotate(${rot} ${x} ${y})` : undefined}>
      {children}
    </text>
  );
}

// ───────────────────────────── 088 OYSTERCATCHER · zap · Shrill Seeker

const OC = { black: '#2f2c3a', wing: '#3d3a4c', beak: '#ff7a3d', leg: '#ff9fb5' };

const oystercatcher: Recipe = ({ bare }) => (
  <>
    {!bare && <Ground x={96} y={188} w={80} />}
    {/* tail */}
    <Shape pts={[[58, 122], [22, 112], [26, 132], [58, 140]]} fill={OC.black} />
    <BirdLeg x={84} y={156} len={18} fill={OC.leg} toe={7} lean={-2} />
    <BirdLeg x={106} y={156} len={18} fill={OC.leg} toe={7} lean={2} />
    {/* white belly, black back */}
    <Blob cx={94} cy={130} rx={42} ry={33} fill="#fbfbff" sketch />
    <Shape pts={[[54, 128], [60, 104], [84, 94], [118, 94], [134, 106], [130, 120], [100, 118], [70, 132]]} fill={OC.black} />
    {/* the white wing-bar is a lightning bolt */}
    <Shape pts={[[58, 120], [80, 102], [122, 102], [126, 116], [86, 128]]} fill={OC.wing} />
    <Line pts={[[64, 120], [76, 108], [86, 118], [98, 106], [108, 116], [120, 106]]} sw={8} smoothIt={false} jitter={0.4} />
    <Line pts={[[64, 120], [76, 108], [86, 118], [98, 106], [108, 116], [120, 106]]} sw={4} color="#fff04d" smoothIt={false} jitter={0} />
    <Scribble x={84} y={140} w={20} h={7} n={5} color="#c9c6d6" opacity={0.6} />
    {/* head, feathers stood on end with static */}
    <Line pts={[[102, 50], [96, 34]]} sw={3.4} />
    <Line pts={[[113, 47], [114, 30]]} sw={3.4} />
    <Line pts={[[124, 51], [134, 38]]} sw={3.4} />
    <Blob cx={112} cy={74} rx={28} ry={26} fill={OC.black} sketch />
    {/* SHRIEKING: the long beak wide open */}
    <Ink d="M136,75 L182,68 L180,84 L136,82 Z" fill="#5b2236" sw={3} offset={false} />
    <Poly pts={[[130, 62], [196, 58], [194, 66], [134, 77]]} fill={OC.beak} sw={3.6} />
    <Poly pts={[[134, 80], [190, 86], [186, 95], [131, 92]]} fill={OC.beak} sw={3.6} />
    <Line pts={[[148, 64], [184, 62]]} sw={1.8} color="#ffd3a8" jitter={0} />
    {/* red eye-rings, eyes popping */}
    <Blob cx={100} cy={70} rx={8.5} ry={8.5} fill="#ff4f3a" sw={3} />
    <Eye x={100} y={70} r={6} kind="wide" look={[0.5, -0.3]} />
    <Blob cx={119} cy={67} rx={11.5} ry={11.5} fill="#ff4f3a" sw={3} />
    <Eye x={119} y={67} r={8.5} kind="wide" look={[0.5, -0.3]} />
    <Line pts={[[110, 54], [118, 50], [128, 54]]} sw={2.8} color="#c9c6d6" jitter={0.3} />
    <Blush x={100} y={88} r={5.5} />
    {/* PEEP PEEP PEEP */}
    <Line pts={[[190, 70], [196, 74], [192, 78], [198, 82]]} sw={2.8} smoothIt={false} jitter={0} />
    <Ticks x={184} y={76} r={14} n={3} from={-60} to={60} len={6} />
    {!bare && (
      <>
        <Bolt x={168} y={34} s={0.8} rot={18} />
        <Bolt x={30} y={64} s={0.6} rot={-14} />
        <Txt x={58} y={38} size={15} rot={-10}>PEEP!</Txt>
      </>
    )}
  </>
);

// ───────────────────────────── 089 EIDER · frost · Eider Down

const eider: Recipe = ({ bare }) => (
  <>
    {!bare && <Ground x={100} y={188} w={130} />}
    {/* tucked up in its own eiderdown */}
    <Blob cx={100} cy={150} rx={62} ry={34} fill="#fbfbff" />
    <Shape pts={[[30, 138], [58, 118], [100, 124], [144, 114], [172, 128], [174, 176], [100, 186], [28, 180]]} fill="#bfeefa" sketch />
    {[[[48, 130], [82, 182]], [[82, 122], [116, 184]], [[118, 120], [148, 180]], [[150, 118], [168, 160]], [[36, 164], [82, 124]], [[70, 182], [126, 120]], [[124, 182], [170, 132]]].map((pts, i) => (
      <Line key={i} pts={pts as P[]} sw={1.6} jitter={0.6} opacity={0.5} />
    ))}
    <Snowflake x={64} y={156} s={0.7} />
    <Snowflake x={142} y={150} s={0.55} />
    {/* feathers escaping from the seams */}
    <Leaf x={172} y={152} s={0.8} rot={-20} fill="#ffffff" />
    <Leaf x={30} y={166} s={0.7} rot={200} fill="#ffffff" />
    {/* wingtips clutching the duvet */}
    <Blob cx={62} cy={124} rx={13} ry={8} fill="#fbfbff" rot={-20} />
    <Blob cx={140} cy={120} rx={13} ry={8} fill="#fbfbff" rot={20} />
    {/* head: white face, black cap, mint nape */}
    <Blob cx={100} cy={82} rx={32} ry={30} fill="#fbfbff" sketch />
    <Patch cx={74} cy={84} rx={6} ry={9} fill="#bfe8c4" />
    <Shape pts={[[72, 74], [78, 56], [98, 50], [118, 54], [128, 68], [112, 68], [96, 66], [84, 72]]} fill="#2f2c3a" />
    {/* the long wedge bill */}
    <Shape pts={[[118, 72], [152, 86], [154, 94], [120, 96]]} fill="#b5cfa0" tension={0.6} />
    <Line pts={[[124, 86], [150, 90]]} sw={1.6} jitter={0} />
    <Icicle x={150} y={95} len={14} w={6} />
    <Icicle x={138} y={95} len={9} w={4} />
    <Eye x={92} y={80} r={9} kind="sleepy" look={[0.3, 0.2]} lid="#2f2c3a" />
    <Eye x={112} y={79} r={8} kind="sleepy" look={[0.3, 0.2]} lid="#2f2c3a" />
    <Blush x={88} y={98} r={5} />
    {/* teeth (beak) chattering */}
    <Ticks x={150} y={90} r={12} n={3} from={-40} to={40} len={6} />
    <Scribble x={110} y={160} w={26} h={8} n={6} color="#6fb8d0" opacity={0.55} />
    {!bare && (
      <>
        <Snowflake x={34} y={52} s={1} />
        <Snowflake x={172} y={40} s={0.8} />
        <Line pts={[[164, 86], [176, 80], [184, 84], [194, 78]]} sw={2} opacity={0.5} />
      </>
    )}
  </>
);

// ───────────────────────────── 090 COCKLE · splash · Cockle Doodle

const cockleRibs = (): ReactNode[] => {
  const out: ReactNode[] = [];
  for (let i = 0; i < 9; i++) {
    const a = (Math.PI * (0.15 + (i / 8) * 0.7));
    const x0 = 100 + Math.cos(a) * 40, y0 = 104 + Math.sin(a) * 38;
    const x1 = 100 + Math.cos(a) * 54, y1 = 104 + Math.sin(a) * 56;
    out.push(<Line key={i} pts={[[x0, y0], [x1, y1]]} sw={2.2} jitter={0.4} opacity={0.55} />);
  }
  return out;
};

const cockle: Recipe = ({ bare }) => (
  <>
    {!bare && <Ground x={100} y={188} w={90} />}
    {/* the squirt, in the shape of a rooster's comb */}
    <Tube pts={[[100, 66], [100, 52]]} w={8} fill="#8fd3ff" />
    <Blob cx={84} cy={44} rx={10} ry={13} fill="#8fd3ff" rot={-20} />
    <Blob cx={114} cy={42} rx={10} ry={13} fill="#8fd3ff" rot={20} />
    <Blob cx={99} cy={34} rx={11} ry={15} fill="#8fd3ff" />
    <path d="M95,28 q-2,6 0,10" stroke="#fff" strokeWidth={2.4} fill="none" strokeLinecap="round" />
    {/* hopping foot */}
    <Shape pts={[[92, 158], [94, 182], [124, 188], [128, 178], [110, 174], [110, 156]]} fill="#ff9a6b" />
    {/* the ribbed shell */}
    <Shape pts={[[100, 60], [134, 68], [156, 96], [156, 130], [138, 156], [100, 166], [62, 156], [44, 130], [46, 96], [68, 68]]} fill="#f5e1c4" sketch />
    <Ink d="M58,146 Q100,170 142,146" fill="none" sw={2} />
    <Patch cx={100} cy={150} rx={30} ry={6} fill="#e9c9a4" />
    {cockleRibs()}
    <Line pts={[[88, 66], [100, 60], [112, 66]]} sw={2.4} jitter={0} />
    {/* little wings flapping (it thinks it's a rooster) */}
    <Wing cx={36} cy={112} rx={14} ry={10} rot={-30} fill="#f5e1c4" feathers={2} />
    <Wing cx={164} cy={112} rx={14} ry={10} rot={30} fill="#f5e1c4" feathers={2} />
    <Eye x={84} y={102} r={12} kind="happy" />
    <Eye x={116} y={102} r={12} kind="happy" />
    <Mouth x={100} y={124} w={16} kind="o" />
    <Blush x={74} y={118} />
    <Blush x={126} y={118} />
    <Ticks x={100} y={124} r={14} n={3} from={30} to={150} len={6} />
    {!bare && (
      <>
        <Drop x={58} y={58} s={0.7} rot={-20} />
        <Drop x={146} y={54} s={0.6} rot={20} />
        <Drop x={40} y={80} s={0.45} rot={-30} />
        <Drop x={164} y={78} s={0.45} rot={30} />
      </>
    )}
  </>
);

// ───────────────────────────── 091 SHORE CRAB · blaze · Pinch Me Quick

const SC = { shell: '#9fb86a', dark: '#7e9852', hot: '#ff8a4d' };

const shorecrab: Recipe = ({ bare }) => (
  <>
    {!bare && <Ground x={100} y={188} w={140} />}
    {/* walking legs */}
    {[-1, 1].map((s) =>
      [0, 1, 2].map((i) => {
        const pts: P[] = [[100 + s * 40, 132 + i * 6], [100 + s * (62 + i * 6), 140 + i * 6], [100 + s * (70 + i * 8), 180]];
        return (
          <g key={`${s}${i}`}>
            <Line pts={pts} sw={10} smoothIt={false} jitter={0.4} />
            <Line pts={pts} sw={5.5} color={SC.dark} smoothIt={false} jitter={0} />
          </g>
        );
      }),
    )}
    {/* arms up to the claws */}
    <Tube pts={[[60, 118], [40, 104], [36, 86]]} w={9} fill={SC.shell} />
    <Tube pts={[[140, 118], [160, 104], [164, 86]]} w={9} fill={SC.shell} />
    {/* red-hot claws (glowing like a toaster) */}
    {[-1, 1].map((s) => (
      <g key={s} transform={s === 1 ? 'translate(200 0) scale(-1 1)' : undefined}>
        <Shape pts={[[22, 88], [18, 62], [30, 44], [44, 48], [38, 64], [46, 70], [50, 56], [56, 62], [54, 84], [40, 94]]} fill={SC.hot} />
        <Line pts={[[26, 76], [34, 60]]} sw={3} color="#ffe066" jitter={0} />
        <Line pts={[[30, 86], [44, 80]]} sw={2.4} color="#ffe066" jitter={0} />
      </g>
    ))}
    <Line pts={[[30, 38], [26, 30], [31, 22], [27, 14]]} sw={2.2} opacity={0.6} />
    <Line pts={[[170, 38], [174, 30], [169, 22], [173, 14]]} sw={2.2} opacity={0.6} />
    {/* broad shell with a toothy front edge */}
    <Shape pts={[[52, 120], [56, 100], [74, 88], [126, 88], [144, 100], [148, 120], [130, 150], [70, 150]]} fill={SC.shell} sketch tension={0.8} />
    <Line pts={[[56, 104], [60, 98], [62, 104], [66, 96], [68, 102], [72, 92]]} sw={2.4} smoothIt={false} jitter={0} />
    <Line pts={[[144, 104], [140, 98], [138, 104], [134, 96], [132, 102], [128, 92]]} sw={2.4} smoothIt={false} jitter={0} />
    <Scribble x={64} y={132} w={22} h={8} n={5} color="#5d7a3a" opacity={0.55} />
    <Scribble x={114} y={132} w={22} h={8} n={5} color="#5d7a3a" opacity={0.55} />
    {/* eye stalks */}
    <Line pts={[[90, 92], [84, 70]]} sw={4} />
    <Line pts={[[110, 92], [118, 70]]} sw={4} />
    <Eye x={83} y={66} r={10} kind="shifty" look={[0.4, 0.4]} lid={SC.shell} />
    <Eye x={119} y={66} r={10} kind="shifty" look={[-0.2, 0.4]} lid={SC.shell} />
    {/* kiss-me-quick hat, perched on one eye */}
    <g transform="rotate(-16 82 50)">
      <Ink d="M64,54 Q82,46 100,54 Q96,38 82,36 Q68,38 64,54Z" fill="#fff35c" sw={3.2} />
      <Line pts={[[68, 48], [96, 48]]} sw={3} color="#ff5a5a" jitter={0} />
    </g>
    <Mouth x={100} y={114} w={22} kind="grin" />
    <Blush x={74} y={110} />
    <Blush x={126} y={110} />
    {!bare && (
      <>
        <Flame x={22} y={30} s={0.7} rot={-16} />
        <Flame x={180} y={32} s={0.6} rot={16} />
      </>
    )}
  </>
);

// ───────────────────────────── 092 MUSSEL · rock · Mussel Beach

const MU = { shell: '#4b5a86', sheen: '#8ea2d6', arm: '#ffb27a' };

const mussel: Recipe = ({ bare }) => (
  <>
    {!bare && <Ground x={100} y={188} w={80} />}
    {/* the pebble barbell, held overhead */}
    <Tube pts={[[30, 34], [100, 31], [170, 34]]} w={5} fill="#b08a5a" />
    {/* buff arms */}
    <Tube pts={[[72, 106], [46, 92], [48, 40]]} w={11} fill={MU.arm} />
    <Tube pts={[[128, 106], [154, 92], [152, 40]]} w={11} fill={MU.arm} />
    <Blob cx={52} cy={78} rx={11} ry={9} fill={MU.arm} rot={-60} />
    <Blob cx={148} cy={78} rx={11} ry={9} fill={MU.arm} rot={60} />
    <Blob cx={48} cy={36} rx={8} ry={7} fill={MU.arm} />
    <Blob cx={152} cy={36} rx={8} ry={7} fill={MU.arm} />
    <Pebble x={22} y={34} r={18} fill="#cfc6b8" />
    <Pebble x={178} y={34} r={18} fill="#c2ad8c" />
    {/* feet */}
    <Stub x={88} y={160} w={13} h={14} fill={MU.arm} foot={MU.arm} />
    <Stub x={112} y={160} w={13} h={14} fill={MU.arm} foot={MU.arm} />
    {/* the shell: a big blue-black teardrop */}
    <Shape pts={[[100, 46], [124, 60], [136, 98], [132, 140], [114, 170], [86, 170], [68, 140], [64, 98], [76, 60]]} fill={MU.shell} sketch />
    <Line pts={[[80, 64], [74, 100], [76, 138], [90, 162]]} sw={2.6} color={MU.sheen} jitter={0.3} />
    <Line pts={[[120, 64], [126, 100], [124, 138], [110, 162]]} sw={2.6} color={MU.sheen} jitter={0.3} />
    <Line pts={[[84, 150], [100, 156], [116, 150]]} sw={2} color={MU.sheen} jitter={0.3} />
    {/* rocky barnacles */}
    {[[82, 144], [116, 140], [124, 116]].map(([x, y], i) => (
      <g key={i}>
        <Poly pts={[[x - 6, y + 4], [x + 6, y + 4], [x + 3, y - 4], [x - 3, y - 4]]} fill="#e6dccb" sw={2.4} />
        <Line pts={[[x - 2, y - 3], [x + 2, y - 3]]} sw={1.6} jitter={0} />
      </g>
    ))}
    {/* sweatband */}
    <Ink d="M72,70 Q100,62 128,70 L130,80 Q100,72 70,80 Z" fill="#ff8fb1" sw={3} />
    <Eye x={89} y={94} r={10} kind="angry" look={[0, -0.5]} brow={-3} />
    <Eye x={111} y={94} r={10} kind="angry" look={[0, -0.5]} brow={3} />
    <Mouth x={100} y={118} w={16} kind="teeth" />
    <Blush x={78} y={112} />
    <Blush x={122} y={112} />
    {/* straining */}
    <Ticks x={100} y={60} r={66} n={4} from={-170} to={-10} len={7} />
    {!bare && (
      <>
        <Pebble x={40} y={178} r={7} />
        <Pebble x={160} y={180} r={6} fill="#e6dccb" />
      </>
    )}
  </>
);

// ───────────────────────────── 093 LUGWORM · sprout · Sand Spaghetti

const lugworm: Recipe = ({ bare }) => {
  const LW = { body: '#d98a78', dark: '#b8665a', light: '#f2b4a2', gill: '#e8383f', sand: '#ecd6a4', cast: '#dcc08a' };
  // the spine of the worm: out of the burrow, up and over, head at the top
  const N = 16;
  const spine: { x: number; y: number; r: number; a: number }[] = [];
  for (let i = 0; i <= N; i++) {
    const t = i / N;
    const x = 58 + Math.sin(t * Math.PI * 1.1) * 26 + t * 14;
    const y = 176 - t * 112;
    spine.push({ x, y, r: 9 + Math.pow(t, 0.7) * 12, a: 0 });
  }
  spine.forEach((s, i) => {
    const n = spine[Math.min(N, i + 1)], p = spine[Math.max(0, i - 1)];
    s.a = Math.atan2(n.y - p.y, n.x - p.x);
  });
  // a little feathery gill tuft sticking out sideways: a stem with soft barbs
  const gill = (x: number, y: number, ang: number, key: number) => {
    const c = Math.cos(ang), sn = Math.sin(ang);
    const at = (u: number, v: number): P => [x + c * u - sn * v, y + sn * u + c * v];
    const strokes: P[][] = [
      [at(0, 0), at(5, -1), at(10, 1)],
      [at(4, 0), at(6, -4)],
      [at(4, 0), at(6, 4)],
      [at(7, 0), at(10, -3)],
      [at(7, 0), at(10, 4)],
    ];
    return (
      <g key={key}>
        {strokes.map((pts, j) => <Line key={j} pts={pts} sw={4.4} jitter={0} />)}
        {strokes.map((pts, j) => <Line key={j + 9} pts={pts} sw={2} color={LW.gill} jitter={0} />)}
      </g>
    );
  };
  // a coiled sand cast: a looping rope of sand
  const coil = (cx: number, cy: number, w: number, loops: number, r: number): P[] => {
    const pts: P[] = [];
    const n = loops * 8;
    for (let i = 0; i <= n; i++) {
      const a = (i / 8) * Math.PI * 2;
      pts.push([cx - w / 2 + (i / n) * w + Math.cos(a) * r, cy + Math.sin(a) * r * 0.7]);
    }
    return pts;
  };
  const head = spine[N];
  return (
    <>
      {!bare && <Ground x={100} y={190} w={170} />}
      {/* the plate of sand spaghetti, with a fork twirled in */}
      <Ink d={blob(150, 180, 40, 8, { wob: 0.03, seed: 931 })} fill="#fffaf0" sw={3.4} />
      <Ink d={blob(150, 178, 28, 4.5, { wob: 0.03, seed: 932 })} fill="#eef2f8" sw={1.6} />
      <Tube pts={coil(150, 172, 44, 5, 7)} w={4.5} fill={LW.cast} />
      <Tube pts={coil(149, 162, 32, 4, 6.5)} w={4.5} fill="#e6cd98" />
      <Tube pts={coil(151, 153, 18, 3, 5.5)} w={4.5} fill={LW.cast} />
      <g transform="rotate(24 162 120)">
        <Tube pts={[[162, 146], [162, 98]]} w={5} fill="#d6dae4" />
        <Ink d="M154,144 L170,144 L170,150 L154,150 Z" fill="#d6dae4" sw={2.2} offset={false} />
        {[156, 162, 168].map((x) => (
          <Line key={x} pts={[[x, 150], [x, 158]]} sw={2.4} jitter={0} />
        ))}
      </g>
      {/* a sprig of seaweed for garnish */}
      <Line pts={[[134, 152], [128, 144], [131, 136], [126, 128]]} sw={5} jitter={0} />
      <Line pts={[[134, 152], [128, 144], [131, 136], [126, 128]]} sw={2.4} color="#5fae5a" jitter={0} />
      <Leaf x={129} y={142} s={0.55} rot={200} fill="#7fcf73" />
      <Leaf x={130} y={134} s={0.5} rot={-30} fill="#7fcf73" />
      {/* the back of its burrow */}
      <Ink d="M14,186 Q30,160 62,160 Q96,162 110,186 Z" fill={LW.sand} sw={3.6} />
      <Ink d={blob(62, 170, 22, 6, { wob: 0.05, seed: 933 })} fill="#b99a62" sw={2.6} />
      {/* soft fat worm: one outline, then the fill, then segment creases */}
      {spine.map((s, i) => <Dot key={`o${i}`} cx={s.x} cy={s.y} r={s.r + 2.3} />)}
      {spine.map((s, i) => <Dot key={`f${i}`} cx={s.x} cy={s.y} r={s.r} fill={i < 6 ? LW.dark : LW.body} />)}
      {spine.slice(4).map((s, i) => (
        <Dot key={`h${i}`} cx={s.x - s.r * 0.35} cy={s.y - s.r * 0.1} r={s.r * 0.35} fill={LW.light} glow opacity={0.6} />
      ))}
      {spine.slice(1, N - 1).map((s, i) => {
        const px = Math.cos(s.a + Math.PI / 2), py = Math.sin(s.a + Math.PI / 2);
        const bx = Math.cos(s.a) * 3, by = Math.sin(s.a) * 3;
        return <Line key={`c${i}`} pts={[[s.x + px * s.r * 0.85, s.y + py * s.r * 0.85], [s.x - bx, s.y - by], [s.x - px * s.r * 0.85, s.y - py * s.r * 0.85]]} sw={1.8} opacity={0.45} jitter={0} />;
      })}
      {/* feathery red gills along the middle */}
      {[5, 7, 9, 11].map((k) => {
        const s = spine[k];
        const px = Math.cos(s.a + Math.PI / 2), py = Math.sin(s.a + Math.PI / 2);
        return (
          <g key={`g${k}`}>
            {gill(s.x - px * (s.r + 1), s.y - py * (s.r + 1), s.a - Math.PI / 2 - 0.3, 0)}
            {gill(s.x + px * (s.r + 1), s.y + py * (s.r + 1), s.a + Math.PI / 2 + 0.3, 1)}
          </g>
        );
      })}
      {/* the front lip of the burrow */}
      <Ink d="M14,186 Q34,174 62,176 Q92,176 110,186 Z" fill={LW.sand} sw={3} />
      <Scribble x={26} y={178} w={20} h={4} color="#c9a86a" opacity={0.6} rot={0} />
      {/* face */}
      <Eye x={head.x - 9} y={head.y + 2} r={8.5} kind="googly" look={[0.6, 0.4]} />
      <Eye x={head.x + 9} y={head.y} r={8} kind="googly" look={[0.6, 0.4]} />
      <Mouth x={head.x + 4} y={head.y + 14} w={11} kind="tongue" />
      <Blush x={head.x - 14} y={head.y + 13} r={4.5} />
      <Blush x={head.x + 17} y={head.y + 10} r={4} />
      {!bare && (
        <>
          <Leaf x={28} y={60} s={0.9} rot={-30} fill="#7fcf73" />
          <Sparkle x={168} y={56} s={0.45} fill="#ffe9a8" />
        </>
      )}
    </>
  );
};

// ───────────────────────────── 094 HARBOUR SEAL · spook · Harbour Boo-y

const HS = { body: '#c9c3d6', spot: '#7f7894', belly: '#ebe6f4' };

const harbourseal: Recipe = ({ bare }) => (
  <>
    {/* the ghostly body, fading off into wisps */}
    <Shape pts={[[64, 96], [56, 132], [54, 164], [66, 180], [80, 168], [92, 186], [106, 170], [122, 186], [136, 168], [148, 178], [146, 132], [136, 96]]} fill={HS.body} sketch />
    <Patch cx={100} cy={140} rx={30} ry={30} fill={HS.belly} />
    {[[70, 120], [130, 124], [78, 152], [124, 156], [112, 132], [88, 136], [100, 166]].map(([x, y], i) => (
      <Blob key={i} cx={x} cy={y} rx={3.4 + (i % 2)} ry={3} fill={HS.spot} sw={1.6} />
    ))}
    {/* flippers up: wooOOooo */}
    <Shape pts={[[62, 116], [34, 92], [26, 98], [38, 112], [56, 132]]} fill={HS.body} />
    <Shape pts={[[138, 116], [166, 92], [174, 98], [162, 112], [144, 132]]} fill={HS.body} />
    {/* round, doggy head */}
    <Blob cx={100} cy={74} rx={42} ry={38} fill={HS.body} sketch />
    {[[68, 56], [130, 52], [84, 40], [118, 38], [138, 76], [62, 80], [100, 34]].map(([x, y], i) => (
      <Blob key={i} cx={x} cy={y} rx={3.4} ry={2.8} fill={HS.spot} sw={1.6} />
    ))}
    {/* whisker pads */}
    <Blob cx={89} cy={96} rx={13} ry={10} fill={HS.belly} />
    <Blob cx={111} cy={96} rx={13} ry={10} fill={HS.belly} />
    {[[86, 94], [82, 99], [92, 101], [114, 94], [118, 99], [108, 101]].map(([x, y], i) => (
      <circle key={i} cx={x} cy={y} r={1.3} fill="#1d1a2b" />
    ))}
    {[[-1, 0], [-1, 6], [1, 0], [1, 6]].map(([s, dy], i) => (
      <Line key={i} pts={[[100 + s * 20, 94 + dy], [100 + s * 38, 90 + dy * 1.5]]} sw={1.6} jitter={0.3} />
    ))}
    {/* big dark eyes and a V nose */}
    <Eye x={83} y={68} r={13} kind="googly" look={[0.2, -0.3]} />
    <Eye x={117} y={68} r={13} kind="googly" look={[0.2, -0.3]} />
    <Ink d="M93,84 Q100,80 107,84 L100,91 Z" fill="#1d1a2b" sw={2.4} offset={false} />
    <Mouth x={100} y={110} w={13} kind="o" />
    <Blush x={70} y={92} />
    <Blush x={130} y={92} />
    {!bare && (
      <>
        <Wisp x={30} y={50} s={0.8} rot={-12} />
        <Wisp x={172} y={150} s={0.7} rot={14} />
        <Sparkle x={170} y={40} s={0.45} fill="#e3d6ff" />
        <Sparkle x={26} y={150} s={0.4} fill="#e3d6ff" />
      </>
    )}
  </>
);

// ───────────────────────────── 095 TURNSTONE · gust · Flip Flop

const TS = { chestnut: '#e8995a', black: '#2f2c3a', leg: '#ff8a3d' };

const turnstone: Recipe = ({ bare }) => (
  <>
    {!bare && <Ground x={96} y={188} w={80} />}
    <Shape pts={[[58, 120], [24, 110], [28, 130], [58, 136]]} fill={TS.black} />
    {/* orange legs in flip-flops */}
    <BirdLeg x={84} y={156} len={16} fill={TS.leg} toe={6} />
    <BirdLeg x={106} y={156} len={16} fill={TS.leg} toe={6} />
    <Blob cx={88} cy={180} rx={14} ry={4} fill="#5ae0ff" sw={3} />
    <Blob cx={110} cy={180} rx={14} ry={4} fill="#ff8ad8" sw={3} />
    <Line pts={[[80, 179], [87, 172], [94, 179]]} sw={2.4} jitter={0} />
    <Line pts={[[102, 179], [109, 172], [116, 179]]} sw={2.4} jitter={0} />
    {/* white belly, tortoiseshell back */}
    <Blob cx={92} cy={130} rx={42} ry={32} fill="#fbfbff" sketch />
    <Shape pts={[[54, 124], [66, 102], [96, 94], [128, 100], [134, 116], [110, 126], [76, 130]]} fill={TS.chestnut} />
    {[[78, 110, 8], [100, 106, 7], [118, 114, 6], [66, 120, 5]].map(([x, y, r], i) => (
      <Blob key={i} cx={x} cy={y} rx={r} ry={r * 0.7} fill={TS.black} sw={2.2} rot={-20} />
    ))}
    {/* the harlequin bib */}
    <Shape pts={[[100, 104], [140, 96], [138, 112], [118, 124], [102, 120]]} fill={TS.black} />
    {/* head */}
    <Blob cx={124} cy={80} rx={25} ry={23} fill="#fbfbff" sketch />
    <Line pts={[[110, 88], [124, 92], [138, 84]]} sw={5} jitter={0.3} />
    <Line pts={[[122, 62], [134, 58]]} sw={3} jitter={0.3} />
    <Eye x={118} y={74} r={9} kind="googly" look={[0.6, -0.6]} />
    <Eye x={136} y={72} r={6.5} kind="googly" look={[0.6, -0.6]} />
    <Poly pts={[[144, 80], [166, 72], [146, 88]]} fill={TS.black} sw={3} />
    <Blush x={112} y={92} r={5} />
    {/* the flipped stone, mid-flip on a puff of wind */}
    <Swirl x={158} y={70} s={0.7} rot={-70} />
    <Line pts={[[160, 62], [170, 48]]} sw={2} opacity={0.5} />
    <Pebble x={172} y={36} r={11} fill="#cfc6b8" />
    <Ticks x={172} y={36} r={14} n={4} from={-200} to={20} len={5} />
    {!bare && (
      <>
        <Swirl x={28} y={60} s={0.8} rot={10} />
        <Pebble x={150} y={182} r={6} />
        <Pebble x={40} y={182} r={5} fill="#e6dccb" />
      </>
    )}
  </>
);

// ───────────────────────────── 096 SANDERLING · gust · Wind-Up Wader

const sanderling: Recipe = ({ bare }) => (
  <>
    {!bare && (
      <>
        <Ground x={108} y={188} w={80} />
        {/* the wave it is running from */}
        <Ink d="M-4,188 L-4,140 Q10,118 34,124 Q48,130 44,144 Q36,136 28,142 Q22,150 34,160 Q44,170 60,176 L60,188 Z" fill="#8fd3ff" sw={3.4} />
        <Line pts={[[6, 150], [14, 140]]} sw={2} color="#fff" jitter={0} />
      </>
    )}
    {/* legs: a clockwork blur */}
    <DashRing cx={108} cy={162} rx={26} ry={18} />
    <BirdLeg x={102} y={138} len={30} fill="#2f2c3a" toe={6} lean={-18} />
    <BirdLeg x={114} y={138} len={30} fill="#2f2c3a" toe={6} lean={16} />
    {/* speed lines (part of the gust) */}
    <Line pts={[[30, 96], [54, 96]]} sw={2.6} />
    <Line pts={[[24, 112], [52, 112]]} sw={2.6} />
    <Line pts={[[36, 128], [58, 128]]} sw={2.6} />
    <Shape pts={[[70, 110], [46, 104], [50, 118], [70, 124]]} fill="#c7ccd8" />
    <Blob cx={104} cy={114} rx={40} ry={28} rot={-10} fill="#f6f6fa" sketch />
    <Wing cx={96} cy={106} rx={28} ry={13} rot={-10} fill="#c7ccd8" feathers={3} />
    <Patch cx={124} cy={96} rx={6} ry={4} fill="#2f2c3a" />
    {/* the wind-up key in its back */}
    <Line pts={[[90, 92], [84, 70]]} sw={4} />
    <g transform="rotate(-14 82 58)">
      <Blob cx={72} cy={58} rx={11} ry={8} fill="#ffd34d" sw={3.2} />
      <Blob cx={92} cy={58} rx={11} ry={8} fill="#ffd34d" sw={3.2} />
      <circle cx={82} cy={60} r={3.4} fill="#ffd34d" stroke="#1d1a2b" strokeWidth={2} />
    </g>
    <Ticks x={82} y={58} r={22} n={3} from={-170} to={-110} len={6} />
    {/* head */}
    <Blob cx={140} cy={78} rx={23} ry={21} fill="#eef0f6" sketch />
    <Poly pts={[[160, 78], [190, 86], [160, 88]]} fill="#2f2c3a" sw={3} />
    <Eye x={146} y={72} r={9} kind="wide" look={[0.7, 0]} brow={-3} />
    <Eye x={130} y={74} r={7} kind="wide" look={[0.7, 0]} />
    <Blush x={140} y={92} r={5} />
    {!bare && (
      <>
        <Swirl x={18} y={68} s={0.8} rot={190} />
        <Swirl x={150} y={30} s={0.6} rot={-20} />
      </>
    )}
  </>
);

// ───────────────────────────── 097 PLAICE · splash · Plaice Holder

const plaice: Recipe = ({ bare }) => {
  // a frilly fin fringe: scalloped all the way round the flat body
  const cx = 86, cy = 100;
  const frill: P[] = [];
  for (let i = 0; i < 28; i++) {
    const a = (i / 28) * Math.PI * 2;
    const k = i % 2 ? 1 : 1.1;
    frill.push([cx + Math.cos(a) * 50 * k, cy + Math.sin(a) * 62 * k]);
  }
  return (
    <>
      {!bare && (
        <>
          <Ground x={96} y={190} w={110} />
          <Ink d={blob(90, 186, 46, 6, { wob: 0.05 })} fill="#bfe4ff" sw={3} />
        </>
      )}
      {/* tail fan, standing in its own splash */}
      <Shape pts={[[78, 160], [58, 186], [86, 178], [114, 188], [96, 160]]} fill="#c4ad84" />
      <Line pts={[[50, 176], [44, 166]]} sw={2.4} />
      <Line pts={[[122, 178], [130, 168]]} sw={2.4} />
      <Shape pts={frill} fill="#c4ad84" tension={0.6} />
      {frill.filter((_, i) => i % 2 === 0).map(([x, y], i) => (
        <Line key={i} pts={[[cx + (x - cx) * 0.86, cy + (y - cy) * 0.86], [cx + (x - cx) * 0.98, cy + (y - cy) * 0.98]]} sw={1.6} jitter={0} opacity={0.6} />
      ))}
      {/* flat speckled body */}
      <Ink d={blob(cx, cy, 40, 52, { wob: 0.035 })} fill="#d6c294" sketch />
      {[[64, 108], [100, 124], [74, 142], [62, 82], [104, 144], [86, 126], [70, 124], [96, 104]].map(([x, y], i) => (
        <Blob key={i} cx={x} cy={y} rx={5} ry={4.5} fill="#ff8a3d" sw={2.2} />
      ))}
      {/* water ripples across its back: very Splash */}
      <Line pts={[[58, 96], [66, 92], [74, 96], [82, 92]]} sw={2.4} color="#6cb8f0" jitter={0} />
      <Line pts={[[84, 156], [92, 152], [100, 156], [108, 152]]} sw={2.4} color="#6cb8f0" jitter={0} />
      {/* BOTH eyes on one side, on a bumpy ridge */}
      <Line pts={[[96, 58], [104, 66], [100, 74], [108, 82]]} sw={2.4} jitter={0.3} />
      <Eye x={96} y={60} r={10} kind="googly" look={[-0.6, 0.3]} />
      <Eye x={112} y={80} r={10} kind="googly" look={[0.7, -0.2]} />
      <g transform="rotate(-34 70 64)">
        <Mouth x={70} y={64} w={14} kind="smirk" flip />
      </g>
      <Blush x={80} y={84} />
      {/* the "SAVED" sign, held up with a fin */}
      <Line pts={[[164, 96], [168, 184]]} sw={4} jitter={0.4} />
      <g transform="rotate(6 162 86)">
        <Poly pts={[[132, 72], [194, 72], [194, 98], [132, 98]]} fill="#fffaf0" sw={3.4} />
        <Txt x={163} y={90} size={11} fill="#d7263d">SAVED!</Txt>
      </g>
      <Shape pts={[[120, 112], [142, 100], [162, 102], [158, 114], [136, 122]]} fill="#c4ad84" />
      <Line pts={[[142, 106], [156, 108]]} sw={1.6} jitter={0} />
      {!bare && (
        <>
          <Drop x={30} y={40} s={0.7} rot={-10} />
          <Drop x={22} y={120} s={0.5} />
          <Drop x={182} y={136} s={0.55} rot={14} />
        </>
      )}
    </>
  );
};

// ───────────────────────────── 098 DOGFISH · spook · Doggy Paddle

const DF = { body: '#d8c39c', belly: '#f3ead6', spot: '#6e5440', fin: '#c4ad84', ear: '#b39a70', purse: '#a8743a', eye: '#cfe39a' };

const dogfish: Recipe = ({ bare }) => {
  // spots scattered over the back and flanks (deterministic)
  const spots: [number, number, number][] = [];
  for (let i = 0; i < 34; i++) {
    const t = (i * 0.618) % 1;
    const x = 34 + t * 122;
    const top = 104 - (x - 30) * 0.16 + (x > 120 ? (x - 120) * 0.1 : 0);
    const y = top + 4 + ((i * 7) % 11) * (0.6 + t * 1.1);
    spots.push([x, y, 1.3 + ((i * 5) % 3) * 0.55 + t * 0.6]);
  }
  return (
    <>
      {!bare && <Ground x={96} y={186} w={150} />}
      <g transform="translate(0 10)">
      {/* two little dorsal fins, set far back */}
      <Shape pts={[[70, 96], [80, 76], [92, 92]]} fill={DF.fin} tension={0.5} />
      <Shape pts={[[44, 102], [50, 88], [58, 100]]} fill={DF.fin} tension={0.5} />
      {/* pelvic and anal fins underneath */}
      <Shape pts={[[78, 120], [70, 134], [90, 124]]} fill={DF.fin} tension={0.5} />
      <Shape pts={[[50, 114], [44, 126], [60, 118]]} fill={DF.fin} tension={0.5} />
      {/* the long shark tail: top lobe much bigger, wagging */}
      <Shape pts={[[34, 102], [18, 92], [2, 80], [6, 94], [12, 104], [6, 114], [16, 116], [34, 112]]} fill={DF.fin} />
      <Ticks x={10} y={98} r={14} n={3} from={150} to={230} len={6} />
      {/* far paddling fin */}
      <Shape pts={[[138, 122], [146, 146], [156, 140], [150, 122]]} fill={DF.ear} />
      {/* long slender spotty body, rounded snout */}
      <Shape pts={[[30, 102], [60, 96], [96, 88], [132, 82], [160, 80], [180, 86], [190, 98], [186, 110], [170, 118], [140, 124], [100, 124], [64, 116], [30, 112]]} fill={DF.body} sketch />
      <Patch cx={118} cy={118} rx={50} ry={5.5} fill={DF.belly} rot={-2} />
      <Patch cx={164} cy={113} rx={18} ry={4.5} fill={DF.belly} rot={-8} />
      {spots.map(([x, y, r], i) => (
        <Dot key={i} cx={x} cy={y} r={r} fill={DF.spot} />
      ))}
      {/* gill slits */}
      {[132, 138, 144].map((x) => (
        <Line key={x} pts={[[x, 100], [x - 2, 106], [x, 112]]} sw={2} opacity={0.7} jitter={0} />
      ))}
      {/* near paddling fin, mid doggy-paddle */}
      <Shape pts={[[114, 116], [106, 146], [118, 150], [128, 120]]} fill={DF.fin} />
      <Ticks x={112} y={150} r={10} n={3} from={60} to={150} len={5} />
      {/* floppy doggy ear-fin */}
      <Shape pts={[[150, 84], [162, 80], [158, 96], [150, 110], [142, 104], [144, 92]]} fill={DF.ear} />
      {/* big catshark eye, with a spooky glow */}
      <Dot cx={170} cy={94} r={13} fill="#c9b3ff" glow opacity={0.5} />
      <Blob cx={170} cy={94} rx={9.5} ry={8} fill="#fff" sw={3.2} wob={0.03} />
      <Dot cx={171} cy={95} r={6.2} fill={DF.eye} />
      <Blob cx={172} cy={95} rx={1.8} ry={5.2} fill="#1d1a2b" sw={1.4} />
      <Dot cx={168.5} cy={91.5} r={1.6} fill="#fff" />
      {/* doggy nose */}
      <Blob cx={188} cy={100} rx={4} ry={3.4} fill="#3b3848" sw={2.4} />
      <Blush x={176} y={108} r={4.5} />
      {/* happy mouth, tongue lolling, mermaid's purse clamped like a fetched toy */}
      <g transform="rotate(14 174 140)">
        {[[160, 128, -1, -1], [186, 128, 1, -1], [160, 152, -1, 1], [186, 152, 1, 1]].map(([x, y, sx, sy], i) => (
          <Line key={i} pts={[[x, y], [x + sx * 7, y + sy * 3], [x + sx * 11, y + sy * 1], [x + sx * 10, y - sy * 4], [x + sx * 7, y - sy * 2]]} sw={2.2} />
        ))}
        <Ink d="M160,128 Q173,124 186,128 Q190,140 186,152 Q173,156 160,152 Q156,140 160,128Z" fill={DF.purse} sw={3} />
        <Line pts={[[164, 134], [168, 148]]} sw={1.6} color="#d9a35a" jitter={0.2} />
      </g>
      <Line pts={[[156, 116], [166, 120], [182, 114]]} sw={3.2} />
      <Blob cx={160} cy={124} rx={4.5} ry={6.5} fill="#ff8aa8" sw={2.4} rot={20} />
      {/* ...something inside goes woof */}
      <Txt x={142} y={170} size={11} rot={-12} fill="#8b6fd6">woof</Txt>
      <Line pts={[[156, 152], [150, 156]]} sw={1.6} opacity={0.6} jitter={0} />
      <Line pts={[[160, 158], [156, 164]]} sw={1.6} opacity={0.6} jitter={0} />
      </g>
      {!bare && (
        <>
          <Wisp x={150} y={40} s={0.7} rot={10} />
          <Wisp x={40} y={52} s={0.6} rot={-12} />
          <Sparkle x={100} y={50} s={0.4} fill="#e3d6ff" />
        </>
      )}
    </>
  );
};

// ───────────────────────────── 099 STARFISH · zap · Star Turn

const starPts = (cx: number, cy: number, R: number, r: number): P[] => {
  const pts: P[] = [];
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    const rr = i % 2 ? r : R;
    pts.push([cx + Math.cos(a) * rr, cy + Math.sin(a) * rr]);
  }
  return pts;
};

const starfish: Recipe = ({ bare }) => {
  const pts = starPts(100, 108, 80, 36);
  const bulbs: [number, string][] = [[0, '#fff36b'], [2, '#5ae0ff'], [8, '#ff5a8a']];
  return (
    <>
      {!bare && <Ground x={100} y={186} w={110} />}
      <Shape pts={pts} fill="#ffa24d" tension={0.55} sketch />
      {/* knobbly bumps down each arm */}
      {[0, 2, 4, 6, 8].map((k) =>
        [0.45, 0.65].map((t, j) => {
          const [x, y] = pts[k];
          return <Dot key={`${k}${j}`} cx={100 + (x - 100) * t} cy={108 + (y - 108) * t} r={3.2 - j * 0.6} fill="#ffd08a" ring={1.4} />;
        }),
      )}
      {/* light bulbs on the arm tips, switched ON */}
      {bulbs.map(([k, c]) => {
        const [x, y] = pts[k];
        const ang = (Math.atan2(y - 108, x - 100) * 180) / Math.PI + 90;
        return (
          <g key={k} transform={`rotate(${ang} ${x} ${y})`}>
            <Dot cx={x} cy={y - 12} r={14} fill={c} glow opacity={0.35} />
            <Poly pts={[[x - 5, y + 2], [x + 5, y + 2], [x + 5, y - 5], [x - 5, y - 5]]} fill="#c9cdd8" sw={2.4} />
            <Blob cx={x} cy={y - 13} rx={8} ry={9.5} fill={c} sw={3} />
            <path d={`M${x - 3},${y - 16} q0,-4 4,-5`} stroke="#fff" strokeWidth={2} fill="none" strokeLinecap="round" />
            <Ticks x={x} y={y - 13} r={13} n={3} from={-150} to={-30} len={5} />
          </g>
        );
      })}
      <Eye x={88} y={106} r={11} kind="wide" look={[0, -0.2]} />
      <Eye x={112} y={106} r={11} kind="wide" look={[0, -0.2]} />
      <Mouth x={100} y={126} w={18} kind="tongue" />
      <Blush x={78} y={122} />
      <Blush x={122} y={122} />
      {!bare && (
        <>
          <Bolt x={30} y={30} s={0.7} rot={-14} />
          <Bolt x={172} y={168} s={0.6} rot={16} />
          <Sparkle x={168} y={34} s={0.5} />
        </>
      )}
    </>
  );
};

// ───────────────────────────── 100 HERMIT CRAB · rock · Mobile Home

const HC = { shell: '#ecd2a4', shade: '#d9b57e', crab: '#ff8a5a' };

/** The hermit crab's rocky shell-house (also used alone in its scene). */
function ShellHouse({ sign = true }: { sign?: boolean }) {
  const spiral: P[] = [];
  for (let i = 0; i < 18; i++) {
    const a = i * 0.55 + 2.2;
    const r = 30 - i * 1.5;
    spiral.push([86 + Math.cos(a) * r * 1.1, 108 + Math.sin(a) * r]);
  }
  return (
    <>
      {sign && (
        <>
          <Line pts={[[54, 70], [38, 30]]} sw={3.4} jitter={0.3} />
          <g transform="rotate(-14 34 22)">
            <Poly pts={[[10, 12], [58, 12], [58, 32], [10, 32]]} fill="#fffaf0" sw={3} />
            <Txt x={34} y={27} size={10} fill="#d7263d">TO LET</Txt>
          </g>
        </>
      )}
      {/* chimney with a puff */}
      <Poly pts={[[104, 64], [116, 62], [116, 44], [104, 46]]} fill="#d98b6b" sw={3} />
      <Line pts={[[110, 40], [106, 30], [112, 22], [108, 12]]} sw={2.2} opacity={0.5} />
      {/* sandstone whelk with a pointy spire */}
      <Shape pts={[[50, 84], [22, 54], [64, 66]]} fill={HC.shade} tension={0.5} />
      <Ink d={blob(86, 110, 52, 48, { rot: -20, wob: 0.04 })} fill={HC.shell} sketch />
      <Line pts={spiral} sw={2.6} jitter={0.4} opacity={0.8} />
      {[[58, 132], [112, 146], [70, 82], [122, 92]].map(([x, y], i) => (
        <Dot key={i} cx={x} cy={y} r={2.4} fill="#b8956a" />
      ))}
      {/* a tiny window with curtains */}
      <Poly pts={[[96, 104], [118, 104], [118, 124], [96, 124]]} fill="#bfe4ff" sw={2.8} />
      <Line pts={[[107, 104], [107, 124]]} sw={1.8} jitter={0} />
      <Line pts={[[96, 114], [118, 114]]} sw={1.8} jitter={0} />
      <Ink d="M96,104 Q102,112 98,124 L96,124 Z" fill="#ff9ccb" sw={1.6} offset={false} />
      <Ink d="M118,104 Q112,112 116,124 L118,124 Z" fill="#ff9ccb" sw={1.6} offset={false} />
    </>
  );
}

const hermitcrab: Recipe = ({ bare }) => (
  <>
    {!bare && <Ground x={104} y={188} w={130} />}
    {/* legs scuttling out from under the shell */}
    {[0, 1, 2].map((i) => {
      const pts: P[] = [[120 + i * 8, 150], [134 + i * 12, 162], [134 + i * 14, 182]];
      return (
        <g key={i}>
          <Line pts={pts} sw={9} smoothIt={false} jitter={0.4} />
          <Line pts={pts} sw={5} color={HC.crab} smoothIt={false} jitter={0} />
        </g>
      );
    })}
    <ShellHouse sign={!bare} />
    {/* the crab, peeking out of the front door */}
    <Blob cx={140} cy={138} rx={22} ry={18} fill={HC.crab} sketch />
    <Line pts={[[134, 124], [130, 96]]} sw={4} />
    <Line pts={[[148, 124], [156, 98]]} sw={4} />
    <Eye x={129} y={92} r={10} kind="googly" look={[0.5, -0.5]} />
    <Eye x={157} y={93} r={10} kind="googly" look={[0.5, -0.5]} />
    <Mouth x={142} y={142} w={14} kind="wobble" />
    <Blush x={128} y={136} r={4.5} />
    {/* one big claw, one tiny claw */}
    <Shape pts={[[156, 146], [176, 130], [192, 138], [186, 148], [196, 156], [178, 166], [160, 160]]} fill={HC.crab} />
    <Line pts={[[184, 148], [172, 150]]} sw={2.6} />
    <Shape pts={[[118, 152], [110, 162], [118, 168], [126, 158]]} fill={HC.crab} sw={3.2} />
    {!bare && (
      <>
        <Pebble x={24} y={176} r={9} />
        <Pebble x={186} y={182} r={6} fill="#e6dccb" />
      </>
    )}
  </>
);

export const FYLDE_RECIPES: Record<string, Recipe> = {
  oystercatcher, eider, cockle, shorecrab, mussel, lugworm, harbourseal, turnstone, sanderling, plaice, dogfish, starfish, hermitcrab,
};

// ═════════════════════════════ SCENES

// ───────────────────────────── 088 Shrill Seeker · Rare · "Low Tide, High Voltage"

const oystercatcherRare: Scene = {
  w: 220,
  h: 200,
  title: 'Low Tide, High Voltage',
  draw: () => (
    <>
      <Sky w={220} h={200} top="#9cc8ff" bottom="#ffe3c2" />
      {/* the sun just up over the bay */}
      <Blob cx={36} cy={66} rx={14} ry={14} fill="#ffd37a" sw={3} />
      <Cloud x={176} y={22} s={0.55} />
      {/* the far shore, and the sea way, WAY out */}
      <Ink d="M-6,66 Q30,58 60,64 L60,72 L-6,72 Z" fill="#a8d98f" sw={2.6} />
      <Poly pts={[[12, 62], [16, 46], [20, 62]]} fill="#e6dccb" sw={2.2} />
      <Ink d="M60,70 L226,66 L226,74 L60,76 Z" fill="#7fc4e8" sw={2.4} />
      {/* miles of mudflats */}
      <Ink d="M-6,74 L226,72 L226,206 L-6,206 Z" fill="#d8c39c" sw={3} />
      <Tone d="M-6,120 Q60,110 120,122 Q180,132 226,118 L226,206 L-6,206 Z" fill="#cbb48a" />
      {[[20, 90], [90, 86], [160, 92], [40, 108], [130, 104], [196, 108]].map(([x, y], i) => (
        <Line key={i} pts={[[x, y], [x + 12, y - 2], [x + 24, y]]} sw={1.6} jitter={0.4} opacity={0.5} />
      ))}
      {/* sky-blue puddles left behind */}
      <Ink d={blob(150, 98, 22, 5)} fill="#bfe4ff" sw={2.4} />
      <Ink d={blob(36, 150, 26, 6)} fill="#bfe4ff" sw={2.4} />
      {/* the ferry, stuck on the mud, waiting */}
      <g transform="rotate(-5 74 92)">
        <Ink d="M44,90 L106,90 L98,104 L52,104 Z" fill="#fffaf0" sw={2.8} />
        <Poly pts={[[58, 90], [90, 90], [88, 78], [60, 78]]} fill="#ff8a6b" sw={2.4} />
        <Windows x={63} y={81} cols={3} rows={1} dx={8} dy={0} w={5} h={5} fill="#bfe4ff" />
        <Line pts={[[50, 96], [100, 96]]} sw={2.4} color="#3f6fd8" jitter={0} />
      </g>
      <Txt x={78} y={120} size={8} font="Patrick Hand, cursive">zzz...</Txt>
      {/* the sign everyone ignores */}
      <Line pts={[[22, 128], [22, 176]]} sw={3.4} jitter={0} />
      <Note x={2} y={110} w={44} h={30} rot={-5} lines={['TIDE: OUT', 'BACK IN', '6 HRS (ISH)']} size={7} />
      {/* worm casts: the sand spaghetti crowd */}
      {[[160, 184], [190, 172], [52, 188]].map(([x, y], i) => (
        <Line key={i} pts={[[x, y], [x + 6, y - 3], [x + 2, y - 6], [x + 8, y - 8]]} sw={2.4} jitter={0} />
      ))}
      {/* a startled gull, and a cockle covering its ears */}
      <FarGull x={170} y={50} s={0.8} />
      <Ticks x={170} y={50} r={10} n={3} from={-150} to={-30} len={5} />
      <Mon id="cockle" x={186} y={138} s={0.2} />
      {/* the shriek */}
      <Mon id="oystercatcher" x={44} y={16} s={0.84} />
      <Bolt x={204} y={34} s={0.7} rot={20} />
      <Bolt x={140} y={20} s={0.5} rot={-10} />
      <Txt x={194} y={146} size={13} rot={-8} fill="#3f2f7a">PEEP!</Txt>
    </>
  ),
};

// ───────────────────────────── 094 Harbour Boo-y · Rare · "Spot the Buoy"

const harbourBuoy = (x: number, y: number, fill: string, key: number) => (
  <g key={key}>
    <Line pts={[[x, y - 14], [x, y - 28]]} sw={2.4} jitter={0} />
    <Poly pts={[[x - 4, y - 28], [x + 5, y - 25], [x - 4, y - 22]]} fill="#fff35c" sw={1.8} />
    <Blob cx={x} cy={y - 4} rx={12} ry={11} fill={fill} sw={3} />
    <Line pts={[[x - 11, y - 4], [x + 11, y - 4]]} sw={3} color="#fffaf0" jitter={0} />
  </g>
);

const harbourSealRare: Scene = {
  w: 220,
  h: 200,
  title: 'Spot the Buoy',
  draw: () => (
    <>
      <Sky w={220} h={200} top="#3c3f78" bottom="#f7a88a" />
      {[[100, 16], [150, 30], [196, 12], [60, 28]].map(([x, y], i) => (
        <Sparkle key={i} x={x} y={y} s={0.28} fill="#fff6a8" />
      ))}
      <Blob cx={206} cy={98} rx={15} ry={15} fill="#ffb86b" sw={2.8} />
      {/* the lighthouse, beam sweeping the harbour */}
      <Tone d="M30,40 L226,6 L226,60 Z" fill="#fff6a8" opacity={0.35} />
      <Poly pts={[[14, 104], [46, 104], [40, 46], [20, 46]]} fill="#e6c99a" sw={3} />
      <Line pts={[[18, 76], [42, 76]]} sw={1.6} jitter={0} opacity={0.6} />
      <Poly pts={[[16, 46], [44, 46], [42, 40], [18, 40]]} fill="#fffaf0" sw={2.4} />
      <Poly pts={[[20, 40], [40, 40], [38, 28], [22, 28]]} fill="#fff36b" sw={2.4} />
      <Poly pts={[[18, 28], [42, 28], [30, 18]]} fill="#5e6b8a" sw={2.4} />
      <Poly pts={[[26, 104], [34, 104], [34, 92], [26, 92]]} fill="#5e6b8a" sw={2} />
      {/* fishing boats in for the night */}
      <Ink d="M52,104 L226,104 L226,110 L52,110 Z" fill="#8a8aa8" sw={2.4} />
      {[[88, 0.9, '#ff6b6b'], [150, 1, '#6b9cff']].map(([x, s, hull], i) => (
        <g key={i} transform={`translate(${x} 104) scale(${s})`}>
          <Line pts={[[6, -6], [6, -38]]} sw={2.2} jitter={0} />
          <Line pts={[[6, -36], [22, -8]]} sw={1.4} jitter={0} />
          <Poly pts={[[-14, -6], [2, -6], [2, -20], [-12, -20]]} fill="#fffaf0" sw={2.2} />
          <Windows x={-9} y={-17} cols={2} rows={1} dx={6} dy={0} w={4} h={4} fill="#fff36b" />
          <Ink d="M-24,-6 L26,-6 L20,6 L-20,6 Z" fill={hull as string} sw={2.6} />
        </g>
      ))}
      <Water y={110} w={220} h={200} fill="#4f6fa8" />
      <Tone d="M192,114 L220,114 L218,120 L196,120Z M198,128 L218,128 L216,132 L202,132Z" fill="#ffd9a0" opacity={0.8} />
      <Ripples pts={[[20, 150], [60, 176], [196, 150], [150, 186]]} />
      {/* a row of buoys... and one that isn't */}
      {harbourBuoy(34, 142, '#ff8a3d', 0)}
      {harbourBuoy(204, 182, '#ff8a3d', 1)}
      <Mon id="harbourseal" x={56} y={60} s={0.6} />
      {/* the water in front: the ghost tail glows through */}
      <Tone d="M50,152 Q110,146 176,152 L176,206 L50,206 Z" fill="#4f6fa8" opacity={0.55} />
      <Line pts={[[64, 152], [86, 150], [110, 153], [134, 150], [160, 152]]} sw={2.4} jitter={0.4} />
      {/* the gull on the post can't believe it */}
      <Line pts={[[178, 110], [178, 160]]} sw={5} jitter={0} />
      <g transform="translate(178 98)">
        <Blob cx={0} cy={0} rx={10} ry={8} fill="#fbfbff" sw={2.6} />
        <Blob cx={6} cy={-9} rx={6} ry={5.5} fill="#fbfbff" sw={2.4} />
        <Poly pts={[[10, -9], [18, -7], [10, -5]]} fill="#ffd34d" sw={1.8} />
        <Dot cx={8} cy={-10} r={1.4} />
      </g>
      <Txt x={190} y={80} size={16} fill="#fffaf0">?</Txt>
      <Txt x={142} y={66} size={12} rot={-8} fill="#e3d6ff">BOO!</Txt>
      <Wisp x={36} y={180} s={0.5} rot={-10} />
    </>
  ),
};

// ───────────────────────────── 100 Mobile Home · Rare · "Des Res, Sea View"

const hermitCrabRare: Scene = {
  w: 220,
  h: 200,
  title: 'Des Res, Sea View',
  draw: () => (
    <>
      <Sky w={220} h={200} top="#8fd0ff" bottom="#e6f6ff" />
      <Sun x={196} y={26} r={11} />
      <Cloud x={112} y={22} s={0.5} />
      <LatticeTower x={30} base={84} top={16} w={24} />
      <Ink d="M-6,84 L60,84 L60,76 L-6,76Z" fill="#e8dcc0" sw={2.2} />
      <Water y={84} w={220} h={200} fill="#6fc3e8" amp={1.8} />
      <Boat x={150} y={92} s={0.55} hull="#ff8a6b" sail="#fff35c" />
      {/* the sands */}
      <Ink d="M-6,104 Q60,96 120,102 Q180,108 226,100 L226,206 L-6,206 Z" fill="#f6e2b0" sw={3} />
      {/* donkeys plodding along in the distance */}
      <Mon id="donkey" x={68} y={70} s={0.17} />
      <Mon id="donkey" x={92} y={72} s={0.15} />
      {/* the viewings: a bucket... */}
      <g>
        <Ink d="M10,140 L44,140 L40,172 L14,172 Z" fill="#6b9cff" sw={3} />
        <Ink d={blob(27, 140, 17, 4)} fill="#4f7ad8" sw={2.4} />
        <Line pts={[[10, 140], [27, 122], [44, 140]]} sw={2.2} jitter={0} />
        <Note x={4} y={174} w={42} h={14} rot={-4} lines={['TOO DAMP']} size={7} />
      </g>
      {/* ...a stick of rock in its wrapper... */}
      <g transform="rotate(-18 66 186)">
        <Ink d="M40,180 L92,180 L92,192 L40,192 Z" fill="#ff9cc9" sw={2.6} />
        <Ink d="M92,178 L102,176 L102,196 L92,194 Z" fill="#e6f6ff" sw={2} />
        <Line pts={[[52, 180], [48, 192]]} sw={2.4} color="#fffaf0" jitter={0} />
        <Line pts={[[66, 180], [62, 192]]} sw={2.4} color="#fffaf0" jitter={0} />
        <Line pts={[[80, 180], [76, 192]]} sw={2.4} color="#fffaf0" jitter={0} />
      </g>
      <Note x={92} y={160} w={42} h={14} rot={6} lines={['TOO STICKY']} size={7} />
      {/* ...and a kiss-me-quick hat */}
      <g transform="translate(164 152) rotate(10)">
        <Blob cx={0} cy={6} rx={22} ry={6} fill="#fff35c" sw={2.8} />
        <Blob cx={0} cy={-2} rx={13} ry={9} fill="#fff35c" sw={2.8} />
        <Line pts={[[-12, 2], [12, 2]]} sw={2.6} color="#ff5a5a" jitter={0} />
      </g>
      <Note x={166} y={170} w={40} h={14} rot={-6} lines={['TOO QUICK']} size={7} />
      <Mon id="hermitcrab" x={52} y={36} s={0.62} />
      {/* the board says it all */}
      <Line pts={[[206, 98], [206, 148]]} sw={3.4} jitter={0} />
      <g transform="rotate(4 192 108)">
        <Poly pts={[[170, 96], [216, 96], [216, 124], [170, 124]]} fill="#fffaf0" sw={3} />
        <Txt x={193} y={108} size={8} fill="#d7263d">TO LET</Txt>
        <Txt x={193} y={119} size={6.5} font="Patrick Hand, cursive">1 bed, sea view</Txt>
      </g>
      <Sparkle x={140} y={62} s={0.4} fill="#fff" />
      <Pebble x={134} y={186} r={6} />
    </>
  ),
};

export const FYLDE_SCENES: Record<string, Scene> = {
  'oystercatcher-88': oystercatcherRare,
  'harbourseal-94': harbourSealRare,
  'hermitcrab-100': hermitCrabRare,
};
