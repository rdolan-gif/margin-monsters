// Evolution art (Set 2): Thunder Coo (pigeon2) and Crabmageddon (crab2).
import type { Recipe } from './monsters';
import type { Scene } from './scenekit';
import { Blob, BirdLeg, Blush, Bolt, Drop, Eye, Ground, Ink, Line, Mouth, Pebble, Poly, Scribble, Shape, Sparkle, Ticks, usePen } from './parts';

type P = [number, number];

/** A smug half-lid dropped over an eye (Thunder Coo cannot be bothered). */
function Lid({ x, y, r, fill, tilt = 0 }: { x: number; y: number; r: number; fill: string; tilt?: number }) {
  const d = `M${x - r - 1.5},${y + 1 + tilt} Q${x},${y - r * 1.7} ${x + r + 1.5},${y + 1 - tilt} Q${x},${y + 3} ${x - r - 1.5},${y + 1 + tilt}Z`;
  return <Ink d={d} fill={fill} sw={3} offset={false} />;
}

/** A little electric crackle: a short yellow zig-zag with an ink edge. */
function Crackle({ pts, sw = 3 }: { pts: P[]; sw?: number }) {
  return (
    <g>
      <Line pts={pts} sw={sw + 3} smoothIt={false} jitter={0.3} />
      <Line pts={pts} sw={sw} color="#fff04d" smoothIt={false} jitter={0} />
    </g>
  );
}

// ───────────────────────────── 205 THUNDER COO

const PG = { body: '#a7b0c8', dark: '#6f7896', wing: '#8d97b2', tail: '#7d86a1', neck: '#9ad9b5', neck2: '#b38be6', beak: '#3b3848', leg: '#ff8aa8', zap: '#fff04d', tram: '#ffe14d' };

const pigeon2: Recipe = ({ bare }) => (
  <>
    {/* speed lines: it is doing four seconds Altrincham to Bury */}
    {!bare &&
      [[4, 70, 40], [0, 96, 30], [8, 128, 34], [2, 150, 22]].map(([x, y, w], i) => (
        <Line key={i} pts={[[x, y], [x + w, y - 4]]} sw={3} jitter={0.6} opacity={0.7} />
      ))}
    {!bare && <Bolt x={30} y={30} s={0.9} rot={-18} />}
    {!bare && <Bolt x={186} y={100} s={0.7} rot={20} />}
    {/* the tram wire it is surfing, sloping uphill (it does not care) */}
    <Line pts={[[0, 186], [200, 150]]} sw={3.4} jitter={0} />
    <g transform="rotate(-10 100 160)">
      {/* jagged storm tail */}
      <Poly pts={[[58, 118], [14, 92], [28, 108], [2, 114], [26, 122], [8, 138], [58, 134]]} fill={PG.tail} sw={4} />
      <Line pts={[[22, 112], [48, 122]]} sw={2} color={PG.zap} jitter={0} />
      {/* back wing flung up, its trailing edge a lightning zig-zag */}
      <Poly pts={[[116, 100], [100, 62], [74, 28], [36, 4], [52, 30], [34, 34], [62, 54], [42, 60], [72, 78], [56, 86], [90, 104]]} fill={PG.dark} sw={4.2} />
      <Poly pts={[[88, 56], [70, 34], [80, 50], [72, 52], [90, 72], [86, 60], [94, 62]]} fill={PG.zap} sw={2.4} />
      {/* the pantograph surfboard, nicked off a tram roof */}
      <Ink d="M38,160 Q40,150 64,150 L150,150 Q174,150 178,158 Q170,166 150,166 L56,166 Q40,166 38,160Z" fill={PG.tram} sw={4} sketch />
      <Line pts={[[50, 158], [168, 158]]} sw={2.6} jitter={0.4} />
      <Line pts={[[70, 166], [84, 178], [98, 166]]} sw={3} smoothIt={false} jitter={0.4} />
      <Line pts={[[120, 166], [134, 178], [148, 166]]} sw={3} smoothIt={false} jitter={0.4} />
      {/* legs braced like a pro */}
      <BirdLeg x={82} y={128} len={18} fill={PG.leg} lean={-5} />
      <BirdLeg x={116} y={128} len={18} fill={PG.leg} lean={5} />
      {/* big puffed body */}
      <Blob cx={98} cy={108} rx={50} ry={34} fill={PG.body} sketch />
      <Blob cx={112} cy={116} rx={26} ry={16} fill="#c3cadd" sw={0} />
      {/* front wing: a jagged bolt swept back */}
      <Poly pts={[[118, 100], [62, 96], [76, 106], [42, 112], [74, 118], [54, 132], [112, 124]]} fill={PG.wing} sw={4} />
      <Line pts={[[66, 112], [104, 112]]} sw={2} jitter={0.4} opacity={0.6} />
      {/* electric iridescent ruff */}
      <Blob cx={128} cy={90} rx={30} ry={24} fill={PG.neck} sketch />
      <Scribble x={108} y={88} w={30} h={8} n={7} color={PG.neck2} opacity={0.85} sw={2.6} />
      <Crackle pts={[[106, 100], [116, 92], [122, 102], [134, 90], [140, 100], [152, 90]]} sw={2.6} />
      {/* lightning crest */}
      <Poly pts={[[126, 46], [104, 22], [120, 24], [106, 0], [142, 30], [128, 30], [144, 40]]} fill={PG.zap} sw={3.6} />
      {/* head */}
      <Blob cx={140} cy={60} rx={27} ry={23} fill={PG.body} sketch />
      <Poly pts={[[162, 58], [184, 66], [162, 72]]} fill={PG.beak} sw={3.2} />
      <circle cx={162} cy={56} r={4} fill="#fff" stroke="#1d1a2b" strokeWidth={1.8} />
      {/* the same swirly eyes, now with smug lids */}
      <Eye x={147} y={58} r={10} kind="swirl" />
      <Eye x={128} y={58} r={8.5} kind="swirl" />
      <Lid x={147} y={58} r={10} fill={PG.body} tilt={-1} />
      <Lid x={128} y={58} r={8.5} fill={PG.body} tilt={1} />
      <Line pts={[[136, 42], [148, 38], [158, 42]]} sw={3.4} jitter={0.3} />
      <Line pts={[[160, 72], [166, 74]]} sw={2.6} jitter={0} />
      <Blush x={140} y={76} r={5} />
    </g>
    {/* sparks where the board meets the wire */}
    <Sparkle x={36} y={178} s={1.1} />
    <Sparkle x={178} y={154} s={0.9} />
    <Crackle pts={[[24, 182], [14, 172], [22, 168], [8, 158]]} />
    <Crackle pts={[[190, 146], [196, 134], [188, 130], [196, 118]]} />
    <Ticks x={140} y={58} r={36} n={3} from={-60} to={10} len={8} />
  </>
);

// ───────────────────────────── 206 CRABMAGEDDON

const CR = { shell: '#f6a183', plate: '#e07f62', leg: '#f08a6c', tip: '#7a3b2c', rock: '#c8bfa8', wall: '#cbc3b3', wall2: '#b4ab99' };

/** A barnacle: a little volcano of shell. */
function Barnacle({ x, y, r = 5 }: { x: number; y: number; r?: number }) {
  const pen = usePen();
  return (
    <g>
      <Blob cx={x} cy={y} rx={r} ry={r * 0.8} fill="#efe7d8" sw={2.4} wob={0.12} n={6} />
      <ellipse cx={x} cy={y - r * 0.1} rx={r * 0.35} ry={r * 0.25} fill={pen.ink} />
    </g>
  );
}

/** A harbour-wall block, tumbling. */
function Block({ x, y, w = 16, h = 11, rot = 0, fill = CR.wall }: { x: number; y: number; w?: number; h?: number; rot?: number; fill?: string }) {
  return (
    <g transform={`rotate(${rot} ${x} ${y})`}>
      <Poly pts={[[x - w / 2, y - h / 2], [x + w / 2, y - h / 2], [x + w / 2, y + h / 2], [x - w / 2, y + h / 2]]} fill={fill} sw={3} />
    </g>
  );
}

/** One long spider-crab leg with a dark tip. */
function CrabLeg({ pts }: { pts: P[] }) {
  const n = pts.length;
  const tip = pts[n - 1];
  const prev = pts[n - 2];
  const tx = prev[0] + (tip[0] - prev[0]) * 0.7;
  const ty = prev[1] + (tip[1] - prev[1]) * 0.7;
  return (
    <g>
      <Line pts={pts} sw={12} smoothIt={false} jitter={0.6} />
      <Line pts={pts} sw={6.5} color={CR.leg} smoothIt={false} jitter={0} />
      <Line pts={[[tx, ty], tip]} sw={5} color={CR.tip} jitter={0} />
      {pts.slice(1, -1).map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={5} fill={CR.plate} stroke="#1d1a2b" strokeWidth={2.6} />
      ))}
    </g>
  );
}

const crab2: Recipe = ({ bare }) => (
  <>
    {!bare && <Ground x={100} y={190} w={170} />}
    {/* the bit of harbour wall it just walked through */}
    {!bare && (
      <g>
        {[
          [190, 36, 22], [190, 58, 22], [182, 80, 22], [190, 102, 22], [180, 124, 22], [190, 146, 22], [178, 168, 22], [192, 190, 22],
          [202, 80, 0], [202, 124, 0], [200, 168, 0],
        ].map(([x, y], i) => (
          <Block key={i} x={x} y={y} w={22} h={20} rot={(i % 3) - 1} fill={i % 2 ? CR.wall : CR.wall2} />
        ))}
        <Block x={154} y={24} w={18} h={15} rot={28} />
        <Block x={174} y={12} w={12} h={10} rot={-30} fill={CR.wall2} />
        <Block x={160} y={186} w={18} h={12} rot={-10} />
        <Pebble x={146} y={190} r={5} fill={CR.wall2} />
        <Ticks x={160} y={24} r={14} n={3} from={-210} to={-130} len={6} />
      </g>
    )}
    {/* eight long, powerful legs */}
    {[-1, 1].map((s) =>
      [0, 1, 2, 3].map((i) => {
        const m = (x: number) => 100 + s * x;
        return <CrabLeg key={`${s}${i}`} pts={[[m(36), 122 + i * 7], [m(62 + i * 6), 84 + i * 16], [m(80 + i * 5), 132 + i * 8], [m(86 + i * 3), 188]]} />;
      }),
    )}
    {/* arms up to the claws */}
    <CrabLeg pts={[[60, 108], [30, 112], [30, 92]]} />
    <CrabLeg pts={[[142, 106], [170, 104], [172, 84]]} />
    {/* boulder shell, armour-plated and spiky */}
    <Poly
      pts={[[46, 126], [40, 106], [52, 100], [48, 82], [64, 82], [64, 64], [80, 72], [88, 52], [100, 66], [112, 50], [120, 70], [136, 62], [136, 82], [152, 82], [148, 100], [160, 106], [154, 126], [138, 150], [100, 160], [62, 150]]}
      fill={CR.shell}
      sw={5}
    />
    <Line pts={[[64, 96], [82, 88], [100, 94], [118, 88], [136, 96]]} sw={3} jitter={0.5} />
    <Line pts={[[56, 124], [72, 130]]} sw={2.4} jitter={0.6} opacity={0.6} />
    <Line pts={[[144, 124], [128, 130]]} sw={2.4} jitter={0.6} opacity={0.6} />
    <Pebble x={66} y={112} r={8} fill={CR.rock} />
    <Pebble x={136} y={112} r={6} fill="#d9cdb5" />
    <Pebble x={104} y={78} r={5} fill="#e6dccb" />
    <Barnacle x={80} y={106} r={5} />
    <Barnacle x={124} y={102} r={4} />
    <Barnacle x={142} y={92} r={4.5} />
    <Barnacle x={92} y={146} r={3.5} />
    {/* a strand of seaweed it has not noticed */}
    <Line pts={[[64, 84], [56, 98], [62, 110], [54, 122]]} sw={4.5} color="#5fae6a" jitter={0.5} />
    {/* eye stalks, eyes up at the falling wall: oh no */}
    <Line pts={[[92, 64], [86, 40]]} sw={4.5} />
    <Line pts={[[108, 62], [116, 36]]} sw={4.5} />
    <Eye x={85} y={33} r={10} kind="googly" look={[0.6, -0.6]} />
    <Eye x={117} y={29} r={10} kind="googly" look={[0.7, -0.5]} />
    <Line pts={[[74, 20], [90, 15]]} sw={3.4} jitter={0.3} />
    <Line pts={[[110, 12], [126, 16]]} sw={3.4} jitter={0.3} />
    <Mouth x={100} y={134} w={24} kind="wobble" />
    <Blush x={76} y={130} r={7} />
    <Blush x={124} y={130} r={7} />
    {!bare && <Drop x={136} y={42} s={0.55} rot={20} />}
    {/* one HUGE rock claw (pinching a fishing boat for scale), one merely big one */}
    <g transform="rotate(-8 32 70)">
      <Shape pts={[[12, 98], [4, 74], [10, 54], [6, 20], [24, 40], [38, 52], [46, 24], [58, 54], [56, 84], [36, 100]]} fill={CR.shell} sw={4.6} sketch />
      <Line pts={[[22, 50], [30, 58], [40, 50]]} sw={3} />
      <Pebble x={22} y={78} r={8} fill={CR.rock} />
      <Barnacle x={44} y={84} r={4} />
      <Pebble x={46} y={64} r={4} fill="#d9cdb5" />
    </g>
    <g transform="rotate(-6 28 24)">
      <Ink d="M12,22 L44,22 L38,33 L18,33Z" fill="#8fd3ff" sw={2.8} />
      <Line pts={[[28, 22], [28, 4]]} sw={2.2} jitter={0} />
      <Shape pts={[[29, 5], [40, 18], [29, 18]]} fill="#fff" sw={2} />
    </g>
    <g transform="rotate(10 172 66)">
      <Shape pts={[[158, 88], [152, 68], [156, 44], [168, 58], [176, 42], [186, 60], [184, 80], [172, 92]]} fill={CR.shell} sw={4.2} />
      <Line pts={[[162, 58], [168, 64], [174, 58]]} sw={2.6} />
      <Barnacle x={166} y={78} r={4} />
    </g>
  </>
);

export const EVO_PC_RECIPES: Record<string, Recipe> = { pigeon2, crab2 };
export const EVO_PC_SCENES: Record<string, Scene> = {};
