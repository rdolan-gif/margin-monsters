// Set 2 Cornwall evolution art.
//   octopus  Eight Frights → octopus2 Ink Fiend (fiend horns, stolen harbour-master cap, a huge ink ghost on duty)
//                          → octopus3 Krakenwall (a polite kraken with a crown of ink ghosts, pasties in every arm)
//   pony     Bad Hair Neigh → pony2 Mane Event (the mane is a tornado: hats, maps and a dad in it)
//                           → pony3 Storm Stallion (galloping on its own hurricane, mane gone full thunderstorm)
import type { Recipe } from './monsters';
import type { Scene } from './scenekit';
import { Blob, Blush, Bolt, Drop, Eye, Ground, Ink, Leaf, Line, Mouth, Poly, Scribble, Shape, Sparkle, Stub, Swirl, Ticks, Wisp, blob, smooth, usePen } from './parts';
import { Cloud, Cottage, Mon, Ripples, Sky, Tone, Water } from './scenekit';

type P = [number, number];

const OC = {
  arm: '#cdb0ec',
  armBack: '#b89ad8',
  mantle: '#d6bdf3',
  spot: '#b294de',
  web: '#9f80cc',
  ghost: '#6c5a94',
  ghostDeep: '#4e3f70',
  sucker: '#f6ecff',
  pasty: '#f5c26b',
  crust: '#c98a3a',
};

const PO = {
  coat: '#a8714a',
  coatDark: '#8a5a3a',
  coatDeep: '#7a4e33',
  mane: '#5e3f2c',
  muzzle: '#f2dcb4',
  belly: '#e8c9a0',
  hoof: '#3b3848',
  wind: '#9bd9c4',
  storm: '#7d84a8',
  stormDeep: '#565c80',
  cloud: '#dfe6f2',
};

// ───────────────────────────── shared bits

/** A plain un-outlined tone patch (goes through the pen, so the red pen pales it). */
function Patch({ d, fill, opacity }: { d: string; fill: string; opacity?: number }) {
  const pen = usePen();
  return <path d={d} fill={pen.fill(fill)} opacity={opacity} />;
}

/** A tapering tube around a centreline (tentacles, twisters). */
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

/** Extend a path with a curl at its end (sign 1 = clockwise on screen). */
function curl(pts: P[], r: number, sign = 1, turns = 1.05, steps = 9): P[] {
  const [ax, ay] = pts[pts.length - 2];
  const [bx, by] = pts[pts.length - 1];
  const a = Math.atan2(by - ay, bx - ax);
  // centre sits to one side of the travel direction
  const cx = bx + Math.cos(a + (sign * Math.PI) / 2) * r;
  const cy = by + Math.sin(a + (sign * Math.PI) / 2) * r;
  const start = Math.atan2(by - cy, bx - cx);
  const out: P[] = [...pts];
  for (let i = 1; i <= steps; i++) {
    const t = i / steps;
    const ang = start + sign * t * turns * Math.PI * 2;
    const rr = r * (1 - 0.62 * t);
    out.push([cx + Math.cos(ang) * rr, cy + Math.sin(ang) * rr]);
  }
  return out;
}

/** A tentacle: tapered tube with a row of suckers along its underside. */
function Tentacle({ pts, w0 = 20, w1 = 4, fill = OC.arm, suckers = true, sr = 2.6 }: { pts: P[]; w0?: number; w1?: number; fill?: string; suckers?: boolean; sr?: number }) {
  const pen = usePen();
  const n = pts.length;
  return (
    <g>
      <Ink d={tube(pts, w0, w1)} fill={fill} sw={3.8} />
      {suckers &&
        pts.slice(1, Math.max(2, n - 3)).map(([x, y], i) => {
          const a = pts[i];
          const b = pts[i + 2] ?? pts[i + 1];
          const tx = b[0] - a[0];
          const ty = b[1] - a[1];
          const len = Math.hypot(tx, ty) || 1;
          const w = (w0 + ((w1 - w0) * (i + 1)) / (n - 1)) / 2;
          const off = w * 0.45;
          const r = Math.max(1.4, sr * (1 - (i + 1) / n) + 0.9);
          return <circle key={i} cx={x - (ty / len) * off} cy={y + (tx / len) * off} r={r} fill={pen.fill(OC.sucker)} stroke={pen.ink} strokeWidth={1.3} />;
        })}
    </g>
  );
}

/** A Cornish pasty: crimped along the top, optionally with a bite out. */
function Pasty({ x, y, s = 1, rot = 0, bite }: { x: number; y: number; s?: number; rot?: number; bite?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <Ink d="M-24,10 Q-22,-16 0,-18 Q22,-16 24,10 Z" fill={OC.pasty} sw={3.6} />
      {[-18, -11, -4, 3, 10, 17].map((cx, i) => (
        <Line key={i} pts={[[cx - 2, -10 - (i === 0 || i === 5 ? -5 : 0) + Math.abs(i - 2.5) * 1.4], [cx + 2, -14 - (i === 0 || i === 5 ? -5 : 0) + Math.abs(i - 2.5) * 1.4]]} sw={2} jitter={0} />
      ))}
      <Scribble x={-14} y={0} w={18} h={4} color={OC.crust} opacity={0.6} />
      {bite && <Ink d="M24,10 Q14,4 18,-4 Q12,-6 14,-12 Q22,-6 24,10 Z" fill="#fff" sw={0} offset={false} />}
      {bite && <Line pts={[[22, 9], [15, 4], [18, -4], [13, -8], [15, -13]]} sw={2.6} jitter={0.3} />}
    </g>
  );
}

/** A little Cornish fishing boat (hull, wheelhouse, mast) centred on its waterline. */
function Trawler({ x, y, s = 1, rot = 0, hull = '#4a7dbf', face }: { x: number; y: number; s?: number; rot?: number; hull?: string; face?: boolean }) {
  const pen = usePen();
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <Line pts={[[6, -8], [6, -40]]} sw={2.6} jitter={0} />
      <Line pts={[[6, -36], [22, -12]]} sw={1.4} jitter={0} opacity={0.7} />
      <Ink d="M-14,-8 L2,-8 L2,-22 L-14,-22 Z" fill="#fffaf0" sw={2.6} />
      <rect x={-11} y={-19} width={5} height={5} fill={pen.fill('#bfe4ff')} stroke={pen.ink} strokeWidth={1.4} />
      <Ink d="M-26,-8 L26,-10 Q24,4 14,8 L-16,8 Q-24,2 -26,-8 Z" fill={hull} sw={3} />
      <Line pts={[[-24, -3], [24, -4]]} sw={2.4} color="#fffaf0" jitter={0} />
      {face && (
        <>
          <circle cx={-8} cy={2} r={2.4} fill="#fff" stroke={pen.ink} strokeWidth={1.2} />
          <circle cx={0} cy={2} r={2.4} fill="#fff" stroke={pen.ink} strokeWidth={1.2} />
          <circle cx={-8} cy={2.3} r={1} fill={pen.ink} />
          <circle cx={0} cy={2.3} r={1} fill={pen.ink} />
        </>
      )}
    </g>
  );
}

/** A big ink ghost (the octopus line's calling card). */
function InkGhost({ x, y, s = 1, rot = 0, fill = OC.ghost, wail = true }: { x: number; y: number; s?: number; rot?: number; fill?: string; wail?: boolean }) {
  const pen = usePen();
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <Shape pts={[[0, -42], [22, -34], [30, -10], [44, -2], [32, 4], [32, 28], [38, 46], [24, 38], [14, 50], [4, 38], [-8, 50], [-16, 36], [-30, 44], [-28, 22], [-32, 4], [-46, -6], [-30, -12], [-24, -34]]} fill={fill} sketch />
      <Patch d="M-14,-30 Q0,-38 14,-30 Q4,-34 -6,-30Z" fill="#a896cc" opacity={0.7} />
      <Blob cx={-11} cy={-14} rx={7} ry={9} fill="#fff" sw={2.4} />
      <Blob cx={11} cy={-14} rx={7} ry={9} fill="#fff" sw={2.4} />
      <circle cx={-10} cy={-12} r={2.6} fill={pen.ink} />
      <circle cx={12} cy={-12} r={2.6} fill={pen.ink} />
      {wail && <Blob cx={1} cy={10} rx={7} ry={10} fill="#2b2140" sw={2.4} />}
    </g>
  );
}

/** A harbour master's peaked cap. */
function Cap({ x, y, s = 1, rot = 0 }: { x: number; y: number; s?: number; rot?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <Ink d="M-20,0 Q-22,-14 -6,-16 L14,-16 Q26,-14 22,0 Z" fill="#2f3d66" sw={3.4} />
      <Ink d="M-20,-2 L22,-2 L22,4 L-20,4 Z" fill="#fffaf0" sw={2.6} />
      <Ink d="M4,4 Q20,4 28,10 Q14,12 0,8 Z" fill="#1d1a2b" sw={2.6} />
      <Blob cx={1} cy={-9} rx={4} ry={3.4} fill="#ffd34d" sw={1.8} />
    </g>
  );
}

// ───────────────────────────── 220 INK FIEND (stage 2)

const octopus2: Recipe = ({ bare }) => {
  const back: P[][] = [
    curl([[78, 112], [56, 128], [34, 140], [18, 156]], 9, -1),
    curl([[124, 112], [146, 130], [168, 146], [182, 162]], 9, 1),
  ];
  const front: P[][] = [
    curl([[72, 116], [50, 134], [36, 156], [36, 172]], 8, -1),
    curl([[86, 124], [76, 148], [70, 168], [76, 180]], 7, -1),
    curl([[102, 128], [104, 152], [108, 170], [118, 180]], 7, 1),
    curl([[118, 124], [130, 148], [144, 166], [158, 174]], 7, 1),
  ];
  return (
    <>
      {!bare && <Ground x={100} y={190} w={170} />}
      {/* the ink ghost: bigger, scarier, very much on purpose */}
      <InkGhost x={40} y={58} s={0.9} rot={-8} />
      <Line pts={[[64, 104], [56, 96], [62, 86]]} sw={2.4} opacity={0.6} />
      {back.map((pts, i) => (
        <Tentacle key={i} pts={pts} w0={20} w1={4} fill={OC.armBack} suckers={false} />
      ))}
      {/* the pasty arm, raised in triumph */}
      <Tentacle pts={[[132, 96], [156, 84], [170, 64], [174, 44]]} w0={20} w1={11} suckers={false} />
      <Pasty x={176} y={30} s={0.9} rot={14} bite />
      {/* the spooky webbing skirt between the arms */}
      <Shape pts={[[62, 104], [140, 104], [160, 136], [140, 148], [122, 140], [104, 152], [86, 140], [66, 150], [44, 138]]} fill={OC.web} />
      {front.map((pts, i) => (
        <Tentacle key={i} pts={pts} w0={21} w1={4} />
      ))}
      {/* the big brainy mantle, now with fiend horns */}
      <Shape pts={[[64, 50], [52, 26], [58, 12], [62, 30], [74, 40]]} fill={OC.mantle} sw={3.6} />
      <Shape pts={[[136, 50], [148, 26], [142, 12], [138, 30], [126, 40]]} fill={OC.mantle} sw={3.6} />
      <Ink d={blob(100, 70, 48, 50, { pinch: -0.25, wob: 0.04, seed: 220 })} fill={OC.mantle} sketch />
      {[[76, 52], [126, 46], [134, 74], [70, 78], [112, 34]].map(([x, y], i) => (
        <Blob key={i} cx={x} cy={y} rx={5 + (i % 2) * 2} ry={4 + (i % 2)} fill={OC.spot} sw={2} />
      ))}
      <Scribble x={88} y={50} w={22} h={7} color="#8d6cc4" opacity={0.5} />
      {/* the stolen cap, worn at a jaunty angle */}
      <Cap x={100} y={30} s={1.05} rot={-12} />
      {/* face: absolutely delighted with itself */}
      <Eye x={82} y={98} r={12.5} kind="shifty" look={[-0.7, 0]} lid={OC.mantle} brow={-4} />
      <Eye x={118} y={98} r={12.5} kind="shifty" look={[-0.7, 0]} lid={OC.mantle} brow={4} />
      <Mouth x={100} y={118} w={22} kind="fangs" />
      <Blush x={66} y={114} r={5} />
      <Blush x={134} y={114} r={5} />
      {/* ink trailing off the ghost */}
      <Drop x={20} y={118} s={0.6} fill={OC.ghost} />
      {!bare && (
        <>
          <Sparkle x={190} y={98} s={0.45} fill="#e3d6ff" />
          <Ticks x={40} y={56} r={44} n={3} from={-160} to={-110} len={8} />
        </>
      )}
    </>
  );
};

// ───────────────────────────── 221 KRAKENWALL (stage 3)

/** "please", written in ink by the tip of an arm. */
function Please({ x, y, s = 1, rot = 0, fill = OC.ghostDeep }: { x: number; y: number; s?: number; rot?: number; fill?: string }) {
  const pen = usePen();
  return (
    <text x={x} y={y} fontSize={22 * s} fontFamily="Patrick Hand, cursive" fontWeight={700} fill={pen.redpen ? pen.ink : fill} stroke={pen.redpen ? 'none' : OC.ghostDeep} strokeWidth={1.2} transform={`rotate(${rot} ${x} ${y})`} textAnchor="middle">
      please
    </text>
  );
}

/** A glowing ring spot on the kraken's hide. */
function Glow({ x, y, r }: { x: number; y: number; r: number }) {
  const pen = usePen();
  return (
    <g>
      {!pen.redpen && <circle cx={x} cy={y} r={r * 1.7} fill="#8ff0e0" opacity={0.35} />}
      <Blob cx={x} cy={y} rx={r} ry={r * 0.9} fill="#8ff0e0" sw={2.2} />
      <circle cx={x - r * 0.3} cy={y - r * 0.3} r={r * 0.3} fill="#fff" />
    </g>
  );
}

const K3 = { arm: '#c7a3ee', armBack: '#a886d6', mantle: '#cfb0f2', web: '#7e5fb4' };

const octopus3: Recipe = ({ bare }) => {
  const back: P[][] = [
    curl([[60, 100], [36, 104], [16, 116], [6, 136]], 9, -1),
    curl([[140, 100], [164, 104], [184, 116], [194, 136]], 9, 1),
  ];
  const front: P[][] = [
    curl([[68, 118], [46, 136], [28, 156], [22, 176]], 9, -1),
    curl([[86, 128], [76, 150], [66, 168], [70, 186]], 8, -1),
    curl([[114, 128], [124, 150], [134, 168], [130, 186]], 8, 1),
    curl([[132, 118], [154, 136], [172, 156], [178, 176]], 9, 1),
  ];
  return (
    <>
      {!bare && <Ground x={100} y={194} w={190} />}
      {/* a halo of ink behind it, with ghosts drifting out */}
      <Ink d={blob(100, 78, 92, 70, { seed: 2211, wob: 0.1, n: 13 })} fill="#4e3f70" sw={3} opacity={0.4} />
      {back.map((pts, i) => (
        <Tentacle key={i} pts={pts} w0={28} w1={6} fill={K3.armBack} suckers={false} />
      ))}
      {/* arm holding a whole fishing boat aloft (left) */}
      <Tentacle pts={[[64, 84], [40, 70], [26, 52], [22, 34]]} w0={26} w1={12} fill={K3.arm} sr={3} />
      <Trawler x={22} y={28} s={0.68} rot={-14} hull="#4a7dbf" face />
      {/* arm holding up a pasty (right) */}
      <Tentacle pts={[[136, 84], [160, 70], [174, 52], [178, 36]]} w0={26} w1={12} fill={K3.arm} sr={3} />
      <Pasty x={179} y={26} s={0.92} rot={10} />
      {/* the grand webbed cape, scalloped and glowing at the hem */}
      <Shape pts={[[52, 100], [148, 100], [176, 138], [158, 156], [138, 148], [118, 164], [100, 152], [82, 164], [62, 148], [42, 156], [24, 138]]} fill={K3.web} sketch />
      {[[40, 146], [70, 154], [100, 146], [130, 154], [160, 146]].map(([x, y], i) => (
        <Glow key={i} x={x} y={y - 6} r={3.2} />
      ))}
      {front.map((pts, i) => (
        <Tentacle key={i} pts={pts} w0={28} w1={6} fill={K3.arm} sr={3.2} />
      ))}
      {/* the mantle: huge, crested, glowing */}
      <Shape pts={[[56, 56], [44, 34], [52, 18], [58, 36], [70, 44]]} fill={K3.mantle} sw={3.6} />
      <Shape pts={[[144, 56], [156, 34], [148, 18], [142, 36], [130, 44]]} fill={K3.mantle} sw={3.6} />
      <Ink d={blob(100, 72, 58, 54, { pinch: -0.2, wob: 0.04, seed: 221 })} fill={K3.mantle} sketch />
      <Glow x={64} y={58} r={5} />
      <Glow x={136} y={56} r={5} />
      <Glow x={148} y={84} r={3.6} />
      <Glow x={52} y={86} r={3.6} />
      <Scribble x={84} y={44} w={22} h={6} color="#8d6cc4" opacity={0.45} />
      {/* crown of ink ghosts */}
      <Wisp x={76} y={32} s={1} rot={-20} />
      <Wisp x={100} y={24} s={1.2} />
      <Wisp x={124} y={32} s={1} rot={20} />
      {/* face: enormous, polite, hopeful */}
      <Eye x={80} y={96} r={16} kind="googly" look={[0, -0.5]} />
      <Eye x={120} y={96} r={16} kind="googly" look={[0, -0.5]} />
      <Line pts={[[64, 74], [80, 70], [94, 76]]} sw={3.6} />
      <Line pts={[[106, 76], [120, 70], [136, 74]]} sw={3.6} />
      <Line pts={[[92, 120], [100, 124], [108, 120]]} sw={3.4} />
      <Blush x={60} y={114} r={7} />
      <Blush x={140} y={114} r={7} />
      {!bare && (
        <>
          <Sparkle x={10} y={92} s={0.45} fill="#e3d6ff" />
          <Sparkle x={192} y={90} s={0.45} fill="#e3d6ff" />
        </>
      )}
    </>
  );
};

// ───────────────────────────── 222 MANE EVENT (stage 2)

/** A flat cap / walker's hat tumbling about. */
function Hat({ x, y, s = 1, rot = 0, fill = '#c9534a' }: { x: number; y: number; s?: number; rot?: number; fill?: string }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <Ink d="M-14,4 Q-14,-12 0,-12 Q14,-12 14,4 Z" fill={fill} sw={2.8} />
      <Ink d="M-20,4 L20,4 L18,8 L-18,8 Z" fill={fill} sw={2.6} />
      <Line pts={[[-12, -1], [12, -1]]} sw={1.8} color="#fffaf0" jitter={0} />
    </g>
  );
}

/** An OS map, flapping open. */
function MapSheet({ x, y, s = 1, rot = 0 }: { x: number; y: number; s?: number; rot?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <Poly pts={[[-14, -10], [0, -12], [14, -9], [13, 10], [0, 8], [-14, 11]]} fill="#fff6d6" sw={2.6} />
      <Line pts={[[0, -12], [0, 8]]} sw={1.4} jitter={0} opacity={0.6} />
      <Line pts={[[-12, -2], [-4, 2], [6, -4], [12, 0]]} sw={1.6} color="#4a7dbf" jitter={0} />
      <Line pts={[[-9, 6], [-6, -6]]} sw={1.4} color="#ff6b5a" jitter={0} />
    </g>
  );
}

/** A tiny, slightly alarmed dad. */
function Dad({ x, y, s = 1, rot = 0 }: { x: number; y: number; s?: number; rot?: number }) {
  const pen = usePen();
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <Line pts={[[-4, 6], [-10, 16]]} sw={2.6} jitter={0} />
      <Line pts={[[4, 6], [10, 14]]} sw={2.6} jitter={0} />
      <Ink d="M-7,-6 L7,-6 L6,8 L-6,8 Z" fill="#6fa86a" sw={2.4} />
      <Line pts={[[-7, -4], [-14, -14]]} sw={2.6} jitter={0} />
      <Line pts={[[7, -4], [14, -14]]} sw={2.6} jitter={0} />
      <circle cx={0} cy={-12} r={6} fill={pen.fill('#ffd3b0')} stroke={pen.ink} strokeWidth={2.2} />
      <circle cx={-2} cy={-12} r={1.1} fill={pen.ink} />
      <circle cx={2} cy={-12} r={1.1} fill={pen.ink} />
      <ellipse cx={0} cy={-8.6} rx={1.4} ry={1.8} fill={pen.ink} />
    </g>
  );
}

/** A tornado funnel: stacked swirling bands, wide at the top, narrow at (x1,y1). */
function Twister({ x0, y0, w0, x1, y1, w1, bands = 5, fill = PO.mane, stripe = PO.wind, thick = 0.16, sway = 4 }: { x0: number; y0: number; w0: number; x1: number; y1: number; w1: number; bands?: number; fill?: string; stripe?: string; thick?: number; sway?: number }) {
  const out = [];
  for (let i = 0; i < bands; i++) {
    const t = i / (bands - 1);
    const cx = x0 + (x1 - x0) * t + Math.sin(t * 5) * sway;
    const cy = y0 + (y1 - y0) * t;
    const w = w0 + (w1 - w0) * t;
    out.push({ cx, cy, w });
  }
  return (
    <g>
      {out
        .slice()
        .reverse()
        .map(({ cx, cy, w }, i) => (
          <Ink key={i} d={blob(cx, cy, w / 2, Math.max(5, w * thick), { seed: i * 17 + 5, wob: 0.08 })} fill={fill} sw={3.4} />
        ))}
      {out.map(({ cx, cy, w }, i) => (
        <Line key={`s${i}`} pts={[[cx - w * 0.36, cy + 1], [cx, cy + w * 0.1], [cx + w * 0.38, cy - 1]]} sw={2.2} color={stripe} jitter={0.3} />
      ))}
    </g>
  );
}

const pony2: Recipe = ({ bare }) => (
  <>
    {!bare && <Ground x={96} y={190} w={140} />}
    {/* windswept twister tail */}
    <Twister x0={18} y0={98} w0={40} x1={46} y1={124} w1={16} bands={4} />
    {/* legs: shaggy feathered fetlocks */}
    <Stub x={58} y={144} w={19} h={34} fill={PO.coatDark} foot={PO.hoof} />
    <Stub x={80} y={148} w={19} h={32} fill={PO.coatDeep} foot={PO.hoof} />
    <Stub x={120} y={148} w={19} h={32} fill={PO.coatDeep} foot={PO.hoof} />
    {/* front leg pawing the air */}
    <Stub x={142} y={138} w={19} h={30} rot={-55} fill={PO.coatDark} foot={PO.hoof} />
    {[[58, 172], [80, 174], [120, 174]].map(([x, y], i) => (
      <Shape key={i} pts={[[x - 11, y - 6], [x + 11, y - 6], [x + 12, y + 2], [x + 6, y - 1], [x, y + 3], [x - 6, y - 1], [x - 12, y + 2]]} fill={PO.belly} sw={2.6} />
    ))}
    {/* deep chested barrel */}
    <Blob cx={96} cy={126} rx={58} ry={34} fill={PO.coat} sketch />
    <Patch d="M56,142 Q96,160 138,142 Q122,154 96,156 Q70,154 56,142Z" fill={PO.belly} />
    <Scribble x={64} y={114} w={28} h={8} color="#6b4530" opacity={0.5} />
    {/* thick arched neck */}
    <Ink d="M114,124 Q112,86 134,64 L166,66 Q156,96 154,126Z" fill={PO.coat} />
    {/* shaggy mane down the neck, every lock flying left */}
    <Shape pts={[[146, 56], [126, 58], [104, 62], [118, 70], [98, 78], [116, 84], [100, 96], [118, 98], [108, 112], [124, 108], [130, 84], [140, 66]]} fill={PO.mane} sw={3.4} />
    <Line pts={[[108, 66], [124, 66], [136, 62]]} sw={2} color={PO.wind} jitter={0.3} />
    <Line pts={[[106, 92], [118, 90], [126, 84]]} sw={2} color={PO.wind} jitter={0.3} />
    {/* THE mane event: a tornado spinning straight up off its head */}
    <Twister x0={112} y0={26} w0={120} x1={148} y1={62} w1={20} bands={8} thick={0.1} sway={10} />
    <Hat x={30} y={30} s={0.95} rot={-28} />
    <Dad x={66} y={22} s={0.95} rot={-50} />
    <MapSheet x={170} y={22} s={1} rot={22} />
    {/* bigger head, set jaw */}
    <Ink d={blob(162, 76, 27, 20, { rot: 30, seed: 222 })} fill={PO.coat} sketch />
    <Ink d={blob(178, 94, 15, 13, { rot: 30, seed: 2221 })} fill={PO.muzzle} />
    <circle cx={184} cy={96} r={2.2} fill={usePen().ink} />
    <Mouth x={174} y={105} w={12} kind="smirk" />
    <Poly pts={[[168, 62], [178, 44], [178, 66]]} fill={PO.coatDark} sw={3.2} />
    <Eye x={160} y={74} r={10} kind="angry" look={[0.5, 0.1]} brow={-4} />
    <Blush x={170} y={88} r={4} />
    {/* the forelock: still over one eye */}
    <Shape pts={[[146, 58], [154, 70], [166, 78], [162, 62], [172, 58]]} fill={PO.mane} sw={3} />
    {/* the gale */}
    <Line pts={[[198, 128], [178, 126]]} sw={2.4} />
    <Line pts={[[196, 142], [182, 141]]} sw={2.4} />
    {!bare && (
      <>
        <Hat x={186} y={66} s={0.65} rot={30} fill="#4a7dbf" />
        <Swirl x={16} y={160} s={0.6} rot={180} />
        <Leaf x={16} y={74} s={0.8} rot={-160} fill={PO.wind} />
      </>
    )}
  </>
);

// ───────────────────────────── 223 STORM STALLION (stage 3)

/** A grey storm puff with a darker belly. */
function StormPuff({ x, y, s = 1, fill = PO.storm }: { x: number; y: number; s?: number; fill?: string }) {
  const d = 'M-30,10 C-42,10 -40,-6 -28,-6 C-28,-20 -6,-24 0,-12 C6,-24 28,-20 26,-6 C40,-8 42,10 30,10 Z';
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <Ink d={d} fill={fill} sw={3.4 / s} />
      <Line pts={[[-24, 4], [-8, 6], [10, 4], [24, 5]]} sw={1.6 / s} opacity={0.4} jitter={0} />
    </g>
  );
}

/** The hurricane it rides: a spiralling ring of storm cloud seen at an angle. */
function Hurricane({ cx, cy, rx, ry }: { cx: number; cy: number; rx: number; ry: number }) {
  const spiral: P[] = [];
  for (let i = 0; i <= 30; i++) {
    const a = i * 0.45 + 0.6;
    const r = 0.86 * (1 - i / 34);
    spiral.push([cx + Math.cos(a) * rx * r, cy + Math.sin(a) * ry * r]);
  }
  const puffs = (from: number, to: number, n: number, fill: string, k: number) =>
    Array.from({ length: n }, (_, i) => {
      const a = from + ((to - from) * i) / (n - 1);
      const r = 11 + ((i * 7) % 5) * 1.6;
      return <Blob key={`${k}-${i}`} cx={cx + Math.cos(a) * rx} cy={cy + Math.sin(a) * ry} rx={r * 1.25} ry={r} fill={fill} sw={3.4} seed={k * 100 + i} />;
    });
  return (
    <g>
      {puffs(Math.PI * 1.05, Math.PI * 1.95, 7, '#b4c0da', 1)}
      <Ink d={blob(cx, cy, rx, ry, { seed: 2232, wob: 0.05, n: 11 })} fill={PO.storm} sw={3.6} />
      <Ink d={blob(cx, cy - 1, rx * 0.72, ry * 0.66, { seed: 2233, wob: 0.07 })} fill="#9aa6c8" sw={2.6} />
      <Line pts={spiral} sw={2.8} jitter={0.3} />
      <Blob cx={cx} cy={cy} rx={rx * 0.1} ry={ry * 0.18} fill={PO.stormDeep} sw={2.4} />
      {puffs(Math.PI * 0.02, Math.PI * 0.98, 9, PO.cloud, 2)}
    </g>
  );
}

const pony3: Recipe = ({ bare }) => (
  <>
    {/* its own hurricane, carrying it along */}
    <Hurricane cx={100} cy={164} rx={84} ry={20} />
    <Bolt x={44} y={194} s={0.8} rot={20} />
    <Bolt x={150} y={196} s={0.7} rot={-16} />
    <Bolt x={100} y={198} s={0.55} rot={6} />
    {/* tail: a full twister streaming out behind */}
    <Twister x0={14} y0={74} w0={34} x1={48} y1={106} w1={16} bands={5} fill={PO.mane} />
    {/* far legs, stretched in a flat-out gallop */}
    <Stub x={60} y={118} w={16} h={40} rot={62} fill={PO.coatDeep} foot={PO.hoof} />
    <Stub x={136} y={114} w={16} h={40} rot={-62} fill={PO.coatDeep} foot={PO.hoof} />
    {/* barrel body, leaning into the charge */}
    <g transform="rotate(-10 100 110)">
      <Blob cx={98} cy={110} rx={60} ry={32} fill={PO.coat} sketch />
      <Patch d="M54,126 Q98,146 144,126 Q128,140 98,142 Q70,140 54,126Z" fill={PO.belly} />
      <Scribble x={66} y={98} w={28} h={8} color="#6b4530" opacity={0.5} />
    </g>
    {/* near legs */}
    <Stub x={72} y={124} w={18} h={44} rot={40} fill={PO.coatDark} foot={PO.hoof} />
    <Stub x={130} y={118} w={18} h={44} rot={-80} fill={PO.coatDark} foot={PO.hoof} />
    {/* neck and head, thrust forward */}
    <Ink d="M118,104 Q128,70 146,52 L176,62 Q160,86 152,110Z" fill={PO.coat} />
    <Ink d={blob(168, 56, 27, 20, { rot: 28, seed: 223 })} fill={PO.coat} sketch />
    <Ink d={blob(184, 74, 14, 12, { rot: 28, seed: 2234 })} fill={PO.muzzle} />
    <circle cx={190} cy={76} r={2.2} fill={usePen().ink} />
    <Mouth x={180} y={85} w={12} kind="grin" />
    <Poly pts={[[152, 38], [146, 18], [164, 32]]} fill={PO.coatDark} sw={3.2} />
    {/* a lightning blaze down the face */}
    <Poly pts={[[170, 40], [164, 52], [170, 52], [166, 62], [176, 48], [170, 48], [174, 40]]} fill="#fff04d" sw={2.2} />
    {/* serene: it has accepted the hair */}
    <Eye x={160} y={58} r={9} kind="happy" />
    <Blush x={170} y={68} r={4.4} />
    {/* THE mane: no longer hair, just weather */}
    <Shape pts={[[150, 36], [124, 26], [94, 28], [64, 24], [40, 32], [58, 40], [30, 50], [62, 54], [44, 66], [84, 62], [114, 66], [130, 86], [140, 62], [158, 56]]} fill={PO.mane} tension={0.7} sketch />
    <Line pts={[[64, 34], [98, 36], [130, 40]]} sw={2.2} color={PO.wind} jitter={0.3} />
    <Line pts={[[66, 54], [100, 52], [128, 58]]} sw={2.2} color={PO.wind} jitter={0.3} />
    <StormPuff x={36} y={30} s={0.72} />
    <StormPuff x={70} y={18} s={0.6} fill="#9aa1c2" />
    <StormPuff x={22} y={56} s={0.55} fill={PO.stormDeep} />
    <Bolt x={50} y={44} s={0.85} rot={14} />
    <Drop x={92} y={18} s={0.5} />
    {/* speed */}
    {[[196, 106], [194, 124], [198, 140]].map(([x, y], i) => (
      <Line key={i} pts={[[x, y], [x - 14, y + 1]]} sw={2.6} jitter={0.4} />
    ))}
    {!bare && (
      <>
        <Sparkle x={188} y={22} s={0.45} />
        <Leaf x={8} y={130} s={0.7} rot={-160} fill={PO.wind} />
      </>
    )}
  </>
);

// ───────────────────────────── 221 Rare scene: "Pasties, Please"

function Cottages({ y }: { y: number }) {
  const cols = ['#fffaf0', '#f3e2c4', '#dfe9f3', '#fffaf0', '#f6d8cf', '#e9eef6'];
  return (
    <>
      {cols.map((c, i) => (
        <Cottage key={i} x={-4 + i * 38 + (i % 2) * 6} y={y - (i % 3) * 8} w={26} h={18} wall={c} roof="#5c5f7a" />
      ))}
    </>
  );
}

const octopus3Scene: Scene = {
  w: 220,
  h: 200,
  title: 'Pasties, Please',
  draw: () => (
    <>
      <Sky w={220} h={200} top="#17153a" bottom="#4b3a78" />
      {/* the moon, and stars */}
      <Blob cx={186} cy={26} rx={16} ry={16} fill="#fff6c8" sw={3} />
      <Patch d="M178,20 a3,3 0 1,0 0.1,0Z" fill="#e8dca0" />
      {[[30, 14], [70, 26], [120, 12], [150, 34], [210, 60]].map(([x, y], i) => (
        <Sparkle key={i} x={x} y={y} s={0.26} fill="#fff6c8" />
      ))}
      {/* the ink "please" ghosting across the sky */}
      <Please x={100} y={30} s={1.4} rot={-4} fill="#e3d6ff" />
      <Wisp x={44} y={40} s={0.7} rot={-14} />
      <Wisp x={172} y={58} s={0.6} rot={12} />
      {/* the harbour town on the hill */}
      <Ink d="M-6,96 Q40,70 90,80 Q150,64 226,84 L226,120 L-6,120 Z" fill="#3e4a6e" sw={3} />
      <Cottages y={92} />
      <Windows4 />
      {/* the harbour wall */}
      <Ink d="M-6,116 L226,116 L226,128 L-6,128 Z" fill="#8a8aa0" sw={3} />
      {[10, 34, 58, 82, 106, 130, 154, 178, 202].map((x) => (
        <Line key={x} pts={[[x, 117], [x, 127]]} sw={1.4} jitter={0} opacity={0.5} />
      ))}
      <Water y={128} w={220} h={200} fill="#2c3d6e" />
      {/* the rest of the fleet, very much held */}
      <Trawler x={70} y={140} s={0.55} rot={-6} hull="#ffd34d" />
      <Trawler x={154} y={140} s={0.55} rot={8} hull="#ff8a6b" />
      <Tone d="M150,128 L196,128 L210,200 L140,200 Z" fill="#fff6c8" opacity={0.18} />
      {/* the kraken, rising out of the harbour */}
      <Mon id="octopus3" x={24} y={32} s={0.86} />
      {/* boats it has politely got hold of */}
      <Trawler x={30} y={168} s={1.05} rot={10} hull="#c9534a" face />
      <Trawler x={190} y={166} s={1.05} rot={-12} hull="#4fa86a" face />
      {/* arms wrapped round them */}
      <Ink d={tube([[54, 168], [36, 176], [18, 178], [8, 170]], 14, 6)} fill={OC.arm} sw={3.2} />
      <Ink d={tube([[168, 166], [186, 174], [204, 176], [214, 166]], 14, 6)} fill={OC.arm} sw={3.2} />
      <Ripples pts={[[70, 186], [120, 192], [150, 180], [96, 176]]} />
      {/* the harbour master's hat, floating away */}
      <g transform="translate(118 184) rotate(18) scale(0.6)">
        <Cap x={0} y={0} />
      </g>
    </>
  ),
};

function Windows4() {
  const pen = usePen();
  return (
    <>
      {[[8, 98], [50, 88], [84, 98], [126, 88], [166, 98], [202, 92]].map(([x, y], i) => (
        <rect key={i} x={x} y={y} width={4} height={5} fill={pen.fill(i % 2 ? '#ffe9a0' : '#ffd36b')} stroke={pen.ink} strokeWidth={1} />
      ))}
    </>
  );
}

// ───────────────────────────── 223 Rare scene: "Bodmin Gale"

function Tor({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <Ink d="M-22,0 L-20,-12 L20,-12 L22,0 Z" fill="#9c9aa8" sw={2.8} />
      <Ink d="M-16,-12 L-14,-22 L14,-22 L16,-12 Z" fill="#b2afbd" sw={2.8} />
      <Ink d="M-10,-22 L-8,-32 L10,-31 L12,-22 Z" fill="#9c9aa8" sw={2.8} />
      <Ink d="M-6,-31 Q0,-38 6,-31 Z" fill="#b2afbd" sw={2.4} />
    </g>
  );
}

const pony3Scene: Scene = {
  w: 220,
  h: 200,
  title: 'Bodmin Gale',
  draw: () => (
    <>
      <Sky w={220} h={200} top="#4e5680" bottom="#a9b6cf" />
      {/* a sky full of storm */}
      <Cloud x={40} y={20} s={1.1} fill="#7d84a8" />
      <Cloud x={176} y={16} s={1.2} fill="#6b7396" />
      <Cloud x={110} y={10} s={0.9} fill="#8f96b8" />
      <Bolt x={204} y={46} s={0.9} rot={10} />
      <Rainish />
      {/* the moor: tors on the skyline */}
      <Ink d="M-6,118 Q40,98 90,108 Q140,92 226,106 L226,206 L-6,206 Z" fill="#8a9a68" sw={3} />
      <Tor x={34} y={110} s={1} />
      <Tor x={192} y={102} s={0.8} />
      <Ink d="M-6,150 Q60,136 120,146 Q170,138 226,148 L226,206 L-6,206 Z" fill="#a8a35e" sw={3} />
      <Scribble x={20} y={168} w={30} h={6} color="#6e6a3a" opacity={0.5} />
      <Scribble x={170} y={176} w={30} h={6} color="#6e6a3a" opacity={0.5} />
      {/* a walker, mid-blow */}
      <g transform="translate(204 150) rotate(-80) scale(0.6)">
        <Dad x={0} y={0} />
      </g>
      {/* the stallion, riding the gale */}
      <Mon id="pony3" x={22} y={38} s={0.8} />
      {/* things the wind has taken */}
      <Hat x={20} y={78} s={0.8} rot={-40} />
      <MapSheet x={200} y={184} s={0.9} rot={-24} />
      <Hat x={200} y={74} s={0.6} rot={34} fill="#4a7dbf" />
      <MapSheet x={12} y={150} s={0.7} rot={30} />
      <Leaf x={120} y={196} s={0.8} rot={-150} fill="#9bd9c4" />
    </>
  ),
};

function Rainish() {
  return (
    <>
      {[[14, 40], [60, 54], [96, 36], [140, 44], [170, 60], [30, 70], [120, 70]].map(([x, y], i) => (
        <Line key={i} pts={[[x, y], [x - 6, y + 10]]} sw={1.8} jitter={0} opacity={0.5} />
      ))}
    </>
  );
}

export const CW_D_RECIPES: Record<string, Recipe> = { octopus2, octopus3, pony2, pony3 };
export const CW_D_SCENES: Record<string, Scene> = { 'octopus3-221': octopus3Scene, 'pony3-223': pony3Scene };
