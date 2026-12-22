// Set 2 Fylde evolution art.
// Deep Fry Guy (082) → 285 Chip Bandit (diving, flaming black wingtips, red bandana, swiped cone of chips)
// → 286 Inferno Gull (wings of fire, flame crest, furnace-fryer belly, screech that cooks the prom).
// Over the Moon (087) → 287 Moon Drifter (a glowing lantern jelly floating up, crescent rings, tide-times card)
// → 288 Full Moon (a cratered ghost-moon bell with a face, ghost-tail tentacles, moon-phase rings).
import type { ReactNode } from 'react';
import type { Recipe } from './monsters';
import { BirdLeg, Blob, Blush, Eye, Flame, Ground, Ink, Line, Mouth, Poly, Scribble, Shape, Sparkle, Wisp, usePen } from './parts';
import { Cloud, LatticeTower, Mon, Sky, Tone, Water, Bulbs, FarGull, type P, type Scene } from './scenekit';

const GL = { body: '#fbfbff', wing: '#c0c8da', tip: '#2e2b3a', beak: '#ffd34d', spot: '#ff4f3a', leg: '#ffb3a3', fryer: '#c9ced9', oil: '#ffb04d' };
const JL = { bell: '#e3e0ff', ring: '#c7b3ff', glow: '#b9a6ff', moon: '#fff6a8', ghost: '#f3eefe' };

/** A soft radial glow (dropped by the red pen). */
function Glow({ id, cx, cy, rx, ry, color, opacity = 0.6 }: { id: string; cx: number; cy: number; rx: number; ry: number; color: string; opacity?: number }) {
  const pen = usePen();
  if (pen.redpen) return null;
  return (
    <>
      <defs>
        <radialGradient id={id}>
          <stop offset="0" stopColor={color} stopOpacity={0.95} />
          <stop offset="0.5" stopColor={color} stopOpacity={0.45} />
          <stop offset="1" stopColor={color} stopOpacity={0} />
        </radialGradient>
      </defs>
      <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill={`url(#${id})`} opacity={opacity} />
    </>
  );
}

/** One golden chip. */
function Chip({ x, y, rot = 0, s = 1 }: { x: number; y: number; rot?: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <Ink d="M-3.5,-11 L3.5,-11 L3.5,11 L-3.5,11Z" fill="#ffd56b" sw={2.4} offset={false} />
      <Line pts={[[-1, -7], [-1, 6]]} sw={1.2} color="#e0a43a" jitter={0} />
    </g>
  );
}

const mirror = (pts: P[]): P[] => pts.map(([x, y]) => [200 - x, y]);

// ───────────────────────────── 285 Chip Bandit

/** A herring-gull wing flung up: grey, scalloped trailing edge, black tip with white mirrors, on fire. */
function BanditWing({ flip }: { flip?: boolean }) {
  const f = (pts: P[]) => (flip ? mirror(pts) : pts);
  const fx = (x: number) => (flip ? 200 - x : x);
  const wing: P[] = [[80, 96], [60, 70], [38, 44], [14, 22], [18, 40], [12, 48], [28, 62], [22, 72], [40, 82], [38, 94], [56, 104], [58, 116], [76, 118]];
  const tip: P[] = [[38, 44], [14, 22], [18, 40], [12, 48], [28, 62], [22, 72], [34, 76], [40, 60]];
  return (
    <>
      {/* the wingtip is ablaze: one big fire trail streaming off it */}
      <Shape pts={f([[40, 46], [22, 12], [28, 28], [10, 10], [12, 34], [-4, 30], [6, 52], [-6, 62], [14, 70], [4, 84], [28, 80], [38, 66]])} fill="#ff7a2b" sw={3.6} tension={0.5} />
      <Shape pts={f([[36, 50], [20, 26], [18, 42], [8, 44], [16, 58], [10, 70], [26, 68], [34, 62]])} fill="#ffe066" sw={2.6} tension={0.5} />
      <Shape pts={f(wing)} fill={GL.wing} sw={4} tension={0.6} />
      <Shape pts={f(tip)} fill={GL.tip} sw={3.4} tension={0.6} />
      <circle cx={fx(24)} cy={38} r={3} fill="#fff" />
      <circle cx={fx(22)} cy={56} r={2.6} fill="#fff" />
      {[[50, 84], [62, 98], [46, 70]].map(([x, y], i) => (
        <Line key={i} pts={f([[x - 6, y - 2], [x, y + 4], [x + 2, y - 6]])} sw={2} color="#8d95aa" jitter={0.3} />
      ))}
    </>
  );
}

/** A paper cone of chips, swiped mid-dive. */
function Cone({ x, y, rot = 0, s = 1 }: { x: number; y: number; rot?: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      {[[-8, -20, -14], [-2, -24, 6], [5, -21, 18], [10, -16, 30], [-12, -15, -30]].map(([cx, cy, r], i) => (
        <Chip key={i} x={cx} y={cy} rot={r} s={0.9} />
      ))}
      <Ink d="M-16,-12 L16,-12 L2,22 Q0,25 -2,22Z" fill="#fffaf0" sw={3} />
      <Line pts={[[-12, -6], [10, -6]]} sw={1.6} color="#3a7bd5" jitter={0} />
      <Line pts={[[-9, 0], [7, 0]]} sw={1.6} color="#3a7bd5" jitter={0} />
    </g>
  );
}

const gull2: Recipe = ({ bare }) => (
  <>
    <Glow id="gull2-glow" cx={100} cy={70} rx={100} ry={70} color="#ffb04d" opacity={0.45} />
    {!bare && <Ground x={100} y={190} w={70} />}
    {/* speed lines: it's diving */}
    {[[64, 150, 40, 178], [142, 148, 166, 176], [80, 168, 64, 192]].map(([a, b, c, d], i) => (
      <Line key={i} pts={[[a, b], [c, d]]} sw={2.4} jitter={0} opacity={0.5} />
    ))}
    <BanditWing />
    <BanditWing flip />
    {/* fanned tail */}
    <Shape pts={[[84, 140], [74, 162], [92, 158], [100, 168], [108, 158], [126, 162], [116, 140]]} fill={GL.body} sw={3.6} />
    {/* body */}
    <Blob cx={100} cy={120} rx={44} ry={38} fill={GL.body} sketch />
    {/* the fryer belly, now with a bubbling oil window */}
    <Ink d="M76,112 L124,112 L128,148 Q100,156 72,148Z" fill={GL.fryer} sw={3.4} />
    <Ink d="M80,116 L120,116 L118,130 L82,130Z" fill={GL.oil} sw={2.4} offset={false} />
    <Line pts={[[84, 122], [92, 118], [100, 124], [108, 118], [116, 123]]} sw={2} color="#ffe066" jitter={0} />
    <Line pts={[[80, 140], [120, 140]]} sw={2.2} jitter={0.4} />
    {/* talons out, clutching the swiped cone */}
    <BirdLeg x={90} y={150} len={14} fill={GL.leg} toe={7} lean={-4} />
    <BirdLeg x={112} y={150} len={14} fill={GL.leg} toe={7} lean={4} />
    <Cone x={102} y={176} rot={-8} s={0.82} />
    {/* red spotty bandana knotted at the neck, tails flapping */}
    <Shape pts={[[118, 92], [136, 84], [142, 96], [130, 100]]} fill="#e8363a" sw={3} />
    <Shape pts={[[120, 96], [140, 102], [136, 112], [124, 104]]} fill="#e8363a" sw={3} />
    <Ink d="M74,92 Q100,108 128,92 L126,102 Q100,118 76,102Z" fill="#e8363a" sw={3.4} />
    {[[86, 100], [100, 106], [114, 100]].map(([x, y], i) => (
      <circle key={i} cx={x} cy={y} r={2} fill="#fff" />
    ))}
    {/* head, bigger and meaner, beak stuffed with chips */}
    <Blob cx={104} cy={62} rx={30} ry={27} fill={GL.body} sketch />
    <Chip x={150} y={70} rot={70} s={0.9} />
    <Chip x={156} y={78} rot={100} s={0.85} />
    <Shape pts={[[128, 62], [172, 68], [176, 78], [132, 80]]} fill={GL.beak} tension={0.5} />
    <Line pts={[[132, 72], [170, 74]]} sw={2} jitter={0} />
    <circle cx={166} cy={77} r={3.6} fill={GL.spot} />
    <Eye x={108} y={54} r={10} kind="angry" look={[0.6, 0.2]} brow={3.4} />
    <Eye x={130} y={52} r={6.5} kind="angry" look={[0.6, 0.2]} brow={2.4} />
    {!bare && (
      <>
        <Chip x={36} y={150} rot={-30} s={0.7} />
        <Chip x={168} y={146} rot={24} s={0.7} />
        <Sparkle x={168} y={30} s={0.4} />
      </>
    )}
  </>
);

// ───────────────────────────── 286 Inferno Gull

/** A great wing whose feathers turn to fire from the shoulder out. */
function InfernoWing({ flip }: { flip?: boolean }) {
  const f = (pts: P[]) => (flip ? mirror(pts) : pts);
  const fx = (x: number) => (flip ? 200 - x : x);
  const fire: P[] = [[84, 100], [60, 64], [30, 30], [4, 14], [14, 34], [-2, 40], [14, 56], [0, 66], [18, 78], [4, 92], [26, 100], [16, 116], [40, 116], [36, 132], [60, 128], [76, 126]];
  const inner: P[] = [[84, 102], [64, 74], [40, 50], [26, 44], [30, 58], [22, 66], [36, 76], [28, 90], [46, 98], [44, 112], [64, 116], [78, 120]];
  const grey: P[] = [[86, 104], [70, 84], [54, 72], [52, 84], [60, 92], [56, 102], [70, 110], [80, 120]];
  return (
    <>
      <Shape pts={f(fire)} fill="#ff6a2b" sw={4.2} tension={0.55} />
      <Shape pts={f(inner)} fill="#ffb04d" sw={2.8} tension={0.55} />
      <Shape pts={f(grey)} fill={GL.wing} sw={3.2} tension={0.6} />
      <Line pts={f([[66, 90], [72, 96], [70, 86]])} sw={1.8} color="#8d95aa" jitter={0.3} />
      {[[30, 64], [40, 88], [50, 60]].map(([x, y], i) => (
        <Line key={i} pts={f([[x, y], [x - 10, y - 6]])} sw={2} color="#ffe066" jitter={0.4} />
      ))}
      <Flame x={fx(8)} y={18} s={0.7} rot={flip ? 50 : -50} />
    </>
  );
}

const INFERNO_CHIPS: [number, number, number][] = [[30, 150], [172, 150], [18, 130], [184, 128], [58, 178], [146, 180]].map(([x, y], i) => [x, y, i % 2 ? 30 : -34]);

const gull3: Recipe = ({ bare }) => (
  <>
    <Glow id="gull3-glow" cx={100} cy={96} rx={110} ry={104} color="#ff7a2b" opacity={0.6} />
    {!bare && <Ground x={100} y={193} w={90} />}
    <InfernoWing />
    <InfernoWing flip />
    {/* flaming tail */}
    <Flame x={86} y={178} s={0.9} rot={-160} />
    <Flame x={114} y={178} s={0.9} rot={160} />
    <Shape pts={[[82, 146], [70, 172], [90, 166], [100, 180], [110, 166], [130, 172], [118, 146]]} fill={GL.body} sw={3.8} />
    {/* a hulking chest */}
    <Blob cx={100} cy={124} rx={42} ry={40} fill={GL.body} sketch />
    {/* the fryer belly is a furnace now: glowing door and grille */}
    <Ink d="M72,112 L128,112 L132,156 Q100,166 68,156Z" fill="#9aa1b3" sw={3.8} />
    <Ink d="M78,118 L122,118 L124,150 Q100,156 76,150Z" fill="#ff7a2b" sw={2.8} offset={false} />
    <Tone d="M84,124 L116,124 L117,146 Q100,150 83,146Z" fill="#ffe066" />
    {[86, 94, 102, 110, 118].map((x, i) => (
      <Line key={i} pts={[[x - 1, 120], [x, 150]]} sw={2.2} jitter={0} />
    ))}
    <Flame x={100} y={136} s={0.45} />
    {/* talons crushing a flaming cod */}
    <BirdLeg x={86} y={158} len={12} fill={GL.leg} toe={8} lean={-3} />
    <BirdLeg x={114} y={158} len={12} fill={GL.leg} toe={8} lean={3} />
    <g transform="translate(100 176) rotate(-4)">
      <Ink d="M-30,-2 Q0,-16 30,-2 Q0,12 -30,-2Z" fill="#ffcf73" sw={3.2} />
      <Poly pts={[[30, -2], [42, -12], [42, 8]]} fill="#ffcf73" sw={3} />
      <Scribble x={-20} y={-6} w={36} h={6} n={7} color="#c97a1e" opacity={0.7} />
    </g>
    {/* the head: flame crest, glowing eyes, beak open mid-SCREECH */}
    <Flame x={86} y={40} s={0.8} rot={-30} />
    <Flame x={100} y={34} s={1} rot={-8} />
    <Flame x={116} y={38} s={0.8} rot={16} />
    <Blob cx={104} cy={66} rx={31} ry={27} fill={GL.body} sketch />
    {/* upper beak, lower beak hinged wide open, fire pouring out */}
    <Ink d="M138,82 Q160,96 182,104 Q160,108 136,92Z" fill="#ff9f5a" sw={2.8} offset={false} />
    <Shape pts={[[128, 60], [174, 64], [184, 74], [134, 78]]} fill={GL.beak} tension={0.5} />
    <Shape pts={[[130, 82], [170, 92], [168, 100], [128, 92]]} fill={GL.beak} tension={0.5} />
    <circle cx={164} cy={96} r={3.6} fill={GL.spot} />
    <Ink d="M132,78 L172,74 L168,90 L132,84Z" fill="#a8243a" sw={2.6} offset={false} />
    <Eye x={108} y={58} r={11} kind="angry" look={[0.5, 0.1]} brow={3.8} pale />
    <Eye x={132} y={56} r={7} kind="angry" look={[0.5, 0.1]} brow={2.6} pale />
    {/* screech lines */}
    {[[186, 60, 196, 54], [188, 86, 198, 88], [180, 46, 186, 38]].map(([a, b, c, d], i) => (
      <Line key={i} pts={[[a, b], [c, d]]} sw={2.6} jitter={0} />
    ))}
    {/* cooked chips whirling off the prom */}
    {INFERNO_CHIPS.map(([x, y, r], i) => (
      <Chip key={i} x={x} y={y} rot={r} s={0.75} />
    ))}
  </>
);

// ───────────────────────────── 287 Moon Drifter

/** A crescent moon. */
function Crescent({ x, y, r, rot = 0, fill = JL.moon, sw = 2.6 }: { x: number; y: number; r: number; rot?: number; fill?: string; sw?: number }) {
  const d = `M0,${-r} A${r},${r} 0 1 0 0,${r} A${r * 0.72},${r * 0.86} 0 1 1 0,${-r}Z`;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot})`}>
      <Ink d={d} fill={fill} sw={sw} offset={false} />
    </g>
  );
}

const DRIFT_TENTACLES = [0, 1, 2, 3, 4, 5];
const DRIFT_LIGHTS: P[] = [[44, 150], [78, 172], [124, 178], [150, 150], [62, 130]];

const jelly2: Recipe = ({ bare }) => (
  <>
    <Glow id="jelly2-glow" cx={100} cy={80} rx={96} ry={80} color="#d6c4ff" opacity={0.8} />
    {/* the tide, still miles away */}
    {!bare && <Line pts={[[0, 190], [200, 190]]} sw={2.4} />}
    {!bare && <Line pts={[[150, 194], [196, 194]]} sw={1.8} opacity={0.4} />}
    {/* long flowing tentacles */}
    {DRIFT_TENTACLES.map((i) => {
      const x = 46 + i * 21.6;
      return <Line key={i} pts={[[x, 112], [x - 8, 136], [x + 6, 158], [x - 6, 176], [x + 2, 186]]} sw={3.4} color={i % 2 ? '#8f78d8' : undefined} />;
    })}
    {DRIFT_LIGHTS.map(([x, y], i) => (
      <circle key={i} cx={x} cy={y} r={3} fill="#fff6a8" stroke="#1d1a2b" strokeWidth={1.6} />
    ))}
    {/* frilly oral arms */}
    <Shape pts={[[84, 112], [78, 140], [88, 160], [94, 138], [100, 166], [106, 138], [112, 160], [122, 140], [116, 112]]} fill="#c9b8ff" sw={3.2} />
    {/* the lantern bell */}
    <Ink d="M24,112 Q20,26 100,22 Q180,26 176,112 Q160,122 144,112 Q130,124 116,112 Q100,124 84,112 Q70,124 56,112 Q40,122 24,112Z" fill={JL.bell} sketch />
    {/* the lantern light inside: a little moon glowing through the bell */}
    <Glow id="jelly2-core" cx={100} cy={70} rx={56} ry={44} color="#fff3a0" opacity={0.95} />
    <Tone d="M40,60 Q50,36 78,30 Q56,46 50,68Z" fill="#fff" opacity={0.75} />
    {/* lantern cap and carry-hoop on top */}
    <Ink d="M84,24 Q100,14 116,24 L112,30 Q100,24 88,30Z" fill="#8f78d8" sw={2.8} />
    <Ink d="M92,20 Q92,4 100,4 Q108,4 108,20" fill="none" sw={3} />
    {/* the four rings have become glowing crescents */}
    <Crescent x={64} y={62} r={11} rot={-20} />
    <Crescent x={136} y={62} r={11} rot={200} />
    <Crescent x={60} y={96} r={9} rot={10} />
    <Crescent x={140} y={96} r={9} rot={170} />
    <Eye x={86} y={76} r={11} kind="sleepy" look={[0, 0.3]} />
    <Eye x={114} y={76} r={11} kind="sleepy" look={[0, 0.3]} />
    <Mouth x={100} y={96} w={12} kind="o" />
    <Blush x={74} y={90} />
    <Blush x={126} y={90} />
    {/* holding up the tide times, hopefully */}
    <Line pts={[[164, 110], [172, 132], [168, 148]]} sw={3.2} />
    <g transform="translate(168 158) rotate(8)">
      <Ink d="M-15,-12 L15,-12 L15,14 L-15,14Z" fill="#fffaf0" sw={2.6} />
      <text x={0} y={-3} fontSize={6.5} fontFamily="Patrick Hand, cursive" textAnchor="middle" fill="#1d1a2b">TIDE</text>
      <text x={0} y={7} fontSize={6.5} fontFamily="Patrick Hand, cursive" textAnchor="middle" fill="#d7263d">??:??</text>
    </g>
    {!bare && (
      <>
        <Sparkle x={18} y={28} s={0.45} fill="#fff6a8" />
        <Sparkle x={186} y={40} s={0.35} fill="#fff" />
        <Wisp x={20} y={150} s={0.6} rot={-10} />
      </>
    )}
  </>
);

// ───────────────────────────── 288 Full Moon

/** The four rings as moon phases. */
function Phase({ x, y, r, k }: { x: number; y: number; r: number; k: number }) {
  const pen = usePen();
  const shade = pen.fill('#6b55b8');
  const d = [
    `M0,${-r} A${r},${r} 0 0 1 0,${r}Z`,
    `M0,${-r} A${r * 0.4},${r} 0 0 1 0,${r} A${r},${r} 0 0 1 0,${-r}Z`,
    `M0,${-r} A${r},${r} 0 0 0 0,${r}Z`,
    `M0,${-r} A${r * 0.4},${r} 0 0 0 0,${r} A${r},${r} 0 0 0 0,${-r}Z`,
  ][k];
  return (
    <g transform={`translate(${x} ${y})`}>
      <Blob cx={0} cy={0} rx={r} ry={r} fill={JL.moon} sw={2.6} />
      <path d={d} fill={shade} opacity={0.7} />
    </g>
  );
}

const GHOST_TAILS: P[][] = [
  [[34, 128], [22, 150], [30, 170], [16, 188]],
  [[62, 136], [54, 160], [64, 178], [54, 196]],
  [[138, 136], [146, 160], [136, 178], [146, 196]],
  [[166, 128], [178, 150], [170, 170], [184, 188]],
];

const jelly3: Recipe = ({ bare }) => {
  const craters: [number, number, number][] = [[54, 52, 7], [150, 46, 6], [40, 92, 5], [162, 92, 8], [128, 26, 4], [70, 26, 4]];
  const tails: ReactNode[] = GHOST_TAILS.map((pts, i) => (
    <g key={i}>
      <Line pts={pts} sw={9} color="#cbbcff" jitter={0.4} opacity={0.6} />
      <Line pts={pts} sw={3.4} jitter={0.6} />
      <Wisp x={pts[3][0]} y={pts[3][1] - 4} s={0.42} rot={i < 2 ? 20 : -20} />
    </g>
  ));
  return (
    <>
      <Glow id="jelly3-glow" cx={100} cy={84} rx={110} ry={100} color="#c9b2ff" opacity={0.85} />
      {tails}
      {/* ghostly oral arms: three wavy sheets trailing off into wisps */}
      {[[76, -1], [100, 0], [124, 1]].map(([x, d], i) => (
        <Ink key={i} d={`M${x - 10},118 Q${x - 16 + d * 8},144 ${x - 6 + d * 10},160 Q${x - 14 + d * 14},178 ${x - 2 + d * 16},192 Q${x + 4 + d * 14},178 ${x + 10 + d * 12},184 Q${x + 6 + d * 10},160 ${x + 12 + d * 6},140 Q${x + 12},126 ${x + 10},118Z`} fill={JL.ghost} sw={3.2} opacity={0.92} />
      ))}
      {/* the full-moon bell: round, cratered, with a scalloped hem */}
      <Ink d="M14,112 Q8,16 100,12 Q192,16 186,112 Q172,126 156,114 Q142,130 128,116 Q114,132 100,118 Q86,132 72,116 Q58,130 44,114 Q28,126 14,112Z" fill="#fff9d6" sketch sw={5} />
      <Tone d="M20,96 Q14,40 60,22 Q30,52 34,100Z" fill="#fff" opacity={0.8} />
      <Tone d="M180,96 Q184,48 150,24 Q172,56 168,104Z" fill="#e8dcff" opacity={0.8} />
      {craters.map(([x, y, r], i) => (
        <Blob key={i} cx={x} cy={y} rx={r} ry={r * 0.8} fill="#efe2a8" sw={2.2} />
      ))}
      {/* the moon rings, now the phases of the moon */}
      <Phase x={44} y={72} r={9} k={0} />
      <Phase x={156} y={70} r={9} k={1} />
      <Phase x={78} y={40} r={7} k={2} />
      <Phase x={122} y={40} r={7} k={3} />
      {/* the face: half-lidded, spooky, smug */}
      <Eye x={80} y={72} r={14} kind="sleepy" look={[0, 0.2]} lid="#d9c4ff" />
      <Eye x={120} y={72} r={14} kind="sleepy" look={[0, 0.2]} lid="#d9c4ff" />
      <Mouth x={100} y={98} w={22} kind="fangs" />
      <Blush x={60} y={92} r={7} />
      <Blush x={140} y={92} r={7} />
      {!bare && (
        <>
          <Sparkle x={14} y={22} s={0.45} fill="#fff6a8" />
          <Sparkle x={188} y={150} s={0.4} fill="#fff" />
          <Crescent x={190} y={20} r={7} rot={30} />
        </>
      )}
    </>
  );
};

export const FY_Q_RECIPES: Record<string, Recipe> = { gull2, gull3, jelly2, jelly3 };

// ───────────────────────────── 286 Inferno Gull · Rare · the Golden Mile

/** A chip-shop front on the Golden Mile. */
function Shop({ x, w, h, sign, awn }: { x: number; w: number; h: number; sign: string; awn: string }) {
  const top = 168 - h;
  return (
    <g>
      <Ink d={`M${x},168 L${x},${top} L${x + w},${top} L${x + w},168Z`} fill="#fff1d6" sw={2.6} />
      <Ink d={`M${x - 2},${top + 4} L${x + w + 2},${top + 4} L${x + w + 2},${top + 14} L${x - 2},${top + 14}Z`} fill={sign} sw={2.2} offset={false} />
      <Ink d={`M${x - 3},${top + 22} L${x + w + 3},${top + 22} L${x + w},${top + 30} L${x},${top + 30}Z`} fill={awn} sw={2} offset={false} />
      <Ink d={`M${x + 4},${top + 34} L${x + w - 4},${top + 34} L${x + w - 4},166 L${x + 4},166Z`} fill="#ffe7a0" sw={2} offset={false} />
    </g>
  );
}

/** A little holidaymaker with an empty tray and flying chips. */
function Punter({ x, y, shirt, flip }: { x: number; y: number; shirt: string; flip?: boolean }) {
  const s = flip ? -1 : 1;
  return (
    <g transform={`translate(${x} ${y}) scale(${s} 1)`}>
      <Line pts={[[-3, 0], [-4, 12]]} sw={2.6} jitter={0} />
      <Line pts={[[3, 0], [4, 12]]} sw={2.6} jitter={0} />
      <Ink d="M-7,-16 L7,-16 L6,2 L-6,2Z" fill={shirt} sw={2.2} />
      <Blob cx={0} cy={-23} rx={6} ry={6} fill="#ffd9b8" sw={2.2} />
      <circle cx={-2} cy={-23} r={1.2} fill="#1d1a2b" />
      <circle cx={2} cy={-23} r={1.2} fill="#1d1a2b" />
      <ellipse cx={0} cy={-19.5} rx={1.4} ry={1.8} fill="#1d1a2b" />
      <Line pts={[[6, -12], [14, -22]]} sw={2.2} jitter={0} />
      <Ink d="M10,-26 L22,-26 L20,-22 L12,-22Z" fill="#fffaf0" sw={1.8} offset={false} />
      <Chip x={16} y={-34} rot={20} s={0.45} />
      <Chip x={22} y={-40} rot={-30} s={0.45} />
    </g>
  );
}

const gull3Rare: Scene = {
  w: 220,
  h: 200,
  title: 'Every Chip on the Golden Mile',
  draw: () => (
    <>
      <Sky w={220} h={200} top="#5a1f4a" bottom="#ff9a4a" />
      <Tone d="M-6,120 Q110,100 226,118 L226,170 L-6,170Z" fill="#ffc96b" opacity={0.6} />
      <Cloud x={40} y={30} s={0.8} fill="#a04a6a" />
      <Cloud x={190} y={20} s={0.9} fill="#b0566a" />
      {/* the Tower behind the prom */}
      <LatticeTower x={190} base={150} top={52} w={40} lights />
      {/* the sea glimpsed to the left */}
      <Water y={140} w={60} h={168} fill="#5a7ab8" amp={2} period={14} />
      {/* the Golden Mile shopfronts */}
      <Shop x={50} w={36} h={54} sign="#ff4f6a" awn="#fff35c" />
      <Shop x={90} w={40} h={62} sign="#3ab0ff" awn="#ff6b6b" />
      <Shop x={134} w={34} h={50} sign="#8dff8a" awn="#ff8fd0" />
      <Bulbs x0={-6} x1={226} y={100} sag={10} n={16} />
      {/* the prom */}
      <Ink d="M-6,168 L226,168 L226,206 L-6,206Z" fill="#d9c9a8" sw={3} />
      <Line pts={[[-6, 182], [226, 182]]} sw={1.4} jitter={0.4} opacity={0.5} />
      <Punter x={30} y={186} shirt="#3ab0ff" />
      <Punter x={190} y={188} shirt="#ff6b8a" flip />
      <Punter x={150} y={192} shirt="#8dff8a" flip />
      <FarGull x={20} y={60} s={0.5} />
      <Mon id="gull3" x={36} y={-14} s={0.7} />
      <Sparkle x={206} y={130} s={0.35} />
    </>
  ),
};

// ───────────────────────────── 288 Full Moon · Rare · Fleetwood

function Lighthouse({ x, base, h, beam }: { x: number; base: number; h: number; beam?: boolean }) {
  const pen = usePen();
  const top = base - h;
  return (
    <g>
      {beam && !pen.redpen && <path d={`M${x},${top + 6} L${x - 70},${top - 14} L${x - 70},${top + 22}Z`} fill="#fff6a8" opacity={0.35} />}
      <Ink d={`M${x - 8},${base} L${x - 5},${top + 10} L${x + 5},${top + 10} L${x + 8},${base}Z`} fill="#f2e6c8" sw={2.6} />
      <Line pts={[[x - 7, base - h * 0.35], [x + 7, base - h * 0.35]]} sw={1.6} jitter={0} />
      <Line pts={[[x - 6, base - h * 0.65], [x + 6, base - h * 0.65]]} sw={1.6} jitter={0} />
      <Ink d={`M${x - 5},${top + 10} L${x - 5},${top + 2} L${x + 5},${top + 2} L${x + 5},${top + 10}Z`} fill="#fff36b" sw={2.2} offset={false} />
      <Poly pts={[[x - 7, top + 2], [x + 7, top + 2], [x, top - 6]]} fill="#d7263d" sw={2.2} />
    </g>
  );
}

const jelly3Rare: Scene = {
  w: 220,
  h: 200,
  title: 'The Tide Daren\u2019t Come Back',
  draw: () => (
    <>
      <Sky w={220} h={200} top="#1c1640" bottom="#5a4a9a" />
      <Sparkle x={14} y={18} s={0.3} fill="#fff" />
      <Sparkle x={206} y={30} s={0.35} fill="#fff6a8" />
      <Sparkle x={200} y={96} s={0.25} fill="#fff" />
      {/* the giant ghost moon rising over the bay */}
      <Mon id="jelly3" x={18} y={-6} s={0.92} />
      {/* the far shore, Fleetwood's prom and lighthouse */}
      <Ink d="M-6,150 L226,146 L226,206 L-6,206Z" fill="#3a3466" sw={3} />
      <Lighthouse x={196} base={148} h={48} beam />
      <Ink d="M126,150 L172,148 L172,140 L126,142Z" fill="#6a5f9a" sw={2.2} offset={false} />
      {/* wide empty sands */}
      <Ink d="M-6,160 Q110,152 226,162 L226,206 L-6,206Z" fill="#c9b98a" sw={3} />
      <Tone d="M-6,170 Q110,164 226,172 L226,206 L-6,206Z" fill="#b5a476" opacity={0.6} />
      {/* the tide, legging it out to sea, with a scared face */}
      <Ink d="M-6,190 Q30,182 60,190 Q80,196 100,190 L100,206 L-6,206Z" fill="#6a8ac8" sw={2.6} />
      <circle cx={30} cy={194} r={1.6} fill="#1d1a2b" />
      <circle cx={40} cy={194} r={1.6} fill="#1d1a2b" />
      <Ink d="M32,199 Q35,197 38,199 Q35,201 32,199Z" fill="#1d1a2b" sw={1.2} offset={false} />
      {[[104, 188, 116, 186], [106, 196, 120, 196]].map(([a, b, c, d], i) => (
        <Line key={i} pts={[[a, b], [c, d]]} sw={1.8} jitter={0} />
      ))}
      {/* stranded ripples and a bucket */}
      <Line pts={[[130, 176], [150, 178], [170, 176]]} sw={1.6} jitter={0.4} opacity={0.6} />
      <Ink d="M154,184 L166,184 L164,196 L156,196Z" fill="#ff6b6b" sw={2} />
    </>
  ),
};

export const FY_Q_SCENES: Record<string, Scene> = { 'gull3-286': gull3Rare, 'jelly3-288': jelly3Rare };
