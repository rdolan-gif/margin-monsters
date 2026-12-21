// Set 2 Cornwall evolution art (stage 2s):
//   pilchard2 Pie Rocket · raven2 Raven Madder · buzzard2 Buzz Bomber · blueshark2 Bit Nippier
//   conger2 Conga Line · cuttlefish2 Shock Hugger · sunfish2 Solar Flop
import type { Recipe } from './monsters';
import type { Scene } from './scenekit';
import { Blob, Blush, Bolt, Eye, Flame, Ground, Icicle, Ink, Line, Mouth, Poly, Scribble, Shape, Snowflake, Sparkle, Swirl, Ticks, Wisp, blob, smooth, usePen } from './parts';
import { Tone } from './scenekit';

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
    {/* the pie it just left, in bits */}
    <Ink d="M-8,168 L84,168 L76,200 L0,200Z" fill={PI.dish} sw={4} />
    <Line pts={[[4, 186], [74, 186]]} sw={2} color="#fffaf0" jitter={0.4} opacity={0.8} />
    <Ink d="M-8,170 Q-6,148 20,144 Q38,142 40,150 Q50,140 64,144 Q86,150 86,170 Q40,178 -8,170Z" fill={PI.crust} sw={4} />
    {/* the hole it blew in the lid */}
    <Poly pts={[[22, 162], [26, 150], [34, 156], [42, 146], [50, 156], [58, 150], [60, 164], [40, 168]]} fill="#7a3b2c" sw={3.2} />
    {[0, 10, 66, 76].map((x) => (
      <Line key={x} pts={[[x, 172], [x + 3, 167]]} sw={2.2} jitter={0} />
    ))}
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
    <g transform="translate(128 80) rotate(38) scale(0.84) translate(-104 -100)">
      {/* rocket exhaust: a whole bonfire out the back */}
      <Flame x={86} y={200} s={1.0} rot={155} />
      <Flame x={118} y={200} s={1.0} rot={205} />
      <Flame x={102} y={206} s={1.5} rot={180} />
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

const buzzard2: Recipe = ({ bare }) => (
  <>
    {/* the thermal it rides like a lift */}
    <Line pts={[[60, 198], [140, 190], [56, 178], [146, 168], [62, 156], [138, 150]]} sw={3.4} color={BZ.thermal} jitter={0.6} />
    <Line pts={[[70, 196], [130, 186], [68, 174]]} sw={1.8} color={BZ.thermal} jitter={0.4} opacity={0.6} />
    {/* lift call button: going up */}
    {!bare && (
      <g>
        <Ink d="M166,150 L190,150 L190,186 L166,186Z" fill="#c9c1dd" sw={3.2} />
        <Blob cx={178} cy={160} rx={7} ry={7} fill="#fff04d" sw={2.6} />
        <Poly pts={[[174, 163], [178, 156], [182, 163]]} fill="#1d1a2b" sw={1} />
        <Blob cx={178} cy={176} rx={6} ry={6} fill="#fff" sw={2.4} />
        <Poly pts={[[175, 174], [181, 174], [178, 179]]} fill="#1d1a2b" sw={1} />
      </g>
    )}
    {!bare && <Swirl x={18} y={30} s={0.6} rot={-20} />}
    {/* enormous wings, full stretch, with fingered tips */}
    <Shape pts={[[70, 100], [44, 66], [16, 44], [2, 40], [10, 54], [-2, 60], [10, 70], [-2, 80], [12, 88], [2, 100], [18, 108], [10, 120], [30, 124], [40, 138], [66, 136]]} fill={BZ.wing} tension={0.6} sketch />
    <Shape pts={[[130, 100], [156, 66], [184, 44], [198, 40], [190, 54], [202, 60], [190, 70], [202, 80], [188, 88], [198, 100], [182, 108], [190, 120], [170, 124], [160, 138], [134, 136]]} fill={BZ.wing} tension={0.6} sketch />
    {/* pale wing bars */}
    <Line pts={[[18, 74], [50, 92], [64, 116]]} sw={5} color={BZ.pale} jitter={0.3} />
    <Line pts={[[182, 74], [150, 92], [136, 116]]} sw={5} color={BZ.pale} jitter={0.3} />
    {[[14, 96], [24, 112], [36, 126]].map(([x, y], i) => (
      <Line key={i} pts={[[x, y], [x + 22, y - 4]]} sw={2} jitter={0.3} opacity={0.6} />
    ))}
    {[[186, 96], [176, 112], [164, 126]].map(([x, y], i) => (
      <Line key={i} pts={[[x, y], [x - 22, y - 4]]} sw={2} jitter={0.3} opacity={0.6} />
    ))}
    {/* fan tail */}
    <Shape pts={[[84, 146], [68, 176], [100, 184], [132, 176], [116, 146]]} fill={BZ.wing2} />
    <Line pts={[[78, 170], [122, 170]]} sw={2.2} color={BZ.pale} jitter={0.3} />
    {/* yellow talons out, ready to land */}
    {[-1, 1].map((s) => (
      <g key={s}>
        <Line pts={[[100 + s * 14, 150], [100 + s * 20, 166]]} sw={7.5} jitter={0.3} />
        <Line pts={[[100 + s * 14, 150], [100 + s * 20, 166]]} sw={3.6} color={BZ.foot} jitter={0} />
        <Blob cx={100 + s * 22} cy={168} rx={8} ry={4} fill={BZ.foot} sw={3} />
      </g>
    ))}
    {/* chunky body, pale chest with a medal on it */}
    <Blob cx={100} cy={116} rx={40} ry={40} fill={BZ.body} sketch />
    <Ink d={blob(100, 124, 26, 26, { seed: 231 })} fill={BZ.chest} sw={0} offset={false} />
    {[[88, 112], [104, 108], [94, 128], [112, 126], [98, 140], [86, 138]].map(([x, y], i) => (
      <Line key={i} pts={[[x - 3, y], [x, y + 3], [x + 3, y]]} sw={2} jitter={0} />
    ))}
    {/* rosette: WORM 2 */}
    <Poly pts={[[118, 124], [114, 142], [120, 138], [124, 144], [126, 126]]} fill="#ff6b6b" sw={2.4} />
    <Blob cx={122} cy={120} rx={9} ry={9} fill="#5fb0ff" sw={2.8} n={10} wob={0.12} />
    <text x={122} y={124.5} fontSize={11} fontWeight={700} textAnchor="middle" fill="#1d1a2b" fontFamily="sans-serif">2</text>
    {/* head with flying goggles pushed up */}
    <Blob cx={100} cy={64} rx={32} ry={28} fill={BZ.body} sketch />
    <Patch d="M82,72 Q100,94 118,72 Q112,86 100,88 Q88,86 82,72Z" fill={BZ.pale} />
    <Line pts={[[68, 46], [132, 46]]} sw={5} jitter={0.2} />
    <Blob cx={86} cy={42} rx={10} ry={8} fill={BZ.goggle} sw={3.4} />
    <Blob cx={114} cy={42} rx={10} ry={8} fill={BZ.goggle} sw={3.4} />
    <Line pts={[[82, 38], [86, 36]]} sw={2} color="#fff" jitter={0} />
    <Line pts={[[110, 38], [114, 36]]} sw={2} color="#fff" jitter={0} />
    {/* beak with yellow cere */}
    <Blob cx={100} cy={74} rx={10} ry={5} fill={BZ.foot} sw={2.8} />
    <Shape pts={[[90, 76], [110, 76], [108, 90], [100, 98], [98, 88]]} fill={BZ.beak} tension={0.5} />
    {/* TWO worms */}
    <Line pts={[[96, 90], [82, 98], [88, 108], [76, 116]]} sw={7.5} />
    <Line pts={[[96, 90], [82, 98], [88, 108], [76, 116]]} sw={4} color={BZ.worm} jitter={0} />
    <Line pts={[[104, 90], [118, 98], [112, 108], [124, 112]]} sw={7.5} />
    <Line pts={[[104, 90], [118, 98], [112, 108], [124, 112]]} sw={4} color={BZ.worm} jitter={0} />
    {/* proud, half-closed eyes */}
    <Eye x={87} y={62} r={9} kind="sleepy" lid={BZ.body} look={[0, 0.3]} />
    <Eye x={113} y={62} r={9} kind="sleepy" lid={BZ.body} look={[0, 0.3]} />
    <Blush x={76} y={80} r={5} />
    <Blush x={124} y={80} r={5} />
    <Ticks x={100} y={64} r={38} n={3} from={-150} to={-30} len={7} />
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

/** A little follower eel in the conga, with a mini party hat. */
function MiniEel({ spine, hat }: { spine: P[]; hat: string }) {
  const h = spine[spine.length - 1];
  return (
    <g>
      <Ink d={tube(spine, 4, 16)} fill={CG.body} sw={3.4} />
      <Line pts={zigzag(spine.slice(0, -1), 6, 2.5)} sw={2.4} color="#fff04d" smoothIt={false} jitter={0} />
      <Blob cx={h[0]} cy={h[1]} rx={12} ry={9} fill={CG.body} sw={3.4} />
      <Eye x={h[0] + 2} y={h[1] - 2} r={4} kind="happy" />
      <Poly pts={[[h[0] - 8, h[1] - 7], [h[0] + 2, h[1] - 9], [h[0] - 5, h[1] - 24]]} fill={hat} sw={2.6} />
    </g>
  );
}

const conger2: Recipe = ({ bare }) => {
  const spine: P[] = [[40, 150], [62, 172], [96, 170], [118, 142], [104, 110], [96, 86], [116, 66], [136, 58]];
  return (
    <>
      {!bare && <Ground x={100} y={190} w={170} />}
      {/* the conga stretches away behind it */}
      {/* far back: the rest of the forty, wiggling in a line */}
      {[14, 40, 66].map((x, i) => (
        <g key={x} opacity={0.55}>
          <Line pts={[[x - 8, 126], [x - 2, 118], [x - 8, 108], [x - 2, 98], [x + 2, 94]]} sw={6} />
          <Line pts={[[x - 8, 126], [x - 2, 118], [x - 8, 108], [x - 2, 98], [x + 2, 94]]} sw={2.4} color={[CG.glow1, CG.glow2, CG.glow3][i]} jitter={0} />
          <Poly pts={[[x - 3, 92], [x + 6, 92], [x + 2, 82]]} fill={CG.hat} sw={2} />
        </g>
      ))}
      <MiniEel spine={[[-8, 200], [4, 190], [16, 184], [26, 170]]} hat={CG.glow2} />
      {/* the leader: long, bigger, buzzing */}
      <Ink d={tube(spine.map(([x, y]) => [x + 3, y - 7] as P), 12, 52)} fill={CG.back} sw={3.2} />
      <Ink d={tube(spine, 10, 44)} fill={CG.body} sketch />
      <Line pts={zigzag(spine.slice(0, 7), 18, 5)} sw={8} smoothIt={false} jitter={0} />
      <Line pts={zigzag(spine.slice(0, 7), 18, 5)} sw={4.2} color="#fff04d" smoothIt={false} jitter={0} />
      <Scribble x={70} y={160} w={22} h={6} color="#6e7b93" opacity={0.5} rot={-10} />
      {/* glow-stick necklace and bracelets */}
      <GlowStick pts={[[96, 104], [108, 112], [122, 110]]} color={CG.glow1} />
      <GlowStick pts={[[84, 158], [92, 172], [100, 176]]} color={CG.glow2} />
      {/* huge head, gob wide open, belting it out */}
      <Blob cx={142} cy={64} rx={40} ry={30} fill={CG.body} sketch />
      <Ink d="M146,72 Q170,62 192,66 Q190,98 160,98 Q144,92 146,72Z" fill={CG.mouth} sw={3.8} />
      <Blob cx={168} cy={90} rx={10} ry={5} fill="#ff8aa8" sw={2.4} />
      {[154, 164, 174, 184].map((x) => (
        <Poly key={x} pts={[[x, 70 - (x - 154) * 0.1], [x + 5, 69 - (x - 154) * 0.1], [x + 2.5, 76 - (x - 154) * 0.1]]} fill="#fff" sw={1.6} />
      ))}
      <Ink d="M144,70 Q168,56 194,62 Q196,68 190,68 Q168,64 148,76Z" fill="#c3cad9" sw={3.2} />
      {/* glow stick clamped in its teeth like a rose */}
      <GlowStick pts={[[150, 84], [176, 96], [196, 104]]} color={CG.glow3} />
      <Eye x={136} y={52} r={11} kind="happy" />
      <Eye x={158} y={50} r={9} kind="happy" />
      <Blush x={122} y={70} r={5.5} />
      {/* bigger party hat */}
      <Poly pts={[[112, 44], [146, 36], [122, 14]]} fill={CG.hat} sw={3.6} />
      <Line pts={[[120, 36], [132, 32], [124, 24]]} sw={2.4} smoothIt={false} jitter={0} />
      <Blob cx={122} cy={14} rx={6} ry={6} fill="#ff8aa8" sw={2.6} />
      {/* buzzing */}
      <Crackle pts={[[30, 132], [22, 122], [32, 118], [22, 106]]} />
      <Crackle pts={[[176, 130], [186, 120], [178, 114], [190, 104]]} />
      <Ticks x={142} y={64} r={46} n={3} from={-60} to={10} len={7} />
      {!bare && (
        <>
          <Note x={30} y={66} s={1.1} />
          <Note x={70} y={40} s={0.8} />
          <Note x={180} y={150} s={0.9} />
          <Bolt x={182} y={28} s={0.7} rot={16} />
        </>
      )}
    </>
  );
};

// ───────────────────────────── 234 SHOCK HUGGER (cuttlefish2)

const CT = { frill: '#e3d6ff', arm: '#e9c6a2', mantle: '#f0d3b2', zap: '#ffd93b', purple: '#b08ad6', glass: '#fff9c4' };

const cuttlefish2: Recipe = ({ bare }) => (
  <>
    {!bare && <Ground x={100} y={192} w={120} />}
    {/* crackling electric frill, flared out wide */}
    <Poly pts={[[100, 14], [120, 22], [136, 16], [146, 32], [166, 30], [166, 50], [186, 56], [176, 72], [192, 86], [174, 96], [186, 114], [164, 116], [150, 128], [50, 128], [36, 116], [14, 114], [26, 96], [8, 86], [24, 72], [14, 56], [34, 50], [34, 30], [54, 32], [64, 16], [80, 22]]} fill={CT.frill} sw={3.8} />
    <Line pts={[[30, 60], [40, 70], [30, 80]]} sw={2.4} color={CT.purple} smoothIt={false} jitter={0} />
    <Line pts={[[170, 60], [160, 70], [170, 80]]} sw={2.4} color={CT.purple} smoothIt={false} jitter={0} />
    {/* little arms underneath */}
    {[80, 92, 108, 120].map((x, i) => (
      <Ink key={x} d={`M${x - 6},136 Q${x + (i % 2 ? 4 : -4)},${170} ${x},${190 - (i % 2) * 4} Q${x + 6},170 ${x + 6},136Z`} fill={CT.arm} sw={3.4} />
    ))}
    {/* the giant light bulb it is cuddling */}
    {/* mantle, flashing double zig-zags */}
    <Blob cx={100} cy={72} rx={50} ry={54} fill={CT.mantle} sketch />
    <Line pts={[[54, 46], [66, 36], [78, 48], [90, 34], [102, 48], [114, 34], [126, 48], [138, 36], [148, 44]]} sw={6} smoothIt={false} color={CT.zap} jitter={0} />
    <Line pts={[[54, 46], [66, 36], [78, 48], [90, 34], [102, 48], [114, 34], [126, 48], [138, 36], [148, 44]]} sw={2} smoothIt={false} jitter={0} />
    <Line pts={[[52, 66], [62, 58], [72, 68], [82, 58]]} sw={4.5} smoothIt={false} color={CT.purple} jitter={0} opacity={0.85} />
    <Line pts={[[118, 58], [128, 68], [138, 58], [148, 66]]} sw={4.5} smoothIt={false} color={CT.purple} jitter={0} opacity={0.85} />
    {/* face: those W pupils, and a very happy squeeze */}
    <CuttleEye x={77} y={88} r={16} />
    <CuttleEye x={123} y={88} r={16} />
    <Line pts={[[60, 66], [77, 70], [90, 66]]} sw={3.2} />
    <Line pts={[[110, 66], [123, 70], [140, 66]]} sw={3.2} />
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
