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
          <Shape pts={[[84, 46], [44, 20], [70, 28], [52, 4], [82, 24], [80, 0], [98, 30], [96, 40]]} fill={JD.body} sw={3.8} />
          <Line pts={[[62, 22], [84, 36]]} sw={1.6} color={JD.feather} jitter={0} />
          <Line pts={[[72, 14], [88, 32]]} sw={1.6} color={JD.feather} jitter={0} />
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
          {/* glowing spectral eyes under furious silver brows */}
          {!pen.redpen && (
            <>
              <circle cx={110} cy={58} r={19} fill={SPOOK.aura} opacity={0.45} />
              <circle cx={132} cy={57} r={13} fill={SPOOK.aura} opacity={0.45} />
            </>
          )}
          <Line pts={[[94, 40], [108, 44], [121, 50]]} sw={4} color={JD.nape} jitter={0.3} />
          <Line pts={[[126, 50], [134, 44], [143, 42]]} sw={3.4} color={JD.nape} jitter={0.3} />
          <Blob cx={110} cy={59} rx={11.5} ry={10} fill={SPOOK.glow} sw={3.4} />
          <Blob cx={132} cy={58} rx={7.5} ry={7} fill={SPOOK.glow} sw={3} />
          <circle cx={113} cy={60} r={3.4} fill={pen.ink} />
          <circle cx={134.5} cy={58.5} r={2.4} fill={pen.ink} />
          <circle cx={107} cy={56} r={2.2} fill="#fff" />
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
      <g transform={look === 'mask' ? 'rotate(-18 160 76)' : 'rotate(10 162 76)'}>
        <Ink d="M148,70 L178,69 Q180,75 178,80 L148,82 Z" fill={look === 'king' ? '#ffcf3d' : '#ffd66b'} sw={3.2} />
        <path d="M178,69 q-4,2 -2,5 q3,2 0,5" fill="#fdf8e8" stroke={pen.ink} strokeWidth={2.2} />
        <Line pts={[[154, 75], [168, 74]]} sw={1.5} color="#e0a83c" jitter={0} />
      </g>
      <Line pts={[[129, 86], [134, 88], [139, 85]]} sw={2.4} color={JD.nape} jitter={0.2} />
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

/** One great wing spread wide: an arm out to the wrist, long primaries fanned from the wrist and a
 *  scalloped row of secondaries hanging off the arm. Drawn on the left; `flip` mirrors it. */
function KingWing({ flip }: { flip?: boolean }) {
  const feather = (x: number, y: number, a: number, L: number, w: number, fill: string, k: string) => (
    <g key={k} transform={`translate(${x} ${y}) rotate(${a})`}>
      <Shape pts={[[0, -w / 2], [L * 0.5, -w * 0.6], [L * 0.86, -w * 0.38], [L, 0], [L * 0.86, w * 0.32], [L * 0.5, w * 0.58], [0, w / 2]]} fill={fill} sw={3.8} tension={0.8} />
      <Line pts={[[L * 0.3, 0], [L * 0.84, 0]]} sw={1.6} color={JD.feather} jitter={0} />
    </g>
  );
  const secondaries: [number, number, number, number][] = [[40, 68, 152, 40], [52, 78, 140, 48], [64, 88, 126, 50], [78, 100, 112, 42]];
  const primaries: [number, number][] = [[174, 32], [190, 40], [206, 46], [222, 46], [238, 40]];
  const wx = 36, wy = 60;
  return (
    <g transform={flip ? 'translate(200 0) scale(-1 1)' : undefined}>
      {secondaries.map(([x, y, a, L], i) => feather(x, y, a, L, 22, i % 2 ? JD.wing : '#46435a', 's' + i))}
      {primaries.map(([a, L], i) => feather(wx, wy, a, L, 21, i % 2 ? '#46435a' : JD.wing, 'p' + i))}
      {/* the arm, with a scalloped row of coverts */}
      <Shape pts={[[94, 90], [72, 70], [48, 54], [30, 52], [26, 66], [42, 76], [66, 98], [86, 112]]} fill="#4f4c63" sw={4.2} tension={0.8} />
      {[[42, 66], [56, 78], [70, 90]].map(([x, y], i) => (
        <Line key={i} pts={[[x - 6, y - 4], [x - 2, y + 4], [x + 6, y + 2]]} sw={2} color={JD.feather} jitter={0.3} />
      ))}
      {/* ghost-flame wingtips */}
      {primaries.slice(1).map(([a, L], i) => {
        const r = (a * Math.PI) / 180;
        return <GhostFlame key={'f' + i} x={wx + Math.cos(r) * (L + 2)} y={wy + Math.sin(r) * (L + 2)} s={0.48} rot={a + 90} />;
      })}
    </g>
  );
}

const jackdaw3: Recipe = ({ bare }) => (
  <>
    <Aura id="jd3-aura" cx={100} cy={100} rx={104} ry={104} opacity={0.65} />
    {!bare && (
      <>
        <Ground x={100} y={193} w={120} />
        <Trail pts={[[20, 150], [10, 136], [22, 124], [14, 112]]} opacity={0.5} />
        <Trail pts={[[182, 150], [192, 136], [180, 124], [188, 112]]} opacity={0.5} />
      </>
    )}
    <KingWing />
    <KingWing flip />
    {/* the royal cape, ermine-trimmed with chip-tray stripes */}
    <Shape pts={[[70, 92], [130, 92], [150, 130], [164, 178], [138, 186], [100, 182], [62, 186], [36, 178], [50, 130]]} fill={SPOOK.deep} sw={4.4} tension={0.7} />
    <Tone d="M58,130 Q50,160 44,176 L62,180 Q66,150 72,124Z" fill="#7b46ad" opacity={0.7} />
    <Ink d="M36,178 Q62,190 100,182 Q138,190 164,178 L162,170 Q136,180 100,174 Q64,180 38,170Z" fill="#fffaf0" sw={3} offset={false} />
    {[46, 64, 82, 100, 118, 136, 154].map((x, i) => (
      <Line key={i} pts={[[x, 174 + (i % 2)], [x + 1, 180]]} sw={2.6} color="#ff6b6b" jitter={0} />
    ))}
    {/* fanned tail of quills beneath the cape */}
    <Shape pts={[[88, 170], [74, 196], [86, 192], [94, 199], [100, 190], [106, 199], [114, 192], [126, 196], [112, 170]]} fill={JD.wing} sw={3.8} />
    {/* legs braced on the throne steps */}
    <BirdLeg x={88} y={158} len={16} fill={JD.leg} toe={8} lean={-4} />
    <BirdLeg x={112} y={158} len={16} fill={JD.leg} toe={8} lean={4} />
    {/* big puffed chest */}
    <Blob cx={100} cy={124} rx={38} ry={42} fill={JD.body} sketch pinch={0.2} />
    <Patch cx={104} cy={132} rx={24} ry={28} fill="#5a576c" />
    {[[90, 108], [106, 104], [96, 122], [112, 120], [100, 138], [116, 136], [106, 152]].map(([x, y], i) => (
      <Line key={i} pts={[[x - 5, y], [x, y + 5], [x + 5, y]]} sw={2} color="#9d9ab4" jitter={0.3} />
    ))}
    {/* cape clasp: a golden ketchup-sachet brooch */}
    <Line pts={[[70, 96], [100, 116], [130, 96]]} sw={3} color="#ffcf3d" jitter={0.3} />
    <Blob cx={100} cy={116} rx={8} ry={6.5} fill="#ff4d4d" sw={3} />
    <Sparkle x={97} y={114} s={0.22} fill="#fff" />
    {/* the head, crowned */}
    <g transform="translate(100 66) scale(1.08) translate(-102 -64)">
      <Head look="king" />
      {/* crown: a chip tray band set with bent chip forks and a jewelled chip */}
      <g transform="rotate(-8 108 30)">
        <ChipFork x={88} y={16} rot={-18} s={1.05} />
        <ChipFork x={100} y={12} rot={-6} s={1.15} />
        <ChipFork x={116} y={12} rot={8} s={1.15} />
        <ChipFork x={128} y={18} rot={20} s={1.05} />
        <Poly pts={[[84, 24], [132, 24], [128, 38], [88, 38]]} fill="#ffcf3d" sw={3.4} />
        {[96, 108, 120].map((x) => (
          <Line key={x} pts={[[x, 26], [x - 1, 36]]} sw={2.6} color="#ff6b6b" jitter={0} />
        ))}
        <Blob cx={108} cy={31} rx={4} ry={3.4} fill="#9be3ff" sw={2} />
      </g>
    </g>
    {/* chips raining down from the stolen skies */}
    {(
      [[34, 8, 30], [62, 18, -20], [150, 10, 40], [176, 30, -14], [20, 130, 20], [182, 128, -30], [160, 66, 60], [40, 66, -50]] as [number, number, number][]
    ).map(([x, y, r], i) => (
      <Chip key={i} x={x} y={y} rot={r} s={0.75} />
    ))}
    {!bare && (
      <>
        <Sparkle x={150} y={28} s={0.45} fill="#fff" />
        <Sparkle x={52} y={36} s={0.4} fill="#e3d6ff" />
      </>
    )}
  </>
);

export const EVO_JACKDAW_RECIPES: Record<string, Recipe> = { jackdaw2, jackdaw3 };

// ───────────────────────────── 202 Chip Tyrant · Rare · "The Throne of Trays"

const ThroneOfTrays = () => {
  const rows: ReactNode[] = [];
  // a stepped heap of stolen trays: wide at the bottom, a seat at the top
  const layers: [number, number, number][] = [
    [40, 196, 0], [82, 198, 4], [124, 196, -3], [166, 198, 5], [196, 194, -4],
    [62, 182, -5], [104, 183, 3], [146, 182, -4], [180, 180, 6],
    [84, 168, 4], [124, 168, -3], [160, 167, 5],
    [104, 154, -2], [142, 154, 3],
  ];
  layers.forEach(([x, y, r], i) => rows.push(<Tray key={i} x={x} y={y} w={46} rot={r} chips={i > 11} />));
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
      {/* a lone abandoned windbreak */}
      <g transform="rotate(-14 206 160)">
        <Poly pts={[[194, 150], [216, 150], [216, 168], [194, 168]]} fill="#7ad0a0" sw={2.4} />
        <Line pts={[[201, 150], [201, 168]]} sw={1.6} jitter={0} />
        <Line pts={[[209, 150], [209, 168]]} sw={1.6} jitter={0} />
      </g>
      <FarGull x={76} y={58} s={0.6} />
      <FarGull x={58} y={70} s={0.45} />
      <Wisp x={18} y={150} s={0.55} rot={-8} />
      {/* the throne */}
      <ThroneOfTrays />
      <Mon id="jackdaw3" x={30} y={-4} s={0.86} />
      <Sparkle x={202} y={40} s={0.4} fill="#e3d6ff" />
      <Sparkle x={16} y={20} s={0.35} fill="#fff" />
    </>
  ),
};

export const EVO_JACKDAW_SCENES: Record<string, Scene> = { 'jackdaw3-202': jackdaw3Rare };
