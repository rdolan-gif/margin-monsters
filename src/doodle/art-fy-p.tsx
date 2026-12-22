// Set 2 Fylde evolution art: the Swirly Shirley (starling) and Hee-Haw Haw (donkey) lines.
// 081 Swirly Shirley → 281 Swirly Squall (a swooping show-off in a starling vortex, flock spelling
// rude words) → 282 Murmuration Max (a starling made of a million starlings, wings dissolving into
// flocks). 083 Hee-Haw Haw → 283 Rock Star Donkey (stood up with shades, a ROCKY name tag and a
// stick-of-rock guitar) → 284 Tower Trotter (a rearing giant of glowing Blackpool rock, illumination
// mane, neon BLACKPOOL all the way through).
import type { ReactNode } from 'react';
import type { Recipe } from './monsters';
import { Blob, Blush, Eye, Ground, Ink, Line, Mouth, Poly, Scribble, Shape, Sparkle, Stub, Swirl, Wisp, usePen } from './parts';
import { Bulbs, Cloud, LatticeTower, Mon, Murmuration, Sky, Tone, Water, type P, type Scene } from './scenekit';

const ST = { body: '#3f4a6b', dark: '#323b58', wing: '#2f3854', teal: '#7fe3c5', violet: '#c58cff', beak: '#ffd34d', leg: '#ff9fb5' };
const DK = { coat: '#c7b6a3', muzzle: '#efe4d6', hoof: '#5a4a3a', rock: '#ff9cc9', stripe: '#ff5fa8', hat: '#fff35c', red: '#d7263d' };

// ───────────────────────────── shared bits

/** A soft coloured glow (dropped by the red pen). */
function Glow({ id, cx, cy, rx, ry, color, opacity = 0.6 }: { id: string; cx: number; cy: number; rx: number; ry: number; color: string; opacity?: number }) {
  const pen = usePen();
  if (pen.redpen) return null;
  return (
    <>
      <defs>
        <radialGradient id={id}>
          <stop offset="0" stopColor={color} stopOpacity={0.9} />
          <stop offset="0.55" stopColor={color} stopOpacity={0.4} />
          <stop offset="1" stopColor={color} stopOpacity={0} />
        </radialGradient>
      </defs>
      <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill={`url(#${id})`} opacity={opacity} />
    </>
  );
}

/** Little flying-bird ticks at the given points ([x, y, size]). */
function Flock({ pts, color, sw = 1.6, opacity = 0.9 }: { pts: [number, number, number][]; color?: string; sw?: number; opacity?: number }) {
  const pen = usePen();
  const c = color && !pen.redpen ? color : pen.ink;
  return (
    <>
      {pts.map(([x, y, k], i) => (
        <path key={i} d={`M${x - k * 1.6},${y} q${k * 0.8},${-k * 1.2} ${k * 1.6},0 q${k * 0.8},${-k * 1.2} ${k * 1.6},0`} fill="none" stroke={c} strokeWidth={sw} strokeLinecap="round" opacity={opacity} />
      ))}
    </>
  );
}

/** Points sampled along polylines (for spelling words in birds). */
function along(strokes: P[][], step: number, k: number): [number, number, number][] {
  const out: [number, number, number][] = [];
  strokes.forEach((s) => {
    for (let i = 0; i < s.length - 1; i++) {
      const [x0, y0] = s[i];
      const [x1, y1] = s[i + 1];
      const L = Math.hypot(x1 - x0, y1 - y0);
      const n = Math.max(1, Math.round(L / step));
      for (let j = 0; j < n; j++) out.push([x0 + ((x1 - x0) * j) / n, y0 + ((y1 - y0) * j) / n, k]);
    }
    const e = s[s.length - 1];
    out.push([e[0], e[1], k]);
  });
  return out;
}

/** A spiral of birds (the vortex). */
function spiral(cx: number, cy: number, sx: number, sy: number, n: number, r0: number, dr: number, turn: number, k0 = 1.6): [number, number, number][] {
  const out: [number, number, number][] = [];
  for (let i = 0; i < n; i++) {
    const a = i * turn;
    const r = r0 + i * dr;
    out.push([cx + Math.cos(a) * r * sx, cy + Math.sin(a) * r * sy, k0 + (i % 3) * 0.45]);
  }
  return out;
}

// ───────────────────────────── 281 Swirly Squall

/** Birds on a tilted ellipse: the back half (top) or the front half (bottom). */
function ring(cx: number, cy: number, rx: number, ry: number, rot: number, back: boolean): [number, number, number][] {
  const out: [number, number, number][] = [];
  const t = (rot * Math.PI) / 180;
  for (let i = 0; i < 30; i++) {
    const a = (i / 30) * Math.PI * 2;
    if (Math.sin(a) < 0 !== back) continue;
    const x = Math.cos(a) * rx;
    const y = Math.sin(a) * ry;
    out.push([cx + x * Math.cos(t) - y * Math.sin(t), cy + x * Math.sin(t) + y * Math.cos(t), back ? 2.4 : 3.2]);
  }
  return out;
}

/** One swept-back wing with fingered tips, drawn up-left; `flip` mirrors about x=cx. */
function SquallWing({ flip, cx = 100 }: { flip?: boolean; cx?: number }) {
  return (
    <g transform={flip ? `translate(${cx * 2} 0) scale(-1 1)` : undefined}>
      <Shape
        pts={[[92, 104], [70, 86], [46, 62], [26, 34], [22, 22], [36, 30], [34, 18], [48, 32], [50, 20], [60, 40], [66, 30], [72, 52], [84, 66], [100, 88]]}
        fill={ST.wing}
        sw={4}
        tension={0.7}
      />
      <Scribble x={58} y={62} w={26} h={8} rot={-50} color={ST.teal} opacity={0.75} sw={2.2} />
      <Scribble x={74} y={80} w={18} h={6} rot={-45} color={ST.violet} opacity={0.75} sw={2} />
      <Line pts={[[52, 50], [80, 82]]} sw={1.6} color="#8d97c4" jitter={0} />
      <Line pts={[[42, 40], [62, 64]]} sw={1.4} color="#8d97c4" jitter={0} />
    </g>
  );
}

const WORD_BUM: P[][] = [
  // B
  [[22, 14], [22, 34]], [[22, 14], [30, 15], [32, 19], [29, 23], [22, 24]], [[22, 24], [31, 25], [33, 30], [30, 34], [22, 34]],
  // U
  [[40, 14], [40, 29], [44, 34], [50, 34], [54, 29], [54, 14]],
  // M
  [[62, 34], [62, 14], [69, 26], [76, 14], [76, 34]],
];

const starling2: Recipe = ({ bare }) => (
  <>
    <Glow id="st2-glow" cx={104} cy={104} rx={96} ry={90} color="#9fe8ff" opacity={0.45} />
    {/* the vortex of 10,000 followers, swirling behind */}
    {!bare && <Flock pts={spiral(108, 112, 1.25, 0.95, 52, 34, 1.25, 0.5, 1.3)} sw={1.6} opacity={0.75} />}
    {/* its own orbiting ring of starlings (back half) */}
    <g transform="rotate(-18 104 124)"><path d="M14,124 A90,28 0 0 1 194,124" fill="none" stroke="#ffffff" strokeWidth={6} opacity={0.75} strokeLinecap="round" /></g>
    <Flock pts={ring(104, 124, 90, 28, -18, true)} sw={2.2} />
    {/* ...and spelling something up there. Nobody can prove it. */}
    {!bare && <Flock pts={along(WORD_BUM, 3.4, 1.05)} sw={1.3} opacity={0.85} />}
    {!bare && <Ground x={104} y={192} w={70} />}
    {/* a long forked tail fanned behind */}
    <Shape pts={[[78, 140], [40, 172], [52, 170], [40, 186], [60, 176], [62, 190], [76, 170], [96, 150]]} fill={ST.wing} sw={4} />
    <Line pts={[[54, 174], [80, 150]]} sw={1.5} color="#8d97c4" jitter={0} />
    {/* both wings flung up in a big swooping V */}
    <SquallWing />
    <g transform="translate(18 -4)">
      <SquallWing flip cx={100} />
    </g>
    {/* legs tucked in for the dive */}
    <Line pts={[[98, 152], [92, 166], [84, 170]]} sw={6} jitter={0.2} />
    <Line pts={[[98, 152], [92, 166], [84, 170]]} sw={2.8} color={ST.leg} jitter={0} />
    <Line pts={[[110, 152], [106, 168], [98, 174]]} sw={6} jitter={0.2} />
    <Line pts={[[110, 152], [106, 168], [98, 174]]} sw={2.8} color={ST.leg} jitter={0} />
    {/* the sleek, leaning body */}
    <Blob cx={108} cy={122} rx={40} ry={34} rot={-24} fill={ST.body} sketch />
    {[[86, 118], [100, 110], [116, 104], [94, 134], [112, 126], [128, 116], [106, 144], [122, 136], [82, 140]].map(([x, y], i) => (
      <Sparkle key={i} x={x} y={y} s={0.3} fill="#fff" />
    ))}
    <Scribble x={94} y={122} w={34} h={9} rot={-24} color={ST.teal} opacity={0.8} sw={2.4} />
    <Scribble x={104} y={138} w={24} h={7} rot={-24} color={ST.violet} opacity={0.75} sw={2.2} />
    {/* orbiting ring (front half) */}
    <g transform="rotate(-18 104 124)"><path d="M194,124 A90,28 0 0 1 14,124" fill="none" stroke="#ffffff" strokeWidth={6} opacity={0.75} strokeLinecap="round" /></g>
    <Flock pts={ring(104, 124, 90, 28, -18, false)} sw={2.6} />
    {/* head pushed forward, with the famous swirl grown into a curling quiff */}
    <Swirl x={128} y={30} s={0.75} rot={30} />
    <Shape pts={[[124, 52], [118, 30], [130, 40], [134, 24], [140, 42], [150, 34], [146, 54]]} fill={ST.body} sw={3.6} />
    <Blob cx={138} cy={74} rx={28} ry={25} fill={ST.body} sketch />
    <Scribble x={120} y={66} w={30} h={8} color={ST.teal} opacity={0.85} sw={2.4} />
    <Scribble x={124} y={84} w={20} h={6} color={ST.violet} opacity={0.8} sw={2.2} />
    {/* a long sharp beak, open in a cackle */}
    <Poly pts={[[158, 68], [194, 66], [160, 78]]} fill={ST.beak} sw={3.4} />
    <Poly pts={[[158, 80], [186, 86], [158, 88]]} fill="#ffb84d" sw={3} />
    <Eye x={146} y={66} r={10} kind="shifty" look={[0.7, 0]} />
    <Eye x={128} y={68} r={8.5} kind="shifty" look={[0.7, 0]} />
    <Line pts={[[136, 52], [148, 54], [156, 52]]} sw={3} jitter={0.2} />
    <Blush x={140} y={90} r={5} />
    {!bare && (
      <>
        <Wisp x={174} y={130} s={0.8} rot={-10} />
        <Wisp x={20} y={110} s={0.7} rot={170} />
        <Sparkle x={182} y={36} s={0.45} />
      </>
    )}
  </>
);

// ───────────────────────────── 282 Murmuration Max

/** A great wing made of feathers whose tips come apart into streams of birds; drawn on the left. */
function MaxWing({ flip }: { flip?: boolean }) {
  // [base x, base y, angle (deg), length]
  const feathers: [number, number, number, number][] = [[76, 116, 158, 50], [72, 108, 176, 58], [70, 100, 194, 64], [72, 94, 212, 62], [76, 90, 230, 54], [82, 88, 248, 44]];
  const out: ReactNode[] = [];
  const birds: [number, number, number][] = [];
  feathers.forEach(([x, y, a, L], i) => {
    const r = (a * Math.PI) / 180;
    const fill = i % 2 ? ST.wing : ST.dark;
    out.push(
      <g key={i} transform={`translate(${x} ${y}) rotate(${a})`}>
        <Shape pts={[[0, -9], [L * 0.5, -10], [L * 0.85, -7], [L, -1], [L * 0.9, 5], [L * 0.5, 9], [0, 9]]} fill={fill} sw={3.6} tension={0.8} />
        <Line pts={[[L * 0.2, 0], [L * 0.8, 0]]} sw={1.4} color="#8d97c4" jitter={0} />
      </g>,
    );
    // the tip dissolves into birds, streaming outward and curling
    for (let j = 1; j <= 6; j++) {
      const d = L + j * 6;
      const bend = j * j * 0.012 * (i % 2 ? 1 : -1);
      birds.push([x + Math.cos(r + bend) * d, y + Math.sin(r + bend) * d, 2.4 - j * 0.22]);
    }
  });
  // the inner "made of starlings" texture across the wing
  const tex: [number, number, number][] = [];
  feathers.forEach(([x, y, a, L], i) => {
    const r = (a * Math.PI) / 180;
    [0.3, 0.55, 0.8].forEach((t, j) => tex.push([x + Math.cos(r) * L * t + (j - 1) * 1.5, y + Math.sin(r) * L * t + ((i + j) % 2) * 2, 1.3]));
  });
  return (
    <g transform={flip ? 'translate(200 0) scale(-1 1)' : undefined}>
      {out}
      <Flock pts={tex} color="#c8d2ff" sw={1.4} opacity={0.95} />
      <Flock pts={birds} sw={1.6} />
      {/* the arm/shoulder covert */}
      <Shape pts={[[96, 122], [80, 108], [68, 92], [74, 84], [90, 92], [104, 108]]} fill={ST.body} sw={4} tension={0.8} />
      <Scribble x={74} y={96} w={22} h={7} rot={-50} color={ST.teal} opacity={0.75} sw={2.2} />
    </g>
  );
}

const starling3: Recipe = ({ bare }) => (
  <>
    <Glow id="st3-glow" cx={100} cy={100} rx={106} ry={100} color="#b9a4ff" opacity={0.55} />
    {/* the sky-wide swirl it's trailing */}
    {!bare && <Flock pts={spiral(100, 108, 1.3, 1.0, 70, 52, 0.95, 0.42, 1.2)} sw={1.4} opacity={0.6} />}
    <MaxWing />
    <MaxWing flip />
    {/* the tail: a fanned plume breaking into birds */}
    <Shape pts={[[86, 150], [70, 184], [84, 178], [92, 190], [100, 180], [108, 190], [116, 178], [130, 184], [114, 150]]} fill={ST.wing} sw={4} />
    <Flock pts={[[74, 192, 1.6], [64, 186, 1.3], [126, 192, 1.6], [136, 186, 1.3], [100, 194, 1.4]]} sw={1.5} />
    {/* chest */}
    <Blob cx={100} cy={124} rx={40} ry={40} fill={ST.body} sketch />
    {/* the million starlings it's made of */}
    <Flock pts={spiral(100, 126, 1, 1, 40, 4, 0.82, 0.9, 1.5)} color="#c8d2ff" sw={1.5} opacity={0.95} />
    <Scribble x={84} y={112} w={30} h={9} color={ST.teal} opacity={0.75} sw={2.4} />
    <Scribble x={96} y={140} w={26} h={8} color={ST.violet} opacity={0.75} sw={2.2} />
    {[[78, 128], [122, 116], [110, 150], [86, 148], [124, 138]].map(([x, y], i) => (
      <Sparkle key={i} x={x} y={y} s={0.32} fill="#fff" />
    ))}
    {/* the crown: Shirley's swirl, now a whirling halo of birds */}
    <Flock pts={spiral(100, 32, 1.6, 0.55, 22, 4, 0.9, 0.62, 1.1)} sw={1.4} />
    <Shape pts={[[84, 50], [78, 30], [90, 40], [94, 22], [102, 38], [112, 24], [114, 42], [124, 34], [118, 52]]} fill={ST.body} sw={3.6} />
    {/* head, face on */}
    <Blob cx={100} cy={70} rx={31} ry={28} fill={ST.body} sketch />
    <Scribble x={82} y={58} w={36} h={8} color={ST.teal} opacity={0.85} sw={2.4} />
    <Eye x={88} y={68} r={11} kind="wide" look={[0.1, 0.2]} />
    <Eye x={113} y={68} r={11} kind="wide" look={[-0.1, 0.2]} />
    <Line pts={[[74, 54], [86, 58], [96, 60]]} sw={3.4} jitter={0.2} />
    <Line pts={[[104, 60], [114, 58], [126, 54]]} sw={3.4} jitter={0.2} />
    {/* beak open in a whoop */}
    <Poly pts={[[90, 80], [110, 80], [100, 98]]} fill={ST.beak} sw={3.4} />
    <Poly pts={[[93, 84], [107, 84], [100, 92]]} fill="#ff8a6b" sw={2} />
    <Blush x={78} y={84} r={5} />
    <Blush x={122} y={84} r={5} />
    {!bare && (
      <>
        <Sparkle x={24} y={168} s={0.45} fill="#e3d6ff" />
        <Sparkle x={178} y={172} s={0.4} />
        <Wisp x={30} y={146} s={0.6} rot={200} />
        <Wisp x={172} y={150} s={0.6} rot={-20} />
      </>
    )}
  </>
);

// ───────────────────────────── 283 Rock Star Donkey

/** The kiss-me-quick hat, centred at (x, y). */
function Hat({ x, y, s = 1, rot = 0, text = true }: { x: number; y: number; s?: number; rot?: number; text?: boolean }) {
  const pen = usePen();
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <Ink d="M-28,8 Q0,-6 28,8 Q22,-12 0,-14 Q-22,-12 -28,8Z" fill={DK.hat} sw={3.4} />
      {text && (
        <text x={0} y={2} fontSize={6.4} fontFamily="Patrick Hand, cursive" textAnchor="middle" fill={pen.redpen ? pen.ink : DK.red}>
          KISS ME QUICK
        </text>
      )}
    </g>
  );
}

/** Dark shades with a shine. */
function Shades({ x, y, s = 1, rot = 0 }: { x: number; y: number; s?: number; rot?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <Line pts={[[-24, -2], [24, -2]]} sw={3} jitter={0} />
      <Shape pts={[[-24, -4], [-3, -4], [-4, 6], [-12, 10], [-22, 6]]} fill="#1d1a2b" sw={3} tension={0.5} />
      <Shape pts={[[3, -4], [24, -4], [22, 6], [12, 10], [4, 6]]} fill="#1d1a2b" sw={3} tension={0.5} />
      <Line pts={[[-19, -1], [-14, 3]]} sw={2} color="#ffffff" jitter={0} />
      <Line pts={[[8, -1], [13, 3]]} sw={2} color="#ffffff" jitter={0} />
    </g>
  );
}

/** Donkey head (ears, face, muzzle), centred at (x, y). */
function DonkeyHead({ x, y, s = 1, rot = 0, eyes = 'shades' }: { x: number; y: number; s?: number; rot?: number; eyes?: 'shades' | 'glow' }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      {/* tall ears */}
      <Blob cx={-16} cy={-34} rx={10} ry={26} rot={-22} fill={DK.coat} />
      <Blob cx={-16} cy={-34} rx={4.5} ry={17} rot={-22} fill="#e8b4c4" sw={2} />
      <Blob cx={16} cy={-34} rx={10} ry={26} rot={22} fill={DK.coat} />
      <Blob cx={16} cy={-34} rx={4.5} ry={17} rot={22} fill="#e8b4c4" sw={2} />
      <Blob cx={0} cy={0} rx={28} ry={30} fill={DK.coat} sketch />
      <Blob cx={0} cy={20} rx={23} ry={15} fill={DK.muzzle} />
      <circle cx={-8} cy={19} r={2.8} fill="#1d1a2b" />
      <circle cx={8} cy={19} r={2.8} fill="#1d1a2b" />
      <Mouth x={0} y={28} w={22} kind="teeth" />
      {eyes === 'shades' ? (
        <Shades x={0} y={-6} s={1} rot={-4} />
      ) : (
        <>
          <Eye x={-11} y={-6} r={9} kind="angry" look={[0.2, 0]} brow={3} />
          <Eye x={11} y={-6} r={9} kind="angry" look={[0.2, 0]} brow={3} />
        </>
      )}
    </g>
  );
}

/** A stick of Blackpool rock from (x0,y0) to (x1,y1), with the lettered end at (x1,y1). */
function RockStick({ x0, y0, x1, y1, w = 14 }: { x0: number; y0: number; x1: number; y1: number; w?: number }) {
  const pen = usePen();
  const a = (Math.atan2(y1 - y0, x1 - x0) * 180) / Math.PI;
  const L = Math.hypot(x1 - x0, y1 - y0);
  const hw = w / 2;
  return (
    <g transform={`translate(${x0} ${y0}) rotate(${a})`}>
      <Ink d={`M0,${-hw} L${L},${-hw} L${L},${hw} L0,${hw} Q-4,0 0,${-hw}Z`} fill={DK.rock} sw={3.4} />
      {Array.from({ length: Math.floor(L / 12) }, (_, i) => (
        <Line key={i} pts={[[6 + i * 12, -hw + 1], [i * 12 + 1, hw - 1]]} sw={2.4} color={DK.stripe} jitter={0} />
      ))}
      <Blob cx={L} cy={0} rx={4} ry={hw} fill="#fffaf0" sw={2.6} />
      <text x={L * 0.5} y={2.6} fontSize={w * 0.5} fontFamily="Patrick Hand, cursive" textAnchor="middle" fill={pen.redpen ? pen.ink : DK.red}>
        BLACKPOOL
      </text>
    </g>
  );
}

/** Rock Star's guitar: a star-shaped body in rock pink, a stick-of-rock neck. */
function RockGuitar() {
  return (
    <g transform="rotate(-36 92 140)">
      <RockStick x0={84} y0={140} x1={186} y1={140} w={13} />
      {/* headstock with pegs */}
      <Poly pts={[[184, 132], [198, 130], [200, 150], [184, 148]]} fill="#fffaf0" sw={3} />
      {[136, 144].map((y) => (
        <circle key={y} cx={203} cy={y} r={2.6} fill="#ffd34d" stroke="#1d1a2b" strokeWidth={1.8} />
      ))}
      {/* the star body */}
      <Poly pts={[[90, 112], [98, 130], [120, 132], [102, 146], [110, 168], [90, 154], [70, 168], [78, 146], [60, 132], [82, 130]]} fill="#ff6fb5" sw={3.8} />
      <Blob cx={90} cy={141} rx={6} ry={6} fill="#1d1a2b" sw={2} />
      {[136, 140, 144].map((y) => (
        <Line key={y} pts={[[80, y], [184, y]]} sw={0.9} jitter={0} opacity={0.7} />
      ))}
      <Poly pts={[[100, 134], [104, 134], [104, 148], [100, 148]]} fill="#fffaf0" sw={1.8} />
    </g>
  );
}

const donkey2: Recipe = ({ bare }) => {
  const pen = usePen();
  return (
    <>
      <Glow id="dk2-glow" cx={100} cy={110} rx={96} ry={92} color="#ffb3dc" opacity={0.5} />
      {!bare && <Ground x={100} y={190} w={100} />}
      {/* stood up on its back legs like a proper frontman */}
      <Stub x={80} y={150} w={18} h={30} fill={DK.coat} foot={DK.hoof} />
      <Stub x={118} y={150} w={18} h={30} fill={DK.coat} foot={DK.hoof} />
      {/* swishing tail */}
      <Line pts={[[120, 150], [146, 160], [154, 178]]} sw={3.4} />
      <Blob cx={155} cy={182} rx={6} ry={8} fill={DK.hoof} />
      {/* the stick-of-rock body, upright */}
      <Ink d="M68,120 Q68,90 100,90 Q132,90 132,120 L132,150 Q132,164 100,164 Q68,164 68,150Z" fill={DK.rock} sketch />
      {[[72, 104, 92, 92], [70, 128, 120, 92], [72, 154, 130, 112], [94, 162, 132, 138]].map(([a, b, c, d], i) => (
        <Line key={i} pts={[[a, b], [c, d]]} sw={4} jitter={0.4} color={DK.stripe} />
      ))}
      {/* the name tag */}
      <g transform="translate(-14 -6) rotate(-6 104 112)">
        <Poly pts={[[88, 102], [122, 102], [122, 124], [88, 124]]} fill="#fffaf0" sw={2.8} />
        <Poly pts={[[88, 102], [122, 102], [122, 109], [88, 109]]} fill="#ff5a5a" sw={2.2} />
        <text x={105} y={121} fontSize={10} fontFamily="Patrick Hand, cursive" textAnchor="middle" fill={pen.ink}>
          ROCKY
        </text>
      </g>
      {/* the guitar across the body, strummed with one hoof, fretted with the other */}
      <RockGuitar />
      <Line pts={[[70, 112], [58, 132], [74, 146]]} sw={13} jitter={0.3} />
      <Line pts={[[70, 112], [58, 132], [74, 146]]} sw={8} color={DK.coat} jitter={0} />
      <Blob cx={76} cy={147} rx={7} ry={6} fill={DK.hoof} sw={3} />
      <Line pts={[[130, 110], [142, 96], [152, 90]]} sw={13} jitter={0.3} />
      <Line pts={[[130, 110], [142, 96], [152, 90]]} sw={8} color={DK.coat} jitter={0} />
      <Blob cx={154} cy={88} rx={7} ry={6} fill={DK.hoof} sw={3} />
      {/* head thrown back mid-HEE-HAW, shades on, hat cocked */}
      <DonkeyHead x={98} y={60} s={0.95} rot={-8} eyes="shades" />
      <Hat x={92} y={22} s={0.95} rot={-14} />
      {/* the autograph pen tucked behind an ear */}
      <g transform="rotate(30 128 34)">
        <Poly pts={[[118, 32], [140, 32], [140, 36], [118, 36]]} fill="#5ab0ff" sw={2} />
        <Poly pts={[[140, 32], [146, 34], [140, 36]]} fill="#1d1a2b" sw={1.6} />
      </g>
      {!bare && (
        <>
          <Note x={24} y={40} />
          <Note x={170} y={56} s={0.8} />
          <Note x={34} y={86} s={0.7} />
          <Sparkle x={172} y={24} s={0.5} />
          <Sparkle x={22} y={172} s={0.45} />
        </>
      )}
    </>
  );
};

/** A doodled music note. */
function Note({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <Line pts={[[6, 14], [6, -6], [16, -10], [16, 10]]} sw={2.6} jitter={0} smoothIt={false} />
      <Blob cx={3} cy={15} rx={4.4} ry={3.4} fill="#1d1a2b" sw={2} />
      <Blob cx={13} cy={11} rx={4.4} ry={3.4} fill="#1d1a2b" sw={2} />
    </g>
  );
}

// ───────────────────────────── 284 Tower Trotter

/** Neon writing: a wide soft glow under a bright tube. */
function Neon({ x, y, size, rot = 0, text, color = '#ff4fb0' }: { x: number; y: number; size: number; rot?: number; text: string; color?: string }) {
  const pen = usePen();
  const t = (p: { stroke: string; sw: number; op: number; fill: string }) => (
    <text x={x} y={y} fontSize={size} fontFamily="Patrick Hand, cursive" textAnchor="middle" fill={p.fill} stroke={p.stroke} strokeWidth={p.sw} strokeLinejoin="round" opacity={p.op} transform={`rotate(${rot} ${x} ${y})`}>
      {text}
    </text>
  );
  if (pen.redpen) return t({ stroke: 'none', sw: 0, op: 1, fill: pen.ink });
  return (
    <>
      {t({ stroke: color, sw: size * 0.35, op: 0.35, fill: color })}
      {t({ stroke: color, sw: size * 0.12, op: 0.9, fill: '#fff4fb' })}
    </>
  );
}

/** A glowing rock leg: thick stick with stripes and a glowing hoof. */
function RockLeg({ pts, w = 15 }: { pts: P[]; w?: number }) {
  const end = pts[pts.length - 1];
  return (
    <>
      <Line pts={pts} sw={w + 6} jitter={0.3} />
      <Line pts={pts} sw={w} color={DK.rock} jitter={0} />
      <Line pts={pts} sw={w * 0.28} color="#fff0f8" jitter={0} opacity={0.8} />
      <Blob cx={end[0]} cy={end[1]} rx={w * 0.62} ry={w * 0.5} fill="#fff35c" sw={3.2} />
    </>
  );
}

const MANE_COLS = ['#ff5a8a', '#fff36b', '#5ae0ff', '#8dff8a', '#ffa64d', '#c58cff'];

const donkey3: Recipe = ({ bare }) => {
  const pen = usePen();
  const mane: P[] = [[70, 44], [80, 54], [88, 66], [96, 78], [106, 88], [118, 96], [130, 102]];
  return (
    <>
      <Glow id="dk3-glow" cx={100} cy={104} rx={108} ry={104} color="#ff7fc8" opacity={0.6} />
      <Glow id="dk3-glow2" cx={60} cy={60} rx={50} ry={50} color="#fff36b" opacity={0.45} />
      {!bare && <Ground x={128} y={192} w={90} />}
      {/* neon tube tail */}
      <Line pts={[[172, 140], [188, 124], [182, 108], [194, 92]]} sw={8} color="#ff4fb0" jitter={0} opacity={pen.redpen ? 0 : 0.35} />
      <Line pts={[[172, 140], [188, 124], [182, 108], [194, 92]]} sw={3.4} jitter={0.2} />
      <Line pts={[[172, 140], [188, 124], [182, 108], [194, 92]]} sw={1.6} color="#fff4fb" jitter={0} />
      {/* hind legs planted wide */}
      <RockLeg pts={[[138, 150], [128, 168], [130, 184]]} w={18} />
      <RockLeg pts={[[162, 142], [170, 164], [168, 184]]} w={18} />
      {/* rearing body: a giant stick of rock with BLACKPOOL glowing all the way through */}
      <g transform="rotate(24 118 124)">
        <Ink d="M58,124 Q58,96 84,96 L156,96 Q178,96 178,124 Q178,152 156,152 L84,152 Q58,152 58,124Z" fill={DK.rock} sketch />
        {[78, 100, 122, 144, 164].map((x) => (
          <Line key={x} pts={[[x + 8, 98], [x - 6, 150]]} sw={5} color={DK.stripe} jitter={0.3} />
        ))}
        <Tone d="M70,104 L168,104 L168,110 L70,112Z" fill="#fff0f8" opacity={0.6} />
        <Neon x={120} y={130} size={18} text="BLACKPOOL" />
      </g>
      {/* front legs flailing high in a rear */}
      <RockLeg pts={[[80, 124], [52, 122], [36, 102]]} w={17} />
      <RockLeg pts={[[94, 136], [66, 148], [48, 138]]} w={17} />
      {/* the illuminations mane */}
      <Line pts={mane} sw={1.8} jitter={0} />
      {mane.map(([x, y], i) => (
        <g key={i}>
          {!pen.redpen && <circle cx={x + 4} cy={y - 4} r={8} fill={MANE_COLS[i % 6]} opacity={0.4} />}
          <Blob cx={x + 4} cy={y - 4} rx={4.4} ry={5.4} rot={-40} fill={MANE_COLS[i % 6]} sw={2} />
        </g>
      ))}
      {/* head, raised in a mighty HEE-HAW */}
      <DonkeyHead x={56} y={68} s={1.06} rot={-16} eyes="glow" />
      {/* the hat, now with its own little Tower on top */}
      <g transform="rotate(-20 52 30)">
        <LatticeTower x={52} base={30} top={-2} w={12} fill="#ffcf3d" lights />
      </g>
      <Hat x={52} y={36} s={0.9} rot={-20} />
      {!bare && (
        <>
          <Sparkle x={190} y={40} s={0.55} />
          <Sparkle x={150} y={22} s={0.4} fill="#ffb3dc" />
          <Sparkle x={18} y={160} s={0.5} />
          <Sparkle x={96} y={182} s={0.4} fill="#5ae0ff" />
        </>
      )}
    </>
  );
};

export const FY_P_RECIPES: Record<string, Recipe> = { starling2, starling3, donkey2, donkey3 };

// ───────────────────────────── 282 Murmuration Max · "The Whole Sky Dances"

/** A pier on stilts running out to sea, with a pavilion at the end. */
function Pier({ x0, x1, y }: { x0: number; x1: number; y: number }) {
  const legs: ReactNode[] = [];
  for (let x = x0 + 4; x < x1; x += 9) legs.push(<Line key={x} pts={[[x, y], [x, y + 22]]} sw={2.2} jitter={0} />);
  return (
    <g>
      {legs}
      <Poly pts={[[x0, y - 3], [x1, y - 3], [x1, y + 3], [x0, y + 3]]} fill="#8a6a5a" sw={2.2} />
      <Poly pts={[[x1 - 26, y - 3], [x1 - 26, y - 14], [x1 - 13, y - 22], [x1, y - 14], [x1, y - 3]]} fill="#fffaf0" sw={2.2} />
      <Blob cx={x1 - 13} cy={y - 21} rx={4} ry={4} fill="#ffcf3d" sw={1.6} />
    </g>
  );
}

const starling3Rare: Scene = {
  w: 220,
  h: 200,
  title: 'The Whole Sky Dances',
  draw: () => (
    <>
      <Sky w={220} h={200} top="#4a3a8a" bottom="#ffa36b" />
      <Tone d="M-6,120 Q60,108 120,116 Q180,122 226,112 L226,150 L-6,150Z" fill="#ffd27a" opacity={0.7} />
      <Blob cx={58} cy={132} rx={20} ry={14} fill="#ffe08a" sw={3} />
      <Cloud x={190} y={24} s={0.7} fill="#9a7ac8" />
      <Cloud x={24} y={20} s={0.6} fill="#8a6ab8" />
      {/* the sea, with the pier out across it */}
      <Water y={146} w={220} h={200} fill="#5a6fb0" amp={2.5} period={18} />
      <Pier x0={-6} x1={86} y={150} />
      {/* the Tower and the prom */}
      <LatticeTower x={186} base={172} top={70} w={34} lights />
      <Ink d="M-6,174 L226,170 L226,206 L-6,206Z" fill="#e6d2a0" sw={3} />
      <Line pts={[[-6, 178], [226, 174]]} sw={1.6} jitter={0} opacity={0.6} />
      {/* tiny people on the prom, all looking up */}
      {[30, 44, 52, 120, 132, 150].map((x, i) => (
        <g key={i}>
          <Line pts={[[x, 192], [x, 184]]} sw={2.6} jitter={0} />
          <circle cx={x} cy={181} r={2.6} fill="#ffd8b0" stroke="#1d1a2b" strokeWidth={1.4} />
        </g>
      ))}
      {/* a whole sky of starlings, swirling into him */}
      <Murmuration cx={46} cy={60} sx={1.3} sy={0.8} n={46} />
      <Murmuration cx={170} cy={110} sx={1.1} sy={0.7} n={36} turns={0.7} />
      <Mon id="starling3" x={6} y={-8} s={0.94} />
      <Sparkle x={206} y={50} s={0.35} fill="#fff" />
    </>
  ),
};

// ───────────────────────────── 284 Tower Trotter · "Lights Up the Prom"

/** A Blackpool tram, side on. */
function Tram({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <Line pts={[[22, -24], [30, -36]]} sw={1.6} jitter={0} />
      <Ink d="M0,-4 L0,-22 Q2,-26 8,-26 L52,-26 Q58,-26 60,-22 L60,-4Z" fill="#fff35c" sw={2.6} />
      <Poly pts={[[0, -12], [60, -12], [60, -4], [0, -4]]} fill="#3fa36b" sw={2} />
      {[6, 18, 30, 42].map((wx) => (
        <Poly key={wx} pts={[[wx, -22], [wx + 9, -22], [wx + 9, -15], [wx, -15]]} fill="#fff3b0" sw={1.6} />
      ))}
      <circle cx={12} cy={-2} r={3} fill="#1d1a2b" />
      <circle cx={48} cy={-2} r={3} fill="#1d1a2b" />
    </g>
  );
}

const donkey3Rare: Scene = {
  w: 220,
  h: 200,
  title: 'Lights Up the Prom',
  draw: () => (
    <>
      <Sky w={220} h={200} top="#141033" bottom="#4a2a6a" />
      {[[20, 18], [64, 30], [132, 14], [176, 34], [206, 12]].map(([x, y], i) => (
        <Sparkle key={i} x={x} y={y} s={0.28} fill="#fff" />
      ))}
      {/* the Tower behind, all lit up */}
      <LatticeTower x={190} base={150} top={40} w={30} lights />
      {/* the illuminations strung along the prom */}
      <Bulbs x0={-6} x1={110} y={44} sag={12} n={12} />
      <Bulbs x0={110} x1={226} y={52} sag={10} n={11} />
      {/* the sea, glowing pink in its light */}
      <Water y={140} w={220} h={200} fill="#3a3a7a" amp={2} period={16} />
      <Tone d="M20,150 Q100,140 180,152 L180,160 Q100,150 20,160Z" fill="#ff7fc8" opacity={0.4} />
      {/* the prom and tram tracks */}
      <Ink d="M-6,162 L226,158 L226,206 L-6,206Z" fill="#8a7a9a" sw={3} />
      <Line pts={[[-6, 176], [226, 172]]} sw={1.6} jitter={0} />
      <Line pts={[[-6, 182], [226, 178]]} sw={1.6} jitter={0} />
      <Tram x={4} y={180} s={0.7} />
      {/* tiny people, phones out */}
      {[178, 192, 204].map((x, i) => (
        <g key={i}>
          <Line pts={[[x, 196], [x, 186]]} sw={2.6} jitter={0} />
          <circle cx={x} cy={183} r={2.6} fill="#ffd8b0" stroke="#1d1a2b" strokeWidth={1.4} />
          <Poly pts={[[x - 4, 178], [x - 1, 178], [x - 1, 174], [x - 4, 174]]} fill="#fff" sw={1} />
        </g>
      ))}
      <Mon id="donkey3" x={30} y={-6} s={0.94} />
    </>
  ),
};

export const FY_P_SCENES: Record<string, Scene> = { 'starling3-282': starling3Rare, 'donkey3-284': donkey3Rare };
