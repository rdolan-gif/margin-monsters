// Set 2 Cornwall evolution art.
//   octopus  Eight Frights → octopus2 Ink Fiend (fiend horns, stolen harbour-master cap, a huge ink ghost on duty)
//                          → octopus3 Krakenwall (a polite kraken with a crown of ink ghosts, pasties in every arm)
//   pony     Bad Hair Neigh → pony2 Mane Event (the mane is a tornado: hats, maps and a dad in it)
//                           → pony3 Storm Stallion (galloping on its own hurricane, mane gone full thunderstorm)
import type { Recipe } from './monsters';
import type { Scene } from './scenekit';
import { Blob, Blush, Bolt, Drop, Eye, Ground, Ink, Leaf, Line, Poly, Scribble, Shape, Sparkle, Ticks, Wisp, blob, smooth, usePen } from './parts';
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

const OF = { mantle: '#a47ed6', arm: '#9672c8', armBack: '#7656a8', spot: '#7c58b0', web: '#57408a', tip: '#2b2140', ghost: '#5a4880' };

/** A long fiend arm: tentacle with an ink-stained tip, dripping. */
function FiendArm({ pts, w0, w1, fill = OF.arm, suckers = true, stain = 8 }: { pts: P[]; w0: number; w1: number; fill?: string; suckers?: boolean; stain?: number }) {
  const n = pts.length;
  const k = Math.max(0, n - stain);
  const wk = w0 + ((w1 - w0) * k) / (n - 1);
  return (
    <g>
      <Tentacle pts={pts} w0={w0} w1={w1} fill={fill} suckers={suckers} />
      <Ink d={tube(pts.slice(k), wk, w1)} fill={OF.tip} sw={3.2} offset={false} />
      <Line pts={pts.slice(k, k + 3)} sw={1.6} color="#8a74b8" jitter={0} opacity={0.7} />
    </g>
  );
}

const octopus2: Recipe = ({ bare }) => {
  const back: P[][] = [
    curl([[84, 112], [60, 118], [40, 128], [24, 124]], 9, 1, 0.7),
    curl([[132, 112], [154, 112], [168, 98], [188, 92]], 9, -1, 0.7),
  ];
  const front: P[][] = [
    curl([[82, 120], [54, 134], [30, 140], [14, 156]], 11, -1, 0.7),
    curl([[94, 126], [78, 150], [58, 164], [44, 180]], 9, -1, 0.6),
    curl([[124, 126], [138, 150], [154, 166], [170, 180]], 9, 1, 0.6),
    curl([[136, 120], [162, 132], [184, 140], [194, 158]], 11, 1, 0.7),
  ];
  return (
    <>
      {!bare && <Ground x={100} y={190} w={180} />}
      {/* the ink ghost it has conjured: huge, looming, wailing */}
      {!bare && <Ink d={blob(52, 66, 56, 52, { seed: 2202, wob: 0.12, n: 11 })} fill="#3b2d5c" sw={0} opacity={0.22} offset={false} />}
      <InkGhost x={46} y={62} s={1.36} rot={-12} fill={OC.ghost} />
      {/* the ink stream it came out of */}
      <Ink d={tube([[96, 112], [80, 118], [64, 116], [56, 106]], 9, 5)} fill={OF.ghost} sw={3} />
      {back.map((pts, i) => (
        <FiendArm key={i} pts={pts} w0={22} w1={5} fill={OF.armBack} suckers={false} />
      ))}
      {/* the pasty arm, snaking up and away with the loot */}
      <Tentacle pts={[[140, 96], [166, 86], [180, 66], [182, 46]]} w0={22} w1={12} fill={OF.arm} suckers={false} />
      <Pasty x={182} y={34} s={0.85} rot={16} bite />
      {/* the spooky webbing skirt */}
      <Shape pts={[[70, 106], [146, 106], [166, 136], [146, 148], [128, 140], [108, 152], [90, 140], [70, 150], [50, 136]]} fill={OF.web} />
      {front.map((pts, i) => (
        <FiendArm key={i} pts={pts} w0={24} w1={5} />
      ))}
      {/* the mantle: tall, peaked, horned */}
      <Shape pts={[[76, 52], [62, 30], [62, 12], [70, 26], [84, 40]]} fill={OF.mantle} sw={3.6} />
      <Shape pts={[[146, 52], [160, 30], [160, 12], [152, 26], [138, 40]]} fill={OF.mantle} sw={3.6} />
      <Shape pts={[[70, 112], [64, 86], [70, 58], [86, 34], [102, 18], [118, 12], [132, 22], [150, 50], [158, 86], [150, 112]]} fill={OF.mantle} tension={0.9} sketch />
      {[[82, 48], [134, 44], [142, 74], [76, 74], [110, 30], [98, 52]].map(([x, y], i) => (
        <Blob key={i} cx={x} cy={y} rx={5 + (i % 2) * 2} ry={4 + (i % 2)} fill={OF.spot} sw={2} />
      ))}
      <Scribble x={112} y={56} w={22} h={7} color="#6a4aa0" opacity={0.5} />
      {/* the stolen cap, pushed back on the peak */}
      <Cap x={112} y={28} s={0.95} rot={10} />
      {/* face: sly, scheming, delighted */}
      <Eye x={92} y={90} r={12} kind="shifty" look={[0.6, 0.2]} lid={OF.mantle} brow={-6} />
      <Eye x={130} y={90} r={12} kind="shifty" look={[0.6, 0.2]} lid={OF.mantle} brow={6} />
      <Ink d="M86,106 Q112,128 140,100 Q114,114 86,106Z" fill="#5b2236" sw={3.2} offset={false} />
      <path d="M94,109 l3,6 l3,-5Z M104,111 l3,6 l3,-5.5Z M116,111 l3,6 l3,-6.5Z M127,107 l3,5 l2,-6.5Z" fill="#fff" stroke="#1d1a2b" strokeWidth={1.4} />
      <Blush x={78} y={104} r={5} />
      <Blush x={146} y={102} r={5} />
      {/* ink dripping off the stained tips */}
      <Drop x={10} y={184} s={0.55} fill={OF.tip} />
      <Drop x={196} y={186} s={0.5} fill={OF.tip} />
      <Drop x={106} y={194} s={0.45} fill={OF.tip} />
      {!bare && (
        <>
          <Sparkle x={194} y={74} s={0.45} fill="#e3d6ff" />
          <Ticks x={50} y={58} r={56} n={3} from={-170} to={-120} len={8} />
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

// ── heroic horse kit (shared by Mane Event and Storm Stallion)

/** A jointed limb: a smooth tube through the joints with a width per joint. */
function limbPath(pts: P[], ws: number[]) {
  const L: P[] = [];
  const R: P[] = [];
  pts.forEach((p, i) => {
    const a = pts[Math.max(0, i - 1)];
    const b = pts[Math.min(pts.length - 1, i + 1)];
    let tx = b[0] - a[0];
    let ty = b[1] - a[1];
    const len = Math.hypot(tx, ty) || 1;
    tx /= len;
    ty /= len;
    const w = ws[i] / 2;
    L.push([p[0] - ty * w, p[1] + tx * w]);
    R.push([p[0] + ty * w, p[1] - tx * w]);
  });
  return smooth([...L, ...R.reverse()], true, 0.85);
}

/** A horse leg ending in a hoof, with shaggy feathered fetlocks (or storm-cloud ones). */
function Limb({ pts, ws, fill, hoof = PO.hoof, feather = PO.belly, cloud, spark }: { pts: P[]; ws: number[]; fill: string; hoof?: string; feather?: string; cloud?: boolean; spark?: boolean }) {
  const n = pts.length;
  const [ax, ay] = pts[n - 2];
  const [bx, by] = pts[n - 1];
  const ang = (Math.atan2(by - ay, bx - ax) * 180) / Math.PI - 90;
  const hw = ws[n - 1] / 2 + 1.5;
  return (
    <g>
      <Ink d={limbPath(pts, ws)} fill={fill} sw={3.8} />
      <g transform={`translate(${bx} ${by}) rotate(${ang})`}>
        <Poly pts={[[-hw, -1], [hw, -1], [hw + 2.5, 9], [-hw - 2.5, 9]]} fill={hoof} sw={3.2} />
        {cloud ? (
          <>
            <Blob cx={-hw * 0.6} cy={-4} rx={hw * 0.75} ry={5.5} fill={PO.cloud} sw={2.6} />
            <Blob cx={hw * 0.6} cy={-5} rx={hw * 0.8} ry={6} fill={PO.cloud} sw={2.6} />
          </>
        ) : (
          <Shape pts={[[-hw - 1, -11], [hw + 1, -11], [hw + 3, 3], [hw - 1, 0], [hw - 3, 4], [0, 1], [-3, 4], [-hw + 1, 0], [-hw - 3, 3]]} fill={feather} sw={2.8} tension={0.4} />
        )}
        {spark && (
          <>
            <Line pts={[[-hw - 4, 11], [-hw - 10, 16]]} sw={2.4} color="#fff04d" jitter={0} />
            <Line pts={[[0, 12], [0, 19]]} sw={2.4} color="#fff04d" jitter={0} />
            <Line pts={[[hw + 4, 11], [hw + 10, 16]]} sw={2.4} color="#fff04d" jitter={0} />
          </>
        )}
      </g>
    </g>
  );
}

/** A proud horse head, poll at the origin, facing right. */
function HorseHead({ x, y, s = 1, rot = 0, coat, ear, muzzle = PO.muzzle, blaze, glow, mouth = 'smirk' }: { x: number; y: number; s?: number; rot?: number; coat: string; ear: string; muzzle?: string; blaze?: boolean; glow?: boolean; mouth?: 'smirk' | 'grin' }) {
  const pen = usePen();
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      {/* ears pricked forward */}
      <Poly pts={[[-8, -2], [-10, -26], [4, -6]]} fill={ear} sw={3.2} />
      <Poly pts={[[0, -4], [6, -28], [14, -4]]} fill={coat} sw={3.4} />
      <Patch d="M4,-7 L7,-22 L10,-7Z" fill={PO.mane} opacity={0.5} />
      {/* the long, chiselled head: big round jowl, flat brow, strong muzzle */}
      <Shape pts={[[-14, -2], [2, -10], [22, -6], [38, 4], [50, 14], [52, 26], [46, 34], [32, 36], [14, 32], [-4, 32], [-16, 22], [-20, 8]]} fill={coat} sw={4.2} tension={0.8} sketch />
      <Ink d={blob(42, 25, 11, 11, { seed: 2225 })} fill={muzzle} sw={3.2} />
      <Line pts={[[-8, 24], [2, 14], [14, 20]]} sw={2.2} jitter={0.3} opacity={0.5} />
      {blaze && <Poly pts={[[16, -8], [24, 2], [19, 3], [30, 14], [36, 13], [26, 6], [31, 5], [24, -6]]} fill="#fff04d" sw={2.2} />}
      <ellipse cx={47} cy={21} rx={2.2} ry={3} fill={pen.ink} transform="rotate(-20 47 21)" />
      {mouth === 'grin' ? (
        <Ink d="M34,30 Q44,40 52,29 Q44,33 34,30Z" fill="#5b2236" sw={2.8} offset={false} />
      ) : (
        <Line pts={[[34, 31], [42, 33], [50, 29]]} sw={3} />
      )}
      {glow ? (
        <g>
          {!pen.redpen && <ellipse cx={10} cy={6} rx={13} ry={9} fill="#fff04d" opacity={0.45} />}
          <Ink d="M1,7 Q9,-2 19,5 Q10,11 1,7Z" fill="#fff04d" sw={2.8} offset={false} />
          <circle cx={12} cy={5} r={1.8} fill="#fff" />
          <Line pts={[[-2, -1], [10, -2], [22, 2]]} sw={3.6} jitter={0} />
        </g>
      ) : (
        <Eye x={10} y={6} r={8.5} kind="angry" look={[0.6, 0.1]} brow={-3} />
      )}
      <Blush x={22} y={22} r={4} />
    </g>
  );
}

/** The Mane Event's twister: a hair tornado, open at the top, its tail screwing down into the forelock. */
function Tornado() {
  const bands: [number, number, number][] = [[42, 78, 172], [54, 93, 164], [65, 120, 156], [76, 136, 152]];
  return (
    <g>
      <Ink d="M66,30 Q84,56 118,64 Q138,72 150,90 Q150,72 156,62 Q172,50 182,30 Q124,40 66,30Z" fill={PO.mane} sw={4} sketch />
      {/* lighter swirl down its face */}
      <Patch d="M96,40 Q104,54 128,62 Q140,70 148,84 Q140,64 132,56 Q112,46 112,38Z" fill="#8a6248" opacity={0.75} />
      {/* the open top, swirling */}
      <Ink d={blob(124, 30, 58, 7, { seed: 2226, wob: 0.03, n: 11 })} fill="#3e2a1e" sw={3.6} />
      <Line pts={[[84, 30], [110, 34], [150, 32], [166, 28]]} sw={2} color={PO.wind} jitter={0.3} opacity={0.8} />
      {/* spin bands wrapping round it, whoosh flicks off the sides */}
      {bands.map(([y, l, r], i) => (
        <g key={i}>
          <Line pts={[[l - 3, y - 1], [(l + r) / 2, y + 4 - i * 0.5], [r + 3, y - 2]]} sw={3} color={PO.wind} jitter={0.3} />
          <Line pts={[[l - 4, y + 1], [l - 12, y + 5]]} sw={2.4} jitter={0.3} />
          <Line pts={[[r + 4, y - 3], [r + 12, y - 8]]} sw={2.4} jitter={0.3} />
        </g>
      ))}
    </g>
  );
}

const pony2: Recipe = ({ bare }) => (
  <>
    {!bare && <Ground x={100} y={190} w={160} />}
    {/* THE mane event: a tornado spinning straight up off its head */}
    <Tornado />
    <g transform="translate(94 188) scale(0.88) translate(-100 -186)">
    {/* swept tail, whipping in the gale */}
    <Shape pts={[[44, 104], [24, 92], [6, 96], [18, 106], [2, 116], [22, 118], [8, 132], [30, 126], [24, 142], [46, 120]]} fill={PO.mane} sw={3.6} tension={0.7} />
    <Line pts={[[38, 106], [22, 104], [12, 108]]} sw={2} color={PO.wind} jitter={0.3} />
    {/* far legs */}
    <Limb pts={[[54, 140], [46, 160], [50, 174], [48, 182]]} ws={[24, 14, 11, 11]} fill={PO.coatDeep} />
    <Limb pts={[[128, 142], [132, 162], [130, 176], [130, 182]]} ws={[22, 14, 11, 11]} fill={PO.coatDeep} />
    {/* powerful body: big rump, tucked waist, deep proud chest */}
    <Shape pts={[[120, 92], [92, 100], [62, 94], [38, 98], [26, 116], [30, 138], [48, 152], [76, 150], [104, 156], [132, 154], [152, 136], [156, 112], [144, 94]]} fill={PO.coat} sw={4.4} tension={0.85} sketch />
    <Patch d="M62,148 Q90,158 130,152 Q110,146 92,148 Q76,148 62,148Z" fill={PO.belly} />
    <Patch d="M136,148 Q154,132 152,108 Q158,130 144,150Z" fill={PO.belly} opacity={0.8} />
    {/* muscle lines: shoulder, chest, hip */}
    <Line pts={[[128, 104], [122, 122], [128, 140]]} sw={2.2} jitter={0.3} opacity={0.5} />
    <Line pts={[[44, 108], [58, 116], [62, 132]]} sw={2.2} jitter={0.3} opacity={0.5} />
    <Scribble x={74} y={110} w={26} h={8} color="#6b4530" opacity={0.45} />
    {/* near hind: stifle forward, hock back, planted */}
    <Limb pts={[[52, 124], [66, 146], [52, 162], [56, 176], [56, 184]]} ws={[34, 22, 14, 12, 12]} fill={PO.coatDark} />
    {/* near fore: pawing the air, knee up */}
    <Limb pts={[[140, 128], [158, 144], [174, 138], [180, 154], [176, 162]]} ws={[28, 18, 14, 11, 11]} fill={PO.coatDark} />
    {/* arched, crested neck */}
    <Ink d="M112,104 Q116,76 136,62 Q152,52 164,62 Q162,84 156,98 Q152,114 150,130 Q132,128 112,104Z" fill={PO.coat} sw={4.2} />
    <Line pts={[[146, 74], [144, 92], [148, 108]]} sw={2} jitter={0.3} opacity={0.45} />
    {/* shaggy mane down the crest, every lock sucked up into the twister */}
    <Shape pts={[[152, 58], [134, 58], [118, 70], [106, 84], [114, 86], [104, 100], [116, 98], [112, 108], [124, 96], [126, 80], [140, 66]]} fill={PO.mane} sw={3.4} tension={0.7} />
    <Line pts={[[116, 82], [126, 70], [140, 62]]} sw={2} color={PO.wind} jitter={0.3} />
    {/* the head, held high and set hard into the wind */}
    <HorseHead x={158} y={62} s={0.92} rot={32} coat={PO.coat} ear={PO.coatDark} />
    {/* the forelock: the twister's tail, still over one eye */}
    <Shape pts={[[146, 64], [152, 54], [158, 50], [164, 62], [168, 76], [160, 68], [156, 74]]} fill={PO.mane} sw={3} tension={0.7} />
    </g>
    {/* things caught in the funnel */}
    <Hat x={60} y={40} s={0.9} rot={-24} />
    <Dad x={186} y={48} s={0.95} rot={50} />
    <MapSheet x={104} y={64} s={0.8} rot={-18} />
    <Hat x={156} y={34} s={0.6} rot={20} fill="#4a7dbf" />
    <Line pts={[[56, 52], [70, 62], [92, 68]]} sw={2.4} jitter={0.3} />
    <Line pts={[[196, 58], [184, 70], [166, 74]]} sw={2.4} jitter={0.3} />
    {/* the gale */}
    <Line pts={[[198, 138], [186, 137]]} sw={2.4} />
    <Line pts={[[196, 120], [188, 120]]} sw={2.4} />
    {!bare && (
      <>
        <Leaf x={16} y={64} s={0.8} rot={-160} fill={PO.wind} />
        <Leaf x={188} y={84} s={0.6} rot={30} />
      </>
    )}
  </>
);

// ───────────────────────────── 223 STORM STALLION (stage 3)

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

const S3 = { coat: '#8f6552', coatDark: '#74503f', coatDeep: '#5f4236', dapple: '#c9d2e6', mane: '#4f4a66', cloudTop: '#b9c3dc' };

/** A cloud-grey dapple ring on the coat. */
function Dapple({ x, y, r }: { x: number; y: number; r: number }) {
  const pen = usePen();
  return <circle cx={x} cy={y} r={r} fill={pen.fill(S3.dapple)} opacity={pen.redpen ? 0.3 : 0.55} />;
}

/** A merged storm cloud: one billowing silhouette from a cluster of puffs, lit along the tops. */
function Thunderhead({ puffs, fill = S3.mane, lit = S3.cloudTop }: { puffs: [number, number, number][]; fill?: string; lit?: string }) {
  const pen = usePen();
  return (
    <g>
      {puffs.map(([x, y, r], i) => (
        <Ink key={i} d={blob(x, y, r * 1.12, r, { seed: 4100 + i, wob: 0.06 })} fill={fill} sw={7} offset={false} />
      ))}
      {puffs.map(([x, y, r], i) => (
        <path key={`f${i}`} d={blob(x, y, r * 1.12, r, { seed: 4100 + i, wob: 0.06 })} fill={pen.fill(fill)} />
      ))}
      {puffs.map(([x, y, r], i) => (
        <Patch key={`l${i}`} d={blob(x - r * 0.2, y - r * 0.45, r * 0.6, r * 0.32, { seed: 4200 + i })} fill={lit} opacity={0.6} />
      ))}
      {puffs.map(([x, y, r], i) => (
        <Line key={`c${i}`} pts={[[x - r * 0.6, y + r * 0.35], [x, y + r * 0.55], [x + r * 0.6, y + r * 0.3]]} sw={1.8} jitter={0} opacity={0.35} />
      ))}
    </g>
  );
}

const pony3: Recipe = ({ bare }) => (
  <>
    {/* its own hurricane, carrying it along */}
    <Hurricane cx={100} cy={170} rx={88} ry={20} />
    <Bolt x={40} y={196} s={0.8} rot={20} />
    <Bolt x={156} y={196} s={0.7} rot={-16} />
    {/* tail: a trailing thunderstorm with a bolt in it */}
    <Thunderhead puffs={[[34, 86, 11], [20, 78, 13], [10, 92, 10], [16, 62, 10]]} />
    <Poly pts={[[20, 92], [8, 112], [16, 112], [6, 132], [26, 106], [18, 106], [28, 92]]} fill="#fff04d" sw={3} />
    {[[4, 98], [12, 140], [30, 118]].map(([x, y], i) => (
      <Line key={i} pts={[[x, y], [x - 3, y + 9]]} sw={2.2} color="#8fd3ff" jitter={0} />
    ))}
    {/* far legs: one tucked under, one reaching back */}
    <Limb pts={[[138, 110], [160, 124], [152, 140], [160, 148]]} ws={[22, 14, 10, 10]} fill={S3.coatDeep} feather={PO.cloud} spark />
    <Limb pts={[[62, 116], [74, 136], [62, 148], [66, 156]]} ws={[24, 15, 10, 10]} fill={S3.coatDeep} feather={PO.cloud} spark />
    {/* the body: a heavy, muscled charger mid-leap, rising to the right */}
    <Shape pts={[[134, 72], [104, 82], [70, 80], [44, 82], [26, 96], [26, 116], [40, 130], [66, 132], [96, 128], [124, 124], [150, 116], [166, 96], [164, 78], [150, 68]]} fill={S3.coat} sw={4.6} tension={0.85} sketch />
    <Patch d="M60,130 Q92,134 126,122 Q146,116 158,104 Q148,124 124,128 Q92,136 60,130Z" fill={PO.belly} opacity={0.9} />
    {/* cloud-grey dapples */}
    {[[44, 100, 6], [56, 92, 4.5], [36, 112, 4], [60, 110, 5], [76, 98, 4], [140, 96, 5.5], [150, 84, 4], [132, 110, 4], [96, 104, 3.5]].map(([x, y, r], i) => (
      <Dapple key={i} x={x} y={y} r={r} />
    ))}
    {/* lightning flash down its flank */}
    <Poly pts={[[96, 86], [86, 102], [94, 102], [84, 120], [104, 98], [96, 98], [104, 86]]} fill="#fff04d" sw={2.4} />
    {/* muscle lines */}
    <Line pts={[[142, 76], [132, 96], [138, 116]]} sw={2.2} jitter={0.3} opacity={0.5} />
    <Line pts={[[40, 92], [56, 104], [58, 120]]} sw={2.2} jitter={0.3} opacity={0.5} />
    {/* near hind: driving back hard */}
    <Limb pts={[[48, 106], [36, 128], [20, 136], [10, 142]]} ws={[36, 20, 12, 11]} fill={S3.coatDark} feather={PO.cloud} spark />
    {/* near fore: reaching for the next mile */}
    <Limb pts={[[150, 102], [176, 112], [174, 132], [184, 140]]} ws={[28, 17, 11, 10]} fill={S3.coatDark} feather={PO.cloud} spark />
    {/* thick, arched neck thrust forward */}
    <Ink d="M126,82 Q130,58 148,44 Q162,34 176,42 Q174,60 168,76 Q162,92 162,108 Q140,100 126,82Z" fill={S3.coat} sw={4.4} />
    <Dapple x={150} y={64} r={4} />
    <Dapple x={160} y={80} r={3.5} />
    <Line pts={[[160, 54], [156, 72], [160, 92]]} sw={2} jitter={0.3} opacity={0.45} />
    {/* THE mane: no longer hair, just weather */}
    <Thunderhead puffs={[[150, 38, 11], [134, 40, 14], [116, 50, 15], [98, 54, 13], [80, 62, 11], [122, 32, 10], [104, 40, 9]]} />
    <Poly pts={[[92, 64], [82, 82], [90, 82], [80, 102], [102, 76], [94, 76], [102, 64]]} fill="#fff04d" sw={2.8} />
    <Poly pts={[[110, 30], [100, 20], [108, 20], [100, 8 + 8], [120, 28], [112, 28]]} fill="#fff04d" sw={2.6} />
    {/* the head: blazing, eyes lit up */}
    <HorseHead x={160} y={44} s={1.02} rot={30} coat={S3.coat} ear={S3.coatDark} blaze glow mouth="grin" />
    {/* forelock: a little thundercloud over one brow */}
    <Thunderhead puffs={[[156, 40, 7], [166, 36, 6]]} />
    {/* speed */}
    {[[198, 96], [196, 146], [120, 146]].map(([x, y], i) => (
      <Line key={i} pts={[[x, y], [x - 14, y + 1]]} sw={2.6} jitter={0.4} />
    ))}
    {!bare && (
      <>
        <Sparkle x={190} y={20} s={0.45} />
        <Drop x={80} y={24} s={0.5} />
        <Drop x={30} y={40} s={0.45} />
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
      <Mon id="pony3" x={12} y={26} s={0.9} />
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
