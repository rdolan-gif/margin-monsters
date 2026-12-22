// Set 2 Manchester evolution art: the Pigeon and Bee lines.
// 042 Sparky Coo → 205 Thunder Coo → 244 Tram Titan (a storm pigeon as big as a tram, one foot on a tram
// going each way, head scraping the overhead wire, still no ticket).
// 041 The Grafter → 245 Hive Grafter (four arms, three jobs, one brew, building a honeycomb terrace)
// → 246 Grafter Supreme (the great bee of Manchester: a tall regal bee, honeycomb crown over the flat cap,
// royal sash with the worker-bee badge, huge glowing comb wings, six arms, commanding its swarm).
// Family looks: the pigeon keeps its grey body, green/purple iridescent neck, swirly eyes, dark beak with
// the white cere and pink legs; the bee keeps its round yellow body with dark stripes, brown flat cap,
// googly eyes, antennae through the cap, pale blue wings and its brew.
import type { ReactNode } from 'react';
import type { Recipe } from './monsters';
import { Blob, Blush, Bolt, Drop, Eye, Ground, Ink, Leaf, Line, Mouth, Poly, Scribble, Shape, Sparkle, Ticks, usePen } from './parts';
import { Bricks, Cloud, Mon, Rain, Sky, Tone, Water, Windows, type P, type Scene } from './scenekit';

const PG = { body: '#a7b0c8', dark: '#6f7896', wing: '#8d97b2', tail: '#7d86a1', light: '#c3cadd', neck: '#9ad9b5', neck2: '#b38be6', beak: '#3b3848', leg: '#ff8aa8', zap: '#fff04d', tram: '#ffe14d', tram2: '#c9cdd8', glass: '#bfe4ff' };
const BE = { body: '#ffd23f', stripe: '#3b3848', cap: '#8a7b6a', cap2: '#6f6152', wing: '#e9f7ff', vein: '#9fc6e0', honey: '#ffb52e', comb: '#ffcf4a', brick: '#b5523f', gold: '#ffe680' };

// ───────────────────────────── shared bits

/** Un-outlined tone patch that goes through the pen. */
function Patch(p: { cx: number; cy: number; rx: number; ry: number; fill: string; opacity?: number }) {
  const pen = usePen();
  return <ellipse cx={p.cx} cy={p.cy} rx={p.rx} ry={p.ry} fill={pen.fill(p.fill)} opacity={p.opacity} />;
}

/** A soft radial glow (dropped by the red pen). */
function Glow({ id, cx, cy, rx, ry, color, opacity = 0.6 }: { id: string; cx: number; cy: number; rx: number; ry: number; color: string; opacity?: number }) {
  const pen = usePen();
  if (pen.redpen) return null;
  return (
    <>
      <defs>
        <radialGradient id={id}>
          <stop offset="0" stopColor={color} stopOpacity={0.95} />
          <stop offset="0.55" stopColor={color} stopOpacity={0.45} />
          <stop offset="1" stopColor={color} stopOpacity={0} />
        </radialGradient>
      </defs>
      <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill={`url(#${id})`} opacity={opacity} />
    </>
  );
}

/** A yellow zig-zag crackle with an ink edge. */
function Crackle({ pts, sw = 3 }: { pts: P[]; sw?: number }) {
  return (
    <g>
      <Line pts={pts} sw={sw + 3} smoothIt={false} jitter={0.3} />
      <Line pts={pts} sw={sw} color={PG.zap} smoothIt={false} jitter={0} />
    </g>
  );
}

/** Smug half-lid over an eye. */
function Lid({ x, y, r, fill, tilt = 0 }: { x: number; y: number; r: number; fill: string; tilt?: number }) {
  const d = `M${x - r - 1.5},${y + 1 + tilt} Q${x},${y - r * 1.7} ${x + r + 1.5},${y + 1 - tilt} Q${x},${y + 3} ${x - r - 1.5},${y + 1 + tilt}Z`;
  return <Ink d={d} fill={fill} sw={3} offset={false} />;
}

/** A side-on tram car. (x, y) is the top-left of the body; `dir` 1 faces right, -1 faces left. */
function Tram({ x, y, w, h, dir = 1, pantograph = true, lit = false }: { x: number; y: number; w: number; h: number; dir?: 1 | -1; pantograph?: boolean; lit?: boolean }) {
  const nose = h * 0.45;
  const fx = dir === 1 ? x + w : x;
  const bx = dir === 1 ? x : x + w;
  const d = `M${bx},${y + 3} Q${bx},${y} ${bx + dir * 4},${y} L${fx - dir * nose},${y} Q${fx},${y + h * 0.15} ${fx},${y + h * 0.7} L${fx},${y + h} L${bx},${y + h}Z`;
  const winY = y + h * 0.16;
  const winH = h * 0.36;
  const n = Math.max(2, Math.floor((w - nose - 10) / 13));
  const ww = (w - nose - 8) / n - 3;
  const x0 = dir === 1 ? x + 5 : x + nose + 3;
  const px = x + w / 2;
  return (
    <g>
      {pantograph && (
        <>
          <Line pts={[[px - 8, y], [px + 2, y - h * 0.32], [px - 6, y - h * 0.55]]} sw={2.4} smoothIt={false} jitter={0} />
          <Line pts={[[px - 14, y - h * 0.55], [px + 4, y - h * 0.55]]} sw={2.6} jitter={0} />
        </>
      )}
      <Ink d={d} fill={PG.tram} sw={3.2} />
      <Tone d={`M${bx},${y + h * 0.62} L${fx},${y + h * 0.62} L${fx},${y + h} L${bx},${y + h}Z`} fill={PG.tram2} />
      <Line pts={[[bx, y + h * 0.62], [fx, y + h * 0.62]]} sw={2} jitter={0} />
      <Windows x={x0} y={winY} cols={n} rows={1} dx={ww + 3} dy={0} w={ww} h={winH} fill={lit ? '#fff3b0' : PG.glass} />
      {/* windscreen */}
      <Ink d={`M${fx - dir * nose * 0.9},${winY} L${fx - dir * nose * 0.25},${winY} Q${fx - dir * 1.5},${winY + 2} ${fx - dir * 1.5},${winY + winH}L${fx - dir * nose * 0.9},${winY + winH}Z`} fill={lit ? '#fff3b0' : PG.glass} sw={1.8} offset={false} />
      {/* headlamp */}
      <circle cx={fx - dir * 3} cy={y + h * 0.8} r={1.8} fill="#fff" />
    </g>
  );
}

// ───────────────────────────── 244 TRAM TITAN

const CLOUD: [number, number, number, number][] = [[14, 42, 13, 10], [28, 30, 15, 13], [50, 28, 14, 12], [66, 40, 11, 9], [40, 44, 20, 9]];

/** A storm-cloud wing: a raised feather fan topped with a billow of thundercloud, bolts dripping off it. */
function StormWing({ dir }: { dir: 1 | -1 }) {
  const X = (x: number) => (dir === 1 ? x : 200 - x);
  const pts = (a: P[]): P[] => a.map(([x, y]) => [X(x), y]);
  return (
    <g>
      {/* the feather fan, primaries splayed up and out */}
      <Poly pts={pts([[86, 82], [70, 56], [52, 34], [30, 22], [34, 40], [12, 40], [24, 56], [4, 64], [22, 74], [8, 88], [32, 90], [28, 104], [56, 98], [78, 104]])} fill={PG.wing} sw={4.2} />
      <Line pts={pts([[72, 80], [32, 46]])} sw={2} jitter={0.4} opacity={0.6} />
      <Line pts={pts([[72, 92], [24, 74]])} sw={2} jitter={0.4} opacity={0.6} />
      {/* thundercloud billowing off the top of it: outlined puffs, then the same puffs again un-outlined to merge them */}
      {CLOUD.map(([x, y, rx, ry], i) => <Blob key={i} cx={X(x)} cy={y} rx={rx} ry={ry} fill="#7a83a3" sw={4} seed={11 + i} />)}
      {CLOUD.map(([x, y, rx, ry], i) => <Blob key={i} cx={X(x)} cy={y} rx={rx - 2.6} ry={ry - 2.6} fill="#7a83a3" sw={0} seed={11 + i} />)}
      <Patch cx={X(38)} cy={46} rx={26} ry={5} fill="#5d6585" opacity={0.85} />
      <Patch cx={X(30)} cy={22} rx={10} ry={3.5} fill="#b9c0d6" opacity={0.85} />
      <Patch cx={X(54)} cy={26} rx={7} ry={3} fill="#b9c0d6" opacity={0.85} />
      {/* bolts forking off the trailing feathers */}
      <Crackle pts={pts([[30, 102], [24, 114], [32, 116], [24, 130]])} sw={2.6} />
      <Crackle pts={pts([[10, 90], [6, 102], [12, 104], [6, 114]])} sw={2.2} />
    </g>
  );
}

const pigeon3: Recipe = ({ bare }) => (
  <>
    {!bare && <Glow id="pg3-glow" cx={104} cy={70} rx={96} ry={70} color="#fff27a" opacity={0.6} />}
    {/* the overhead wire it is far too tall for */}
    <Line pts={[[0, 24], [200, 16]]} sw={2.6} jitter={0} />
    {/* both wings flung up like storm clouds */}
    <StormWing dir={1} />
    <StormWing dir={-1} />
    {/* a tram going each way, a foot planted on each: it rides the whole network at once */}
    <Tram x={-8} y={150} w={100} h={38} dir={-1} pantograph={false} />
    <Tram x={108} y={150} w={100} h={38} dir={1} pantograph={false} />
    {/* jagged storm tail flicking down behind */}
    <Poly pts={[[84, 116], [56, 128], [66, 134], [44, 142], [70, 144], [60, 154], [92, 130]]} fill={PG.tail} sw={3.8} />
    {/* long pink legs straddling the two trams, feathered thighs */}
    <g>
      <Line pts={[[86, 124], [68, 138], [56, 150]]} sw={13} jitter={0.4} />
      <Line pts={[[86, 124], [68, 138], [56, 150]]} sw={7} color={PG.leg} jitter={0} />
      <Line pts={[[114, 124], [132, 138], [144, 150]]} sw={13} jitter={0.4} />
      <Line pts={[[114, 124], [132, 138], [144, 150]]} sw={7} color={PG.leg} jitter={0} />
      {[-1, 0, 1].map((k) => (
        <g key={k}>
          <Line pts={[[56, 150], [52 + k * 11, 154]]} sw={9} jitter={0.3} />
          <Line pts={[[56, 150], [52 + k * 11, 154]]} sw={4.4} color={PG.leg} jitter={0} />
          <Line pts={[[144, 150], [148 + k * 11, 154]]} sw={9} jitter={0.3} />
          <Line pts={[[144, 150], [148 + k * 11, 154]]} sw={4.4} color={PG.leg} jitter={0} />
        </g>
      ))}
      <Blob cx={84} cy={122} rx={12} ry={10} fill={PG.wing} sw={3.4} />
      <Blob cx={116} cy={122} rx={12} ry={10} fill={PG.wing} sw={3.4} />
    </g>
    {/* tall barrel chest, broad shoulders tapering to the hips */}
    <Shape pts={[[70, 72], [100, 62], [134, 66], [144, 86], [138, 110], [122, 126], [100, 132], [80, 126], [68, 108], [64, 88]]} fill={PG.body} sketch />
    <Shape pts={[[96, 76], [124, 74], [136, 90], [130, 110], [114, 120], [100, 112], [94, 94]]} fill={PG.light} sw={0} />
    {/* pecs and a hint of abs */}
    <Line pts={[[94, 80], [102, 94], [114, 96]]} sw={3} jitter={0.3} opacity={0.75} />
    <Line pts={[[114, 96], [128, 94], [138, 82]]} sw={3} jitter={0.3} opacity={0.75} />
    <Line pts={[[108, 104], [112, 110]]} sw={2.4} jitter={0} opacity={0.6} />
    <Line pts={[[120, 104], [118, 110]]} sw={2.4} jitter={0} opacity={0.6} />
    <Line pts={[[108, 114], [112, 118]]} sw={2.4} jitter={0} opacity={0.6} />
    <Crackle pts={[[78, 108], [86, 100], [92, 110], [100, 102]]} sw={2.2} />
    {/* electric iridescent ruff */}
    <Blob cx={104} cy={66} rx={26} ry={15} fill={PG.neck} sketch />
    <Scribble x={92} y={65} w={30} h={8} n={8} color={PG.neck2} opacity={0.85} sw={2.6} />
    <Crackle pts={[[82, 70], [92, 62], [100, 72], [110, 60], [120, 72], [128, 64]]} sw={2.4} />
    {/* a crown of lightning, prongs scraping the wire */}
    <Poly pts={[[90, 30], [80, 16], [88, 20], [86, 12], [100, 26]]} fill={PG.zap} sw={3} />
    <Poly pts={[[120, 28], [134, 14], [128, 18], [134, 10], [112, 24]]} fill={PG.zap} sw={3} />
    <Poly pts={[[102, 26], [98, 16], [104, 18], [104, 8], [114, 22], [108, 22], [110, 28]]} fill={PG.zap} sw={3.2} />
    {/* head, high up and proud */}
    <Blob cx={108} cy={42} rx={26} ry={21} fill={PG.body} sketch />
    {/* beak and cere */}
    <Poly pts={[[128, 40], [152, 48], [128, 54]]} fill={PG.beak} sw={3.2} />
    <circle cx={128} cy={38} r={4.2} fill="#fff" stroke="#1d1a2b" strokeWidth={1.8} />
    {/* the same swirly eyes, smug lids */}
    <Eye x={116} y={42} r={9.5} kind="swirl" />
    <Eye x={97} y={42} r={8} kind="swirl" />
    <Lid x={116} y={42} r={9.5} fill={PG.body} tilt={-1} />
    <Lid x={97} y={42} r={8} fill={PG.body} tilt={1} />
    <Line pts={[[88, 30], [97, 28], [104, 31]]} sw={3.2} jitter={0.3} />
    <Line pts={[[110, 30], [118, 27], [126, 30]]} sw={3.2} jitter={0.3} />
    <Blush x={92} y={54} r={4.5} />
    <Blush x={122} y={55} r={4.5} />
    {/* sparks where crown meets wire */}
    <Sparkle x={104} y={14} s={0.9} />
    <Crackle pts={[[136, 16], [144, 8], [150, 16], [160, 8]]} sw={2.2} />
    <Crackle pts={[[78, 18], [70, 10], [64, 18], [54, 12]]} sw={2.2} />
    {!bare && <Bolt x={100} y={180} s={0.5} rot={8} />}
    <Sparkle x={52} y={156} s={0.6} />
    <Sparkle x={148} y={156} s={0.6} />
  </>
);

// ───────────────────────────── bee bits

/** A hexagon (flat-topped). */
function hexD(x: number, y: number, r: number) {
  let d = '';
  for (let i = 0; i < 6; i++) {
    const a = (Math.PI / 3) * i;
    d += (i ? ' L' : 'M') + (x + r * Math.cos(a)).toFixed(1) + ',' + (y + r * Math.sin(a)).toFixed(1);
  }
  return d + 'Z';
}
function Hex({ x, y, r, fill = BE.comb, sw = 2.4, full = false }: { x: number; y: number; r: number; fill?: string; sw?: number; full?: boolean }) {
  return (
    <g>
      <Ink d={hexD(x, y, r)} fill={fill} sw={sw} offset={false} />
      {full && <Ink d={hexD(x, y, r * 0.55)} fill={BE.honey} sw={0} offset={false} />}
    </g>
  );
}
/** A packed honeycomb: rows×cols of cells starting at (x, y). `skip` drops cells by index. */
function Comb({ x, y, r, cols, rows, skip = [], full = [] }: { x: number; y: number; r: number; cols: number; rows: number; skip?: number[]; full?: number[] }) {
  const out: ReactNode[] = [];
  for (let c = 0; c < cols; c++)
    for (let j = 0; j < rows; j++) {
      const i = c * rows + j;
      if (skip.includes(i)) continue;
      out.push(<Hex key={i} x={x + c * r * 1.5} y={y + j * r * 1.732 + (c % 2 ? r * 0.866 : 0)} r={r} full={full.includes(i)} />);
    }
  return <>{out}</>;
}

/** A bee arm: a dark segmented stalk ending in a mitten. */
function Arm({ pts, r = 6 }: { pts: P[]; r?: number }) {
  const end = pts[pts.length - 1];
  return (
    <g>
      <Line pts={pts} sw={10} smoothIt={false} jitter={0.4} />
      <Line pts={pts} sw={5} color="#5a5668" smoothIt={false} jitter={0} />
      <Blob cx={end[0]} cy={end[1]} rx={r} ry={r * 0.9} fill={BE.stripe} sw={3} />
    </g>
  );
}

/** A brew in a white mug, steaming. */
function Brew({ x, y, s = 1, rot = 0 }: { x: number; y: number; s?: number; rot?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <Ink d="M-10,-12 h20 l-2,24 h-16Z" fill="#fff" sw={3.4} />
      <Ink d="M10,-6 q8,0 8,7 q0,7 -8,7" fill="none" sw={3} />
      <Line pts={[[-9, -6], [9, -6]]} sw={1.6} jitter={0} opacity={0.5} />
      <Line pts={[[-4, -16], [-6, -24], [-2, -30]]} sw={1.8} opacity={0.55} jitter={0.3} />
      <Line pts={[[4, -16], [2, -24], [6, -30]]} sw={1.8} opacity={0.55} jitter={0.3} />
    </g>
  );
}

/** A bricklayer's trowel with a dollop of honey mortar. Handle at (0,0), blade pointing up the y axis. */
function Trowel({ x, y, s = 1, rot = 0 }: { x: number; y: number; s?: number; rot?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <Ink d="M-3,0 h6 v10 h-6Z" fill="#c98b4f" sw={2.6} />
      <Line pts={[[0, 0], [0, -6]]} sw={2.4} jitter={0} />
      <Poly pts={[[-10, -6], [10, -6], [0, -30]]} fill="#cfd5de" sw={3} />
      <Blob cx={1} cy={-14} rx={5} ry={4} fill={BE.honey} sw={2.2} />
    </g>
  );
}

/** A spanner. Centre at (x, y). */
function Spanner({ x, y, s = 1, rot = 0 }: { x: number; y: number; s?: number; rot?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <Ink d="M-3,-12 L3,-12 L3,12 L-3,12Z" fill="#cfd5de" sw={2.6} />
      <Ink d="M-7,-14 Q-8,-24 0,-24 Q8,-24 7,-14 L3,-18 L3,-22 L-3,-22 L-3,-18Z" fill="#cfd5de" sw={2.6} />
      <Blob cx={0} cy={16} rx={7} ry={6} fill="#cfd5de" sw={2.6} />
      <circle cx={0} cy={16} r={2.4} fill="#1d1a2b" />
    </g>
  );
}

/** A claw hammer. Handle end at (x, y). */
function Hammer({ x, y, s = 1, rot = 0 }: { x: number; y: number; s?: number; rot?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <Ink d="M-3,0 L3,0 L3,-26 L-3,-26Z" fill="#c98b4f" sw={2.6} />
      <Ink d="M-12,-26 L8,-26 L10,-34 L-12,-34Z" fill="#8e95a3" sw={2.8} />
      <Line pts={[[8, -34], [14, -38]]} sw={3} jitter={0} />
    </g>
  );
}

/** A worker bee, tiny: a flying dash of yellow and black. */
function TinyBee({ x, y, s = 1, rot = 0, cap = false }: { x: number; y: number; s?: number; rot?: number; cap?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <Blob cx={-3} cy={-7} rx={5} ry={3.5} fill={BE.wing} sw={1.8} rot={-30} />
      <Blob cx={3} cy={-7} rx={5} ry={3.5} fill={BE.wing} sw={1.8} rot={30} />
      <Blob cx={0} cy={0} rx={7} ry={5.4} fill={BE.body} sw={2.2} />
      <Line pts={[[-2, -4.5], [-2, 4.5]]} sw={2.4} jitter={0} />
      <Line pts={[[2.5, -4], [2.5, 4]]} sw={2.4} jitter={0} />
      <circle cx={5} cy={-1} r={1.1} fill="#1d1a2b" />
      {cap && <Ink d="M1,-5 Q4,-10 8,-6 L10,-4 L1,-4Z" fill={BE.cap} sw={1.4} offset={false} />}
    </g>
  );
}

// ───────────────────────────── 245 HIVE GRAFTER

const bee2: Recipe = ({ bare }) => (
  <>
    {!bare && <Ground x={100} y={190} w={140} />}
    {/* the honeycomb terrace it is knocking up between jobs */}
    <Comb x={150} y={96} r={10} cols={4} rows={5} skip={[0, 4, 13, 18, 19]} full={[2, 6, 9, 15]} />
    <Drop x={186} y={176} s={0.55} fill={BE.honey} />
    {/* big buzzing wings */}
    <Blob cx={52} cy={58} rx={40} ry={24} rot={-28} fill={BE.wing} />
    <Blob cx={148} cy={54} rx={40} ry={24} rot={28} fill={BE.wing} />
    <Line pts={[[30, 70], [52, 56], [76, 50]]} sw={1.8} color={BE.vein} jitter={0.3} />
    <Line pts={[[124, 46], [148, 52], [170, 66]]} sw={1.8} color={BE.vein} jitter={0.3} />
    <Line pts={[[16, 40], [8, 34]]} sw={2.2} jitter={0.3} opacity={0.6} />
    <Line pts={[[184, 36], [192, 30]]} sw={2.2} jitter={0.3} opacity={0.6} />
    {/* sturdy legs in work boots */}
    <Line pts={[[82, 170], [78, 184]]} sw={10} jitter={0.3} />
    <Line pts={[[118, 170], [122, 184]]} sw={10} jitter={0.3} />
    <Blob cx={76} cy={186} rx={11} ry={6} fill="#8a5a3a" sw={3.4} />
    <Blob cx={126} cy={186} rx={11} ry={6} fill="#8a5a3a" sw={3.4} />
    {/* stripy body, bigger and broader */}
    <Blob cx={100} cy={132} rx={52} ry={46} fill={BE.body} sketch />
    <Ink d="M52,116 Q100,102 148,116 L151,132 Q100,120 49,134Z" fill={BE.stripe} sw={3.4} offset={false} />
    <Ink d="M54,152 Q100,140 146,152 L138,166 Q100,156 62,168Z" fill={BE.stripe} sw={3.4} offset={false} />
    {/* tool belt */}
    <Ink d="M50,140 Q100,130 150,140 L150,148 Q100,138 50,148Z" fill="#a8743f" sw={3} offset={false} />
    <Ink d="M94,134 h12 v12 h-12Z" fill="#ffe680" sw={2.6} offset={false} />
    <Hammer x={64} y={168} s={0.7} rot={-160} />
    {/* head */}
    <Blob cx={100} cy={80} rx={38} ry={32} fill={BE.body} sketch />
    {/* flat cap, bigger, with a pencil tucked behind */}
    <Line pts={[[58, 56], [80, 40]]} sw={6} jitter={0} />
    <Line pts={[[58, 56], [80, 40]]} sw={3} color="#ffd23f" jitter={0} />
    <Ink d="M60,66 Q66,36 102,36 Q136,38 140,60 Q154,62 158,70 Q124,74 60,70Z" fill={BE.cap} sw={4} />
    <Line pts={[[76, 46], [124, 44]]} sw={1.6} jitter={0.5} opacity={0.6} />
    <Line pts={[[70, 56], [134, 54]]} sw={1.6} jitter={0.5} opacity={0.5} />
    {/* antennae */}
    <Line pts={[[86, 40], [74, 18]]} sw={3} />
    <Line pts={[[114, 40], [128, 18]]} sw={3} />
    <circle cx={73} cy={16} r={5} fill={BE.stripe} stroke="#1d1a2b" strokeWidth={2} />
    <circle cx={129} cy={16} r={5} fill={BE.stripe} stroke="#1d1a2b" strokeWidth={2} />
    {/* the same googly eyes, now with determined brows */}
    <Eye x={86} y={84} r={11} kind="googly" look={[0.5, 0.1]} />
    <Eye x={114} y={84} r={11} kind="googly" look={[0.5, 0.1]} />
    <Line pts={[[76, 72], [92, 74]]} sw={3.4} jitter={0.3} />
    <Line pts={[[108, 74], [124, 71]]} sw={3.4} jitter={0.3} />
    <Mouth x={102} y={102} w={18} kind="grin" />
    <Blush x={72} y={100} />
    <Blush x={130} y={100} />
    <Drop x={60} y={88} s={0.45} rot={-20} />
    {/* four arms, three jobs, one brew */}
    <Arm pts={[[60, 120], [36, 104], [30, 84]]} />
    <Brew x={30} y={72} s={0.9} />
    <Arm pts={[[60, 138], [30, 140], [22, 124]]} />
    <Spanner x={20} y={114} s={0.8} rot={-20} />
    <Arm pts={[[140, 118], [160, 110], [166, 92]]} />
    <Trowel x={166} y={90} s={0.9} rot={30} />
    <Arm pts={[[142, 140], [160, 150], [158, 166]]} />
    <Hex x={160} y={170} r={9} full />
    {!bare && (
      <>
        <Leaf x={10} y={170} s={0.9} rot={-30} />
        <Drop x={186} y={18} s={0.5} />
        <Drop x={14} y={20} s={0.45} />
      </>
    )}
    <Ticks x={100} y={80} r={46} n={3} from={-160} to={-110} len={7} />
  </>
);

// ───────────────────────────── 246 GRAFTER SUPREME

/** A great wing with honeycomb veining. */
function CombWing({ cx, cy, rx, ry, rot, id }: { cx: number; cy: number; rx: number; ry: number; rot: number; id: string }) {
  const pen = usePen();
  const cells: ReactNode[] = [];
  const r = 7;
  const rad = (rot * Math.PI) / 180;
  for (let i = -8; i <= 8; i++)
    for (let j = -6; j <= 6; j++) {
      const lx = i * r * 1.5;
      const ly = j * r * 1.732 + (i % 2 ? r * 0.866 : 0);
      if ((lx / (rx - r * 1.2)) ** 2 + (ly / (ry - r * 1.2)) ** 2 > 1) continue;
      const x = cx + lx * Math.cos(rad) - ly * Math.sin(rad);
      const y = cy + lx * Math.sin(rad) + ly * Math.cos(rad);
      cells.push(<path key={`${i},${j}`} d={hexD(x, y, r * 0.92)} fill="none" stroke={pen.redpen ? pen.ink : BE.vein} strokeWidth={1.6} />);
    }
  return (
    <g>
      <Glow id={id} cx={cx} cy={cy} rx={rx + 10} ry={ry + 10} color="#fff4b0" opacity={0.6} />
      <Blob cx={cx} cy={cy} rx={rx} ry={ry} rot={rot} fill={BE.wing} sw={4} />
      {cells}
    </g>
  );
}

/** The swarm it commands: a stream of worker bees flying where it points. */
const SWARM: [number, number, number, number][] = [
  [186, 60, 0.8, -10], [174, 42, 0.7, -20], [192, 30, 0.65, -5], [160, 22, 0.6, -25], [184, 14, 0.5, 0], [140, 14, 0.5, -15],
  [16, 150, 0.65, 20], [184, 150, 0.65, -20], [14, 22, 0.6, 10],
];

const bee3: Recipe = ({ bare }) => (
  <>
    {!bare && <Glow id="bee3-glow" cx={100} cy={92} rx={100} ry={96} color="#ffd86b" opacity={0.65} />}
    {/* four huge glowing honeycomb wings, spread the full width of the sky */}
    <CombWing id="bee3-w1" cx={46} cy={58} rx={52} ry={30} rot={-22} />
    <CombWing id="bee3-w2" cx={154} cy={58} rx={52} ry={30} rot={22} />
    <CombWing id="bee3-w3" cx={42} cy={110} rx={38} ry={20} rot={20} />
    <CombWing id="bee3-w4" cx={158} cy={110} rx={38} ry={20} rot={-20} />
    {/* hovering, stinger trailing */}
    <Poly pts={[[93, 178], [107, 178], [100, 194]]} fill={BE.stripe} sw={3.4} />
    {/* the long heroic abdomen, hanging below like a royal robe of stripes */}
    <Blob cx={100} cy={146} rx={33} ry={36} fill={BE.body} sketch />
    <Patch cx={88} cy={140} rx={10} ry={16} fill="#fff1a8" opacity={0.7} />
    <Ink d="M68,132 Q100,142 132,132 L133,143 Q100,153 67,143Z" fill={BE.stripe} sw={3.2} offset={false} />
    <Ink d="M69,154 Q100,164 131,154 L127,165 Q100,175 73,165Z" fill={BE.stripe} sw={3.2} offset={false} />
    <Ink d="M80,173 Q100,180 120,173 L113,180 Q100,185 87,180Z" fill={BE.stripe} sw={3} offset={false} />
    {/* broad fuzzy thorax, chest out */}
    <Blob cx={100} cy={106} rx={33} ry={23} fill={BE.body} sketch />
    <Scribble x={100} y={104} w={34} h={12} n={7} color="#e0a800" opacity={0.5} />
    {/* the royal sash with the worker-bee hex badge */}
    <Ink d="M70,96 L82,88 L134,148 L124,156Z" fill="#c8324a" sw={3.2} />
    <Line pts={[[74, 96], [127, 152]]} sw={1.8} color={BE.gold} jitter={0} />
    <Line pts={[[80, 91], [131, 147]]} sw={1.8} color={BE.gold} jitter={0} />
    <Glow id="bee3-badge" cx={104} cy={122} rx={20} ry={20} color="#fff4b0" opacity={0.9} />
    <Ink d={hexD(104, 122, 12)} fill={BE.gold} sw={3.2} />
    <TinyBee x={104} y={123} s={0.9} cap />
    {/* lower hands planted on its hips */}
    <Arm pts={[[74, 118], [56, 132], [68, 146]]} r={5} />
    <Arm pts={[[126, 118], [144, 132], [132, 146]]} r={5} />
    {/* middle hands: the trowel sceptre and the hammer of office */}
    <Arm pts={[[70, 106], [44, 118], [30, 110]]} />
    <Trowel x={30} y={112} s={0.95} rot={-20} />
    <Arm pts={[[130, 106], [156, 118], [170, 112]]} />
    <Hammer x={170} y={116} s={0.85} rot={24} />
    {/* top hands: a brew raised high, and an arm flung out commanding the swarm */}
    <Arm pts={[[72, 96], [50, 80], [44, 60]]} />
    <Brew x={44} y={48} s={0.95} rot={-6} />
    <Arm pts={[[128, 96], [152, 82], [174, 76]]} />
    <Line pts={[[180, 74], [190, 70]]} sw={5} jitter={0} />
    <Line pts={[[180, 74], [190, 70]]} sw={1.8} color="#5a5668" jitter={0} />
    {/* head, held high */}
    <Blob cx={100} cy={64} rx={31} ry={27} fill={BE.body} sketch />
    {/* antennae, tips glowing, poking out past the crown */}
    <Line pts={[[84, 40], [64, 22]]} sw={3.2} />
    <Line pts={[[116, 40], [136, 22]]} sw={3.2} />
    <Sparkle x={62} y={20} s={0.7} />
    <Sparkle x={138} y={20} s={0.7} />
    {/* the same flat cap, and on top of it the honeycomb crown */}
    <Ink d="M66,54 Q70,32 102,32 Q130,34 136,50 Q150,52 154,60 Q120,64 66,58Z" fill={BE.cap} sw={4} />
    <Line pts={[[68, 55], [136, 53]]} sw={3.2} color={BE.gold} jitter={0.3} />
    <Poly pts={[[78, 42], [74, 22], [86, 30], [92, 16], [100, 28], [108, 16], [114, 30], [126, 22], [122, 42]]} fill={BE.gold} sw={3.4} />
    <Ink d="M78,42 Q100,46 122,42 L122,36 Q100,40 78,36Z" fill={BE.honey} sw={2.4} offset={false} />
    <Ink d={hexD(100, 32, 4.5)} fill={BE.honey} sw={2} offset={false} />
    <Ink d={hexD(86, 36, 3.2)} fill="#c8324a" sw={1.6} offset={false} />
    <Ink d={hexD(114, 36, 3.2)} fill="#c8324a" sw={1.6} offset={false} />
    {/* googly eyes, a proud regal brow */}
    <Eye x={87} y={68} r={11} kind="googly" look={[0.4, -0.2]} />
    <Eye x={113} y={68} r={11} kind="googly" look={[0.4, -0.2]} />
    <Line pts={[[76, 56], [92, 59]]} sw={3.4} jitter={0.3} />
    <Line pts={[[108, 59], [124, 56]]} sw={3.4} jitter={0.3} />
    <Mouth x={101} y={84} w={18} kind="grin" />
    <Blush x={73} y={80} />
    <Blush x={127} y={80} />
    {/* its buzz: a whole swarm doing what it says */}
    <Line pts={[[192, 66], [184, 50], [188, 36], [176, 24]]} sw={1.6} jitter={0.4} opacity={0.45} />
    {SWARM.map(([x, y, s, r], i) => <TinyBee key={i} x={x} y={y} s={s} rot={r} cap={i % 2 === 0} />)}
    {!bare && (
      <>
        <Sparkle x={40} y={178} s={0.5} />
        <Sparkle x={162} y={182} s={0.45} />
      </>
    )}
  </>
);

// ───────────────────────────── scenes

/** A red-brick building block with windows and a flat-ish roof line. */
function Block({ x, y, w, h, fill = '#a54a3a', lit = '#ffe9a0', cols, rows }: { x: number; y: number; w: number; h: number; fill?: string; lit?: string; cols: number; rows: number }) {
  const dx = (w - 8) / cols;
  const dy = (h - 10) / rows;
  return (
    <g>
      <Ink d={`M${x},${y} L${x + w},${y} L${x + w},210 L${x},210Z`} fill={fill} sw={3} />
      <Bricks x={x} y={y} w={w} h={h} row={6} opacity={0.22} />
      <Windows x={x + 6} y={y + 6} cols={cols} rows={rows} dx={dx} dy={dy} w={dx * 0.5} h={dy * 0.55} fill={lit} />
    </g>
  );
}

/** A mill chimney. */
function Chimney({ x, y, h, w = 10, fill = '#8f3f32' }: { x: number; y: number; h: number; w?: number; fill?: string }) {
  return (
    <g>
      <Ink d={`M${x - w / 2},${y + h} L${x - w * 0.36},${y} L${x + w * 0.36},${y} L${x + w / 2},${y + h}Z`} fill={fill} sw={2.8} />
      <Ink d={`M${x - w * 0.5},${y} L${x + w * 0.5},${y} L${x + w * 0.5},${y + 4} L${x - w * 0.5},${y + 4}Z`} fill={fill} sw={2.4} offset={false} />
    </g>
  );
}

const pigeon3Rare: Scene = {
  w: 220,
  h: 200,
  title: 'Every Line at Once',
  draw: () => (
    <>
      <Sky w={220} h={200} top="#1e1a3c" bottom="#6a5aa0" />
      {/* storm clouds and a fork of lightning */}
      <Cloud x={30} y={20} s={0.9} fill="#4a4670" />
      <Cloud x={190} y={16} s={1} fill="#3e3a62" />
      <Cloud x={112} y={8} s={0.7} fill="#56507e" />
      <Crackle pts={[[188, 26], [178, 44], [188, 48], [172, 72]]} sw={2.6} />
      <Crackle pts={[[24, 30], [32, 46], [22, 50], [30, 66]]} sw={2.2} />
      {/* the city: warehouses and a mill chimney, lit up */}
      <Chimney x={14} y={66} h={60} w={12} />
      <Block x={-6} y={100} w={52} h={80} cols={3} rows={4} />
      <Block x={168} y={92} w={58} h={90} fill="#94432f" cols={3} rows={5} />
      <Block x={44} y={118} w={30} h={60} fill="#7f3b30" cols={2} rows={3} />
      <Block x={146} y={120} w={26} h={60} fill="#8a4235" cols={1} rows={3} />
      <Rain x0={0} x1={220} y0={0} y1={170} n={34} len={8} seed={4} />
      {/* wet street and the tram tracks */}
      <Ink d="M-6,150 L226,150 L226,206 L-6,206Z" fill="#4c4a62" sw={3} />
      <Tone d="M-6,176 L226,176 L226,206 L-6,206Z" fill="#3c3a52" />
      <Line pts={[[-6, 172], [226, 172]]} sw={2.4} jitter={0} />
      <Line pts={[[-6, 178], [226, 178]]} sw={2.4} jitter={0} />
      <Tone d="M20,186 Q60,182 100,186 Q60,190 20,186Z" fill="#fff04d" opacity={0.45} />
      <Tone d="M120,186 Q160,182 200,186 Q160,190 120,186Z" fill="#fff04d" opacity={0.45} />
      {/* tram poles */}
      <Line pts={[[8, 150], [8, 24]]} sw={3.4} jitter={0} />
      <Line pts={[[212, 150], [212, 20]]} sw={3.4} jitter={0} />
      <Glow id="pg3s-glow" cx={110} cy={70} rx={100} ry={70} color="#fff27a" opacity={0.45} />
      {/* the Titan, a foot on each tram */}
      <Mon id="pigeon3" x={14} y={4} s={0.92} />
      {/* the inspector, very small, very cross, stood between the trams right under it */}
      <g transform="translate(-96 6)">
        <Blob cx={204} cy={176} rx={5} ry={7} fill="#2e3a5a" sw={2.4} />
        <Blob cx={204} cy={166} rx={4} ry={4} fill="#ffd9b8" sw={2.2} />
        <Ink d="M199,163 L209,163 L208,160 L200,160Z" fill="#2e3a5a" sw={1.8} offset={false} />
        <Line pts={[[209, 172], [214, 162]]} sw={2.2} jitter={0} />
        <Ink d="M210,154 h8 v6 h-8Z" fill="#fff" sw={1.6} offset={false} />
      </g>
      <Sparkle x={200} y={60} s={0.4} fill="#fff" />
      <Sparkle x={58} y={88} s={0.35} fill="#fff" />
    </>
  ),
};

const bee3Rare: Scene = {
  w: 220,
  h: 200,
  title: 'The Whole City Hive',
  draw: () => (
    <>
      <Sky w={220} h={200} top="#ff9a5a" bottom="#ffe6a0" />
      <Glow id="bee3s-sun" cx={110} cy={110} rx={120} ry={90} color="#fff3b0" opacity={0.8} />
      <Cloud x={30} y={26} s={0.7} fill="#ffd2a8" />
      <Cloud x={196} y={34} s={0.8} fill="#ffc69a" />
      {/* the skyline: mills, chimneys, terraces */}
      <Chimney x={22} y={70} h={70} w={12} />
      <Chimney x={198} y={62} h={78} w={13} />
      <Blob cx={30} cy={56} rx={8} ry={5} fill="#e8dccb" sw={2.2} />
      <Blob cx={40} cy={46} rx={6} ry={4} fill="#efe6d8" sw={2} />
      {/* the old mill, with a hive built into its side */}
      <g>
        <Ink d="M130,100 L222,100 L222,206 L130,206Z" fill="#b5523f" sw={3.2} />
        <Bricks x={130} y={100} w={92} h={100} row={6} opacity={0.25} />
        <Windows x={136} y={108} cols={5} rows={4} dx={17} dy={18} w={9} h={11} fill="#ffe08a" />
        <Comb x={150} y={118} r={9} cols={4} rows={3} full={[1, 3, 4, 8, 10]} />
        <Drop x={168} y={162} s={0.5} fill={BE.honey} />
        <Drop x={190} y={158} s={0.4} fill={BE.honey} />
      </g>
      <g>
        <Ink d="M-6,116 L70,116 L70,206 L-6,206Z" fill="#a54a3a" sw={3.2} />
        <Bricks x={-6} y={116} w={76} h={90} row={6} opacity={0.25} />
        <Windows x={2} y={124} cols={4} rows={3} dx={17} dy={18} w={9} h={11} fill="#ffe08a" />
      </g>
      {/* terraces along the canal */}
      {[64, 84, 104].map((x, i) => (
        <g key={i}>
          <Poly pts={[[x, 150], [x + 20, 150], [x + 20, 180], [x, 180]]} fill={i % 2 ? '#c05a46' : '#a94e3c'} sw={2.6} />
          <Poly pts={[[x - 1, 150], [x + 10, 142], [x + 21, 150]]} fill="#5e5872" sw={2.4} />
          <Windows x={x + 4} y={156} cols={2} rows={1} dx={7} dy={0} w={5} h={6} fill="#ffe08a" />
        </g>
      ))}
      {/* the canal */}
      <Water y={176} w={220} h={200} fill="#6fa3c8" amp={2.2} period={18} />
      <Tone d="M70,186 Q110,182 150,186 Q110,190 70,186Z" fill="#ffd86b" opacity={0.6} />
      {/* the great bee over it all */}
      <Mon id="bee3" x={32} y={-2} s={0.78} />
      {/* worker bees streaming in and out of the city */}
      {([[12, 88, 0.55, -20], [6, 160, 0.5, 10], [204, 90, 0.55, 20], [212, 176, 0.45, -10], [120, 190, 0.45, 0], [60, 192, 0.4, 10], [100, 6, 0.45, 0], [188, 6, 0.4, -20]] as [number, number, number, number][]).map(([x, y, s, r], i) => (
        <TinyBee key={i} x={x} y={y} s={s} rot={r} cap={i % 3 === 0} />
      ))}
      <Line pts={[[8, 96], [20, 106], [12, 118], [24, 130]]} sw={1.6} jitter={0.4} opacity={0.45} />
      <Line pts={[[206, 98], [196, 110], [208, 122]]} sw={1.6} jitter={0.4} opacity={0.45} />
    </>
  ),
};

export const MC_H_RECIPES: Record<string, Recipe> = { pigeon3, bee2, bee3 };
export const MC_H_SCENES: Record<string, Scene> = { 'pigeon3-244': pigeon3Rare, 'bee3-246': bee3Rare };
