// Set 2 Cornwall evolution art: the Adder and Dolphin lines.
//   adder   Hissy Fit      → adder2 Hiss Terical (rears off its sunning rock and bites the cloud that blocked the sun)
//                          → adder3 Storm Adder  (thunder serpent; its zigzag is a live lightning bolt, storm-cloud mane)
//   dolphin Wave Show-Off  → dolphin2 Wave Hogger (surfs a stolen board on a curling wave, taking a bow)
//                          → dolphin3 Tsunami Star (star-fluked showpiece with a water cape, flipper to ear for more applause)
import type { ReactNode } from 'react';
import type { Recipe } from './monsters';
import type { Scene } from './scenekit';
import { Blob, Blush, Bolt, Drop, Eye, Ground, Ink, Line, Poly, Shape, Sparkle, Ticks, usePen } from './parts';
import { Cloud, Mon, Rain, Ripples, Sky, Tone, Water } from './scenekit';

type P = [number, number];
const f1 = (n: number) => Math.round(n * 10) / 10;

/** A flat, un-outlined patch of colour (markings inside a shape). */
function Patch({ d, fill, opacity }: { d: string; fill: string; opacity?: number }) {
  const pen = usePen();
  return <path d={d} fill={pen.fill(fill)} opacity={opacity} />;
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

// ───────────────────────────── snake tube maths

/** Sample a Catmull-Rom spline through the points. */
function spline(pts: P[], steps = 10): P[] {
  const n = pts.length;
  const get = (i: number) => pts[Math.max(0, Math.min(n - 1, i))];
  const out: P[] = [];
  for (let i = 0; i < n - 1; i++) {
    const p0 = get(i - 1), p1 = get(i), p2 = get(i + 1), p3 = get(i + 2);
    for (let k = 0; k < steps; k++) {
      const t = k / steps, t2 = t * t, t3 = t2 * t;
      const c = (a: number, b: number, cc: number, d: number) => 0.5 * (2 * b + (-a + cc) * t + (2 * a - 5 * b + 4 * cc - d) * t2 + (-a + 3 * b - 3 * cc + d) * t3);
      out.push([c(p0[0], p1[0], p2[0], p3[0]), c(p0[1], p1[1], p2[1], p3[1])]);
    }
  }
  out.push(pts[n - 1]);
  return out;
}

interface Tube {
  c: P[];
  nrm: P[];
  hw: number[];
  len: number[];
  total: number;
}

/** A tapering tube along a spline: centreline, normals, half-widths and arc length. */
function tube(pts: P[], width: (t: number) => number): Tube {
  const c = spline(pts, 12);
  const len: number[] = [0];
  for (let i = 1; i < c.length; i++) len.push(len[i - 1] + Math.hypot(c[i][0] - c[i - 1][0], c[i][1] - c[i - 1][1]));
  const total = len[len.length - 1];
  const nrm: P[] = c.map((_, i) => {
    const a = c[Math.max(0, i - 1)], b = c[Math.min(c.length - 1, i + 1)];
    const dx = b[0] - a[0], dy = b[1] - a[1];
    const l = Math.hypot(dx, dy) || 1;
    return [-dy / l, dx / l];
  });
  const hw = len.map((l) => width(l / total) / 2);
  return { c, nrm, hw, len, total };
}

const tubeOutline = (t: Tube) => {
  const L = t.c.map(([x, y], i) => [x + t.nrm[i][0] * t.hw[i], y + t.nrm[i][1] * t.hw[i]] as P);
  const R = t.c.map(([x, y], i) => [x - t.nrm[i][0] * t.hw[i], y - t.nrm[i][1] * t.hw[i]] as P).reverse();
  return 'M' + [...L, ...R].map((p) => p.map(f1).join(',')).join(' L') + 'Z';
};

/** Points of a zigzag running down the tube between t0 and t1, `amp` as a share of the half-width. */
function zig(t: Tube, t0: number, t1: number, period: number, amp: number, side = 0): P[] {
  const out: P[] = [];
  let k = 0;
  for (let s = t0 * t.total; s <= t1 * t.total; s += period / 2, k++) {
    let i = 0;
    while (i < t.len.length - 1 && t.len[i] < s) i++;
    const a = (k % 2 ? 1 : -1) * amp + side;
    out.push([t.c[i][0] + t.nrm[i][0] * t.hw[i] * a, t.c[i][1] + t.nrm[i][1] * t.hw[i] * a]);
  }
  return out;
}

/** A zigzag band as a filled polygon (the adder's diamonds, or a lightning stripe). */
function zigBand(t: Tube, t0: number, t1: number, period: number, amp: number, thick: number): string {
  const a = zig(t, t0, t1, period, amp, thick / 2);
  const b = zig(t, t0, t1, period, amp, -thick / 2).reverse();
  return 'M' + [...a, ...b].map((p) => p.map(f1).join(',')).join(' L') + 'Z';
}

/** Short belly-scale ticks across the tube. */
function Scales({ t, t0, t1, n, side = -0.7 }: { t: Tube; t0: number; t1: number; n: number; side?: number }) {
  const out: ReactNode[] = [];
  for (let k = 0; k < n; k++) {
    const s = (t0 + ((t1 - t0) * (k + 0.5)) / n) * t.total;
    let i = 0;
    while (i < t.len.length - 1 && t.len[i] < s) i++;
    const [x, y] = t.c[i], [nx, ny] = t.nrm[i], h = t.hw[i];
    out.push(<Line key={k} pts={[[x + nx * h * side, y + ny * h * side], [x + nx * h * (side - 0.25), y + ny * h * (side - 0.25)]]} sw={1.8} jitter={0} opacity={0.5} />);
  }
  return <>{out}</>;
}

// ───────────────────────────── 212 HISS TERICAL

const AD = { body: '#d8c79a', belly: '#e9dcb4', dark: '#3b3848', shade: '#c4b080', tongue: '#ff4f6d', mouth: '#5b2236', zap: '#fff04d', rock: '#bdb6a8', rock2: '#a9a294' };

/** The adder's spade head, mouth open wide. `s` scales it about its own centre. */
function AdderHead({ x, y, s = 1, rot = 0, fill = AD.body, glow }: { x: number; y: number; s?: number; rot?: number; fill?: string; glow?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      {/* lower jaw, dropped open */}
      <Shape pts={[[-24, 8], [0, 34], [24, 8], [14, 14], [0, 20], [-14, 14]]} fill={fill} sw={4} />
      <Shape pts={[[-20, 8], [0, 28], [20, 8], [0, 14]]} fill={AD.mouth} sw={2.6} />
      {/* forked tongue */}
      {glow ? (
        <Crackle pts={[[0, 20], [-2, 30], [3, 36], [-1, 44]]} sw={2.4} />
      ) : (
        <>
          <Line pts={[[0, 20], [0, 36]]} sw={3} color={AD.tongue} jitter={0} />
          <Line pts={[[0, 36], [-5, 44]]} sw={2.6} color={AD.tongue} jitter={0} />
          <Line pts={[[0, 36], [5, 44]]} sw={2.6} color={AD.tongue} jitter={0} />
        </>
      )}
      {/* swept-back brow horns (stage 2 on) */}
      <Poly pts={[[-28, -8], [-44, -30], [-36, -10], [-46, -14], [-26, 2]]} fill={glow ? AD.zap : AD.shade} sw={3.2} />
      <Poly pts={[[28, -8], [44, -30], [36, -10], [46, -14], [26, 2]]} fill={glow ? AD.zap : AD.shade} sw={3.2} />
      {/* spade-shaped upper head */}
      <Shape pts={[[-32, 4], [-26, -14], [-10, -24], [10, -24], [26, -14], [32, 4], [18, 12], [0, 14], [-18, 12]]} fill={fill} sw={4.4} sketch />
      {/* fangs */}
      <Poly pts={[[-12, 11], [-6, 11], [-9, 24]]} fill="#fffaf0" sw={2.4} />
      <Poly pts={[[6, 11], [12, 11], [9, 24]]} fill="#fffaf0" sw={2.4} />
      {/* the dark V on its crown */}
      <Poly pts={[[-14, -20], [0, -10], [14, -20], [8, -8], [0, -2], [-8, -8]]} fill={glow ? AD.zap : AD.dark} sw={2.6} />
      <Eye x={-17} y={-2} r={8.5} kind="angry" look={[0.3, 0.3]} brow={-4} />
      <Eye x={17} y={-2} r={8.5} kind="angry" look={[-0.3, 0.3]} brow={4} />
      <circle cx={-5} cy={8} r={1.6} fill="#1d1a2b" />
      <circle cx={5} cy={8} r={1.6} fill="#1d1a2b" />
    </g>
  );
}

/** Points round an ellipse, starting at `a0` degrees, going `sweep` degrees. */
function ring(cx: number, cy: number, rx: number, ry: number, a0: number, sweep: number, n = 12): P[] {
  return Array.from({ length: n + 1 }, (_, i) => {
    const a = ((a0 + (sweep * i) / n) * Math.PI) / 180;
    return [cx + Math.cos(a) * rx, cy + Math.sin(a) * ry] as P;
  });
}

/** One coil of the adder: a ring of body with its zigzag. */
function Coil({ pts, w, period = 15 }: { pts: P[]; w: (u: number) => number; period?: number }) {
  const t = tube(pts, w);
  return (
    <g>
      <Ink d={tubeOutline(t)} fill={AD.body} sw={4.2} sketch />
      <Ink d={zigBand(t, 0.02, 0.98, period, 0.42, 0.34)} fill={AD.dark} sw={1.6} offset={false} />
    </g>
  );
}

const adder2: Recipe = ({ bare }) => (
  <>
    {/* the sun, and the cloud that dared to block it (it's had a bite taken out of it) */}
    {!bare && (
      <>
        <Blob cx={182} cy={26} rx={16} ry={16} fill="#fff06b" sw={3.4} />
        <Ink d="M162,66 C150,66 150,52 160,50 Q156,58 164,58 Q170,50 166,42 Q174,46 176,38 C182,28 200,30 200,42 C212,42 212,64 200,66 Z" fill="#e8ecf4" sw={3.2} />
        <Line pts={[[180, 56], [194, 56]]} sw={1.6} jitter={0} opacity={0.5} />
        <Drop x={156} y={84} s={0.4} rot={-20} fill="#e8ecf4" />
        <Drop x={170} y={80} s={0.35} rot={10} fill="#e8ecf4" />
      </>
    )}
    {/* the sunning rock it was rudely disturbed on */}
    {!bare && (
      <>
        <Ink d="M8,192 Q4,168 30,164 Q70,158 120,160 Q176,158 192,176 Q198,194 184,198 L16,198 Q6,198 8,192Z" fill={AD.rock} sw={3.6} />
        <Line pts={[[18, 184], [32, 180]]} sw={2} jitter={0.4} opacity={0.5} />
      </>
    )}
    {/* wound tight as a spring: a big bottom coil, a smaller one stacked on it */}
    <Coil pts={ring(100, 172, 74, 14, -80, 340, 16)} w={() => 24} />
    {/* tail flicking out the front, sparking */}
    <Coil pts={[[52, 182], [36, 188], [20, 182], [14, 170]]} w={(u) => 22 - u * 16} period={12} />
    <Poly pts={[[16, 172], [4, 160], [14, 160], [6, 146], [24, 164], [16, 164]]} fill={AD.zap} sw={2.8} />
    <Coil pts={ring(104, 150, 54, 12, -78, 336, 14)} w={() => 24} />
    {/* the neck, shooting up out of the coil */}
    <Coil pts={[[104, 140], [110, 124], [108, 106], [106, 92]]} w={(u) => 24 + u * 10} period={13} />
    <Scales t={tube([[104, 140], [110, 124], [108, 106], [106, 92]], (u) => 24 + u * 10)} t0={0.1} t1={0.9} n={4} side={-0.55} />
    {/* the strike: head thrust straight at you, jaws at full stretch */}
    <Line pts={[[30, 58], [14, 54]]} sw={3} jitter={0.3} />
    <Line pts={[[32, 70], [12, 72]]} sw={3} jitter={0.3} />
    <Line pts={[[176, 74], [194, 76]]} sw={3} jitter={0.3} />
    <AdderHead x={104} y={64} s={1.55} rot={-5} />
    <Crackle pts={[[24, 100], [34, 92], [28, 86], [40, 76]]} />
    <Crackle pts={[[170, 112], [182, 104], [176, 98], [188, 90]]} sw={2.6} />
    {!bare && <Bolt x={20} y={36} s={1} rot={-16} />}
    {!bare && <Bolt x={186} y={140} s={0.7} rot={14} />}
  </>
);

// ───────────────────────────── 213 STORM ADDER

const ST = { cloud: '#5d6380', cloud2: '#7a809c', body: '#d8c79a', zap: '#fff04d', zap2: '#ffe14d' };

/** A big storm cloud puff. */
function Puff({ x, y, r, fill = ST.cloud }: { x: number; y: number; r: number; fill?: string }) {
  return <Blob cx={x} cy={y} rx={r} ry={r * 0.86} fill={fill} sw={3.6} wob={0.08} />;
}

const ADDER3_BODY: P[] = [[184, 120], [182, 152], [156, 178], [100, 188], [44, 180], [16, 150], [22, 116], [52, 100], [96, 108], [130, 120], [154, 110], [150, 84], [124, 72], [104, 60]];

const adder3: Recipe = ({ bare }) => {
  const t = tube(ADDER3_BODY, (u) => 6 + Math.min(1, u * 3) * 30 - Math.max(0, u - 0.8) * 22);
  return (
    <>
      {!bare && <Ground x={100} y={194} w={170} />}
      {/* the storm-cloud mane boiling off its head */}
      {[[60, 48, 22], [52, 82, 18], [82, 24, 22], [120, 20, 20], [150, 36, 20], [164, 62, 16]].map(([x, y, r], i) => (
        <Puff key={i} x={x} y={y} r={r} fill={i % 2 ? ST.cloud : ST.cloud2} />
      ))}
      {/* lightning horns crackling out of the cloud */}
      <Poly pts={[[64, 38], [30, 14], [44, 30], [22, 30], [58, 52]]} fill={ST.zap} sw={3.4} />
      <Poly pts={[[148, 34], [184, 16], [168, 32], [190, 34], [152, 50]]} fill={ST.zap} sw={3.4} />
      <Poly pts={[[104, 24], [96, 2 + 14], [110, 12 + 4], [112, 16], [120, 24]]} fill={ST.zap} sw={2.8} />
      {/* rain sheeting off the mane */}
      {!bare &&
        [[40, 100], [30, 76], [176, 86], [186, 64]].map(([x, y], i) => <Line key={i} pts={[[x, y], [x - 4, y + 12]]} sw={2.4} color="#8fd3ff" jitter={0} />)}
      {/* the great coiled body */}
      <Ink d={tubeOutline(t)} fill={ST.body} sw={4.6} sketch />
      <Scales t={t} t0={0.1} t1={0.86} n={16} side={-0.6} />
      {/* its zigzag is a real lightning bolt */}
      <Ink d={zigBand(t, 0.05, 0.84, 22, 0.5, 0.42)} fill={ST.zap} sw={2.6} offset={false} />
      <Line pts={zig(t, 0.05, 0.84, 22, 0.5, 0)} sw={1.6} smoothIt={false} jitter={0} opacity={0.5} />
      {/* tail ends in a bolt */}
      <g transform="translate(184 112) rotate(-10)">
        <Poly pts={[[-6, 8], [-14, -14], [-4, -12], [-10, -34], [12, -6], [2, -8], [8, 8]]} fill={ST.zap} sw={3.4} />
      </g>
      {/* arcs jumping off the coils */}
      <Crackle pts={[[10, 134], [2, 128], [8, 120], [0, 112]]} sw={2.6} />
      <Crackle pts={[[98, 196], [104, 186], [96, 182]]} sw={2.4} />
      <Crackle pts={[[196, 158], [188, 168], [196, 172], [188, 182]]} sw={2.6} />
      {/* the head, glaring down, jaws wide */}
      <AdderHead x={100} y={60} s={1.45} rot={-4} glow />
      {/* glowing eyes over the top */}
      <circle cx={75} cy={58} r={3} fill={ST.zap} opacity={0.9} />
      <circle cx={124} cy={56} r={3} fill={ST.zap} opacity={0.9} />
      {!bare && <Sparkle x={186} y={184} s={0.6} />}
      {!bare && <Sparkle x={14} y={186} s={0.5} />}
    </>
  );
};

// ───────────────────────────── 218 WAVE HOGGER

const DL = { body: '#8f9bb6', dark: '#7d8aa6', belly: '#fff8ec', gold: '#ffd66b', sea: '#8fd3ff', sea2: '#6fc3e8', foam: '#e9f8ff', board: '#ff9f5a', stripe: '#fff3b0' };

/** A curl of whitewater foam. */
function Foam({ x, y, s = 1, rot = 0 }: { x: number; y: number; s?: number; rot?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <Shape pts={[[-14, 4], [-12, -6], [-2, -10], [8, -8], [12, 0], [6, 2], [4, -3], [-2, -2], [-4, 4]]} fill={DL.foam} sw={2.8} />
    </g>
  );
}

const dolphin2: Recipe = ({ bare }) => (
  <>
    {/* the wave it has stolen, rearing up behind with a foaming lip */}
    {!bare && (
      <>
        <Ink d="M-6,206 L-6,150 Q60,152 110,134 Q158,112 168,58 Q172,30 192,22 L206,20 L206,206 Z" fill={DL.sea} sw={3.8} sketch />
        <Patch d="M110,134 Q158,112 168,58 Q172,30 192,22 L206,20 L206,40 Q186,40 182,66 Q172,120 118,144Z" fill={DL.sea2} opacity={0.7} />
        <Shape pts={[[160, 62], [162, 38], [176, 22], [196, 16], [206, 22], [196, 30], [184, 30], [176, 40], [170, 34], [166, 50]]} fill={DL.foam} sw={3.2} />
        <Foam x={150} y={58} s={0.9} rot={-60} />
        <Line pts={[[186, 90], [180, 120]]} sw={2.2} color="#fff" jitter={0} />
        <Line pts={[[30, 162], [48, 160]]} sw={2.2} color="#fff" jitter={0} />
        <Ripples pts={[[150, 178], [20, 186], [176, 192]]} />
      </>
    )}
    {/* the stolen surfboard (the leash is still attached, the surfer is not) */}
    <g transform="rotate(-8 100 174)">
      <Shape pts={[[24, 174], [60, 164], [150, 164], [182, 170], [150, 182], [60, 184]]} fill={DL.board} sw={4} tension={0.7} />
      <Line pts={[[30, 174], [176, 172]]} sw={3} color={DL.stripe} jitter={0.4} />
      <Line pts={[[24, 176], [10, 186], [2, 180]]} sw={2.2} jitter={0.5} />
    </g>
    {/* spray off the board */}
    {!bare && <Drop x={18} y={150} s={0.6} rot={-40} />}
    {!bare && <Drop x={190} y={150} s={0.5} rot={40} />}
    {/* tail flukes, planted on the board */}
    <Shape pts={[[102, 160], [76, 170], [70, 162], [98, 150], [124, 156], [134, 166], [126, 172]]} fill={DL.dark} sw={3.8} tension={0.6} />
    {/* the far flipper flung out for a flourish */}
    <Shape pts={[[120, 112], [164, 96], [186, 102], [170, 112], [128, 126]]} fill={DL.dark} sw={3.8} tension={0.6} />
    {/* tall swept-back dorsal fin */}
    <Shape pts={[[122, 62], [164, 36], [148, 66], [130, 96]]} fill={DL.dark} sw={4} tension={0.5} />
    {/* upright body, bowing at the waist */}
    <Shape pts={[[106, 158], [120, 132], [128, 100], [126, 70], [114, 44], [94, 30], [72, 32], [56, 42], [28, 52], [26, 60], [56, 64], [72, 68], [84, 94], [92, 126], [98, 152]]} fill={DL.body} sw={4.4} sketch />
    {/* pale belly and the yellow hourglass */}
    <Patch d="M74,70 Q86,92 92,124 Q96,146 102,154 Q96,124 96,100 Q94,80 74,70Z" fill={DL.belly} />
    <Patch d="M56,58 L30,58 Q54,64 72,68 Q62,60 56,58Z" fill={DL.belly} />
    <Patch d="M100,112 C104,96 112,84 124,78 C120,90 118,100 118,112 C112,112 106,114 100,112Z" fill={DL.gold} />
    <Line pts={[[100, 114], [110, 96], [122, 82]]} sw={1.8} jitter={0.3} opacity={0.5} />
    {/* sunglasses pushed up on the melon */}
    <g transform="rotate(-14 90 34)">
      <Ink d="M68,30 Q76,24 86,30 Q84,38 76,38 Q68,36 68,30Z" fill="#3b3848" sw={2.6} />
      <Ink d="M92,30 Q100,24 110,30 Q108,38 100,38 Q92,36 92,30Z" fill="#3b3848" sw={2.6} />
      <Line pts={[[86, 30], [92, 30]]} sw={2.4} jitter={0} />
      <Line pts={[[72, 30], [76, 28]]} sw={1.6} color="#fff" jitter={0} />
    </g>
    {/* near flipper across the chest: the bow */}
    <Shape pts={[[98, 92], [74, 106], [64, 118], [80, 116], [104, 104]]} fill={DL.dark} sw={3.8} tension={0.6} />
    {/* smug face, eyes closed, soaking it up */}
    <Eye x={82} y={50} r={8} kind="happy" />
    <Line pts={[[26, 58], [46, 62], [64, 58]]} sw={3} jitter={0.4} />
    <Blush x={74} y={62} r={5} />
    {/* blowhole fountain */}
    <Line pts={[[110, 40], [116, 24], [126, 14]]} sw={3} />
    <Line pts={[[110, 40], [104, 26], [96, 18]]} sw={3} />
    <Drop x={128} y={14} s={0.5} rot={30} />
    <Drop x={94} y={16} s={0.5} rot={-30} />
    <Sparkle x={34} y={30} s={0.8} />
    <Sparkle x={182} y={130} s={0.6} />
    <Ticks x={84} y={50} r={26} n={3} from={-170} to={-110} len={7} />
  </>
);

// ───────────────────────────── 219 TSUNAMI STAR

/** A five-pointed star. */
function Star({ x, y, r, fill = DL.gold, sw = 3, rot = 0 }: { x: number; y: number; r: number; fill?: string; sw?: number; rot?: number }) {
  const pts: P[] = [];
  for (let i = 0; i < 10; i++) {
    const a = ((i * 36 - 90 + rot) * Math.PI) / 180;
    const rr = i % 2 ? r * 0.45 : r;
    pts.push([x + Math.cos(a) * rr, y + Math.sin(a) * rr]);
  }
  return <Poly pts={pts} fill={fill} sw={sw} />;
}

/** A thrown rose. */
function Rose({ x, y, rot = 0 }: { x: number; y: number; rot?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot})`}>
      <Line pts={[[0, 4], [0, 18]]} sw={2.4} color="#5fae6a" jitter={0} />
      <Blob cx={0} cy={0} rx={5} ry={5} fill="#ff6b8a" sw={2.4} />
      <Line pts={[[-2, -1], [1, 1], [2, -2]]} sw={1.4} jitter={0} />
    </g>
  );
}

const dolphin3: Recipe = ({ bare }) => (
  <>
    {/* spotlights */}
    {!bare && (
      <>
        <Tone d="M70,-10 L20,200 L110,200Z" fill="#fff6c8" opacity={0.45} />
        <Tone d="M210,-10 L120,200 L200,200Z" fill="#fff6c8" opacity={0.35} />
      </>
    )}
    {/* the crest of the wave the size of a cathedral, curling under it (the scene draws the whole wave) */}
    {!bare && (
      <>
        <Ink d="M-6,206 L-6,146 Q30,128 70,136 Q110,144 140,166 Q164,180 184,166 Q196,158 206,160 L206,206 Z" fill={DL.sea} sw={3.8} sketch />
        <Patch d="M-6,176 Q40,160 80,168 Q110,176 140,190 Q170,200 206,186 L206,206 L-6,206Z" fill={DL.sea2} opacity={0.6} />
        <Foam x={20} y={138} s={1.3} rot={-14} />
        <Foam x={92} y={146} s={1.1} rot={20} />
        <Foam x={186} y={164} s={1.1} rot={-10} />
      </>
    )}
    {/* the water cape: a frothing wave-mane streaming off its back */}
    <Shape pts={[[134, 46], [104, 50], [74, 66], [44, 66], [10, 56], [26, 74], [2, 84], [34, 90], [8, 106], [46, 104], [30, 120], [70, 108], [100, 86], [124, 70]]} fill="#5fb6e6" sw={4} />
    <Line pts={[[112, 58], [80, 74], [30, 72]]} sw={2.6} color="#e9f8ff" jitter={0.4} />
    <Line pts={[[110, 70], [76, 90], [28, 96]]} sw={2.6} color="#e9f8ff" jitter={0.4} />
    <Sparkle x={52} y={86} s={0.45} fill="#fff" />
    {/* star-shaped tail flukes */}
    <Star x={40} y={168} r={26} fill={DL.dark} sw={4.2} rot={-20} />
    <Star x={40} y={168} r={11} fill={DL.gold} sw={2.4} rot={-20} />
    {/* the big dorsal fin, with a star punched through it */}
    <Shape pts={[[94, 86], [100, 34], [136, 70]]} fill={DL.dark} sw={4.2} tension={0.5} />
    <Star x={106} y={66} r={7.5} fill={DL.gold} sw={2} />
    {/* the leaping body, beefed up */}
    <Ink d="M40,170 C42,104 96,44 152,36 C170,34 184,40 196,50 L196,62 C182,66 168,68 156,74 C120,90 90,122 70,174 Z" fill={DL.body} sketch sw={4.8} />
    <Patch d="M70,170 C90,124 122,98 156,82 C168,78 182,72 194,64 L190,60 C172,64 156,68 140,72 C106,84 80,118 62,158Z" fill={DL.belly} />
    {/* sequinned golden hourglass */}
    <Patch d="M64,140 C76,112 100,92 128,84 C118,94 112,100 108,108 C94,118 80,128 64,140Z" fill={DL.gold} />
    {[[78, 124], [90, 112], [102, 102], [114, 94], [84, 120], [96, 108]].map(([x, y], i) => (
      <circle key={i} cx={x} cy={y} r={1.7} fill="#fff" />
    ))}
    <Line pts={[[64, 142], [94, 114], [130, 92]]} sw={1.8} jitter={0.3} opacity={0.5} />
    {/* flipper flung out in triumph, sparkles flying off it */}
    <Shape pts={[[124, 86], [104, 116], [96, 138], [116, 126], [144, 92]]} fill={DL.dark} sw={4.2} tension={0.6} />
    <Line pts={[[124, 96], [108, 122]]} sw={1.8} jitter={0.3} opacity={0.5} />
    <Sparkle x={92} y={150} s={0.6} />
    {/* the champion's medal on a ribbon */}
    <Line pts={[[150, 40], [156, 66], [164, 84]]} sw={4.6} />
    <Line pts={[[150, 40], [156, 66], [164, 84]]} sw={2.6} color="#ff6b6b" jitter={0} />
    <Line pts={[[178, 66], [170, 76], [164, 84]]} sw={4.6} />
    <Line pts={[[178, 66], [170, 76], [164, 84]]} sw={2.6} color="#ff6b6b" jitter={0} />
    <Blob cx={164} cy={94} rx={11} ry={11} fill={DL.gold} sw={3.4} />
    <Star x={164} y={94} r={6} fill="#fff3b0" sw={1.8} />
    {/* blowhole fountain: a crown of spray */}
    <Line pts={[[144, 38], [132, 24], [118, 18]]} sw={3.2} />
    <Line pts={[[144, 38], [140, 20], [136, 8 + 6]]} sw={3.2} />
    <Line pts={[[144, 38], [152, 20], [160, 14]]} sw={3.2} />
    <Line pts={[[144, 38], [160, 28], [176, 24]]} sw={3.2} />
    <Drop x={116} y={19} s={0.55} rot={-50} />
    <Drop x={136} y={14} s={0.55} rot={-15} />
    <Drop x={161} y={15} s={0.55} rot={20} />
    <Drop x={178} y={24} s={0.55} rot={50} />
    {/* star on its forehead */}
    <Star x={160} y={46} r={6.5} sw={2.2} rot={10} />
    {/* face: huge grin, winking at the crowd */}
    <Eye x={174} y={54} r={8} kind="happy" />
    <Line pts={[[196, 62], [186, 70], [168, 66]]} sw={3} jitter={0.4} />
    <Blush x={176} y={68} r={4.5} />
    {/* adoration incoming */}
    <Rose x={194} y={104} rot={30} />
    <Rose x={14} y={30} rot={-40} />
    <Sparkle x={60} y={34} s={0.9} />
    <Sparkle x={190} y={182} s={0.7} />
    <Sparkle x={100} y={186} s={0.6} fill="#fff" />
    <Ticks x={150} y={100} r={30} n={3} from={10} to={80} len={7} />
  </>
);

// ───────────────────────────── scenes

/** A granite tor: stacked rounded slabs. */
function Tor({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  const slabs: [number, number, number, number, number, string][] = [
    [-8, 0, 58, 22, 0, '#9a958c'],
    [14, -24, 44, 18, 4, '#aaa59b'],
    [-10, -44, 38, 16, -5, '#9a958c'],
    [12, -60, 26, 13, 7, '#b4afa4'],
  ];
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {slabs.map(([dx, dy, w, h, r, fill], i) => (
        <g key={i} transform={`rotate(${r} ${dx} ${dy})`}>
          <Shape pts={[[dx - w, dy - h * 0.3], [dx - w * 0.8, dy - h * 0.5], [dx + w * 0.8, dy - h * 0.55], [dx + w, dy - h * 0.2], [dx + w * 0.95, dy + h * 0.45], [dx - w * 0.9, dy + h * 0.5]]} fill={fill} sw={3} tension={0.5} />
          <Line pts={[[dx - w * 0.5, dy + h * 0.1], [dx + w * 0.2, dy + h * 0.15]]} sw={1.6} jitter={0.4} opacity={0.4} />
          <circle cx={dx + w * 0.5} cy={dy} r={2.4} fill="#c9d67a" />
          <circle cx={dx - w * 0.6} cy={dy - h * 0.1} r={1.8} fill="#e8d98a" />
        </g>
      ))}
    </g>
  );
}

const adder3Scene: Scene = {
  w: 220,
  h: 200,
  title: 'A Right Strop',
  draw: () => (
    <>
      <Sky w={220} h={200} top="#2c2f4a" bottom="#6a6f8e" />
      {/* the storm it's causing */}
      {[[20, 18, 1.1], [70, 8, 1.2], [150, 10, 1.3], [204, 22, 1]].map(([x, y, s], i) => (
        <Cloud key={i} x={x} y={y} s={s} fill={i % 2 ? '#4b5070' : '#5d6380'} />
      ))}
      <Poly pts={[[18, 28], [6, 62], [14, 62], [2, 96], [22, 54], [14, 54], [26, 28]]} fill="#fff04d" sw={2.6} />
      <Poly pts={[[206, 30], [196, 58], [204, 58], [194, 86], [214, 52], [206, 52], [214, 30]]} fill="#fff04d" sw={2.6} />
      <Rain x0={0} x1={220} y0={30} y1={190} n={40} len={10} seed={213} />
      {/* Bodmin Moor: rolling brown moorland */}
      <Ink d="M-6,140 Q40,124 90,132 Q150,140 226,124 L226,206 L-6,206Z" fill="#8a8a5e" sw={3} />
      <Ink d="M-6,168 Q60,154 120,164 Q180,172 226,160 L226,206 L-6,206Z" fill="#77744e" sw={3} />
      {/* a far-off engine house, and a tiny moor pony sheltering by it */}
      <Poly pts={[[178, 128], [196, 128], [196, 108], [178, 108]]} fill="#8d877a" sw={2.4} />
      <Poly pts={[[190, 108], [196, 108], [195, 86], [191, 86]]} fill="#8d877a" sw={2.2} />
      <Blob cx={168} cy={130} rx={7} ry={4} fill="#7a4e33" sw={2} />
      <Line pts={[[164, 133], [164, 138]]} sw={1.8} jitter={0} />
      <Line pts={[[172, 133], [172, 138]]} sw={1.8} jitter={0} />
      <Blob cx={175} cy={127} rx={3} ry={2.6} fill="#7a4e33" sw={1.8} />
      {/* a hiker whose brolly has given up */}
      <g transform="translate(26 150)">
        <Line pts={[[0, 0], [0, 14]]} sw={4} />
        <Blob cx={0} cy={-5} rx={4} ry={4} fill="#ffd9b8" sw={2} />
        <Line pts={[[0, 4], [8, -6]]} sw={2.4} />
        <Line pts={[[8, -6], [12, -18]]} sw={1.6} jitter={0} />
        <Ink d="M4,-16 Q8,-28 18,-24 Q14,-20 20,-14 Q12,-18 4,-16Z" fill="#ff6b6b" sw={2} />
        <Line pts={[[-2, 14], [-4, 22]]} sw={2.4} />
        <Line pts={[[2, 14], [4, 22]]} sw={2.4} />
        <Ink d="M-3,-8 Q0,-12 3,-8Z" fill="#ffd34d" sw={1.4} offset={false} />
      </g>
      {/* the granite tor it is sulking on */}
      <Tor x={112} y={194} s={1.32} />
      <Mon id="adder3" x={46} y={-6} s={0.66} />
      {/* bolts striking the moor */}
      <Crackle pts={[[196, 150], [190, 160], [198, 164], [192, 178]]} sw={2.4} />
      <Sparkle x={60} y={176} s={0.45} />
    </>
  ),
};

/** A cheering harbour-wall spectator. */
function Fan({ x, y, c, skin = '#ffd9b8', up = true }: { x: number; y: number; c: string; skin?: string; up?: boolean }) {
  return (
    <g>
      <Ink d={`M${x - 5},${y + 12} Q${x - 5},${y + 2} ${x},${y + 2} Q${x + 5},${y + 2} ${x + 5},${y + 12}Z`} fill={c} sw={2} />
      <Blob cx={x} cy={y - 2} rx={4} ry={4} fill={skin} sw={2} />
      {up && <Line pts={[[x - 4, y + 4], [x - 7, y - 6]]} sw={1.8} jitter={0} />}
      {up && <Line pts={[[x + 4, y + 4], [x + 7, y - 6]]} sw={1.8} jitter={0} />}
      <circle cx={x} cy={y} r={1.2} fill="#5b2236" />
    </g>
  );
}

const dolphin3Scene: Scene = {
  w: 220,
  h: 200,
  title: 'Standing Ovation',
  draw: () => (
    <>
      <Sky w={220} h={200} top="#9fd8ff" bottom="#fff1d6" />
      {/* spotlights from the harbour, all on the star */}
      <Tone d="M150,200 L60,-10 L120,-10Z" fill="#fff6c8" opacity={0.4} />
      <Tone d="M226,190 L150,-10 L210,-10Z" fill="#fff6c8" opacity={0.3} />
      {/* St Ives, small and far below: cottages up the hill, the church tower */}
      <Ink d="M112,150 Q140,122 170,120 Q200,118 226,126 L226,160 L112,160Z" fill="#a9d08a" sw={2.6} />
      <Poly pts={[[196, 124], [205, 124], [205, 96], [196, 96]]} fill="#c9c2b1" sw={2.2} />
      <Poly pts={[[194, 96], [207, 96], [207, 91], [194, 91]]} fill="#c9c2b1" sw={2} />
      {[[136, 140], [152, 132], [168, 130], [184, 134], [214, 130], [160, 146], [178, 146], [204, 144]].map(([x, y], i) => (
        <g key={i}>
          <Poly pts={[[x - 6, y + 8], [x + 6, y + 8], [x + 6, y], [x - 6, y]]} fill={i % 3 ? '#fffaf0' : '#f6e2b0'} sw={1.8} />
          <Poly pts={[[x - 7.5, y], [x + 7.5, y], [x, y - 6]]} fill="#7d8597" sw={1.8} />
        </g>
      ))}
      {/* the harbour wall, the whole town on its feet */}
      <Ink d="M116,166 L226,166 L226,180 L116,180Z" fill="#cbc3b3" sw={2.6} />
      {[140, 164, 188, 212].map((x, i) => (
        <Line key={i} pts={[[x, 166], [x, 180]]} sw={1.2} jitter={0} opacity={0.4} />
      ))}
      {([[124, '#ff6b6b'], [133, '#4a6fa8'], [142, '#ffd34d'], [151, '#6fc3a0'], [160, '#ff9f5a'], [169, '#b38be6'], [178, '#ff6b8a'], [187, '#4a6fa8'], [196, '#ffd34d'], [205, '#6fc3a0'], [214, '#ff6b6b']] as [number, string][]).map(([x, c], i) => (
        <g key={i} transform={`translate(${x} ${156 + (i % 2) * 1.5}) scale(0.68) translate(${-x} ${-156})`}>
          <Fan x={x} y={156} c={c} />
        </g>
      ))}
      {/* someone's holding up a scorecard */}
      <Line pts={[[182, 150], [182, 142]]} sw={1.4} jitter={0} />
      <Poly pts={[[175, 132], [189, 132], [189, 143], [175, 143]]} fill="#fffaf0" sw={1.8} />
      <text x={182} y={141} fontSize={8.5} fontFamily="Permanent Marker, cursive" textAnchor="middle" fill="#d7263d">
        11
      </text>
      {/* the harbour, boats being tipped about */}
      <Water y={180} w={220} h={200} fill="#6fc3e8" />
      <g transform="rotate(-24 168 190)">
        <Ink d="M156,186 L180,186 L175,195 L160,195Z" fill="#ff8a6b" sw={2.2} />
        <Line pts={[[168, 186], [168, 174]]} sw={1.8} jitter={0} />
      </g>
      <g transform="rotate(20 206 192)">
        <Ink d="M196,188 L216,188 L211,196 L200,196Z" fill="#fff3b0" sw={2.2} />
      </g>
      {/* the wave the size of a cathedral, curling in from the bay; the star launches off its crest */}
      <Ink d="M-6,206 L-6,118 Q26,100 62,110 Q98,120 112,150 Q102,142 92,148 Q76,160 86,182 Q110,200 150,206Z" fill="#4fa8dc" sw={4} sketch />
      <Tone d="M92,148 Q76,160 86,182 Q110,200 150,206 L-6,206 L-6,150 Q40,170 92,148Z" fill="#2f7fb8" opacity={0.45} />
      <Line pts={[[12, 132], [8, 166], [22, 192]]} sw={2.4} color="#fff" jitter={0.4} />
      <Line pts={[[36, 150], [40, 176], [60, 196]]} sw={2.4} color="#fff" jitter={0.4} />
      <Foam x={20} y={112} s={1.2} rot={-10} />
      <Foam x={102} y={138} s={1.1} rot={60} />
      {/* the star itself, leaping high across the bay */}
      <Mon id="dolphin3" x={18} y={-4} s={0.9} />
      {/* spray thrown up where it left the water */}
      <Foam x={40} y={150} s={1} rot={-30} />
      <Foam x={74} y={144} s={0.9} rot={30} />
      <Drop x={28} y={130} s={0.5} rot={-30} />
      <Drop x={86} y={124} s={0.5} rot={30} />
      {/* bouquets flying up from the crowd */}
      <Rose x={150} y={118} rot={40} />
      <Rose x={128} y={136} rot={-20} />
      <Rose x={206} y={74} rot={20} />
      <Sparkle x={208} y={16} s={0.45} fill="#fff" />
    </>
  ),
};

export const CW_C_RECIPES: Record<string, Recipe> = { adder2, adder3, dolphin2, dolphin3 };
export const CW_C_SCENES: Record<string, Scene> = { 'adder3-213': adder3Scene, 'dolphin3-219': dolphin3Scene };
