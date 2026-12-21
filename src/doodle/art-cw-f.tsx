// Set 2 Cornwall evolution art (stage 2s):
//   pilchard2 Pie Rocket · raven2 Raven Madder · buzzard2 Buzz Bomber · blueshark2 Bit Nippier
//   conger2 Conga Line · cuttlefish2 Shock Hugger · sunfish2 Solar Flop
import type { Recipe } from './monsters';
import type { Scene } from './scenekit';
import { Blob, Blush, Bolt, Eye, Flame, Ground, Icicle, Ink, Line, Mouth, Poly, Scribble, Shape, Snowflake, Sparkle, Swirl, Ticks, Wisp, blob, smooth, usePen } from './parts';
import { Tone } from './scenekit';
import type { ReactNode } from 'react';

type P = [number, number];

/** A flat colour patch with no outline (markings, sheens). */
function Patch({ d, fill, opacity }: { d: string; fill: string; opacity?: number }) {
  const pen = usePen();
  return <path d={d} fill={pen.fill(fill)} opacity={opacity} />;
}

/** A soft round glow (dropped by the red pen). */
function Glow({ id, cx, cy, rx, ry, color, opacity = 0.7 }: { id: string; cx: number; cy: number; rx: number; ry: number; color: string; opacity?: number }) {
  const pen = usePen();
  if (pen.redpen) return null;
  return (
    <>
      <defs>
        <radialGradient id={id}>
          <stop offset="0" stopColor={color} stopOpacity={0.95} />
          <stop offset="0.5" stopColor={color} stopOpacity={0.5} />
          <stop offset="1" stopColor={color} stopOpacity={0} />
        </radialGradient>
      </defs>
      <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill={`url(#${id})`} opacity={opacity} />
    </>
  );
}

/** A tapering tube (eel bodies, arms) as a closed path around a centreline. */
function tube(pts: P[], w0: number, w1: number) {
  const n = pts.length;
  const L: P[] = [];
  const R: P[] = [];
  pts.forEach((p, i) => {
    const a = pts[Math.max(0, i - 1)];
    const b = pts[Math.min(n - 1, i + 1)];
    let tx = b[0] - a[0];
    let ty = b[1] - a[1];
    const len = Math.hypot(tx, ty) || 1;
    tx /= len;
    ty /= len;
    const w = (w0 + ((w1 - w0) * i) / (n - 1)) / 2;
    L.push([p[0] - ty * w, p[1] + tx * w]);
    R.push([p[0] + ty * w, p[1] - tx * w]);
  });
  return smooth([...L, ...R.reverse()], true);
}

/** Zig-zag that follows a curve. */
function zigzag(pts: P[], steps: number, amp: number): P[] {
  const out: P[] = [];
  for (let s = 0; s <= steps; s++) {
    const t = (s / steps) * (pts.length - 1);
    const i = Math.min(pts.length - 2, Math.floor(t));
    const k = t - i;
    const [ax, ay] = pts[i];
    const [bx, by] = pts[i + 1];
    const len = Math.hypot(bx - ax, by - ay) || 1;
    const nx = -(by - ay) / len;
    const ny = (bx - ax) / len;
    const side = s === 0 || s === steps ? 0 : s % 2 ? amp : -amp;
    out.push([ax + (bx - ax) * k + nx * side, ay + (by - ay) * k + ny * side]);
  }
  return out;
}

/** A little electric crackle: yellow zig-zag with an ink edge. */
function Crackle({ pts, sw = 3 }: { pts: P[]; sw?: number }) {
  return (
    <g>
      <Line pts={pts} sw={sw + 3} smoothIt={false} jitter={0.3} />
      <Line pts={pts} sw={sw} color="#fff04d" smoothIt={false} jitter={0} />
    </g>
  );
}

/** A doodled music note. */
function Note({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  const pen = usePen();
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <Line pts={[[5, 6], [5, -14], [12, -10]]} sw={2.6} jitter={0} smoothIt={false} />
      <Blob cx={1} cy={7} rx={5} ry={4} fill={pen.ink} sw={2} rot={-20} />
    </g>
  );
}

/** A W-pupil cuttlefish eye. */
function CuttleEye({ x, y, r }: { x: number; y: number; r: number }) {
  return (
    <g>
      <Blob cx={x} cy={y} rx={r} ry={r * 0.9} fill="#fff" sw={3.6} wob={0.04} />
      <Line pts={[[x - r * 0.62, y - r * 0.25], [x - r * 0.3, y + r * 0.35], [x, y - r * 0.05], [x + r * 0.3, y + r * 0.35], [x + r * 0.62, y - r * 0.25]]} sw={4.4} smoothIt={false} jitter={0} />
      <circle cx={x - r * 0.45} cy={y - r * 0.5} r={r * 0.14} fill="#fff" />
    </g>
  );
}

/** A cloud of overlapping puffs with one shared outline. */
function Puffs({ puffs, fill }: { puffs: number[][]; fill: string }) {
  return (
    <g>
      {puffs.map(([x, y, rx, ry], i) => (
        <Ink key={i} d={blob(x, y, rx, ry, { wob: 0.1, seed: 40 + i })} fill={fill} sw={6.5} offset={false} />
      ))}
      {puffs.map(([x, y, rx, ry], i) => (
        <Ink key={`f${i}`} d={blob(x, y, rx, ry, { wob: 0.1, seed: 40 + i })} fill={fill} sw={0} offset={false} />
      ))}
    </g>
  );
}

/** A small pasty. */
function Pasty({ x, y, s = 1, rot = 0 }: { x: number; y: number; s?: number; rot?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <Ink d="M-18,6 Q-16,-14 0,-14 Q16,-14 18,6Z" fill="#f2b85a" sw={3.2} />
      {[-12, -6, 0, 6, 12].map((cx) => (
        <Line key={cx} pts={[[cx - 2, -12 + Math.abs(cx) * 0.3], [cx + 2, -15 + Math.abs(cx) * 0.3]]} sw={2} jitter={0} />
      ))}
    </g>
  );
}

// ───────────────────────────── 229 PIE ROCKET (pilchard2)

const PI = { body: '#c7d5e3', back: '#5f97c4', fin: '#8fb0d0', crust: '#f5c26b', crust2: '#d99a45', dish: '#9fd0ff' };

const pilchard2: Recipe = ({ bare }) => (
  <>
    {/* the pie it just left, in bits (pushed down into the corner) */}
    <g transform="translate(-6 0) translate(0 200) scale(0.78) translate(0 -200)">
      <Ink d="M-8,168 L84,168 L76,200 L0,200Z" fill={PI.dish} sw={4} />
      <Line pts={[[4, 186], [74, 186]]} sw={2} color="#fffaf0" jitter={0.4} opacity={0.8} />
      <Ink d="M-8,170 Q-6,148 20,144 Q38,142 40,150 Q50,140 64,144 Q86,150 86,170 Q40,178 -8,170Z" fill={PI.crust} sw={4} />
      {/* the hole it blew in the lid */}
      <Poly pts={[[22, 162], [26, 150], [34, 156], [42, 146], [50, 156], [58, 150], [60, 164], [40, 168]]} fill="#7a3b2c" sw={3.2} />
      {[0, 10, 66, 76].map((x) => (
        <Line key={x} pts={[[x, 172], [x + 3, 167]]} sw={2.2} jitter={0} />
      ))}
    </g>
    {/* crust shrapnel */}
    <Poly pts={[[10, 118], [24, 112], [22, 126]]} fill={PI.crust} sw={3} />
    <Poly pts={[[80, 180], [96, 172], [94, 188], [82, 190]]} fill={PI.crust} sw={3} />
    <Poly pts={[[4, 138], [14, 134], [12, 144]]} fill={PI.crust2} sw={2.6} />
    <Poly pts={[[110, 188], [120, 182], [122, 194]]} fill={PI.crust2} sw={2.6} />
    {/* stars it is aiming at */}
    {!bare && (
      <>
        <Sparkle x={40} y={28} s={0.8} />
        <Sparkle x={82} y={18} s={0.5} />
        <Sparkle x={186} y={110} s={0.6} />
        <Sparkle x={170} y={170} s={0.45} />
      </>
    )}
    {/* speed lines along the flight path */}
    {[[20, 96, 46, 62], [128, 186, 154, 152], [150, 150, 176, 116], [36, 70, 58, 40]].map(([a, b, c, d], i) => (
      <Line key={i} pts={[[a, b], [c, d]]} sw={3} jitter={0.4} opacity={0.65} />
    ))}
    {/* a big billow of launch smoke, between the pie and the rocket */}
    <Puffs puffs={[[84, 156, 14, 12], [70, 168, 13, 11], [96, 172, 14, 11], [80, 184, 14, 10], [110, 186, 12, 9], [62, 188, 9, 7]]} fill="#f1eef6" />
    <Line pts={[[76, 162], [84, 158], [92, 161]]} sw={2} jitter={0.3} opacity={0.35} />
    <Line pts={[[86, 180], [96, 176], [104, 179]]} sw={2} jitter={0.3} opacity={0.35} />
    <g transform="translate(142 68) rotate(38) scale(0.8) translate(-104 -100)">
      {/* rocket exhaust: a whole bonfire out the back */}
      <Shape pts={[[76, 156], [128, 156], [122, 186], [102, 226], [82, 186]]} fill="#ff9f5a" sw={3.8} />
      <Shape pts={[[90, 160], [114, 160], [110, 182], [102, 206], [94, 182]]} fill="#ffe066" sw={2.6} />
      {/* forked tail fin */}
      <Shape pts={[[82, 150], [58, 186], [102, 168], [146, 186], [122, 150]]} fill={PI.fin} sw={4} />
      {/* rocket fins, swept back */}
      <Shape pts={[[72, 108], [36, 140], [40, 156], [76, 136]]} fill={PI.fin} sw={4} />
      <Shape pts={[[132, 108], [168, 140], [164, 156], [128, 136]]} fill={PI.fin} sw={4} />
      {/* the long sleek body */}
      <Ink d="M70,156 Q60,90 80,44 Q92,18 102,14 Q112,18 124,44 Q144,90 134,156 Q102,166 70,156Z" fill={PI.body} sketch />
      <Patch d="M76,150 Q70,94 86,52 Q94,32 102,24 Q98,56 96,94 Q94,126 96,156Z" fill={PI.back} />
      <Line pts={[[84, 120], [120, 120]]} sw={2} jitter={0.3} opacity={0.5} />
      {/* a crust collar, still stuck round its middle */}
      <Poly pts={[[62, 132], [70, 120], [80, 128], [90, 116], [102, 126], [114, 116], [124, 128], [134, 120], [142, 132], [138, 148], [66, 148]]} fill={PI.crust} sw={4} />
      {[72, 84, 96, 108, 120, 132].map((x) => (
        <Line key={x} pts={[[x, 148], [x + 3, 143]]} sw={2.2} jitter={0} />
      ))}
      <Scribble x={74} y={134} w={22} h={6} color={PI.crust2} opacity={0.6} />
      {/* face: wide-eyed, thrilled, cheeks blown back */}
      <Eye x={92} y={58} r={10.5} kind="wide" look={[0, -0.9]} />
      <Eye x={113} y={58} r={10.5} kind="wide" look={[0, -0.9]} />
      <Line pts={[[82, 42], [92, 44]]} sw={3.2} />
      <Line pts={[[112, 44], [122, 42]]} sw={3.2} />
      <Mouth x={103} y={84} w={18} kind="teeth" />
      <Blush x={84} y={78} r={4.5} />
      <Blush x={122} y={78} r={4.5} />
      {/* two little mates hanging on to the fins for dear life */}
      <g transform="rotate(-30 46 150)">
        <Ink d="M38,170 Q36,144 46,130 Q56,144 54,170Z" fill="#b9c9d9" sw={3.4} />
        <circle cx={46} cy={144} r={5} fill="#fff" stroke="#1d1a2b" strokeWidth={1.8} />
        <circle cx={46} cy={142} r={2.3} fill="#1d1a2b" />
      </g>
      <g transform="rotate(30 158 150)">
        <Ink d="M150,170 Q148,144 158,130 Q168,144 166,170Z" fill="#b9c9d9" sw={3.4} />
        <circle cx={158} cy={144} r={5} fill="#fff" stroke="#1d1a2b" strokeWidth={1.8} />
        <circle cx={158} cy={142} r={2.3} fill="#1d1a2b" />
      </g>
    </g>
  </>
);

// ───────────────────────────── 230 RAVEN MADDER (raven2)

const RV = { body: '#3a3648', wing: '#2f2c3a', sheen: '#b39cf2', beak: '#2a2734', light: '#fff6a8', moor: '#9c9a7a', moor2: '#7f7d62' };

const raven2: Recipe = ({ bare }) => (
  <>
    {!bare && <Ground x={100} y={190} w={150} />}
    {/* the moor, hiding behind its own hands */}
    <Ink d="M120,196 Q126,160 150,150 Q172,146 186,160 Q200,176 202,196Z" fill={RV.moor} sw={3.6} />
    <Poly pts={[[150, 152], [156, 136], [168, 134], [174, 150]]} fill={RV.moor2} sw={3.2} />
    <Eye x={158} y={168} r={5} kind="wide" look={[-0.8, -0.3]} />
    <Eye x={172} y={168} r={5} kind="wide" look={[-0.8, -0.3]} />
    <Ink d="M146,176 Q150,168 158,172 Q160,180 152,184Z" fill={RV.moor} sw={2.6} />
    <Line pts={[[180, 156], [186, 150]]} sw={2.2} />
    <Line pts={[[184, 164], [192, 160]]} sw={2.2} />
    {/* ghosts fleeing the story */}
    <Wisp x={24} y={34} s={0.75} rot={-24} />
    <Wisp x={180} y={28} s={0.6} rot={20} />
    <Line pts={[[38, 50], [50, 58]]} sw={2.4} opacity={0.6} />
    <Line pts={[[166, 42], [156, 50]]} sw={2.4} opacity={0.6} />
    {/* huge cloak-wings, flung wide, with ragged edges */}
    <Poly pts={[[72, 92], [40, 62], [6, 50], [18, 74], [0, 82], [18, 98], [2, 112], [22, 122], [8, 140], [30, 146], [22, 166], [56, 156], [74, 140]]} fill={RV.wing} sw={4.4} />
    <Poly pts={[[128, 92], [160, 62], [194, 50], [182, 74], [200, 82], [182, 98], [198, 112], [178, 122], [192, 140], [170, 146], [178, 166], [144, 156], [126, 140]]} fill={RV.wing} sw={4.4} />
    {[[20, 82, 54, 96], [16, 110, 54, 118], [28, 138, 58, 138], [180, 82, 146, 96], [184, 110, 146, 118], [172, 138, 142, 138]].map(([a, b, c, d], i) => (
      <Line key={i} pts={[[a, b], [c, d]]} sw={2.2} color={RV.sheen} jitter={0.4} opacity={0.8} />
    ))}
    {/* wedge tail and legs */}
    <Poly pts={[[84, 160], [70, 194], [100, 186], [130, 194], [116, 160]]} fill={RV.wing} sw={4} />
    {/* big shaggy body */}
    <Blob cx={100} cy={126} rx={40} ry={44} fill={RV.body} sketch pinch={0.2} />
    <Scribble x={76} y={118} w={20} h={8} n={5} color={RV.sheen} opacity={0.7} rot={40} />
    <Scribble x={104} y={146} w={20} h={7} n={5} color={RV.sheen} opacity={0.55} />
    {/* torch under the chin: the full spooky-story uplight */}
    <Tone d="M100,128 L40,12 L160,12Z" fill={RV.light} opacity={0.28} />
    <Ink d="M92,132 L108,132 L106,158 L94,158Z" fill="#5b6b66" sw={3} />
    <Ink d="M88,124 L112,124 L108,134 L92,134Z" fill="#c9c1dd" sw={2.8} />
    <Blob cx={100} cy={124} rx={11} ry={4} fill={RV.light} sw={2.4} />
    {/* wing-hands round the torch */}
    <Ink d="M70,118 Q78,148 96,150 Q90,132 82,114Z" fill={RV.wing} sw={3.4} />
    <Ink d="M130,118 Q122,148 104,150 Q110,132 118,114Z" fill={RV.wing} sw={3.4} />
    {/* spiky crest of wild feathers */}
    <Poly pts={[[72, 50], [62, 24], [82, 36], [86, 14], [98, 32], [110, 14], [116, 34], [136, 22], [128, 50]]} fill={RV.body} sw={4} />
    {/* head with a shaggy beard */}
    <Blob cx={100} cy={66} rx={34} ry={28} fill={RV.body} sketch />
    <Poly pts={[[76, 82], [80, 110], [90, 94], [100, 116], [110, 94], [120, 110], [124, 82]]} fill={RV.body} sw={3.6} />
    {/* uplit face */}
    <Patch d="M70,84 Q100,60 130,84 Q118,100 100,98 Q82,100 70,84Z" fill={RV.light} opacity={0.3} />
    {/* massive beak, pointing straight at you */}
    <Shape pts={[[86, 72], [114, 72], [110, 90], [100, 104], [90, 90]]} fill={RV.beak} tension={0.5} />
    <Line pts={[[92, 80], [108, 80]]} sw={2} color="#8d8aa3" jitter={0} />
    <Eye x={84} y={58} r={11} kind="wide" look={[0.2, 0.3]} />
    <Eye x={116} y={58} r={11} kind="wide" look={[-0.2, 0.3]} />
    <Line pts={[[70, 40], [90, 48]]} sw={4} />
    <Line pts={[[110, 48], [130, 40]]} sw={4} />
    <Blush x={74} y={80} r={5} />
    <Blush x={126} y={80} r={5} />
    {/* and somewhere, somebody's pasty is drifting off */}
    <g opacity={0.9}>
      <Pasty x={34} y={180} s={0.9} rot={-14} />
      <Line pts={[[22, 162], [18, 154]]} sw={2} opacity={0.6} />
      <Line pts={[[34, 160], [34, 152]]} sw={2} opacity={0.6} />
    </g>
    <Ticks x={100} y={60} r={46} n={3} from={-160} to={-120} len={7} />
  </>
);

// ───────────────────────────── 231 BUZZ BOMBER (buzzard2)

const BZ = { body: '#8a5f3e', wing: '#7a5236', wing2: '#5e3d27', chest: '#f0dfc0', pale: '#e8cfa6', foot: '#ffd34d', beak: '#3b3848', worm: '#ff9cab', thermal: '#4fae8a', goggle: '#a8e0ff' };

/** One huge fingered raptor wing (left side; mirror with scale(-1 1)), seen from below. */
function RaptorWing() {
  return (
    <g>
      {/* five splayed primary "fingers" with a long leading edge */}
      <Shape
        pts={[[80, 84], [52, 64], [22, 54], [-4, 52], [-8, 58], [12, 66], [-10, 70], [-8, 78], [14, 80], [-6, 88], [-2, 96], [18, 94], [2, 106], [8, 112], [26, 104], [16, 120], [24, 124], [38, 110], [44, 128], [62, 130], [70, 122], [84, 118]]}
        fill={BZ.wing}
        tension={0.45}
        sketch
      />
      {/* pale underwing panel with the dark "wrist" patch */}
      <Patch d="M76,90 Q52,74 30,68 Q22,74 30,82 Q50,92 58,112 Q70,116 80,110Z" fill={BZ.pale} />
      <Blob cx={36} cy={76} rx={5} ry={3.5} fill={BZ.wing2} sw={0} rot={20} />
      {/* dark trailing edge and finger tips */}
      <Line pts={[[42, 124], [58, 126], [72, 120]]} sw={4} color={BZ.wing2} jitter={0.3} />
      {[[2, 56], [-4, 72], [-2, 92], [6, 110], [20, 122]].map(([x, y], i) => (
        <Blob key={i} cx={x + 4} cy={y} rx={4} ry={2.6} fill={BZ.wing2} sw={0} rot={-20 + i * 14} />
      ))}
      {/* feather lines */}
      {[[60, 92, 40, 104], [66, 100, 50, 116], [52, 82, 30, 92]].map(([x1, y1, x2, y2], i) => (
        <Line key={i} pts={[[x1, y1], [x2, y2]]} sw={2} jitter={0.3} opacity={0.5} />
      ))}
    </g>
  );
}

/** A worm dangling from a talon. */
function DangleWorm({ pts }: { pts: P[] }) {
  const e = pts[pts.length - 1];
  return (
    <g>
      <Line pts={pts} sw={8} />
      <Line pts={pts} sw={4.4} color={BZ.worm} jitter={0} />
      <circle cx={e[0] - 1.5} cy={e[1] - 1} r={1.1} fill="#1d1a2b" />
      <circle cx={e[0] + 1.5} cy={e[1] - 1} r={1.1} fill="#1d1a2b" />
    </g>
  );
}

const buzzard2: Recipe = ({ bare }) => (
  <>
    {/* the thermal: a spiral of warm air it rides like a lift (back half) */}
    {[[100, 194, 22, 5], [100, 180, 36, 7], [100, 162, 54, 9], [100, 140, 74, 11]].map(([cx, cy, rx, ry], i) => (
      <path key={i} d={`M${cx - rx},${cy} A${rx},${ry} 0 0 1 ${cx + rx},${cy}`} fill="none" stroke={BZ.thermal} strokeWidth={2.4} opacity={0.5} strokeDasharray="5 5" />
    ))}
    {!bare && (
      <>
        <Swirl x={24} y={168} s={0.55} rot={-60} />
        <Swirl x={176} y={176} s={0.5} rot={-120} />
        <Sparkle x={178} y={26} s={0.45} />
      </>
    )}
    {/* the bird, banking hard across the page, lifted clear of the ground */}
    <g transform="translate(100 90) scale(0.95) translate(-100 -100)">
    <g transform="rotate(-16 100 100)">
      <g transform="translate(82 90) scale(0.9) translate(-82 -90)">
        <RaptorWing />
      </g>
      <g transform="translate(200 0) scale(-1 1) translate(82 90) scale(0.9) translate(-82 -90)">
        <RaptorWing />
      </g>
      {/* fanned tail, barred */}
      <Shape pts={[[84, 136], [62, 170], [76, 180], [100, 184], [124, 180], [138, 170], [116, 136]]} fill={BZ.wing2} tension={0.6} />
      <Line pts={[[70, 168], [100, 174], [130, 168]]} sw={2.4} color={BZ.pale} jitter={0.3} />
      <Line pts={[[76, 156], [100, 162], [124, 156]]} sw={2.2} color={BZ.pale} jitter={0.3} opacity={0.8} />
      {/* yellow legs, tucked under, each clutching a worm */}
      {[-1, 1].map((k) => (
        <g key={k}>
          <Line pts={[[100 + k * 12, 132], [100 + k * 16, 146]]} sw={8} jitter={0.3} />
          <Line pts={[[100 + k * 12, 132], [100 + k * 16, 146]]} sw={4} color={BZ.foot} jitter={0} />
          <Blob cx={100 + k * 17} cy={149} rx={6} ry={5} fill={BZ.foot} sw={3} />
        </g>
      ))}
      <DangleWorm pts={[[83, 152], [78, 164], [86, 174], [78, 186], [84, 196]]} />
      <DangleWorm pts={[[117, 152], [124, 162], [116, 172], [124, 182], [118, 192]]} />
      {/* talons over the worms */}
      {[-1, 1].map((k) => (
        <g key={k}>
          {[-4, 0, 4].map((dx) => (
            <Line key={dx} pts={[[100 + k * 17 + dx, 150], [100 + k * 17 + dx * 1.3, 156]]} sw={2.4} jitter={0} />
          ))}
        </g>
      ))}
      {/* chunky body from below: pale barred chest */}
      <Blob cx={100} cy={106} rx={30} ry={36} fill={BZ.body} sketch />
      <Ink d={blob(100, 112, 20, 24, { seed: 231 })} fill={BZ.chest} sw={0} offset={false} />
      {[[92, 100], [106, 98], [96, 114], [110, 112], [100, 126], [90, 124]].map(([x, y], i) => (
        <Line key={i} pts={[[x - 3, y], [x, y + 3], [x + 3, y]]} sw={2} jitter={0} />
      ))}
      {/* rosette: WORM 2 */}
      <Poly pts={[[116, 112], [112, 128], [118, 124], [122, 130], [124, 112]]} fill="#ff6b6b" sw={2.4} />
      <Blob cx={120} cy={108} rx={8} ry={8} fill="#5fb0ff" sw={2.6} n={10} wob={0.12} />
      <text x={120} y={112} fontSize={10} fontWeight={700} textAnchor="middle" fill="#1d1a2b" fontFamily="sans-serif">2</text>
    </g>
    {/* head (kept upright-ish), goggles DOWN, beak into the wind */}
    <g transform="rotate(-8 100 60)">
      <Blob cx={100} cy={58} rx={28} ry={25} fill={BZ.body} sketch />
      <Patch d="M84,68 Q100,86 116,68 Q110,80 100,82 Q90,80 84,68Z" fill={BZ.pale} />
      {/* fierce brow feathers */}
      <Poly pts={[[74, 44], [80, 34], [90, 42]]} fill={BZ.wing2} sw={3} />
      <Poly pts={[[126, 44], [120, 34], [110, 42]]} fill={BZ.wing2} sw={3} />
      {/* goggle strap and lenses over the eyes */}
      <Line pts={[[72, 54], [128, 54]]} sw={5.5} jitter={0.2} />
      <Eye x={88} y={54} r={8} kind="wide" look={[0.6, -0.2]} />
      <Eye x={112} y={54} r={8} kind="wide" look={[0.6, -0.2]} />
      <Blob cx={88} cy={54} rx={12} ry={11} fill="none" sw={4.6} />
      <Blob cx={112} cy={54} rx={12} ry={11} fill="none" sw={4.6} />
      <Ink d={blob(88, 54, 10, 9, { seed: 3 })} fill={BZ.goggle} sw={0} offset={false} opacity={0.35} />
      <Ink d={blob(112, 54, 10, 9, { seed: 4 })} fill={BZ.goggle} sw={0} offset={false} opacity={0.35} />
      <Line pts={[[81, 48], [85, 45]]} sw={2.2} color="#fff" jitter={0} />
      <Line pts={[[105, 48], [109, 45]]} sw={2.2} color="#fff" jitter={0} />
      <Line pts={[[74, 40], [92, 46]]} sw={4} />
      <Line pts={[[108, 46], [126, 40]]} sw={4} />
      {/* yellow cere and a proper hooked beak */}
      <Blob cx={100} cy={68} rx={9} ry={4.5} fill={BZ.foot} sw={2.8} />
      <Shape pts={[[91, 70], [109, 70], [108, 80], [102, 90], [97, 84], [93, 78]]} fill={BZ.beak} tension={0.5} />
      <Line pts={[[92, 77], [98, 80], [106, 76]]} sw={2} color="#8d8aa3" jitter={0} />
      <Blush x={78} y={70} r={5} />
      <Blush x={122} y={70} r={5} />
    </g>
    </g>
    {/* front half of the thermal spiral, wrapping round its tail */}
    {[[100, 180, 36, 7], [100, 162, 54, 9]].map(([cx, cy, rx, ry], i) => (
      <path key={i} d={`M${cx - rx},${cy} A${rx},${ry} 0 0 0 ${cx + rx},${cy}`} fill="none" stroke={BZ.thermal} strokeWidth={3.4} strokeLinecap="round" />
    ))}
    {/* air streaming past the wingtips */}
    {[[8, 40, 30, 32], [170, 132, 196, 124], [14, 130, 34, 126]].map(([x1, y1, x2, y2], i) => (
      <Line key={i} pts={[[x1, y1], [x2, y2]]} sw={2.4} jitter={0.3} opacity={0.5} />
    ))}
    {[[52, 150], [150, 148], [70, 176], [132, 178]].map(([x, y], i) => (
      <Line key={i} pts={[[x - 4, y + 3], [x, y - 3], [x + 4, y + 3]]} sw={2.6} color={BZ.thermal} jitter={0} smoothIt={false} />
    ))}
  </>
);

// ───────────────────────────── 232 BIT NIPPIER (blueshark2)

const BS = { body: '#7fb4ee', fin: '#6aa2e6', dark: '#3f6fb0', belly: '#f4f8ff', ice: '#e4f6ff', ice2: '#b8e3fb', scarf: '#c9f2ff', hat: '#ff8aa8' };

const blueshark2: Recipe = ({ bare }) => (
  <>
    {/* its own iceberg, brought from the Atlantic */}
    <Poly pts={[[6, 200], [14, 160], [40, 140], [70, 148], [96, 134], [134, 142], [162, 132], [186, 150], [196, 200]]} fill={BS.ice} sw={4.2} />
    <Patch d="M40,142 L56,200 L22,200Z" fill={BS.ice2} opacity={0.8} />
    <Patch d="M134,144 L150,200 L112,200Z" fill={BS.ice2} opacity={0.8} />
    <Line pts={[[40, 142], [56, 196]]} sw={2.2} jitter={0.3} opacity={0.6} />
    <Line pts={[[134, 144], [150, 196]]} sw={2.2} jitter={0.3} opacity={0.6} />
    <Line pts={[[162, 134], [174, 178]]} sw={2.2} jitter={0.3} opacity={0.6} />
    <Line pts={[[0, 186], [30, 182], [60, 188], [100, 184], [140, 190], [200, 184]]} sw={3} color="#5fa8e8" jitter={0.6} />
    {/* tail, flicked up, rimed with frost */}
    <Shape pts={[[42, 116], [6, 52], [18, 48], [56, 104]]} fill={BS.fin} tension={0.6} sketch />
    <Shape pts={[[40, 120], [12, 150], [26, 154], [56, 124]]} fill={BS.fin} tension={0.6} />
    <Icicle x={14} y={150} len={10} w={5} />
    {/* dorsal fin topped with an ice crystal */}
    <Shape pts={[[92, 80], [104, 36], [116, 38], [128, 78]]} fill={BS.fin} tension={0.6} />
    <Poly pts={[[104, 40], [98, 22], [108, 30], [112, 12], [116, 30], [124, 22], [118, 42]]} fill={BS.ice2} sw={3.2} />
    {/* big muscly body, lying on the berg */}
    <Ink d="M196,104 Q184,70 136,68 Q86,70 36,118 Q90,146 138,142 Q186,136 196,104Z" fill={BS.body} sketch />
    <Patch d="M190,112 Q172,132 138,138 Q96,142 48,122 Q96,124 138,120 Q170,118 190,112Z" fill={BS.belly} />
    <Scribble x={60} y={96} w={34} h={8} color={BS.dark} opacity={0.45} />
    {/* frost on its back */}
    <Line pts={[[60, 96], [70, 90], [80, 86], [94, 80]]} sw={4} color="#ffffff" jitter={0.3} opacity={0.9} />
    {/* pectoral fin bracing on the ice, icicles hanging */}
    <Shape pts={[[118, 130], [84, 160], [100, 164], [140, 134]]} fill={BS.fin} tension={0.6} />
    <Icicle x={90} y={160} len={10} w={5} />
    <Icicle x={98} y={162} len={7} w={4} />
    {/* gills */}
    {[132, 138, 144].map((x) => (
      <Line key={x} pts={[[x, 92], [x - 2, 104], [x, 114]]} sw={2.2} jitter={0.2} opacity={0.6} />
    ))}
    {/* thick knitted scarf */}
    <Ink d="M116,74 Q126,102 116,134 L134,136 Q144,102 132,70Z" fill={BS.scarf} sw={3.6} />
    {[[118, 86, 134, 84], [120, 104, 138, 102], [118, 122, 136, 122]].map(([a, b, c, d], i) => (
      <Line key={i} pts={[[a, b], [c, d]]} sw={5} color="#ffffff" jitter={0} />
    ))}
    <Shape pts={[[120, 130], [100, 150], [96, 164], [110, 166], [132, 134]]} fill={BS.scarf} sw={3.2} />
    {/* bobble hat */}
    <Ink d="M146,74 Q148,46 168,44 Q186,46 188,74 Q166,66 146,74Z" fill={BS.hat} sw={3.6} />
    <Line pts={[[146, 72], [166, 66], [188, 72]]} sw={6} color="#fff" jitter={0} />
    <Line pts={[[154, 58], [158, 52]]} sw={2} jitter={0} opacity={0.6} />
    <Line pts={[[170, 56], [174, 50]]} sw={2} jitter={0} opacity={0.6} />
    <Blob cx={168} cy={38} rx={9} ry={9} fill="#fff" sw={3.2} n={10} wob={0.14} />
    {/* face: chattering grin, frosty snout */}
    <Eye x={170} y={88} r={10} kind="wide" look={[0.3, 0.1]} brow={-3} />
    <Line pts={[[156, 120], [170, 114], [188, 108]]} sw={3.4} />
    {[158, 164, 170, 176, 182].map((x, i) => (
      <Poly key={x} pts={[[x, 119 - i * 2.2], [x + 5, 117 - i * 2.2], [x + 2.5, 124 - i * 2.2]]} fill="#ffffff" sw={1.6} />
    ))}
    {[160, 168, 176].map((x, i) => (
      <Poly key={x} pts={[[x, 112 - i * 2.2], [x + 5, 112 - i * 2.2], [x + 2.5, 106 - i * 2.2]]} fill="#ffffff" sw={1.6} />
    ))}
    <Blush x={160} y={104} r={5} />
    <Icicle x={190} y={106} len={10} w={4} />
    {/* brrr */}
    <Line pts={[[196, 90], [204, 86]]} sw={2.2} opacity={0.6} />
    <Line pts={[[196, 98], [204, 98]]} sw={2.2} opacity={0.6} />
    <Ticks x={120} y={100} r={66} n={4} from={-150} to={-60} len={7} />
    {!bare && (
      <>
        <Snowflake x={40} y={30} s={0.9} />
        <Snowflake x={150} y={20} s={0.7} />
        <Snowflake x={72} y={170} s={0.6} />
        <Sparkle x={190} y={20} s={0.45} fill="#d3f1ff" />
      </>
    )}
  </>
);

// ───────────────────────────── 233 CONGA LINE (conger2)

const CG = { body: '#a6b2c6', back: '#c7cfdc', mouth: '#5b2236', hat: '#fff04d', glow1: '#7dff8a', glow2: '#ff6fd8', glow3: '#62e6ff' };

/** A glow stick: neon tube with a dark outline. */
function GlowStick({ pts, color }: { pts: P[]; color: string }) {
  const pen = usePen();
  return (
    <g>
      <Line pts={pts} sw={8} jitter={0} />
      <Line pts={pts} sw={4.6} color={color} jitter={0} />
      {!pen.redpen && <Line pts={pts} sw={1.4} color="#ffffff" jitter={0} opacity={0.8} />}
    </g>
  );
}

/** A little follower eel in the conga: head on the right, body wiggling off behind, mini party hat. */
function ConGuy({ x, y, s = 1, rot = 0, hat, stick }: { x: number; y: number; s?: number; rot?: number; hat: string; stick: string }) {
  const spine: P[] = [[-58, -10], [-46, 2], [-32, -6], [-18, 2], [-4, 0]];
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <Ink d={tube(spine, 5, 16)} fill={CG.body} sw={3.4} />
      <Line pts={zigzag(spine, 8, 3)} sw={5} smoothIt={false} jitter={0} />
      <Line pts={zigzag(spine, 8, 3)} sw={2.6} color="#fff04d" smoothIt={false} jitter={0} />
      <Blob cx={4} cy={0} rx={14} ry={11} fill={CG.body} sw={3.4} />
      <Ink d="M8,3 Q16,0 19,2 Q17,10 11,9Z" fill={CG.mouth} sw={2.4} offset={false} />
      <Eye x={3} y={-3} r={4.5} kind="happy" />
      <Blush x={-4} y={4} r={3} />
      <Poly pts={[[-6, -8], [6, -10], [-3, -26]]} fill={hat} sw={2.6} />
      <GlowStick pts={[[-14, 12], [-6, 18]]} color={stick} />
    </g>
  );
}

/** A mirror-ball, hung from the wreck. */
function DiscoBall({ x, y, r }: { x: number; y: number; r: number }) {
  const pen = usePen();
  const tiles: ReactNode[] = [];
  for (let i = -2; i <= 2; i++) {
    const yy = y + (i * r) / 2.6;
    const half = Math.sqrt(Math.max(0, r * r - (yy - y) * (yy - y)));
    tiles.push(<Line key={`h${i}`} pts={[[x - half, yy], [x + half, yy]]} sw={1.4} jitter={0} opacity={0.55} />);
  }
  [-0.6, -0.2, 0.2, 0.6].forEach((k, i) => {
    tiles.push(<path key={`v${i}`} d={`M${x},${y - r} Q${x + k * r * 1.5},${y} ${x},${y + r}`} fill="none" stroke={pen.ink} strokeWidth={1.4} opacity={0.55} />);
  });
  return (
    <g>
      <Line pts={[[x, -4], [x, y - r]]} sw={2.4} jitter={0} />
      <Blob cx={x} cy={y} rx={r} ry={r} fill="#dfe6f2" sw={3.4} />
      {tiles}
      {[[-0.45, -0.4, '#ffffff'], [0.3, 0.2, CG.glow3], [-0.2, 0.45, CG.glow2], [0.45, -0.3, CG.glow1]].map(([dx, dy, c], i) => (
        <rect key={i} x={x + (dx as number) * r - 2.5} y={y + (dy as number) * r - 2.5} width={5} height={5} fill={pen.fill(c as string)} />
      ))}
    </g>
  );
}

const conger2: Recipe = ({ bare }) => {
  // one long muscly spine, tail first, coiled round an anchor off a Falmouth wreck
  const spine: P[] = [[30, 176], [60, 188], [96, 178], [132, 162], [152, 136], [138, 112], [100, 104], [64, 98], [50, 80], [66, 62], [98, 64], [128, 66]];
  const n = spine.length;
  const W = (i: number) => 10 + ((46 - 10) * i) / (n - 1);
  const seg = (i0: number, i1: number, fin = true) => {
    const pts = spine.slice(i0, i1 + 1);
    return (
      <g>
        <Ink d={tube(pts, W(i0), W(i1))} fill={CG.body} sketch />
        {/* pale belly sheen */}
        <Ink d={tube(pts.map(([x, y]) => [x + 2, y + 5] as P), W(i0) * 0.35, W(i1) * 0.35)} fill={CG.back} sw={0} offset={false} />
        {fin && (
          <>
            <Line pts={zigzag(pts, (i1 - i0) * 3, 5)} sw={10} smoothIt={false} jitter={0} />
            <Line pts={zigzag(pts, (i1 - i0) * 3, 5)} sw={5.6} color="#fff04d" smoothIt={false} jitter={0} />
          </>
        )}
      </g>
    );
  };
  const IRON = '#7b8296';
  return (
    <>
      {!bare && <Ground x={100} y={192} w={170} />}
      {/* the disco ball, hung off the wreck */}
      <DiscoBall x={40} y={30} r={13} />
      {!bare &&
        [[CG.glow2, 76, 60], [CG.glow3, 4, 50], [CG.glow1, 74, 18]].map(([c, x2, y2], i) => (
          <Line key={i} pts={[[40, 30], [x2 as number, y2 as number]]} sw={2.4} color={c as string} jitter={0} opacity={0.55} />
        ))}
      {/* the conga snakes in from off the page, each one hanging on to the tail in front */}
      <ConGuy x={22} y={84} s={0.62} rot={40} hat={CG.glow1} stick={CG.glow3} />
      <ConGuy x={34} y={128} s={0.82} rot={36} hat={CG.glow3} stick={CG.glow2} />
      <ConGuy x={40} y={170} s={0.95} rot={22} hat={CG.glow2} stick={CG.glow1} />
      <g transform="translate(190 104) scale(0.86) translate(-190 -104)">
      {/* the back loop passes behind the anchor */}
      {seg(5, 7, false)}
      {/* the anchor it is wrapped round */}
      <Blob cx={96} cy={24} rx={9} ry={9} fill="none" sw={5} />
      <Ink d="M91,32 L101,32 L102,180 L90,180Z" fill={IRON} sw={3.6} />
      <Ink d="M70,44 L122,44 L120,52 L72,52Z" fill={IRON} sw={3.4} />
      <Ink d="M52,148 Q56,186 96,188 Q136,186 140,148 L132,150 Q128,176 96,178 Q64,176 60,150Z" fill={IRON} sw={3.6} />
      <Poly pts={[[46, 154], [56, 140], [64, 156]]} fill={IRON} sw={3.2} />
      <Poly pts={[[146, 154], [136, 140], [128, 156]]} fill={IRON} sw={3.2} />
      <Scribble x={92} y={110} w={8} h={20} n={4} color="#c0703f" opacity={0.6} rot={0} />
      {/* the front coils */}
      {seg(0, 5)}
      {seg(7, n - 1)}
      {/* muscle bands */}
      {[[118, 168, 112, 150], [140, 140, 158, 150], [56, 92, 72, 82], [56, 66, 64, 82]].map(([x1, y1, x2, y2], i) => (
        <Line key={i} pts={[[x1, y1], [x2, y2]]} sw={2.4} jitter={0.3} opacity={0.45} />
      ))}
      {/* glow-stick bracelets */}
      <GlowStick pts={[[120, 150], [130, 166], [126, 178]]} color={CG.glow1} />
      <GlowStick pts={[[44, 84], [58, 78], [70, 86]]} color={CG.glow2} />
      {/* huge head, gob wide open, belting it out */}
      <Blob cx={142} cy={66} rx={40} ry={30} fill={CG.body} sketch />
      <Ink d="M146,74 Q170,64 192,68 Q190,100 160,100 Q144,94 146,74Z" fill={CG.mouth} sw={3.8} />
      <Blob cx={168} cy={92} rx={10} ry={5} fill="#ff8aa8" sw={2.4} />
      {[154, 164, 174, 184].map((x) => (
        <Poly key={x} pts={[[x, 72 - (x - 154) * 0.1], [x + 5, 71 - (x - 154) * 0.1], [x + 2.5, 78 - (x - 154) * 0.1]]} fill="#fff" sw={1.6} />
      ))}
      <Ink d="M144,72 Q168,58 194,64 Q196,70 190,70 Q168,66 148,78Z" fill="#c3cad9" sw={3.2} />
      {/* glow stick clamped in its teeth like a rose */}
      <GlowStick pts={[[150, 86], [176, 98], [196, 106]]} color={CG.glow3} />
      <Eye x={134} y={54} r={11} kind="happy" />
      <Eye x={157} y={52} r={9} kind="happy" />
      <Blush x={122} y={72} r={5.5} />
      {/* lightning crest on the head, carrying on from the fin */}
      <Poly pts={[[108, 52], [114, 40], [118, 48], [124, 36], [128, 44]]} fill="#fff04d" sw={3} />
      {/* bigger party hat */}
      <Poly pts={[[128, 40], [160, 34], [140, 12]]} fill={CG.hat} sw={3.6} />
      <Line pts={[[136, 34], [148, 30], [142, 22]]} sw={2.4} smoothIt={false} jitter={0} />
      <Blob cx={140} cy={12} rx={6} ry={6} fill="#ff8aa8" sw={2.6} />
      {/* buzzing */}
      <Crackle pts={[[176, 130], [186, 120], [178, 114], [190, 104]]} />
      <Crackle pts={[[160, 184], [170, 176], [164, 170], [176, 162]]} />
      <Ticks x={142} y={66} r={46} n={3} from={-50} to={10} len={7} />
      </g>
      {!bare && (
        <>
          <Note x={78} y={124} s={0.75} />
          <Note x={180} y={150} s={0.9} />
          <Bolt x={184} y={26} s={0.7} rot={16} />
        </>
      )}
    </>
  );
};

// ───────────────────────────── 234 SHOCK HUGGER (cuttlefish2)

const CT = { plate: '#ddb48c', frill: '#e3d6ff', arm: '#e9c6a2', mantle: '#f0d3b2', zap: '#ffd93b', purple: '#b08ad6', glass: '#fff9c4' };

/** Wavy ring path round an ellipse (the cuttlefish's skirt fin). */
function waveRing(cx: number, cy: number, rx: number, ry: number, amp: number, k: number): string {
  const pts: P[] = [];
  for (let i = 0; i < k * 4; i++) {
    const t = (i / (k * 4)) * Math.PI * 2;
    const w = 1 + (amp * Math.sin(t * k)) / rx;
    pts.push([cx + Math.cos(t) * rx * w, cy + Math.sin(t) * ry * w]);
  }
  return smooth(pts, true);
}

const cuttlefish2: Recipe = ({ bare }) => {
  // electric crackles shooting off the fin all the way round
  const sparks: P[][] = [];
  for (let i = 0; i < 10; i++) {
    const t = -Math.PI * 1.08 + (i / 9) * Math.PI * 1.16;
    const c = Math.cos(t);
    const sn = Math.sin(t);
    const at = (r: number, wob: number): P => [100 + c * r - sn * wob, 82 + sn * r * 0.87 + c * wob];
    sparks.push([at(98, 0), at(105, 4), at(109, -4), at(117, 2)]);
  }
  return (
  <>
    {!bare && <Ground x={100} y={192} w={120} />}
    <Glow id="cw-f-frill" cx={100} cy={84} rx={104} ry={90} color="#fff36b" opacity={0.35} />
    {/* crackling electric skirt-fin, rippling all the way round */}
    <Ink d={waveRing(100, 86, 97, 76, 6, 16)} fill="#d4c0ff" sw={3.8} />
    {Array.from({ length: 20 }, (_, i) => {
      const t = -Math.PI - 0.35 + (i / 19) * (Math.PI + 0.7);
      return <Line key={i} pts={[[100 + Math.cos(t) * 72, 86 + Math.sin(t) * 58], [100 + Math.cos(t) * 92, 86 + Math.sin(t) * 72]]} sw={2} color="#8a63c2" jitter={0.3} opacity={0.7} />;
    })}
    {(() => {
      const ring: P[] = [];
      for (let i = 0; i <= 40; i++) {
        const t = -Math.PI - 0.4 + (i / 40) * (Math.PI + 0.8);
        ring.push([100 + Math.cos(t) * 84, 86 + Math.sin(t) * 66]);
      }
      const z = zigzag(ring, 44, 4);
      return (
        <>
          <Line pts={z} sw={6.5} smoothIt={false} jitter={0} />
          <Line pts={z} sw={3.2} color="#fff04d" smoothIt={false} jitter={0} />
        </>
      );
    })()}
    {sparks.map((pts, i) => (
      <Crackle key={i} pts={pts} sw={2.6} />
    ))}
    {/* little arms underneath */}
    {[72, 88, 112, 128].map((x, i) => (
      <Ink key={x} d={`M${x - 6},136 Q${x + (i % 2 ? 4 : -4)},${170} ${x},${190 - (i % 2) * 4} Q${x + 6},170 ${x + 6},136Z`} fill={CT.arm} sw={3.4} />
    ))}
    {/* bigger, armoured mantle: broad and plated like a beetle's back */}
    <Ink d={blob(100, 84, 72, 58, { wob: 0.02, seed: 234 })} fill={CT.mantle} sketch />
    <Ink d="M32,74 Q40,30 100,26 Q160,30 168,74 Q136,56 100,56 Q64,56 32,74Z" fill={CT.plate} sw={3.4} />
    <Ink d="M46,48 Q66,28 100,26 Q134,28 154,48 Q128,40 100,40 Q72,40 46,48Z" fill="#c99a6f" sw={3} />
    {[[48, 64], [64, 56], [82, 52], [100, 50], [118, 52], [136, 56], [152, 64]].map(([x, y], i) => (
      <circle key={i} cx={x} cy={y + 4} r={2.3} fill="#9a7048" />
    ))}
    {/* crest of armour spikes */}
    <Poly pts={[[70, 32], [76, 14], [84, 30]]} fill={CT.plate} sw={3} />
    <Poly pts={[[92, 27], [100, 8], [108, 27]]} fill={CT.plate} sw={3} />
    <Poly pts={[[116, 30], [124, 14], [130, 32]]} fill={CT.plate} sw={3} />
    <Line pts={[[54, 44], [66, 34], [78, 44], [90, 32], [100, 42], [110, 32], [122, 44], [134, 34], [146, 44]]} sw={6} smoothIt={false} color={CT.zap} jitter={0} />
    <Line pts={[[54, 44], [66, 34], [78, 44], [90, 32], [100, 42], [110, 32], [122, 44], [134, 34], [146, 44]]} sw={2} smoothIt={false} jitter={0} />
    <Line pts={[[38, 88], [48, 80], [58, 90], [68, 82]]} sw={4.5} smoothIt={false} color={CT.purple} jitter={0} opacity={0.85} />
    <Line pts={[[132, 82], [142, 90], [152, 80], [162, 88]]} sw={4.5} smoothIt={false} color={CT.purple} jitter={0} opacity={0.85} />
    {/* face: those W pupils, and a very happy squeeze */}
    <CuttleEye x={76} y={92} r={17} />
    <CuttleEye x={124} y={92} r={17} />
    {/* armoured brow plates */}
    <Ink d="M54,74 Q76,62 96,74 Q76,70 54,80Z" fill={CT.plate} sw={3} />
    <Ink d="M146,74 Q124,62 104,74 Q124,70 146,80Z" fill={CT.plate} sw={3} />
    <Mouth x={100} y={110} w={16} kind="grin" />
    <Blush x={60} y={108} r={6} />
    <Blush x={140} y={108} r={6} />
    {/* the giant light bulb it is cuddling: enough for Penzance */}
    <Glow id="cw-f-bulb" cx={100} cy={160} rx={80} ry={56} color="#fff36b" opacity={0.95} />
    <Ink d="M86,184 L114,184 L112,198 L88,198Z" fill="#c9c1dd" sw={3.2} />
    <Line pts={[[86, 189], [114, 189]]} sw={2} jitter={0} />
    <Line pts={[[87, 194], [113, 194]]} sw={2} jitter={0} />
    <Blob cx={100} cy={156} rx={32} ry={30} fill="#fff36b" sw={4.2} />
    <Line pts={[[90, 184], [92, 162], [96, 168], [100, 156], [104, 168], [108, 162], [110, 184]]} sw={2.6} smoothIt={false} jitter={0} />
    <Line pts={[[78, 146], [84, 136]]} sw={3.4} color="#fff" jitter={0} />
    {/* two big hugging arms wrapped round it */}
    <Ink d="M60,110 Q34,136 50,164 Q64,186 92,178 Q102,174 100,166 Q84,170 72,158 Q60,142 72,118Z" fill={CT.arm} sw={3.8} />
    <Ink d="M140,110 Q166,136 150,164 Q136,186 108,178 Q98,174 100,166 Q116,170 128,158 Q140,142 128,118Z" fill={CT.arm} sw={3.8} />
    {[[54, 146], [60, 162], [146, 146], [140, 162]].map(([x, y], i) => (
      <circle key={i} cx={x} cy={y} r={2.4} fill="#d6a983" />
    ))}
    {/* sparks everywhere */}
    <Crackle pts={[[16, 140], [26, 132], [20, 124], [32, 116]]} />
    <Crackle pts={[[184, 140], [174, 132], [180, 124], [168, 116]]} />
    <Bolt x={18} y={30} s={0.75} rot={-20} />
    <Bolt x={184} y={30} s={0.75} rot={20} />
    {!bare && (
      <>
        <Sparkle x={24} y={176} s={0.6} />
        <Sparkle x={178} y={178} s={0.5} />
      </>
    )}
  </>
  );
};

// ───────────────────────────── 235 SOLAR FLOP (sunfish2)

const SF = { body: '#ff9f7a', burn: '#ff6f5a', belly: '#ffd9c4', fin: '#f08a6a', ray: '#ffb03b', ray2: '#ffe066', sea: '#8fd3ff', hanky: '#fffaf0', dot: '#ff3b3b' };

const sunfish2: Recipe = ({ bare }) => {
  const rays: P[][] = [];
  for (let i = 0; i < 14; i++) {
    const a = (i / 14) * Math.PI * 2 - 0.2;
    const r0 = 66;
    const r1 = i % 2 ? 90 : 100;
    const w = 0.16;
    rays.push([
      [102 + Math.cos(a - w) * r0, 96 + Math.sin(a - w) * r0 * 0.9],
      [102 + Math.cos(a) * r1, 96 + Math.sin(a) * r1 * 0.9],
      [102 + Math.cos(a + w) * r0, 96 + Math.sin(a + w) * r0 * 0.9],
    ]);
  }
  return (
    <>
      {/* it glows like the sun itself */}
      <Glow id="cw-f-sun" cx={102} cy={96} rx={98} ry={90} color="#ffd34d" opacity={0.7} />
      {rays.map((pts, i) => (
        <Poly key={i} pts={pts} fill={i % 2 ? SF.ray2 : SF.ray} sw={3.2} />
      ))}
      {/* tall fins top and bottom, frilly clavus behind */}
      <Shape pts={[[94, 44], [88, 16], [100, 10], [124, 16], [132, 44]]} fill={SF.fin} />
      <Shape pts={[[164, 58], [188, 64], [182, 80], [196, 94], [184, 108], [196, 122], [182, 134], [186, 148], [160, 144]]} fill={SF.fin} tension={0.7} />
      {/* the vast round body, burnt to a glow */}
      <Ink d={blob(102, 96, 68, 60, { wob: 0.03, seed: 235 })} fill={SF.body} sketch />
      <Patch d="M40,80 Q54,42 102,38 Q152,38 168,78 Q140,66 102,68 Q66,70 40,80Z" fill={SF.burn} />
      <Patch d="M52,130 Q90,150 140,140 Q120,152 96,152 Q66,150 52,130Z" fill={SF.belly} opacity={0.9} />
      {/* peeling sunburn */}
      {[[118, 52], [90, 54], [140, 60], [70, 64]].map(([x, y], i) => (
        <Line key={i} pts={[[x, y], [x + 6, y - 4], [x + 4, y + 2]]} sw={2} jitter={0} opacity={0.7} />
      ))}
      <Scribble x={100} y={112} w={36} h={8} n={7} color="#c75b45" opacity={0.5} />
      {/* knotted hanky hat, now a bit scorched */}
      <Ink d="M36,62 Q46,30 80,28 Q106,30 110,50 Q76,44 36,62Z" fill={SF.hanky} sw={3.6} />
      {[[54, 44], [70, 38], [86, 38], [98, 44], [62, 52]].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={2.6} fill={SF.dot} />
      ))}
      <Poly pts={[[34, 62], [22, 54], [26, 68]]} fill={SF.hanky} sw={2.8} />
      <Poly pts={[[110, 50], [122, 42], [120, 56]]} fill={SF.hanky} sw={2.8} />
      <Line pts={[[92, 32], [90, 22], [96, 14]]} sw={2.2} opacity={0.6} />
      {/* face: sunnies on, blissed out */}
      <Line pts={[[30, 86], [104, 78]]} sw={4} />
      <Blob cx={66} cy={90} rx={20} ry={17} fill="#ffd34d" sw={4} />
      <Blob cx={66} cy={90} rx={14} ry={11.5} fill="#2a2734" sw={2.6} />
      <Line pts={[[58, 86], [64, 82]]} sw={3} color="#ffffff" jitter={0} />
      <Line pts={[[70, 96], [74, 92]]} sw={2} color="#ffffff" jitter={0} opacity={0.8} />
      <Mouth x={52} y={118} w={22} kind="tongue" />
      <Blush x={78} y={116} r={8} />
      <Shape pts={[[126, 108], [150, 98], [158, 114], [132, 122]]} fill={SF.fin} sw={3.4} />
      <Line pts={[[136, 110], [150, 104]]} sw={2} jitter={0} opacity={0.6} />
      {/* the sea, steaming where it touches */}
      <Ink d="M-4,160 Q20,152 44,160 Q68,168 92,160 Q116,152 140,160 Q164,168 188,160 Q200,156 206,158 L206,206 L-4,206Z" fill={SF.sea} sw={3.6} />
      <Line pts={[[70, 164], [90, 158], [110, 160], [134, 156]]} sw={2.4} color="#ffffff" jitter={0.3} />
      <Line pts={[[0, 178], [24, 174], [48, 180]]} sw={2.2} color="#fff" jitter={0.3} />
      <Line pts={[[140, 182], [166, 176], [192, 182]]} sw={2.2} color="#fff" jitter={0.3} />
      {/* steam */}
      {[[20, 152], [64, 150], [150, 150], [184, 152]].map(([x, y], i) => (
        <Line key={i} pts={[[x, y], [x - 5, y - 10], [x + 3, y - 20], [x - 3, y - 30]]} sw={2.8} opacity={0.65} />
      ))}
      {!bare && (
        <>
          <Flame x={20} y={30} s={0.6} rot={-14} />
          <Sparkle x={184} y={22} s={0.5} />
        </>
      )}
    </>
  );
};

export const CW_F_RECIPES: Record<string, Recipe> = { pilchard2, raven2, buzzard2, blueshark2, conger2, cuttlefish2, sunfish2 };
export const CW_F_SCENES: Record<string, Scene> = {};
