// Legend art: The Torn Page · 401 Kernowyrm, the Legendary Tin Dragon of Cornwall.
// A colossal sea wyrm of granite and tin that sleeps in the drowned mines under the cliffs. Its brow
// carries the HEAD of the Torn Page: a ragged scrap of lined exercise-book paper with the first
// kid's pencil doodle on it.
import type { ReactNode } from 'react';
import type { Recipe } from './monsters';
import { Blob, Drop, Ink, Line, Poly, Shape, Sparkle, smooth, usePen } from './parts';
import { Cloud, FarGull, Mon, Rain, Sky, Tone, Water, type P, type Scene } from './scenekit';

const KW = {
  granite: '#9a948c',
  dark: '#77716b',
  light: '#bdb6aa',
  belly: '#d9d2c2',
  tin: '#dfe6ee',
  tinDeep: '#a9b6c4',
  timber: '#a8774a',
  timberDark: '#7d5534',
  glow: '#7ff5e0',
  sea: '#7cc4e8',
  paper: '#fffdf4',
  rule: '#8fb4ef',
  margin: '#ff7a7a',
  pencil: '#6f6f78',
};

/** A tapering tube around a centreline (closed path). */
function tube(pts: P[], w0: number, w1: number) {
  const n = pts.length;
  const L: P[] = [];
  const R: P[] = [];
  pts.forEach((p, i) => {
    const [nx, ny] = normal(pts, i);
    const w = (w0 + ((w1 - w0) * i) / (n - 1)) / 2;
    L.push([p[0] + nx * w, p[1] + ny * w]);
    R.push([p[0] - nx * w, p[1] - ny * w]);
  });
  return smooth([...L, ...R.reverse()], true);
}
function normal(pts: P[], i: number): P {
  const a = pts[Math.max(0, i - 1)];
  const b = pts[Math.min(pts.length - 1, i + 1)];
  const tx = b[0] - a[0];
  const ty = b[1] - a[1];
  const len = Math.hypot(tx, ty) || 1;
  return [-ty / len, tx / len];
}

/** A soft glow (dropped by the teacher's pen). */
function Glow({ id, cx, cy, r, color, opacity = 0.8 }: { id: string; cx: number; cy: number; r: number; color: string; opacity?: number }) {
  const pen = usePen();
  if (pen.redpen) return null;
  return (
    <>
      <defs>
        <radialGradient id={id}>
          <stop offset="0" stopColor={color} stopOpacity={0.95} />
          <stop offset="0.45" stopColor={color} stopOpacity={0.4} />
          <stop offset="1" stopColor={color} stopOpacity={0} />
        </radialGradient>
      </defs>
      <circle cx={cx} cy={cy} r={r} fill={`url(#${id})`} opacity={opacity} />
    </>
  );
}

/** The HEAD of the Torn Page: a scrap of lined exercise paper, torn ragged on every side, with the
 *  first kid's big pencil doodle-head on it (one round eye, a toothy grin, a spiky crest). The
 *  right and bottom edges are the long tears that meet the heart and wings pieces. */
export function TornHead({ x, y, s = 1, rot = 0 }: { x: number; y: number; s?: number; rot?: number }) {
  const pen = usePen();
  const edge: P[] = [
    [-24, -15], [-17, -17], [-12, -14], [-5, -18], [2, -15], [9, -17], [15, -14], [21, -16],
    [24, -10], [21, -5], [25, 0], [22, 5], [25, 10], [22, 15],
    [16, 17], [11, 14], [4, 18], [-2, 15], [-9, 18], [-15, 15], [-21, 17],
    [-24, 11], [-21, 5], [-25, -1], [-22, -7],
  ];
  const d = 'M' + edge.map((p) => p.join(',')).join(' L') + 'Z';
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <defs>
        <clipPath id="kw-torn">
          <path d={d} />
        </clipPath>
      </defs>
      <path d={d} fill={pen.fill(KW.paper)} />
      <g clipPath="url(#kw-torn)">
        {[-11, -4, 3, 10].map((ly) => (
          <line key={ly} x1={-26} x2={26} y1={ly} y2={ly} stroke={pen.redpen ? pen.ink : KW.rule} strokeWidth={1} opacity={pen.redpen ? 0.4 : 1} />
        ))}
        <line x1={-15} x2={-15} y1={-20} y2={20} stroke={pen.redpen ? pen.ink : KW.margin} strokeWidth={1.1} opacity={pen.redpen ? 0.5 : 1} />
        {/* the old pencil doodle: a big round monster head, cut off by the tears */}
        <g fill="none" stroke={pen.redpen ? pen.ink : KW.pencil} strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" opacity={0.9}>
          <path d="M28,12 Q20,-8 0,-8 Q-14,-6 -16,6 Q-18,14 -10,20" />
          <path d="M-12,-3 L-8,-12 L-3,-6 L1,-15 L5,-7 L10,-14 L12,-5" />
          <circle cx={-3} cy={2} r={4.2} />
          <circle cx={-2} cy={3} r={1.6} fill={pen.redpen ? pen.ink : KW.pencil} />
          <path d="M-14,10 Q0,16 26,10" />
          <path d="M-8,11 l2,4 l2,-3.6 M0,12.4 l2,4 l2,-3.8 M8,12.4 l2,4 l2,-4" />
        </g>
      </g>
      <path d={d} fill="none" stroke={pen.ink} strokeWidth={2.6} strokeLinejoin="round" />
    </g>
  );
}

/** A slab of granite standing up along the spine. */
function Slab({ x, y, a, h, w }: { x: number; y: number; a: number; h: number; w: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${a})`}>
      <Poly pts={[[-w / 2, 4], [-w * 0.42, -h * 0.7], [-w * 0.1, -h], [w * 0.4, -h * 0.82], [w / 2, 4]]} fill={KW.dark} sw={3.4} />
      <Line pts={[[-w * 0.15, -h * 0.85], [w * 0.05, -h * 0.4], [-w * 0.1, -h * 0.1]]} sw={1.6} color={KW.tin} jitter={0} />
    </g>
  );
}

/** An old mine pit-prop timber jutting out of its back, splintered at the end. */
function Timber({ x, y, a, len }: { x: number; y: number; a: number; len: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${a})`}>
      <Poly pts={[[-4.5, 6], [-4.5, -len + 4], [-2, -len], [0, -len + 5], [2.5, -len + 1], [4.5, -len + 4], [4.5, 6]]} fill={KW.timber} sw={3} />
      <Line pts={[[-1, -len + 10], [-1, 0]]} sw={1.3} color={KW.timberDark} jitter={0.2} />
      <circle cx={1.6} cy={-len * 0.4} r={1.4} fill="#555" />
    </g>
  );
}

// Three sections of the wyrm break the surface: the tail tip on the left, a great arching hump on
// the right, and the neck rearing up the middle into the head. [centreline, base width, end width,
// which side the spines grow on, spine size]
type Seg = { pts: P[]; w0: number; w1: number; side: 1 | -1; spine: number; from: number; to: number };
const NECK: Seg = { pts: [[86, 214], [78, 190], [80, 164], [94, 142], [114, 126], [130, 108], [136, 92]], w0: 60, w1: 40, side: 1, spine: 1.45, from: 1, to: 6 };
const HUMP: Seg = { pts: [[146, 214], [150, 184], [164, 166], [182, 166], [194, 184], [196, 214]], w0: 30, w1: 26, side: -1, spine: 0.95, from: 1, to: 4 };
const TAIL: Seg = { pts: [[34, 214], [26, 190], [24, 168], [30, 152]], w0: 24, w1: 8, side: -1, spine: 0.6, from: 1, to: 2 };

function Segment({ seg, belly = true }: { seg: Seg; belly?: boolean }) {
  const pen = usePen();
  const { pts, w0, w1, side, spine } = seg;
  const n = pts.length;
  const width = (i: number) => w0 + ((w1 - w0) * i) / (n - 1);
  const spines: ReactNode[] = [];
  for (let i = seg.from; i <= seg.to; i++) {
    const [mx, my] = normal(pts, i);
    const nx = mx * side;
    const ny = my * side;
    const r = width(i) / 2 - 2;
    const a = (Math.atan2(ny, nx) * 180) / Math.PI + 90;
    const x = pts[i][0] + nx * r;
    const y = pts[i][1] + ny * r;
    spines.push(
      i % 3 === 2 ? (
        <Timber key={'t' + i} x={x} y={y} a={a + 10} len={22 * spine} />
      ) : (
        <Slab key={'s' + i} x={x} y={y} a={a} h={20 * spine} w={16 * spine} />
      ),
    );
  }
  // pale belly plates on the other side
  const bel: P[] = pts.map((p, i) => {
    const [nx, ny] = normal(pts, i);
    const r = width(i) / 2;
    return [p[0] - nx * side * r * 0.5, p[1] - ny * side * r * 0.5];
  });
  return (
    <>
      {spines}
      <Ink d={tube(pts, w0, w1)} fill={KW.granite} sw={4.4} sketch />
      {belly && (
        <>
          <Ink d={tube(bel, w0 * 0.42, w1 * 0.42)} fill={KW.belly} sw={2.6} offset={false} />
          {bel.slice(1, -1).map((p, i) => {
            const [nx, ny] = normal(bel, i + 1);
            const r = (width(i + 1) * 0.42) / 2;
            return <Line key={'b' + i} pts={[[p[0] + nx * r, p[1] + ny * r], [p[0] - nx * r, p[1] - ny * r]]} sw={1.6} jitter={0.2} opacity={0.7} />;
          })}
        </>
      )}
      {/* glinting tin veins and granite speckle on the back */}
      {pts.slice(1, -1).map((p, i) => {
        const [mx, my] = normal(pts, i + 1);
        const nx = mx * side;
        const ny = my * side;
        const r = width(i + 1) / 2;
        const x = p[0] + nx * r * 0.42;
        const y = p[1] + ny * r * 0.42;
        return (
          <g key={'v' + i}>
            <Line pts={[[x - ny * 6, y + nx * 6], [x + nx * 3, y + ny * 3], [x + ny * 6, y - nx * 6]]} sw={2.4} color={KW.tin} jitter={0.3} />
            <circle cx={x - nx * 5 + ny * 7} cy={y - ny * 5 - nx * 7} r={1.3} fill={pen.ink} opacity={0.6} />
          </g>
        );
      })}
    </>
  );
}

/** Where a section breaks the surface: a collar of foam. */
function Foam({ x, y, w }: { x: number; y: number; w: number }) {
  const pts: P[] = [];
  for (let i = 0; i <= 8; i++) {
    const t = i / 8;
    pts.push([x - w / 2 + t * w, y - (i % 2 ? 7 : 1) - Math.sin(t * Math.PI) * 3]);
  }
  pts.push([x + w / 2 + 4, y + 6], [x - w / 2 - 4, y + 6]);
  return <Shape pts={pts} fill="#eef8ff" sw={3} tension={0.6} />;
}

/** The tail tip's fluke: a fan of granite with tin ribs. */
function Fluke() {
  return (
    <>
      <Shape pts={[[24, 158], [10, 136], [22, 142], [26, 122], [34, 140], [46, 132], [38, 158]]} fill={KW.dark} sw={3.6} tension={0.7} />
      <Line pts={[[30, 152], [27, 132]]} sw={1.6} color={KW.tin} jitter={0} />
      <Line pts={[[28, 152], [17, 140]]} sw={1.4} color={KW.tin} jitter={0} />
    </>
  );
}

/** Two long swept-back horns of granite, tipped with bright tin. Head frame: centre (0,0), facing left. */
function Horns() {
  return (
    <>
      <Shape pts={[[18, -26], [40, -46], [66, -58], [58, -44], [38, -24], [28, -14]]} fill={KW.dark} sw={3.8} tension={0.8} />
      <Shape pts={[[56, -50], [66, -58], [62, -46]]} fill={KW.tin} sw={2.4} />
      <Shape pts={[[6, -30], [20, -54], [38, -72], [34, -56], [22, -32]]} fill={KW.granite} sw={3.8} tension={0.8} />
      <Shape pts={[[32, -64], [38, -72], [36, -60]]} fill={KW.tin} sw={2.4} />
      {[[26, -50], [32, -42]].map(([x, y], i) => (
        <Line key={i} pts={[[x - 4, y + 3], [x + 4, y - 3]]} sw={1.6} jitter={0} />
      ))}
    </>
  );
}

/** The great head, three-quarter view facing left, jaws parted, seawater pouring off it. */
function Head() {
  const pen = usePen();
  return (
    <>
      <Horns />
      {/* frill of tin-edged granite plates behind the jaw */}
      <Poly pts={[[22, -14], [46, -20], [36, -6], [54, -2], [38, 8], [50, 18], [30, 18]]} fill={KW.light} sw={3.4} />
      <Line pts={[[30, -10], [42, -14]]} sw={1.6} color={KW.tinDeep} jitter={0} />
      <Line pts={[[32, 6], [44, 14]]} sw={1.6} color={KW.tinDeep} jitter={0} />
      {/* lower jaw */}
      <Shape pts={[[-52, 18], [-30, 20], [0, 18], [28, 12], [26, 30], [6, 38], [-24, 36], [-48, 28]]} fill={KW.dark} sw={4} tension={0.8} />
      <Line pts={[[-40, 30], [-10, 32], [14, 28]]} sw={1.6} color={KW.tin} jitter={0.3} />
      {/* mouth: dark maw with tin fangs */}
      <Ink d="M-54,8 Q-30,26 18,14 L16,20 Q-20,30 -50,20Z" fill="#3b3440" sw={3} offset={false} />
      <Glow id="kw-maw" cx={-20} cy={18} r={18} color={KW.glow} opacity={0.5} />
      {[[-46, 10, 1], [-34, 14, 1], [-20, 16, 1], [-6, 16, 1], [-40, 22, -1], [-24, 24, -1], [-8, 23, -1]].map(([x, y, d], i) => (
        <Poly key={i} pts={[[x - 3, y - d * 2], [x + 3, y - d * 2], [x, y + d * 6]]} fill={KW.tin} sw={2} />
      ))}
      {/* skull and long blocky snout */}
      <Shape
        pts={[[-60, 2], [-58, -8], [-44, -14], [-24, -22], [-6, -34], [14, -36], [30, -26], [36, -10], [30, 8], [16, 14], [-10, 16], [-36, 12], [-56, 10]]}
        fill={KW.granite}
        sw={4.4}
        tension={0.75}
        sketch
      />
      {/* snout ridge, nostril, cheek tin vein */}
      <Line pts={[[-54, -6], [-40, -14], [-24, -18]]} sw={1.8} color={KW.light} jitter={0.2} />
      <Blob cx={-52} cy={-4} rx={3} ry={2.2} fill="#3b3440" sw={2} />
      <Line pts={[[6, 6], [14, -2], [22, 4], [30, -4]]} sw={2.4} color={KW.tin} jitter={0.2} />
      {[[-34, 2], [-26, 6], [-16, 0], [24, -14]].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={1.3} fill={pen.ink} opacity={0.55} />
      ))}
      {/* the HEAD of the Torn Page, set into the brow like a crest-stone */}
      <TornHead x={6} y={-30} s={0.9} rot={-8} />
      {/* heavy brow ridge over the glowing eyes */}
      <Glow id="kw-eye1" cx={-14} cy={-6} r={16} color={KW.glow} />
      <Glow id="kw-eye2" cx={-38} cy={-8} r={10} color={KW.glow} />
      <Ink d="M-26,-6 Q-14,-16 0,-8 Q-12,0 -26,-6Z" fill={KW.glow} sw={3} offset={false} />
      <circle cx={-12} cy={-8} r={2.6} fill={pen.ink} />
      <Ink d="M-44,-8 Q-38,-13 -32,-9 Q-38,-5 -44,-8Z" fill={KW.glow} sw={2.6} offset={false} />
      <Line pts={[[-30, -12], [-16, -18], [2, -12]]} sw={4.6} jitter={0.2} />
      <Line pts={[[-46, -11], [-34, -14]]} sw={3.6} jitter={0.2} />
      {!pen.redpen && <Sparkle x={-8} y={-11} s={0.16} fill="#fff" />}
    </>
  );
}

/** Seawater streaming off the jaw and neck. */
function Pouring() {
  const pen = usePen();
  const stream = (pts: P[], w: number, k: string) => (
    <g key={k}>
      <Line pts={pts} sw={w + 3.4} jitter={0.3} />
      <Line pts={pts} sw={w} color={pen.redpen ? '#fff' : KW.sea} jitter={0} />
    </g>
  );
  return (
    <>
      {stream([[70, 104], [66, 120], [68, 138]], 4, 'a')}
      {stream([[92, 106], [94, 122], [91, 134]], 3, 'b')}
      {stream([[168, 168], [172, 182], [170, 196]], 3, 'c')}
      <Drop x={66} y={150} s={0.55} fill={KW.sea} />
      <Drop x={92} y={146} s={0.45} fill={KW.sea} />
      <Drop x={50} y={124} s={0.4} fill={KW.sea} />
      <Drop x={152} y={60} s={0.4} fill={KW.sea} />
    </>
  );
}

const kernowyrm: Recipe = ({ bare }) => (
  <>
    {!bare && <Glow id="kw-aura" cx={100} cy={100} r={100} color="#ffe39a" opacity={0.35} />}
    <Segment seg={TAIL} belly={false} />
    <Fluke />
    <Segment seg={HUMP} />
    <Segment seg={NECK} />
    <g transform="translate(106 76) scale(1.2)">
      <Head />
    </g>
    <Pouring />
    <Foam x={30} y={196} w={34} />
    <Foam x={172} y={196} w={64} />
    <Foam x={88} y={196} w={74} />
    {!bare && (
      <>
        <Sparkle x={176} y={30} s={0.4} fill="#fff" />
        <Sparkle x={20} y={40} s={0.32} fill={KW.glow} />
      </>
    )}
  </>
);

export const LG_KW_RECIPES: Record<string, Recipe> = { kernowyrm };

// ───────────────────────────── 401 Kernowyrm · Legendary · "The Drowned Mine Wakes"

/** A Cornish engine house: stone box, arched windows, tall chimney with a brick top. */
function EngineHouse({ x, y, s = 1, fill = '#3a2c3d' }: { x: number; y: number; s?: number; fill?: string }) {
  const pen = usePen();
  const w = pen.fill('#ffb36b');
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <Poly pts={[[14, 0], [16, -62], [24, -62], [26, 0]]} fill={fill} sw={2.6} />
      <Poly pts={[[15, -62], [15, -70], [25, -70], [25, -62]]} fill={fill} sw={2.4} />
      <Poly pts={[[-16, 0], [-16, -34], [-2, -48], [12, -34], [12, 0]]} fill={fill} sw={2.8} />
      <path d="M-11,-18 v-6 a3,3 0 0 1 6,0 v6 Z" fill={w} opacity={0.6} />
      <path d="M1,-18 v-6 a3,3 0 0 1 6,0 v6 Z" fill={w} opacity={0.6} />
      <path d="M-5,-34 v-4 a2.4,2.4 0 0 1 4.8,0 v4 Z" fill={w} opacity={0.5} />
    </g>
  );
}

/** A curling breaker with a spray of foam. */
function Breaker({ x, y, s = 1, flip }: { x: number; y: number; s?: number; flip?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <Ink d="M-26,10 Q-22,-14 2,-18 Q20,-18 22,-4 Q12,-12 4,-6 Q12,-2 8,6 Q0,0 -6,10Z" fill="#9fd8f0" sw={3} />
      <Ink d="M2,-18 Q20,-18 22,-4 Q14,-10 6,-8 Q8,-14 2,-18Z" fill="#f4fbff" sw={2.2} offset={false} />
      <circle cx={24} cy={-14} r={2} fill="#f4fbff" />
      <circle cx={28} cy={-8} r={1.4} fill="#f4fbff" />
    </g>
  );
}

const kernowyrmLegend: Scene = {
  w: 200,
  h: 282,
  title: 'The Drowned Mine Wakes',
  draw: () => (
    <>
      <Sky w={200} h={282} top="#2a1f4a" bottom="#ff8a5c" />
      {/* the stormy sunset: a burning band under the thunderheads */}
      <Tone d="M-6,96 Q60,84 120,94 Q170,100 206,90 L206,140 L-6,140Z" fill="#ffc46b" opacity={0.75} />
      <Blob cx={58} cy={118} rx={20} ry={13} fill="#ffe08a" sw={3} />
      <Cloud x={40} y={50} s={1.1} fill="#5b3f7a" />
      <Cloud x={160} y={36} s={1.2} fill="#4a3468" />
      <Cloud x={100} y={20} s={0.9} fill="#6a4a88" />
      <Cloud x={176} y={92} s={0.7} fill="#8a5a8a" />
      <Rain x0={0} x1={200} y0={10} y1={110} n={20} len={9} seed={4} />
      {/* lightning over the far sea */}
      <Line pts={[[184, 50], [176, 66], [184, 70], [174, 92]]} sw={2.6} color="#fff6a8" jitter={0} smoothIt={false} />
      {/* the distant headland on the right */}
      <Ink d="M120,140 Q160,116 206,120 L206,140Z" fill="#4a3c56" sw={3} />
      {/* the cliff on the left, with the engine house black against the sunset */}
      <EngineHouse x={20} y={104} s={0.9} />
      <Ink d="M-6,102 Q20,98 40,108 Q52,120 50,150 L46,206 L-6,206Z" fill="#5b4a55" sw={3.6} />
      <Tone d="M-6,130 Q20,124 34,136 L30,206 L-6,206Z" fill="#4a3c46" />
      <Ink d="M-6,102 Q20,98 40,108 L38,114 Q18,104 -6,109Z" fill="#6f9a5a" sw={2.6} offset={false} />
      {/* the stormy sea */}
      <Water y={138} w={200} h={282} fill="#3e5a92" amp={5} period={20} />
      <Tone d="M-6,170 Q100,160 206,172 L206,282 L-6,282Z" fill="#33497c" opacity={0.8} />
      {/* the flooded shaft: a ring of old granite blocks, churning and glowing */}
      <Ink d="M10,208 Q100,180 190,208 Q100,236 10,208Z" fill="#1f2c4f" sw={3.6} />
      <Glow id="kw-shaft" cx={100} cy={204} r={76} color={KW.glow} opacity={0.55} />
      <Mon id="kernowyrm" x={0} y={14} s={1.0} />
      {/* the front lip of the shaft, in front of the wyrm */}
      <Ink d="M2,214 Q100,244 198,214 L204,232 Q100,264 -4,232Z" fill="#8a8378" sw={3.4} />
      {[30, 60, 100, 140, 170].map((x, i) => (
        <Line key={i} pts={[[x, 222 + (i === 2 ? 8 : i % 2 ? 6 : 1)], [x + 2, 238 + (i === 2 ? 9 : i % 2 ? 7 : 2)]]} sw={2} jitter={0} />
      ))}
      <Breaker x={12} y={206} s={0.8} />
      <Breaker x={190} y={204} s={0.8} flip />
      <Breaker x={150} y={140} s={0.5} flip />
      <FarGull x={58} y={60} s={0.6} />
      <FarGull x={74} y={52} s={0.45} />
      <Sparkle x={186} y={60} s={0.35} fill="#fff" />
    </>
  ),
};

export const LG_KW_SCENES: Record<string, Scene> = { 'kernowyrm-401': kernowyrmLegend };
