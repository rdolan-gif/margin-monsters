// Evolution art (Set 2 pilot): the Snatchdaw line.
// 001 Snatchdaw (the cheeky chip thief) → 201 Grabdaw (master thief: mask, swag bag, ghostly aura)
// → 202 Chip Tyrant (the Jackdaw King: wings spread, chip-fork crown, cape, ghost-flame wingtips).
// Every stage keeps the family look: silver-grey nape, black cap and face, pale side-eyes, stubby
// dark beak with a chip in it.
import type { ReactNode } from 'react';
import type { Recipe } from './monsters';
import { Blob, BirdLeg, Blush, Eye, Ground, Ink, Line, Poly, Scribble, Shape, Sparkle, Wisp, usePen } from './parts';
import { Cloud, FarGull, Mon, Rain, Sky, Tone, Water, type P, type Scene } from './scenekit';

const JD = { body: '#4a4759', wing: '#3d3a4c', nape: '#b9bdcc', beak: '#3a3746', leg: '#35323f', feather: '#8d8aa3' };
const SPOOK = { aura: '#b48cff', glow: '#d9c4ff', deep: '#5b2a86', mask: '#7a3fb0', flame: '#c9a6ff', pale: '#f3eefe' };

/** Un-outlined tone patch that goes through the pen. */
function Patch(p: { cx: number; cy: number; rx: number; ry: number; fill: string; opacity?: number }) {
  const pen = usePen();
  return <ellipse cx={p.cx} cy={p.cy} rx={p.rx} ry={p.ry} fill={pen.fill(p.fill)} opacity={p.opacity} />;
}

/** A soft spectral glow (dropped entirely by the red pen). */
function Aura({ id, cx, cy, rx, ry, opacity = 0.55 }: { id: string; cx: number; cy: number; rx: number; ry: number; opacity?: number }) {
  const pen = usePen();
  if (pen.redpen) return null;
  return (
    <>
      <defs>
        <radialGradient id={id}>
          <stop offset="0" stopColor={SPOOK.aura} stopOpacity={0.9} />
          <stop offset="0.55" stopColor={SPOOK.aura} stopOpacity={0.45} />
          <stop offset="1" stopColor={SPOOK.aura} stopOpacity={0} />
        </radialGradient>
      </defs>
      <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill={`url(#${id})`} opacity={opacity} />
    </>
  );
}

/** A curling purple ghost trail. */
function Trail({ pts, sw = 2.4, opacity = 0.7 }: { pts: P[]; sw?: number; opacity?: number }) {
  return <Line pts={pts} sw={sw} color="#9b6ae8" jitter={0.4} opacity={opacity} />;
}

/** A cold purple ghost flame (the Spook version of Flame). */
function GhostFlame({ x, y, s = 1, rot = 0 }: { x: number; y: number; s?: number; rot?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <Shape pts={[[0, -28], [6, -16], [14, -20], [12, -6], [14, 4], [7, 12], [-7, 12], [-14, 3], [-12, -10], [-6, -4], [-8, -18]]} fill={SPOOK.flame} sw={3.4} />
      <Shape pts={[[0, -12], [5, -2], [4, 7], [-4, 7], [-5, 0]]} fill={SPOOK.pale} sw={2.4} />
    </g>
  );
}

/** A single chip (fat British chip, not a crisp). */
function Chip({ x, y, rot = 0, s = 1 }: { x: number; y: number; rot?: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <Ink d="M-3.5,-11 h7 v22 h-7 Z" fill="#ffd66b" sw={2.6} offset={false} />
      <Line pts={[[0, -6], [0, 5]]} sw={1.2} color="#e0a83c" jitter={0} />
    </g>
  );
}

/** A red-striped chip tray (optionally heaped with chips). */
function Tray({ x, y, w = 44, rot = 0, chips = true }: { x: number; y: number; w?: number; rot?: number; chips?: boolean }) {
  const h = w * 0.36;
  const hw = w / 2;
  return (
    <g transform={`rotate(${rot} ${x} ${y})`}>
      {chips &&
        [-0.6, -0.25, 0.1, 0.45, 0.7].map((t, i) => (
          <Chip key={i} x={x + t * hw} y={y - h * 0.45} rot={(t * 30) | 0} s={w / 52} />
        ))}
      <Shape pts={[[x - hw, y - h / 2], [x + hw, y - h / 2], [x + hw * 0.86, y + h / 2], [x - hw * 0.86, y + h / 2]]} fill="#fffaf0" tension={0.3} sw={3.2} />
      {[-0.5, 0, 0.5].map((t, i) => (
        <Line key={i} pts={[[x + t * hw, y - h / 2 + 2], [x + t * hw * 0.9, y + h / 2 - 2]]} sw={2.8} color="#ff6b6b" jitter={0} />
      ))}
    </g>
  );
}

/** A little wooden chip fork (two prongs). */
function ChipFork({ x, y, rot = 0, s = 1 }: { x: number; y: number; rot?: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <Ink d="M-3,14 L-3,-4 L-4,-14 L-1.5,-14 L-0.5,-6 L0.5,-6 L1.5,-14 L4,-14 L3,-4 L3,14 Z" fill="#e8c48a" sw={2.4} offset={false} />
    </g>
  );
}

/** The family face: grey nape, black cap, pale eyes, stubby beak with a chip. Drawn in the base
 *  jackdaw's own frame (head centre 102,64), so wrap it in a transform to place it. */
function Head({ look = 'mask' }: { look: 'mask' | 'king' }) {
  const pen = usePen();
  return (
    <>
      {/* swept-back crest: tidy on the thief, a spiky crown of quills on the king */}
      {look === 'mask' ? (
        <>
          <Shape pts={[[86, 40], [60, 22], [78, 26], [70, 12], [92, 28], [96, 34]]} fill={JD.body} sw={3.6} />
        </>
      ) : (
        <>
          {/* the king keeps a short swept crest; the crown does the talking */}
          <Shape pts={[[86, 42], [56, 26], [74, 28], [62, 14], [90, 28], [96, 36]]} fill={JD.body} sw={3.6} />
          <Line pts={[[68, 26], [86, 34]]} sw={1.6} color={JD.feather} jitter={0} />
        </>
      )}
      <Blob cx={102} cy={64} rx={37} ry={34} fill={JD.nape} sketch />
      <Scribble x={74} y={66} w={14} h={8} n={4} color="#7f8496" opacity={0.5} rot={60} />
      <Shape
        pts={[[86, 40], [104, 30], [124, 34], [138, 48], [141, 66], [136, 84], [122, 95], [110, 94], [112, 80], [108, 64], [98, 52], [84, 48]]}
        fill={JD.body}
        sw={4.2}
      />
      {look === 'mask' ? (
        <>
          {/* the bandit mask, knotted at the back with long flapping ties */}
          <Shape pts={[[76, 54], [62, 50], [52, 58], [64, 58], [56, 70], [72, 62], [80, 62]]} fill={SPOOK.mask} sw={3} />
          <Shape pts={[[94, 48], [118, 44], [142, 46], [146, 58], [140, 68], [120, 70], [104, 70], [92, 64], [80, 64], [78, 52]]} fill={SPOOK.mask} sw={3.6} />
          {/* brows: one cocked, both sharp */}
          <Line pts={[[98, 40], [110, 36], [121, 41]]} sw={3.2} color={JD.nape} jitter={0.3} />
          <Line pts={[[126, 44], [134, 40], [141, 44]]} sw={2.8} color={JD.nape} jitter={0.3} />
          <Eye x={110} y={57} r={11.5} kind="shifty" pale look={[0.8, 0.15]} lid={SPOOK.mask} />
          <Eye x={132} y={56} r={7.6} kind="shifty" pale look={[0.8, 0.15]} lid={SPOOK.mask} />
          <Sparkle x={150} y={44} s={0.3} fill="#fff" />
        </>
      ) : (
        <>
          {/* smug, half-lidded side-eye: one brow hauled down and furrowed, the other cocked */}
          <Line pts={[[94, 42], [108, 45], [124, 53]]} sw={4.4} color={JD.nape} jitter={0.3} />
          <Line pts={[[112, 38], [120, 43]]} sw={1.8} color={JD.nape} jitter={0.2} />
          <Line pts={[[127, 47], [135, 42], [144, 44]]} sw={3.2} color={JD.nape} jitter={0.3} />
          <Eye x={110} y={61} r={12} kind="sleepy" pale look={[0.75, 0.3]} lid="#a58ad6" />
          <Eye x={133} y={60} r={7.8} kind="sleepy" pale look={[0.75, 0.3]} lid="#a58ad6" />
        </>
      )}
      <Blush x={88} y={80} r={6} />
      {/* beak: bigger and hooked on the king */}
      {look === 'mask' ? (
        <Poly pts={[[134, 68], [162, 75], [135, 83]]} fill={JD.beak} sw={4} />
      ) : (
        <Shape pts={[[132, 64], [158, 66], [172, 74], [166, 82], [160, 78], [134, 84]]} fill={JD.beak} sw={4.2} tension={0.6} />
      )}
      <Line pts={[[138, 74], [154, 75]]} sw={1.6} color={JD.feather} jitter={0} />
      {/* the chip: chewed like a toothpick by the thief, gripped like a cigar by the king */}
      <g transform={look === 'mask' ? 'rotate(-18 160 76)' : 'translate(2 1) rotate(3 162 76)'}>
        <Ink d="M148,70 L178,69 Q180,75 178,80 L148,82 Z" fill={look === 'king' ? '#ffcf3d' : '#ffd66b'} sw={3.2} />
        <path d="M178,69 q-4,2 -2,5 q3,2 0,5" fill="#fdf8e8" stroke={pen.ink} strokeWidth={2.2} />
        <Line pts={[[154, 75], [168, 74]]} sw={1.5} color="#e0a83c" jitter={0} />
      </g>
      {look === 'mask' ? (
        <Line pts={[[129, 86], [134, 88], [139, 85]]} sw={2.4} color={JD.nape} jitter={0.2} />
      ) : (
        <Line pts={[[124, 84], [130, 89], [138, 88]]} sw={2.6} color={JD.nape} jitter={0.2} />
      )}
    </>
  );
}

// ───────────────────────────── 201 Grabdaw · master thief

const jackdaw2: Recipe = ({ bare }) => (
  <>
    <Aura id="jd2-aura" cx={100} cy={112} rx={96} ry={96} opacity={0.5} />
    {!bare && <Ground x={100} y={190} w={92} />}
    {/* ghost trails curling off behind */}
    <Trail pts={[[182, 120], [192, 104], [184, 92], [192, 80]]} />
    <Trail pts={[[16, 150], [8, 136], [18, 124], [10, 112]]} opacity={0.5} />
    {/* long, knife-sharp tail */}
    <Shape pts={[[74, 140], [28, 182], [40, 182], [36, 194], [52, 184], [56, 196], [66, 180], [86, 156]]} fill={JD.wing} sw={4} />
    <Line pts={[[44, 182], [70, 156]]} sw={1.8} color={JD.feather} jitter={0} />
    {/* THE SWAG BAG, slung over the shoulder */}
    <g>
      <Ink d={'M58,62 Q18,62 14,104 Q12,142 46,146 Q78,146 80,108 Q82,76 66,64 Z'} fill="#cdb488" sw={4.2} />
      <Patch cx={36} cy={118} rx={14} ry={16} fill="#b89c6c" opacity={0.6} />
      {/* a stitched patch and the obvious label */}
      <Poly pts={[[50, 118], [64, 116], [66, 130], [52, 132]]} fill="#e6d6b4" sw={2.4} />
      <Line pts={[[50, 124], [66, 123]]} sw={1.2} jitter={0.2} opacity={0.6} />
      <SwagLabel />
      {/* the loot poking out of the top */}
      <g transform="rotate(-24 40 50)">
        {/* ice cream cone */}
        <Poly pts={[[32, 56], [48, 56], [40, 80]]} fill="#f2c27a" sw={3} />
        <Line pts={[[35, 62], [44, 70]]} sw={1.2} jitter={0} opacity={0.6} />
        <Line pts={[[45, 62], [37, 70]]} sw={1.2} jitter={0} opacity={0.6} />
        <Blob cx={40} cy={50} rx={10} ry={8.5} fill="#ffe6f0" sw={3} />
        <Blob cx={42} cy={41} rx={6} ry={5} fill="#ffb3cf" sw={2.6} />
        <Blob cx={45} cy={35} rx={2.6} ry={2.6} fill="#ff4d6d" sw={1.8} />
      </g>
      <ChipFork x={58} y={50} rot={16} s={1.1} />
      <Chip x={66} y={56} rot={24} s={1.05} />
      <Chip x={50} y={52} rot={-4} s={0.95} />
      {/* car keys dangling over the lip */}
      <Line pts={[[22, 70], [18, 80]]} sw={2} />
      <circle cx={18} cy={83} r={4} fill="none" stroke="#1d1a2b" strokeWidth={2.4} />
      <g transform="rotate(14 16 90)">
        <Ink d="M13,88 h6 v12 h-2.5 v-2.5 h-1.5 v2.5 h-2 Z" fill="#ffd34d" sw={2} offset={false} />
        <circle cx={16} cy={87} r={4} fill="#ffd34d" stroke="#1d1a2b" strokeWidth={2} />
      </g>
      {/* the knot it's gripped by */}
      <Blob cx={64} cy={64} rx={8} ry={6} fill="#b89c6c" sw={3} />
    </g>
    {/* back wing, hauled up over the shoulder to grip the bag */}
    <Shape pts={[[86, 100], [72, 86], [60, 70], [58, 58], [66, 60], [64, 52], [74, 60], [76, 54], [84, 68], [96, 92]]} fill={JD.wing} sw={4} />
    <Line pts={[[70, 70], [84, 88]]} sw={1.8} color={JD.feather} jitter={0} />
    {/* long legs, mid-swagger */}
    <BirdLeg x={88} y={162} len={21} fill={JD.leg} toe={7} lean={-4} />
    <BirdLeg x={112} y={162} len={21} fill={JD.leg} toe={7} lean={3} />
    {/* sleek, taller body */}
    <Blob cx={100} cy={124} rx={34} ry={44} fill={JD.body} sketch pinch={0.32} />
    <Patch cx={106} cy={134} rx={19} ry={26} fill="#5a576c" />
    {[[96, 112], [110, 120], [98, 132], [112, 144], [100, 152]].map(([x, y], i) => (
      <Line key={i} pts={[[x - 5, y], [x, y + 5], [x + 5, y]]} sw={2} color="#9d9ab4" jitter={0.3} />
    ))}
    {/* front wing on the hip, flicking a stolen key ring round one feather */}
    <Shape pts={[[118, 92], [134, 104], [144, 124], [146, 146], [152, 160], [140, 152], [142, 164], [132, 150], [128, 160], [124, 142], [116, 120]]} fill={JD.wing} sw={4} />
    <Line pts={[[124, 106], [138, 140]]} sw={1.8} color={JD.feather} jitter={0} />
    <Line pts={[[120, 118], [130, 146]]} sw={1.6} color={JD.feather} jitter={0} />
    <circle cx={156} cy={166} r={6} fill="none" stroke="#1d1a2b" strokeWidth={2.6} />
    <g transform="rotate(-30 164 172)">
      <Ink d="M160,170 h7 v14 h-3 v-3 h-2 v3 h-2 Z" fill="#dfe3ee" sw={2.2} offset={false} />
      <circle cx={163.5} cy={169} r={4.4} fill="#dfe3ee" stroke="#1d1a2b" strokeWidth={2.2} />
    </g>
    <Line pts={[[148, 156], [151, 160]]} sw={1.6} />
    <Line pts={[[168, 156], [174, 150]]} sw={1.8} jitter={0.2} opacity={0.6} />
    <Line pts={[[170, 164], [178, 162]]} sw={1.8} jitter={0.2} opacity={0.6} />
    {/* the head, a touch higher: it's grown */}
    <g transform="translate(0 -14)">
      <Head look="mask" />
    </g>
    {!bare && (
      <>
        <Wisp x={176} y={34} s={0.8} rot={14} />
        <Wisp x={186} y={98} s={0.55} rot={-10} />
        <Sparkle x={24} y={28} s={0.5} fill="#e3d6ff" />
        <Sparkle x={86} y={186} s={0.45} />
      </>
    )}
  </>
);

/** The bag's label, in the pen's ink. */
function SwagLabel() {
  const pen = usePen();
  return (
    <text x={36} y={104} fontSize={14} fontFamily="Patrick Hand, cursive" textAnchor="middle" fill={pen.ink} transform="rotate(-8 36 104)">
      SWAG
    </text>
  );
}

// ───────────────────────────── 202 Chip Tyrant · the Jackdaw King

/** One great wing raised in a V from the shoulder: a covert-scalloped arm up to the wrist, a layered
 *  row of secondaries hanging off it, and long primaries fanned from the hand, each tipped with a
 *  ghost flame. Drawn on the left; `flip` mirrors it. */
function TyrantWing({ flip }: { flip?: boolean }) {
  const feather = (x: number, y: number, a: number, L: number, w: number, fill: string, k: string) => (
    <g key={k} transform={`translate(${x} ${y}) rotate(${a})`}>
      <Shape pts={[[0, -w / 2], [L * 0.45, -w * 0.6], [L * 0.8, -w * 0.42], [L, -w * 0.06], [L * 0.86, w * 0.3], [L * 0.45, w * 0.52], [0, w / 2]]} fill={fill} sw={3.6} tension={0.8} />
      <Line pts={[[L * 0.25, 0], [L * 0.82, 0]]} sw={1.5} color={JD.feather} jitter={0} />
    </g>
  );
  // [base x, base y, angle, length]
  const secondaries: [number, number, number, number][] = [[50, 80, 158, 30], [58, 88, 143, 32], [66, 96, 127, 30], [74, 104, 112, 26]];
  const primaries: [number, number, number, number][] = [[52, 82, 194, 36], [48, 77, 212, 44], [44, 73, 230, 49], [43, 71, 248, 48], [45, 70, 266, 42]];
  return (
    <g transform={flip ? 'translate(200 0) scale(-1 1)' : undefined}>
      {secondaries.map(([x, y, a, L], i) => feather(x, y, a, L, 18, i % 2 ? JD.wing : '#46435a', 's' + i))}
      {primaries.map(([x, y, a, L], i) => feather(x, y, a, L, 14.5, i % 2 ? '#46435a' : JD.wing, 'p' + i))}
      {/* the arm, growing out of the shoulder, with two rows of scalloped coverts */}
      <Shape pts={[[90, 104], [74, 92], [58, 78], [44, 68], [36, 74], [40, 86], [56, 96], [70, 108], [82, 118]]} fill="#4f4c63" sw={4} tension={0.8} />
      {[[46, 78], [56, 86], [66, 95], [76, 104]].map(([x, y], i) => (
        <Line key={'a' + i} pts={[[x - 5, y - 3], [x - 1, y + 3], [x + 5, y + 1]]} sw={1.8} color={JD.feather} jitter={0.2} />
      ))}
      {[[58, 80], [70, 90]].map(([x, y], i) => (
        <Line key={'b' + i} pts={[[x - 4, y - 3], [x - 1, y + 2], [x + 4, y]]} sw={1.6} color={JD.feather} jitter={0.2} />
      ))}
      {/* ghost-flame wingtips */}
      {primaries.slice(1).map(([x, y, a, L], i) => {
        const r = (a * Math.PI) / 180;
        return <GhostFlame key={'f' + i} x={x + Math.cos(r) * (L + 1)} y={y + Math.sin(r) * (L + 1)} s={0.4} rot={a + 90} />;
      })}
    </g>
  );
}

/** A big scaly bird foot gripping a ledge: leg, three front toes curled over the lip, hooked claws. */
function Talon({ x, y, len = 18, lean = 0 }: { x: number; y: number; len?: number; lean?: number }) {
  const pen = usePen();
  const col = pen.redpen ? pen.ink : JD.leg;
  const fx = x + lean;
  const fy = y + len;
  const toes: P[][] = [-1, 0, 1].map((k) => [[fx, fy], [fx + k * 7, fy + 2], [fx + k * 8.5, fy + 6]]);
  return (
    <g>
      <Line pts={[[x, y], [fx, fy]]} sw={8.5} jitter={0.4} />
      <Line pts={[[x, y], [fx, fy]]} sw={4.4} color={col} jitter={0} />
      <Line pts={[[x - 2, y + len * 0.45], [x + 2, y + len * 0.45]]} sw={1.3} color={JD.feather} jitter={0} />
      {toes.map((t, i) => (
        <g key={i}>
          <Line pts={t} sw={7} jitter={0.2} />
          <Line pts={t} sw={3.4} color={col} jitter={0} />
          {/* hooked claw */}
          <Line pts={[t[2], [t[2][0] + (i - 1) * 1, t[2][1] + 4], [t[2][0] - (i - 1) * 1.5 - (i === 1 ? 1.5 : 0), t[2][1] + 6]]} sw={3} jitter={0} />
        </g>
      ))}
    </g>
  );
}

/** The crown: a red-and-white chip-tray band with a zigzag top, gold rim, a blue gem, and four
 *  wooden chip forks standing up behind it. Drawn in the Head's frame. */
function TrayCrown() {
  const peaks = [86, 99, 113, 126];
  return (
    <g transform="rotate(-4 106 30)">
      <ChipFork x={88} y={18} rot={-20} s={0.95} />
      <ChipFork x={101} y={15} rot={-7} s={1} />
      <ChipFork x={113} y={15} rot={7} s={1} />
      <ChipFork x={125} y={18} rot={20} s={0.95} />
      <Poly pts={[[80, 26], [86, 17], [92, 26], [99, 17], [106, 26], [113, 17], [120, 26], [126, 17], [132, 26], [131, 38], [81, 38]]} fill="#fffaf0" sw={3.2} />
      {peaks.map((x) => (
        <Line key={x} pts={[[x, 21], [x, 34]]} sw={3.4} color="#ff5a5a" jitter={0} />
      ))}
      <Poly pts={[[79, 34], [133, 34], [132, 41], [80, 41]]} fill="#ffcf3d" sw={3} />
      <Blob cx={106} cy={30} rx={4.6} ry={4.4} fill="#4fb6ff" sw={2.4} />
      <Sparkle x={104.5} y={28.5} s={0.16} fill="#fff" />
    </g>
  );
}

/** A ketchup sachet, crimped at both ends. */
function Sachet({ x, y, rot = 0 }: { x: number; y: number; rot?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot})`}>
      <Ink d="M-7,-8 l2.3,-2 l2.3,2 l2.3,-2 l2.3,2 l2.3,-2 l2.3,2 l0.2,0 V8 l-2.3,2 l-2.3,-2 l-2.3,2 l-2.3,-2 l-2.3,2 l-2.3,-2 Z" fill="#ff4545" sw={2.6} offset={false} />
      <Line pts={[[-3.5, -4], [-3.5, 4]]} sw={1.6} color="#ffb3b3" jitter={0} />
    </g>
  );
}

const FLYING_CHIPS: [number, number, number][] = [[64, 28, -34], [150, 30, 32], [18, 128, 24], [182, 130, -26], [30, 160, 60], [172, 162, -56]];

const jackdaw3: Recipe = ({ bare }) => (
  <>
    <Aura id="jd3-aura" cx={100} cy={100} rx={104} ry={104} opacity={0.55} />
    {!bare && <Ground x={100} y={193} w={96} />}
    <TyrantWing />
    <TyrantWing flip />
    {/* the royal cape, hanging behind from the shoulders, hemmed in chip-tray stripes */}
    <Shape pts={[[74, 98], [126, 98], [144, 128], [158, 172], [130, 178], [100, 174], [70, 178], [42, 172], [56, 128]]} fill={SPOOK.deep} sw={4.2} tension={0.7} />
    <Tone d="M58,132 Q50,156 46,170 L62,174 Q64,150 70,126Z" fill="#7b46ad" opacity={0.7} />
    <Tone d="M142,132 Q150,156 154,170 L138,174 Q136,150 130,126Z" fill="#7b46ad" opacity={0.7} />
    <Ink d="M42,172 Q70,182 100,174 Q130,182 158,172 L157,164 Q130,174 100,167 Q70,174 43,164Z" fill="#fffaf0" sw={3} offset={false} />
    {[50, 62, 74, 86, 114, 126, 138, 150].map((x, i) => (
      <Line key={i} pts={[[x, 167 + (x > 100 ? (x - 100) / 12 : (100 - x) / 12) * 0.2], [x, 175]]} sw={2.6} color="#ff6b6b" jitter={0} />
    ))}
    {/* fanned tail between the legs */}
    <Shape pts={[[90, 150], [78, 182], [88, 178], [94, 186], [100, 178], [106, 186], [112, 178], [122, 182], [110, 150]]} fill={JD.wing} sw={3.6} />
    <Line pts={[[94, 160], [92, 178]]} sw={1.4} color={JD.feather} jitter={0} />
    <Line pts={[[106, 160], [108, 178]]} sw={1.4} color={JD.feather} jitter={0} />
    {/* off the throne, it still won't stand on bare ground: a heaped tray to grip */}
    {!bare && <Tray x={100} y={184} w={56} chips={false} />}
    <Talon x={88} y={154} len={18} lean={-2} />
    <Talon x={112} y={154} len={18} lean={2} />
    {/* a proper puffed chest and belly */}
    <Blob cx={100} cy={124} rx={35} ry={38} fill={JD.body} sketch pinch={0.18} />
    <Patch cx={102} cy={132} rx={22} ry={26} fill="#5a576c" />
    <Line pts={[[78, 108], [86, 104]]} sw={1.6} color="#9d9ab4" jitter={0.2} opacity={0.8} />
    {[[92, 128], [110, 126], [100, 140], [92, 152], [110, 150]].map(([x, y], i) => (
      <Line key={i} pts={[[x - 5, y], [x, y + 4], [x + 5, y]]} sw={2} color="#9d9ab4" jitter={0.3} />
    ))}
    {/* thin gold chain with the ketchup-sachet brooch */}
    <Line pts={[[74, 100], [88, 112], [100, 114], [112, 112], [126, 100]]} sw={2} color="#ffcf3d" jitter={0.2} />
    <Sachet x={100} y={119} rot={-8} />
    {/* the head, crowned */}
    <g transform="translate(96 64) scale(0.86) translate(-102 -64)">
      <Head look="king" />
      <TrayCrown />
    </g>
    {/* a few golden chips whirling round the throne */}
    {FLYING_CHIPS.map(([x, y, r], i) => (
      <g key={i}>
        <Chip x={x} y={y} rot={r} s={0.62} />
        <Line pts={[[x + (x < 100 ? 8 : -8), y - 6], [x + (x < 100 ? 11 : -11), y - 2]]} sw={1.4} jitter={0} opacity={0.6} />
      </g>
    ))}
    {!bare && <Sparkle x={150} y={52} s={0.35} fill="#fff" />}
  </>
);

export const EVO_JACKDAW_RECIPES: Record<string, Recipe> = { jackdaw2, jackdaw3 };

// ───────────────────────────── 202 Chip Tyrant · Rare · "The Throne of Trays"

const ThroneOfTrays = () => {
  const rows: ReactNode[] = [];
  // a stepped heap of stolen trays: wide at the bottom, a seat at the top
  const layers: [number, number, number][] = [
    [30, 198, 0], [72, 199, 3], [114, 198, -2], [156, 199, 4], [198, 197, -3],
    [52, 185, -4], [94, 186, 2], [136, 185, -3], [178, 184, 5],
    [96, 172, 3], [138, 172, -3],
    [118, 159, 0],
  ];
  layers.forEach(([x, y, r], i) => rows.push(<Tray key={i} x={x} y={y} w={46} rot={r} chips={i === layers.length - 1} />));
  return <>{rows}</>;
};

/** A beach umbrella cartwheeling away in the gale. */
function Brolly({ x, y, s = 1, rot = 0, a, b }: { x: number; y: number; s?: number; rot?: number; a: string; b: string }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <Line pts={[[0, 0], [0, 26]]} sw={2.4} jitter={0} />
      <Ink d="M-18,0 Q0,-20 18,0 Q12,-3 6,0 Q0,-3 -6,0 Q-12,-3 -18,0Z" fill={a} sw={2.6} />
      <Ink d="M-6,0 Q0,-18 6,0 Q0,-3 -6,0Z" fill={b} sw={2} offset={false} />
    </g>
  );
}

const jackdaw3Rare: Scene = {
  w: 220,
  h: 200,
  title: 'The Throne of Trays',
  draw: () => (
    <>
      <Sky w={220} h={200} top="#3d2466" bottom="#ff9a7a" />
      {/* the stormy purple sunset */}
      <Tone d="M-6,96 Q60,84 120,92 Q180,98 226,88 L226,120 L-6,120Z" fill="#ffc27a" opacity={0.7} />
      <Blob cx={40} cy={100} rx={22} ry={12} fill="#ffe08a" sw={3} />
      <Cloud x={34} y={30} s={0.9} fill="#7a5aa8" />
      <Cloud x={186} y={22} s={1} fill="#6a4a98" />
      <Cloud x={110} y={12} s={0.7} fill="#8a6ab8" />
      <Cloud x={196} y={70} s={0.6} fill="#a07ac8" />
      <Rain x0={0} x1={220} y0={0} y1={90} n={18} len={8} seed={7} />
      {/* the sea, whipped up */}
      <Water y={110} w={220} h={200} fill="#5a6fb0" amp={4} period={18} />
      <Line pts={[[8, 124], [16, 120], [24, 124]]} sw={1.8} jitter={0} opacity={0.7} />
      <Line pts={[[46, 132], [56, 127], [66, 132]]} sw={1.8} jitter={0} opacity={0.7} />
      {/* the harbour wall and cliff on the left, empty beach on the right */}
      <Ink d="M-6,100 Q14,90 30,96 L40,120 Q46,150 36,206 L-6,206Z" fill="#8f8a7a" sw={3.4} />
      <Tone d="M-6,120 Q14,114 26,120 L30,206 L-6,206Z" fill="#7a7668" />
      <Ink d="M-6,100 Q14,90 30,96 L28,104 Q12,98 -6,108Z" fill="#7fbf6a" sw={2.6} offset={false} />
      <Ink d="M150,206 Q170,150 226,140 L226,206Z" fill="#f2deaa" sw={3.2} />
      {/* beachgoers' brollies blowing away */}
      <Brolly x={196} y={120} s={0.7} rot={-60} a="#ff6b8a" b="#fffaf0" />
      <Brolly x={210} y={84} s={0.55} rot={-110} a="#6bc7ff" b="#fff35c" />
      <Brolly x={20} y={60} s={0.5} rot={140} a="#fff35c" b="#ff6b6b" />
      <FarGull x={76} y={58} s={0.6} />
      <FarGull x={58} y={70} s={0.45} />
      <Wisp x={18} y={150} s={0.55} rot={-8} />
      {/* the throne */}
      <ThroneOfTrays />
      <Mon id="jackdaw3" x={32} y={2} s={0.86} />
      <Sparkle x={202} y={40} s={0.4} fill="#e3d6ff" />
      <Sparkle x={16} y={20} s={0.35} fill="#fff" />
    </>
  ),
};

export const EVO_JACKDAW_SCENES: Record<string, Scene> = { 'jackdaw3-202': jackdaw3Rare };
