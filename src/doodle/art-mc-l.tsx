// Set 2 Manchester evolution art.
// 058 Cold Shoulder → 259 Frosty Reception (an icy glare that freezes the bread where it lies)
// → 260 Blizzard Swan (an ice queen: crystal wings, ice tiara, freezes Salford Quays solid).
// 043 Drizzlord → 261 Drizzle King (cloud cape, rain crown, a court of grumpy drizzle clouds).
// 045 Conker Bonker → 262 Conker Crusher (a bowling-ball conker on a rope, a map of 298 lost nuts).
// 047 Plughole Pete → 263 Plughole Phantom (rises from the plughole, legs across the whole bathroom).
// 050 Puddle Jumper → 264 Puddle Diver (goggles on, head first into a puddle signposted to Rochdale).
// Family looks: the swan keeps its white body, zipped orange beak and nose-in-the-air stare; the slug its
// tan body and sleepy stalk eyes; the squirrel its grey fur, leafy tail and conker; the spider its purple
// body, googly eyes and pink towel; the mallard its green head, white collar and yellow wellies.
import type { ReactNode } from 'react';
import type { Recipe } from './monsters';
import { Blob, Blush, Drop, Eye, Ground, Icicle, Ink, Leaf, Line, Mouth, Poly, Scribble, Shape, Snowflake, Sparkle, Stub, Swirl, Ticks, Wisp, blob, usePen } from './parts';
import { Boat, Cloud, FarGull, Mon, Sky, Tone, Water, Windows, type P, type Scene } from './scenekit';

const SW = { body: '#fbfbff', wing: '#eef3fb', ice: '#a8e4f7', iceDeep: '#93dbea', beak: '#ff8a3d', knob: '#2f2c3a' };
const SL = { body: '#c9a77f', dark: '#8a6a45', cloud: '#b4bccd', cloudDark: '#8f98ad', gold: '#ffd34d' };
const SQ = { fur: '#b8bccb', dark: '#a1a6b8', belly: '#f4f1ea', conker: '#9b4f25', shine: '#e8b089' };
const SP = { body: '#5a4a66', leg: '#4a3c56', towel: '#ffb3cf', ghost: '#e9e2f7' };
const MA = { body: '#d2d5e0', head: '#3fae6a', chest: '#a8735a', wing: '#b7a998', welly: '#ffd23f', bill: '#ffd23f' };

/** Un-outlined tone patch that goes through the pen. */
function Patch(p: { cx: number; cy: number; rx: number; ry: number; fill: string; opacity?: number; rot?: number }) {
  const pen = usePen();
  return <ellipse cx={p.cx} cy={p.cy} rx={p.rx} ry={p.ry} fill={pen.fill(p.fill)} opacity={p.opacity} transform={p.rot ? `rotate(${p.rot} ${p.cx} ${p.cy})` : undefined} />;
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

function Txt({ x, y, size, children, rot = 0, anchor = 'middle' }: { x: number; y: number; size: number; children: ReactNode; rot?: number; anchor?: 'middle' | 'start' }) {
  const pen = usePen();
  return (
    <text x={x} y={y} fontSize={size} fontFamily="Permanent Marker, cursive" textAnchor={anchor} fill={pen.ink} transform={rot ? `rotate(${rot} ${x} ${y})` : undefined}>
      {children}
    </text>
  );
}

// ───────────────────────────── the swans

/** An icy stare: white eye, pale-blue iris, pinprick pupil, a flat lid of utter disdain. */
function IceEye({ x, y, r, look = [0, 0], lid = SW.wing }: { x: number; y: number; r: number; look?: P; lid?: string }) {
  const pen = usePen();
  return (
    <>
      <Blob cx={x} cy={y} rx={r} ry={r * 0.92} fill="#fff" sw={3.2} />
      <circle cx={x + look[0] * r * 0.35} cy={y + look[1] * r * 0.35} r={r * 0.58} fill={pen.fill('#6fc8e8')} />
      <circle cx={x + look[0] * r * 0.45} cy={y + look[1] * r * 0.45} r={r * 0.24} fill={pen.ink} />
      <circle cx={x - r * 0.28} cy={y - r * 0.1} r={r * 0.14} fill="#fff" />
      {/* the lid, half down: unimpressed */}
      <Ink d={`M${x - r * 1.05},${y - r * 0.05} Q${x},${y - r * 1.35} ${x + r * 1.05},${y - r * 0.05} Z`} fill={lid} sw={3} offset={false} />
    </>
  );
}

/** Frost rays bursting off the eye rim. */
function FrostRays({ x, y, r, angs }: { x: number; y: number; r: number; angs: number[] }) {
  const pen = usePen();
  return (
    <>
      {!pen.redpen && <circle cx={x} cy={y} r={r + 6} fill="#bfeeff" opacity={0.7} />}
      {angs.map((a) => {
        const c = Math.cos((a * Math.PI) / 180), s = Math.sin((a * Math.PI) / 180);
        const p0: P = [x + c * (r + 4), y + s * (r + 4)], p1: P = [x + c * (r + 13), y + s * (r + 13)];
        return (
          <g key={a}>
            <Line pts={[p0, p1]} sw={4.4} jitter={0} />
            <Line pts={[p0, p1]} sw={2} color="#bfeeff" jitter={0} />
          </g>
        );
      })}
    </>
  );
}

/** A slice of bread frozen inside a block of ice. */
function FrozenBread({ x, y, s = 1, rot = 0, loaf }: { x: number; y: number; s?: number; rot?: number; loaf?: boolean }) {
  const pen = usePen();
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      {loaf ? (
        <>
          <Ink d="M-26,12 L-26,-4 Q-28,-18 -10,-20 Q0,-24 10,-20 Q28,-18 26,-4 L26,12Z" fill="#e2a65a" sw={3.2} />
          <Line pts={[[-14, -16], [-10, -8]]} sw={2} jitter={0} />
          <Line pts={[[-2, -18], [2, -9]]} sw={2} jitter={0} />
          <Line pts={[[10, -17], [14, -8]]} sw={2} jitter={0} />
        </>
      ) : (
        <>
          <Ink d="M-15,13 L-15,-3 Q-22,-7 -18,-14 Q-9,-22 0,-17 Q9,-22 18,-14 Q22,-7 15,-3 L15,13Z" fill="#d9a35a" sw={3} />
          <Ink d="M-10,9 L-10,-4 Q-15,-7 -12,-11 Q-6,-16 0,-12 Q6,-16 12,-11 Q15,-7 10,-4 L10,9Z" fill="#fff0c8" sw={0} offset={false} />
        </>
      )}
      {/* the ice block */}
      <rect x={loaf ? -34 : -24} y={-28} width={loaf ? 68 : 48} height={loaf ? 48 : 48} rx={6} fill={pen.redpen ? 'none' : '#bfeaff'} opacity={0.45} />
      <Ink d={loaf ? 'M-34,-22 Q-34,-28 -28,-28 L28,-28 Q34,-28 34,-22 L34,14 Q34,20 28,20 L-28,20 Q-34,20 -34,14Z' : 'M-24,-22 Q-24,-28 -18,-28 L18,-28 Q24,-28 24,-22 L24,14 Q24,20 18,20 L-18,20 Q-24,20 -24,14Z'} fill="none" sw={3.2} />
      <Line pts={[[loaf ? -28 : -18, -22], [loaf ? -20 : -12, -22]]} sw={2.4} color="#fff" jitter={0} />
      <Line pts={[[loaf ? -28 : -18, -16], [loaf ? -28 : -18, -8]]} sw={2.4} color="#fff" jitter={0} />
      <Line pts={[[loaf ? 16 : 8, 4], [loaf ? 24 : 14, -4], [loaf ? 22 : 12, 12]]} sw={1.4} jitter={0} opacity={0.6} />
    </g>
  );
}

/** A busking wing: lifted off the back and arched right over in a wave, its top curling back, a fringe of
 *  long fluffed-up feathers trailing down to the tail, frost along every edge. (dx, dy) shifts it. */
const BUSK_OUT: P[] = [
  [114, 146], [114, 118], [106, 90], [90, 66], [70, 52], [50, 50], [36, 58], [32, 72], [40, 80], [26, 86], [30, 98], [16, 102], [22, 114], [8, 118], [16, 130], [6, 138], [24, 144], [60, 150], [96, 150],
];
const BUSK_ROWS: P[][] = [
  [[104, 140], [102, 112], [92, 88], [76, 70], [56, 62], [42, 68]],
  [[88, 146], [86, 120], [76, 98], [60, 84], [44, 86]],
  [[70, 148], [68, 126], [56, 110], [40, 104]],
];
/** A row of feathers: each one a little rounded tip, overlapping the next along the path. */
function FeatherRow({ pts }: { pts: P[] }) {
  let d = '';
  for (let i = 0; i < pts.length - 1; i++) {
    const [x0, y0] = pts[i], [x1, y1] = pts[i + 1];
    const len = Math.hypot(x1 - x0, y1 - y0);
    const n = Math.max(1, Math.round(len / 10));
    const nx = -(y1 - y0) / len, ny = (x1 - x0) / len;
    for (let k = 0; k < n; k++) {
      const a: P = [x0 + ((x1 - x0) * k) / n, y0 + ((y1 - y0) * k) / n];
      const b: P = [x0 + ((x1 - x0) * (k + 1)) / n, y0 + ((y1 - y0) * (k + 1)) / n];
      const c: P = [(a[0] + b[0]) / 2 + nx * 9, (a[1] + b[1]) / 2 + ny * 9];
      d += `M${a[0].toFixed(1)},${a[1].toFixed(1)} Q${c[0].toFixed(1)},${c[1].toFixed(1)} ${b[0].toFixed(1)},${b[1].toFixed(1)} `;
    }
  }
  return <Ink d={d} fill="none" sw={2.2} offset={false} opacity={0.75} />;
}
function BuskWing({ dx = 0, dy = 0, fill = SW.wing, detail = true }: { dx?: number; dy?: number; fill?: string; detail?: boolean }) {
  const t = (pts: P[]): P[] => pts.map(([x, y]) => [x + dx, y + dy]);
  return (
    <g>
      <Shape pts={t(BUSK_OUT)} fill={fill} sw={4} tension={1} sketch />
      {/* frost on the feather tips */}
      {[[[40, 60], [36, 68], [40, 76]], [[34, 86], [32, 94]], [[22, 100], [22, 110]], [[12, 116], [16, 126]], [[10, 134], [20, 140]]].map((pts, i) => (
        <Line key={i} pts={t(pts as P[])} sw={3.4} color={SW.ice} jitter={0} />
      ))}
      {detail && (
        <>
          {/* rows of overlapping feathers following the arch, ruffled up */}
          {BUSK_ROWS.map((row, r) => <FeatherRow key={r} pts={t(row)} />)}
          {/* the splits between the long trailing feathers */}
          {[[[40, 90], [30, 84]], [[34, 104], [18, 98]], [[30, 118], [10, 114]], [[32, 132], [8, 133]]].map((pts, i) => (
            <Line key={i} pts={t(pts as P[])} sw={2.2} jitter={0.3} opacity={0.75} />
          ))}
          <Line pts={t([[110, 128], [106, 102], [94, 80], [78, 64]])} sw={2.8} color={SW.ice} jitter={0.3} />
        </>
      )}
    </g>
  );
}

const swan2: Recipe = ({ bare }) => (
  <>
    {!bare && (
      <>
        {/* the puddle, frozen solid */}
        <Ink d={blob(100, 178, 94, 13, { wob: 0.03 })} fill="#d3f3fc" sw={3.2} />
        <Line pts={[[22, 180], [40, 176], [50, 184]]} sw={1.6} jitter={0} opacity={0.6} />
        <Line pts={[[110, 188], [124, 182], [140, 186]]} sw={1.6} jitter={0} opacity={0.6} />
        <Snowflake x={186} y={108} s={0.55} />
        <Snowflake x={196} y={24} s={0.6} />
      </>
    )}
    <Glow id="sw2-glow" cx={90} cy={100} rx={84} ry={70} color="#bfeeff" opacity={0.6} />
    {/* the far wing, peeking up behind */}
    <BuskWing dx={-12} dy={-12} fill="#dfe8f4" detail={false} />
    {/* tail point, now an icicle */}
    <Poly pts={[[30, 158], [6, 140], [14, 136], [36, 148]]} fill={SW.body} sw={3.8} />
    <Icicle x={16} y={144} len={12} w={5} />
    {/* the body, riding low on the ice */}
    <Ink d="M24,158 Q32,136 76,136 Q128,134 154,150 Q168,162 152,172 Q100,184 46,178 Q20,172 24,158Z" fill={SW.body} sketch />
    {/* the near wing: raised and arched in full threat display */}
    <BuskWing />
    {[[22, 142, 12], [40, 148, 16], [62, 151, 12], [84, 151, 18], [104, 150, 11]].map(([x, y, l], i) => (
      <Icicle key={i} x={x} y={y} len={l} w={6} />
    ))}
    {/* long S-neck, nose VERY high */}
    <Ink d="M126,156 Q152,128 138,100 Q126,76 138,56 L162,58 Q152,76 162,98 Q178,130 154,160Z" fill={SW.body} />
    <Line pts={[[146, 104], [152, 116]]} sw={1.6} opacity={0.5} jitter={0} />
    <Blob cx={152} cy={48} rx={24} ry={18} rot={-10} fill={SW.body} sketch />
    {/* the frost crest: it's growing a tiara */}
    <Poly pts={[[136, 36], [138, 24], [144, 32], [150, 18], [156, 31], [162, 22], [164, 35]]} fill={SW.ice} sw={2.8} />
    {/* nose in the air, beak zipped */}
    <Shape pts={[[164, 38], [186, 22], [192, 30], [170, 54]]} fill={SW.beak} tension={0.5} />
    <Blob cx={166} cy={43} rx={5} ry={6.5} fill={SW.knob} sw={2.4} />
    {[0, 1, 2].map((i) => (
      <Line key={i} pts={[[171 + i * 5, 36 - i * 3.5], [175 + i * 5, 42 - i * 3.5]]} sw={1.6} jitter={0} />
    ))}
    {/* the stare that freezes puddles. and bread. and you. */}
    <Line pts={[[150, 60], [166, 104], [176, 146]]} sw={5} color="#bfeeff" jitter={0} opacity={0.7} />
    <Line pts={[[150, 60], [166, 104], [176, 146]]} sw={1.6} color={SW.iceDeep} jitter={0} opacity={0.9} />
    <FrostRays x={146} y={48} r={11} angs={[95, 125, 155, 185]} />
    <IceEye x={146} y={48} r={11} look={[0.3, 0.8]} />
    <Blush x={140} y={66} r={5} />
    {/* the bread in question, frozen solid where it landed */}
    <FrozenBread x={176} y={166} s={0.72} rot={8} />
    <Snowflake x={190} y={136} s={0.45} />
    {!bare && <Sparkle x={24} y={190} s={0.4} fill="#fff" />}
  </>
);

/** A long white flight feather tipped with an ice crystal. Drawn along +x from its root. */
function IceFeather({ x, y, a, L, w, fill = SW.body }: { x: number; y: number; a: number; L: number; w: number; fill?: string }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${a})`}>
      <Poly pts={[[L * 0.62, -w * 0.42], [L * 1.18, -w * 0.12], [L * 1.3, 0], [L * 1.18, w * 0.12], [L * 0.62, w * 0.42]]} fill={SW.ice} sw={2.8} />
      <Shape pts={[[0, -w / 2], [L * 0.55, -w * 0.58], [L * 0.86, -w * 0.3], [L, 0], [L * 0.86, w * 0.3], [L * 0.55, w * 0.58], [0, w / 2]]} fill={fill} sw={3.6} tension={0.8} />
      <Line pts={[[L * 0.1, 0], [L * 0.72, 0]]} sw={1.6} color="#93b8c8" jitter={0} />
    </g>
  );
}

/** One whole spread wing: a fan of ice feathers, a row of coverts, the arm on top. s = 1 for the left wing, -1 for the right. */
function IceWing({ x, y, side }: { x: number; y: number; side: 1 | -1 }) {
  const m = (a: number) => (side === 1 ? a : -180 - a);
  const prim: [number, number][] = [[-178, 54], [-165, 60], [-152, 64], [-139, 66], [-126, 64], [-113, 58], [-100, 50]];
  // the covert fan: a scalloped sector covering the inner half of the flight feathers
  const fan: P[] = [[x + side * 6, y + 10]];
  for (let i = 0; i <= 12; i++) {
    const a = (m(-186 + i * 8) * Math.PI) / 180;
    const r = i % 2 ? 36 : 42;
    fan.push([x + Math.cos(a) * r, y + Math.sin(a) * r]);
  }
  fan.push([x + side * 4, y - 6]);
  const chev = (a0: number, r: number) => {
    const a = (m(a0) * Math.PI) / 180;
    return [x + Math.cos(a) * r, y + Math.sin(a) * r];
  };
  return (
    <>
      {prim.map(([a, L], i) => (
        <IceFeather key={'p' + i} x={x} y={y} a={m(a)} L={L} w={26} />
      ))}
      <Shape pts={fan} fill={SW.wing} sw={4} tension={0.55} sketch />
      {[[-170, 28], [-150, 30], [-130, 30], [-110, 26], [-160, 16], [-130, 16]].map(([a0, r], i) => {
        const [cx, cy] = chev(a0, r);
        return <Line key={i} pts={[[cx - 5, cy - 2], [cx, cy + 4], [cx + 5, cy - 2]]} sw={2} jitter={0.3} />;
      })}
      <Scribble x={x - side * 18} y={y - 22} w={22} h={6} n={5} color={SW.iceDeep} opacity={0.8} sw={2} rot={side * 40} />
    </>
  );
}

const swan3: Recipe = ({ bare }) => (
  <>
    <Glow id="sw3-glow" cx={100} cy={92} rx={98} ry={80} color="#bfeeff" opacity={0.8} />
    {!bare && (
      <>
        <Ink d={blob(100, 184, 96, 12, { wob: 0.03 })} fill="#d3f3fc" sw={3.2} />
        <Snowflake x={14} y={150} s={0.7} />
        <Snowflake x={188} y={150} s={0.6} />
      </>
    )}
    {/* the blizzard she brings with her */}
    <Swirl x={18} y={124} s={0.8} rot={-30} />
    <Swirl x={182} y={120} s={0.7} rot={200} />
    <IceWing x={80} y={122} side={1} />
    <IceWing x={120} y={122} side={-1} />
    {/* a proper swan body, floating: low and wide, the breast pushed proudly forward */}
    <Blob cx={100} cy={160} rx={50} ry={22} fill={SW.body} sketch />
    <Line pts={[[58, 154], [72, 162], [80, 172]]} sw={2.2} jitter={0.3} opacity={0.6} />
    <Line pts={[[142, 154], [128, 162], [120, 172]]} sw={2.2} jitter={0.3} opacity={0.6} />
    <Blob cx={100} cy={146} rx={26} ry={24} fill={SW.body} sketch />
    <Scribble x={90} y={156} w={20} h={7} n={5} color={SW.iceDeep} opacity={0.7} sw={2.2} rot={-14} />
    {/* the ice she floats on, freezing up round her */}
    <Line pts={[[46, 172], [70, 178], [100, 180], [130, 178], [154, 172]]} sw={3} color={SW.ice} jitter={0.3} />
    {[[62, 176, 9], [88, 180, 12], [112, 180, 8], [138, 176, 10]].map(([x, y, l], i) => (
      <Icicle key={i} x={x} y={y} len={l} w={5} />
    ))}
    {/* a snowflake brooch */}
    <Blob cx={100} cy={146} rx={8} ry={8} fill={SW.ice} sw={2.8} />
    <Snowflake x={100} y={146} s={0.55} />
    {/* the long, elegant S of a neck */}
    <Ink d="M90,136 Q76,110 92,90 Q106,72 96,56 L114,52 Q126,72 110,94 Q98,112 110,134Z" fill={SW.body} />
    <Line pts={[[110, 72], [106, 84]]} sw={1.6} opacity={0.5} jitter={0} />
    <Blob cx={104} cy={46} rx={21} ry={16} rot={-8} fill={SW.body} sketch />
    {/* ice tiara */}
    <Poly pts={[[86, 36], [86, 24], [93, 30], [99, 14], [105, 28], [112, 18], [116, 32]]} fill={SW.ice} sw={3} />
    <Blob cx={99} cy={28} rx={3} ry={3} fill="#7fd7ff" sw={1.8} />
    {/* nose in the air: no comment */}
    <Shape pts={[[116, 38], [140, 22], [146, 30], [122, 52]]} fill={SW.beak} tension={0.5} />
    <Blob cx={118} cy={42} rx={5} ry={6} fill={SW.knob} sw={2.4} />
    {[0, 1, 2].map((i) => (
      <Line key={i} pts={[[125 + i * 5, 36 - i * 3.5], [129 + i * 5, 42 - i * 3.5]]} sw={1.6} jitter={0} />
    ))}
    <FrostRays x={102} y={46} r={9.5} angs={[150, 190, 230]} />
    <IceEye x={102} y={46} r={9.5} look={[0.7, -0.3]} />
    <Blush x={92} y={56} r={4} />
    {/* the loaf. she remembers. */}
    {!bare && <FrozenBread x={168} y={168} s={0.62} rot={6} loaf />}
    <Sparkle x={150} y={16} s={0.45} fill="#fff" />
    <Sparkle x={50} y={22} s={0.35} fill="#fff" />
  </>
);

/** Salford Quays: modern blocks of glass across the frozen basin. */
function Quays() {
  return (
    <>
      {/* a tall glass block with a slanted top */}
      <Ink d="M4,120 L4,40 L36,30 L36,120Z" fill="#a9c2d6" sw={3} />
      <Windows x={9} y={46} cols={3} rows={8} dx={9} dy={9} w={5} h={6} fill="#e6f4ff" />
      {/* the angular steel theatre */}
      <Ink d="M30,120 L36,72 L58,62 L80,70 L86,120Z" fill="#c4c8d2" sw={3} />
      <Line pts={[[42, 74], [44, 118]]} sw={1.6} opacity={0.5} jitter={0} />
      <Line pts={[[58, 66], [58, 118]]} sw={1.6} opacity={0.5} jitter={0} />
      <Line pts={[[72, 70], [72, 118]]} sw={1.6} opacity={0.5} jitter={0} />
      {/* the shard-shaped museum across the water */}
      <Ink d="M150,120 L156,64 L176,84 L186,50 L204,92 L214,120Z" fill="#b8bfcc" sw={3} />
      <Line pts={[[168, 80], [170, 118]]} sw={1.6} opacity={0.5} jitter={0} />
      {/* a block of flats on the right */}
      <Ink d="M196,120 L196,58 L226,58 L226,120Z" fill="#9fb4c8" sw={3} />
      <Windows x={200} y={64} cols={2} rows={6} dx={10} dy={9} w={6} h={6} fill="#e6f4ff" />
      {/* the lifting footbridge */}
      <Ink d="M88,116 L94,82 L100,82 L100,116Z" fill="#f4f4f8" sw={2.6} />
      <Ink d="M140,116 L140,82 L146,82 L152,116Z" fill="#f4f4f8" sw={2.6} />
      <Line pts={[[90, 112], [150, 112]]} sw={4} jitter={0} />
      <Line pts={[[97, 84], [120, 104], [143, 84]]} sw={1.6} jitter={0} opacity={0.7} />
    </>
  );
}

const swan3Rare: Scene = {
  w: 220,
  h: 200,
  title: 'The Big Freeze at the Quays',
  draw: () => (
    <>
      <Sky w={220} h={200} top="#55699c" bottom="#dcecf6" />
      {/* the blizzard rolling in */}
      {[[20, 70], [44, 96], [180, 40], [204, 60], [150, 14], [70, 12], [8, 108]].map(([x, y], i) => (
        <Line key={i} pts={[[x, y], [x + 10, y + 6]]} sw={1.8} color="#ffffff" jitter={0} opacity={0.8} />
      ))}
      <Cloud x={30} y={22} s={0.8} fill="#cfd8ea" />
      <Cloud x={188} y={18} s={0.9} fill="#c2cde4" />
      <Quays />
      {/* the basin, frozen solid */}
      <Water y={118} w={220} h={200} fill="#d6f1fb" amp={1.2} period={30} />
      <Tone d="M-6,128 Q60,124 120,130 Q180,134 226,128 L226,140 Q160,146 100,142 Q40,138 -6,142Z" fill="#ffffff" opacity={0.6} />
      {/* cracks spreading out across the ice */}
      <Line pts={[[110, 150], [80, 160], [60, 158], [30, 170]]} sw={1.8} jitter={0.6} opacity={0.7} />
      <Line pts={[[110, 150], [150, 164], [190, 160], [214, 172]]} sw={1.8} jitter={0.6} opacity={0.7} />
      <Line pts={[[80, 160], [72, 182]]} sw={1.4} jitter={0.6} opacity={0.6} />
      <Line pts={[[150, 164], [160, 190]]} sw={1.4} jitter={0.6} opacity={0.6} />
      {/* a boat, stuck fast */}
      <Boat x={196} y={136} s={0.7} hull="#ff8a6b" sail="#fffaf0" />
      <Icicle x={190} y={140} len={8} w={4} />
      <Icicle x={202} y={140} len={10} w={4} />
      <FarGull x={60} y={46} s={0.5} />
      <Mon id="swan3" x={22} y={10} s={0.88} />
      {/* the quayside railing, iced over */}
      <Line pts={[[-4, 166], [52, 160]]} sw={3} jitter={0.3} />
      {[2, 18, 34, 50].map((x, i) => (
        <g key={i}>
          <Line pts={[[x, 166 - i * 1.5], [x, 190]]} sw={3} jitter={0} />
          <Icicle x={x + 6} y={164 - i * 1.5} len={7} w={3.5} />
        </g>
      ))}
      <Line pts={[[-4, 190], [56, 190]]} sw={4} jitter={0} />
      {/* the sign, for anyone wondering where this is */}
      <Ink d="M10,132 L58,132 L58,150 L10,150Z" fill="#2f5e8f" sw={2.8} />
      <text x={34} y={140} fontSize={6.4} fontFamily="Permanent Marker, cursive" textAnchor="middle" fill="#fffaf0">SALFORD</text>
      <text x={34} y={147.5} fontSize={6.4} fontFamily="Permanent Marker, cursive" textAnchor="middle" fill="#fffaf0">QUAYS</text>
      <Line pts={[[33, 150], [33, 160]]} sw={3} jitter={0} />
      {/* the loaf that started it all */}
      <FrozenBread x={186} y={176} s={0.7} rot={-8} loaf />
      <FrozenBread x={84} y={186} s={0.45} rot={14} />
      <Snowflake x={10} y={60} s={0.7} />
      <Snowflake x={210} y={96} s={0.6} />
      <Snowflake x={130} y={8} s={0.5} />
      <Snowflake x={64} y={110} s={0.45} />
    </>
  ),
};

// ───────────────────────────── 261 Drizzle King

/** A grumpy little drizzle cloud that does what it's told. */
function CourtCloud({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {[[-12, 22], [-2, 24], [8, 22], [16, 24]].map(([dx, dy], i) => (
        <Line key={i} pts={[[dx, dy], [dx - 3, dy + 10]]} sw={2.2} jitter={0} />
      ))}
      <Ink d="M-22,10 Q-28,0 -18,-4 Q-16,-16 -2,-14 Q6,-22 16,-12 Q28,-12 26,2 Q30,12 18,14 L-14,14 Q-24,16 -22,10Z" fill={SL.cloud} sw={3} />
      <Line pts={[[-8, 0], [-3, 2]]} sw={2} jitter={0} />
      <Line pts={[[10, 2], [5, 0]]} sw={2} jitter={0} />
      <Line pts={[[-4, 8], [6, 8]]} sw={2} jitter={0} />
    </g>
  );
}

const CAPE: [number, number, number, number][] = [[20, 132, 14, 12], [36, 116, 17, 15], [60, 104, 19, 16], [86, 102, 16, 14], [104, 112, 11, 10], [48, 134, 26, 14], [80, 126, 24, 14]];

const slug2: Recipe = ({ bare }) => (
  <>
    {!bare && <Ground x={100} y={186} w={170} />}
    {/* the court of drizzle */}
    <CourtCloud x={36} y={30} s={0.95} />
    <CourtCloud x={74} y={64} s={0.7} />
    {/* drizzle everywhere, forever */}
    {[[16, 92], [36, 110], [60, 100], [186, 26], [196, 70], [20, 130], [104, 30], [96, 96]].map(([x, y], i) => (
      <Line key={i} pts={[[x, y], [x - 4, y + 12]]} sw={2.4} jitter={0} />
    ))}
    {/* body rearing up, royally */}
    <Ink d="M10,184 Q10,152 54,148 Q96,144 108,108 Q116,76 146,74 Q184,76 186,114 Q186,162 158,184Z" fill={SL.body} sketch />
    <Ink d="M24,178 Q60,166 112,162 Q156,158 170,174" fill="none" sw={2.4} />
    <Scribble x={60} y={164} w={40} h={8} n={8} color={SL.dark} opacity={0.6} />
    {/* slime trail sheen */}
    <Line pts={[[124, 96], [118, 120]]} sw={3} color="#fff4dc" jitter={0} opacity={0.8} />
    {/* the cloud cape: a proper puffy rain cloud, draped over its back and pinned at the neck */}
    {CAPE.map(([x, y, rx, ry], i) => <Blob key={i} cx={x} cy={y} rx={rx} ry={ry} fill="#eef1f7" sw={4} seed={20 + i} />)}
    {CAPE.map(([x, y, rx, ry], i) => <Blob key={'f' + i} cx={x} cy={y} rx={rx - 3} ry={ry - 3} fill="#eef1f7" sw={0} seed={20 + i} />)}
    {/* grey, heavy underside */}
    <Ink d="M10,142 Q20,152 40,150 Q60,156 80,148 Q96,150 108,136 Q96,140 80,138 Q60,144 40,140 Q22,142 10,142Z" fill={SL.cloudDark} sw={0} offset={false} />
    <Patch cx={56} cy={136} rx={34} ry={6} fill={SL.cloud} opacity={0.9} />
    <Patch cx={40} cy={108} rx={9} ry={4} fill="#ffffff" opacity={0.95} />
    <Patch cx={68} cy={98} rx={8} ry={3.5} fill="#ffffff" opacity={0.95} />
    <Patch cx={90} cy={98} rx={6} ry={3} fill="#ffffff" opacity={0.95} />
    {/* the clasp: a gold raindrop */}
    <Blob cx={110} cy={112} rx={6} ry={6} fill={SL.gold} sw={2.6} />
    <Drop x={110} y={113} s={0.35} fill="#7fd7ff" />
    {/* drizzle, streaming off the cape onto the royal person and the ground */}
    {[[18, 152], [30, 156], [44, 156], [58, 158], [72, 154], [86, 152], [98, 146]].map(([x, y], i) => (
      <g key={i}>
        <Line pts={[[x, y], [x - 3, y + 10]]} sw={2.2} jitter={0} color="#5b8fc7" />
        <Line pts={[[x - 5, y + 16], [x - 7, y + 23]]} sw={2.2} jitter={0} color="#5b8fc7" />
      </g>
    ))}
    {/* stalk eyes */}
    <Line pts={[[140, 82], [126, 40]]} sw={4.4} />
    <Line pts={[[164, 82], [176, 42]]} sw={4.4} />
    <Eye x={124} y={34} r={12} kind="sleepy" look={[0, 0.3]} />
    <Eye x={178} y={36} r={12} kind="sleepy" look={[0, 0.3]} />
    {/* the crown of the rain */}
    <Poly pts={[[132, 82], [128, 50], [140, 64], [150, 40], [160, 64], [172, 50], [168, 82]]} fill={SL.gold} sw={3.6} />
    <Drop x={150} y={72} s={0.5} fill="#7fd7ff" />
    <Drop x={137} y={74} s={0.3} fill="#7fd7ff" />
    <Drop x={163} y={74} s={0.3} fill="#7fd7ff" />
    <Icicle x={140} y={80} len={8} w={4} />
    <Icicle x={160} y={80} len={10} w={4} />
    <Mouth x={160} y={128} w={20} kind="smirk" />
    <Blush x={142} y={118} />
    <Blush x={178} y={122} r={5} />
    <Snowflake x={186} y={150} s={0.7} />
    <Snowflake x={106} y={136} s={0.55} />
    {!bare && <Snowflake x={190} y={96} s={0.5} />}
  </>
);

// ───────────────────────────── 262 Conker Crusher

const squirrel2: Recipe = ({ bare }) => (
  <>
    {!bare && <Ground x={104} y={188} w={120} />}
    {/* even huger leafy tail */}
    <Ink d="M124,174 Q196,176 192,104 Q188,30 140,22 Q180,64 160,110 Q148,144 118,152Z" fill={SQ.fur} sketch />
    <Scribble x={164} y={76} w={22} h={14} color="#7f8496" opacity={0.6} rot={70} />
    <Scribble x={172} y={136} w={18} h={10} color="#7f8496" opacity={0.6} rot={40} />
    <Leaf x={150} y={26} s={1.1} rot={-50} />
    <Leaf x={182} y={60} s={1} rot={20} />
    <Leaf x={190} y={124} s={0.9} rot={60} />
    {/* bow legs braced */}
    <Stub x={78} y={166} w={18} h={16} fill={SQ.dark} foot={SQ.dark} />
    <Stub x={114} y={166} w={18} h={16} fill={SQ.dark} foot={SQ.dark} />
    <Blob cx={96} cy={134} rx={40} ry={40} fill={SQ.fur} sketch />
    <Blob cx={96} cy={144} rx={24} ry={26} fill={SQ.belly} />
    {/* the map of the 298 it lost */}
    <g transform="rotate(10 128 142)">
      <Ink d="M112,126 L146,124 L148,156 L114,158Z" fill="#fff6dc" sw={3} />
      {[[120, 134], [132, 132], [140, 140], [122, 148], [134, 150], [142, 132]].map(([x, y], i) => (
        <g key={i}>
          <Line pts={[[x - 3, y - 3], [x + 3, y + 3]]} sw={1.8} color="#ff5a5a" jitter={0} />
          <Line pts={[[x + 3, y - 3], [x - 3, y + 3]]} sw={1.8} color="#ff5a5a" jitter={0} />
        </g>
      ))}
    </g>
    <Stub x={128} y={124} w={13} h={18} rot={40} fill={SQ.dark} />
    {/* swinging arm, muscles and all */}
    <Ink d="M66,118 Q46,104 50,76 L64,74 Q64,96 80,108Z" fill={SQ.fur} sw={4} />
    <Blob cx={56} cy={72} rx={10} ry={9} fill={SQ.dark} />
    {/* the conker on its string, size of a bowling ball */}
    <Line pts={[[54, 66], [50, 56], [46, 50]]} sw={3} jitter={0} />
    <Line pts={[[8, 74], [14, 96], [26, 108]]} sw={2.6} opacity={0.6} jitter={0} />
    <Line pts={[[4, 50], [6, 66]]} sw={2.6} opacity={0.6} jitter={0} />
    <Blob cx={32} cy={42} rx={29} ry={28} fill={SQ.conker} sketch />
    <Patch cx={40} cy={54} rx={14} ry={9} fill="#7a3a18" opacity={0.7} rot={-20} />
    <Line pts={[[16, 30], [26, 22], [36, 20]]} sw={3.4} color={SQ.shine} jitter={0} />
    <circle cx={20} cy={40} r={2.6} fill="#fff6dc" />
    <Ticks x={32} y={42} r={32} n={4} from={20} to={110} len={7} />
    {/* head, with a sweatband */}
    <Poly pts={[[66, 66], [64, 30], [84, 54]]} fill={SQ.fur} />
    <Poly pts={[[126, 66], [130, 30], [108, 54]]} fill={SQ.fur} />
    <Blob cx={96} cy={78} rx={34} ry={28} fill={SQ.fur} sketch />
    <Ink d="M64,66 Q96,52 128,66 L128,74 Q96,60 64,74Z" fill="#ff5a5a" sw={3} />
    <Eye x={84} y={82} r={10} kind="angry" look={[-0.4, -0.2]} brow={-2} />
    <Eye x={108} y={82} r={10} kind="angry" look={[-0.4, -0.2]} brow={2} />
    <ellipse cx={96} cy={94} rx={4.4} ry={3.2} fill="#1d1a2b" />
    <Mouth x={96} y={100} w={14} kind="teeth" />
    <Blush x={70} y={94} />
    <Blush x={122} y={94} />
    {/* where WERE they */}
    <Blob cx={140} cy={26} rx={13} ry={12} fill="#fffaf0" sw={3} />
    <Blob cx={128} cy={44} rx={3.4} ry={3.4} fill="#fffaf0" sw={2.2} />
    <Txt x={140} y={33} size={18}>?</Txt>
    {/* a spiky conker case, split open */}
    {!bare && (
      <g>
        <Blob cx={42} cy={176} rx={12} ry={9} fill="#9be38f" sw={3} />
        {[[32, 168], [40, 166], [50, 168], [54, 176], [30, 178]].map(([x, y], i) => (
          <Line key={i} pts={[[x, y], [x + (x - 42) * 0.3, y - 4]]} sw={2} jitter={0} />
        ))}
      </g>
    )}
    <Leaf x={176} y={170} s={0.8} rot={-20} />
  </>
);

// ───────────────────────────── 263 Plughole Phantom

const spider2: Recipe = ({ bare }) => {
  // legs: [hip x, hip y, knee x, knee y, foot x, foot y]
  const legs: number[][] = [
    [86, 80, 40, 24, 6, 44],
    [84, 92, 26, 70, 4, 104],
    [86, 104, 30, 110, 14, 142],
    [90, 112, 54, 122, 40, 146],
  ];
  return (
    <>
      {!bare && (
        <>
          {/* bathroom tiles */}
          {[30, 60, 90, 120].map((y) => (
            <Line key={'h' + y} pts={[[0, y], [200, y]]} sw={1.4} opacity={0.25} jitter={0} />
          ))}
          {[40, 80, 120, 160].map((x) => (
            <Line key={'v' + x} pts={[[x, 0], [x, 140]]} sw={1.4} opacity={0.25} jitter={0} />
          ))}
        </>
      )}
      <Glow id="sp2-glow" cx={100} cy={92} rx={80} ry={70} color="#c9b2ff" opacity={0.7} />
      {/* the bath */}
      <Ink d="M4,146 L196,146 Q192,198 100,198 Q8,198 4,146Z" fill="#fffaf0" sw={4} />
      {/* rising out of the plughole like a ghost from a lamp */}
      <circle cx={100} cy={184} r={9} fill="#c9cdd8" stroke="#1d1a2b" strokeWidth={3} />
      <Line pts={[[94, 184], [106, 184]]} sw={2} jitter={0} />
      <Ink d="M100,180 Q84,172 92,160 Q100,150 82,142 Q66,134 74,122 L126,122 Q136,134 120,142 Q104,150 112,160 Q118,170 100,180Z" fill={SP.ghost} sw={3.4} />
      <Line pts={[[86, 134], [96, 140]]} sw={1.6} opacity={0.5} jitter={0} />
      <Line pts={[[104, 160], [100, 168]]} sw={1.6} opacity={0.5} jitter={0} />
      <Swirl x={130} y={168} s={0.5} rot={200} />
      <Swirl x={70} y={166} s={0.45} rot={-20} />
      {/* eight legs, across the whole bathroom */}
      {[-1, 1].map((s) =>
        legs.map(([hx, hy, kx, ky, fx, fy], i) => (
          <g key={`${s}${i}`}>
            <Line pts={[[100 + s * (hx - 100), hy], [100 + s * (kx - 100), ky], [100 + s * (fx - 100), fy]]} sw={6.4} jitter={0.5} />
            <Line pts={[[100 + s * (hx - 100), hy], [100 + s * (kx - 100), ky], [100 + s * (fx - 100), fy]]} sw={2.6} color="#7a6690" jitter={0} />
            <Blob cx={100 + s * (kx - 100)} cy={ky} rx={4} ry={4} fill={SP.leg} sw={2.2} />
          </g>
        )),
      )}
      {/* body, fading into ghost at the bottom */}
      <Blob cx={100} cy={106} rx={34} ry={30} fill={SP.body} sketch />
      <Patch cx={100} cy={112} rx={14} ry={14} fill="#7a6690" opacity={0.8} />
      <Wisp x={100} y={112} s={0.6} />
      {/* head */}
      <Blob cx={100} cy={68} rx={26} ry={20} fill={SP.body} />
      {/* the towel, now a dramatic hooded cloak */}
      <Ink d="M70,70 Q70,36 100,34 Q130,36 130,70 Q124,54 100,52 Q76,54 70,70Z" fill={SP.towel} sw={3.4} />
      <Line pts={[[78, 46], [90, 40]]} sw={1.6} opacity={0.6} jitter={0} />
      <Line pts={[[80, 64], [78, 72]]} sw={1.6} color="#ffd6e5" jitter={0} />
      <Eye x={88} y={70} r={9} kind="googly" look={[-0.3, 0.3]} />
      <Eye x={112} y={70} r={9} kind="googly" look={[0.3, 0.3]} />
      <Eye x={80} y={58} r={5} kind="googly" />
      <Eye x={120} y={58} r={5} kind="googly" />
      <Eye x={94} y={56} r={3.6} kind="googly" />
      <Eye x={106} y={56} r={3.6} kind="googly" />
      <Mouth x={100} y={84} w={16} kind="fangs" />
      <Wisp x={30} y={26} s={0.8} rot={-10} />
      <Wisp x={176} y={24} s={0.75} rot={10} />
      {/* the evicted rubber duck */}
      <Blob cx={160} cy={150} rx={9} ry={6} fill="#ffd23f" sw={2.6} />
      <Blob cx={166} cy={142} rx={5} ry={5} fill="#ffd23f" sw={2.4} />
      <Poly pts={[[170, 142], [176, 143], [170, 145]]} fill="#ff8a3d" sw={1.8} />
      <circle cx={166.5} cy={141} r={1.2} fill="#1d1a2b" />
      <Line pts={[[150, 140], [146, 132]]} sw={1.8} jitter={0} />
      <Line pts={[[154, 136], [154, 128]]} sw={1.8} jitter={0} />
      {/* steam */}
      {!bare && (
        <>
          <Line pts={[[40, 160], [36, 150], [42, 142]]} sw={2.2} opacity={0.5} jitter={0} />
          <Line pts={[[180, 164], [176, 156], [182, 148]]} sw={2.2} opacity={0.5} jitter={0} />
        </>
      )}
    </>
  );
};

// ───────────────────────────── 264 Puddle Diver

const mallard2: Recipe = ({ bare }) => (
  <>
    {/* the puddle, and whatever is under it */}
    <Ink d={blob(100, 180, 74, 14, { wob: 0.03 })} fill="#5aa8e8" sw={3.4} />
    <Patch cx={100} cy={182} rx={50} ry={7} fill="#2f6fb0" opacity={0.6} />
    {/* the signpost: this way to Rochdale */}
    {!bare && (
      <>
        <Line pts={[[178, 192], [178, 118]]} sw={4} jitter={0.4} />
        <Ink d="M154,98 L196,98 L196,122 L154,122Z" fill="#fffaf0" sw={3} />
        <Txt x={175} y={113} size={7.5}>ROCHDALE</Txt>
        <Poly pts={[[170, 126], [186, 126], [178, 138]]} fill="#ffd23f" sw={2.6} />
      </>
    )}
    {/* speed lines from on high */}
    {[[40, 10, 40, 40], [58, 30, 58, 60], [150, 6, 150, 34], [168, 30, 168, 62], [24, 50, 24, 74]].map(([a, b, c, d], i) => (
      <Line key={i} pts={[[a, b], [c, d]]} sw={2.6} opacity={0.6} jitter={0} />
    ))}
    {/* yellow wellies, kicking at the sky */}
    <Ink d="M84,58 L99,58 L99,24 L72,24 Q65,25 65,31 L65,35 L84,35Z" fill={MA.welly} sw={3.6} />
    <Ink d="M124,58 L109,58 L109,24 L136,24 Q143,25 143,31 L143,35 L124,35Z" fill={MA.welly} sw={3.6} />
    <Line pts={[[84, 50], [99, 50]]} sw={2} jitter={0} />
    <Line pts={[[109, 50], [124, 50]]} sw={2} jitter={0} />
    {/* curly drake tail */}
    <Line pts={[[104, 54], [104, 42], [98, 38], [100, 32], [106, 35]]} sw={3} />
    {/* body, plunging head first */}
    <Blob cx={104} cy={90} rx={32} ry={42} fill={MA.body} sketch />
    <Scribble x={100} y={74} w={24} h={10} n={6} color="#8d95ad" opacity={0.5} rot={80} />
    <Blob cx={104} cy={120} rx={24} ry={12} fill={MA.chest} />
    {/* wings swept back like a proper diver */}
    {[1, -1].map((k) => {
      const X = (x: number) => 104 + k * (x - 104);
      const pts: P[] = [[80, 72], [52, 52], [24, 32], [30, 46], [22, 52], [36, 60], [30, 68], [46, 74], [42, 84], [60, 92], [84, 106]].map(([x, y]) => [X(x), y]);
      return (
        <g key={k}>
          <Shape pts={pts} fill={MA.wing} sw={4} tension={0.7} />
          <Line pts={[[X(76), 92], [X(58), 78], [X(44), 66]]} sw={5} color="#6b74ff" jitter={0} />
          <Line pts={[[X(70), 74], [X(48), 58]]} sw={1.8} jitter={0} opacity={0.6} />
        </g>
      );
    })}
    {/* white collar */}
    <Line pts={[[80, 128], [104, 134], [128, 128]]} sw={7} jitter={0.3} />
    <Line pts={[[80, 128], [104, 134], [128, 128]]} sw={3.4} color="#ffffff" jitter={0} />
    {/* green head, swim goggles on */}
    <Blob cx={104} cy={150} rx={30} ry={24} fill={MA.head} sketch />
    <Scribble x={84} y={160} w={14} h={6} n={4} color="#c58cff" opacity={0.7} sw={2.2} />
    <Line pts={[[74, 144], [134, 144]]} sw={4} color="#3a6bd8" jitter={0} />
    <Blob cx={92} cy={144} rx={10} ry={9} fill="#bfeaff" sw={3} />
    <Blob cx={116} cy={144} rx={10} ry={9} fill="#bfeaff" sw={3} />
    <Eye x={92} y={144} r={6.6} kind="wide" look={[0, 0.6]} />
    <Eye x={116} y={144} r={6.6} kind="wide" look={[0, 0.6]} />
    <Blush x={80} y={158} r={4.5} />
    <Blush x={128} y={158} r={4.5} />
    {/* bill first, grinning, straight into the puddle */}
    <Shape pts={[[90, 156], [118, 156], [122, 170], [104, 180], [86, 170]]} fill={MA.bill} tension={0.6} />
    <circle cx={98} cy={162} r={1.6} fill="#1d1a2b" />
    <circle cx={110} cy={162} r={1.6} fill="#1d1a2b" />
    <Line pts={[[92, 168], [104, 174], [116, 168]]} sw={2.4} jitter={0} />
    {/* the splash going up */}
    <Shape pts={[[56, 182], [44, 150], [62, 170], [64, 138], [80, 172]]} fill="#bfeaff" sw={3} tension={0.6} />
    <Shape pts={[[128, 172], [144, 138], [146, 170], [164, 150], [152, 182]]} fill="#bfeaff" sw={3} tension={0.6} />
    <Drop x={36} y={130} s={0.55} rot={-30} />
    <Drop x={160} y={130} s={0.45} rot={30} />
    <Drop x={48} y={112} s={0.4} rot={-10} />
    <Ticks x={104} y={176} r={66} n={4} from={-168} to={-12} len={8} />
  </>
);


export const MC_L_RECIPES: Record<string, Recipe> = { swan2, swan3, slug2, squirrel2, spider2, mallard2 };
export const MC_L_SCENES: Record<string, Scene> = { 'swan3-260': swan3Rare };
