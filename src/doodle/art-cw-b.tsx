// Set 2 Cornwall evolution art: the Seal line and the Shark line.
// 004 Seal of Approval → 208 Seal the Deal (icy-maned dealmaker, contract in flipper, a thumbs up
// with no thumb) → 209 Frostbull (a lifeboat-sized bull: ice-crystal mane, icicle beard, roaring,
// flippers flung wide mid-clap).
// 005 Gobsmack → 210 Gobstopper (a boat sailing into the gob, lilo snagged on the fin)
// → 211 Megagob (head-on colossus, a mouth the size of a cove swallowing the tide).
// Family looks: the seals keep pale grey-blue fur, googly eyes, black button nose, whiskers, pink
// blush and the raised flipper; the sharks keep slate-grey skin, the maroon-and-pink gob, the wide
// eye, gill stripes and the yellow lilo.
import type { ReactNode } from 'react';
import type { Recipe } from './monsters';
import { Blob, Blush, Drop, Eye, Ground, Icicle, Ink, Line, Mouth, Poly, Scribble, Shape, Snowflake, Sparkle, Ticks, usePen } from './parts';
import { Boat, Cloud, Cottage, Mon, Sky, Tone, Water, type Scene } from './scenekit';

const SL = { fur: '#b9c2d4', dark: '#a5aec0', deep: '#8e97ad', belly: '#d6dce8', pale: '#e3e8f2', spot: '#6f7891' };
const ICE = { a: '#d3f1ff', b: '#a8e0fa', c: '#7cc8ef', glow: '#bfeaff' };
const SH = { skin: '#a6aec4', dark: '#8d95ad', belly: '#c9cfdd', gob: '#5b2236', pink: '#ff8aa8', lilo: '#ffd34d' };

/** Un-outlined tone patch that goes through the pen. */
function Patch(p: { cx: number; cy: number; rx: number; ry: number; fill: string; opacity?: number }) {
  const pen = usePen();
  return <ellipse cx={p.cx} cy={p.cy} rx={p.rx} ry={p.ry} fill={pen.fill(p.fill)} opacity={p.opacity} />;
}

/** A soft cold glow (dropped by the red pen). */
function Glow({ id, cx, cy, rx, ry, color = ICE.glow, opacity = 0.7 }: { id: string; cx: number; cy: number; rx: number; ry: number; color?: string; opacity?: number }) {
  const pen = usePen();
  if (pen.redpen) return null;
  return (
    <>
      <defs>
        <radialGradient id={id}>
          <stop offset="0" stopColor={color} stopOpacity={0.95} />
          <stop offset="0.6" stopColor={color} stopOpacity={0.45} />
          <stop offset="1" stopColor={color} stopOpacity={0} />
        </radialGradient>
      </defs>
      <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill={`url(#${id})`} opacity={opacity} />
    </>
  );
}

/** Handwritten text in the pen's ink. */
function Scrawl({ x, y, size, children, rot = 0, anchor = 'middle', color }: { x: number; y: number; size: number; children: ReactNode; rot?: number; anchor?: 'start' | 'middle' | 'end'; color?: string }) {
  const pen = usePen();
  return (
    <text x={x} y={y} fontSize={size} fontFamily="Patrick Hand, cursive" textAnchor={anchor} fill={color && !pen.redpen ? color : pen.ink} transform={`rotate(${rot} ${x} ${y})`}>
      {children}
    </text>
  );
}

/** An ice-crystal shard: a long faceted diamond pointing along `rot` (0 = up). */
function Shard({ x, y, len, w, rot = 0, fill = ICE.a }: { x: number; y: number; len: number; w: number; rot?: number; fill?: string }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot})`}>
      <Poly pts={[[-w / 2, 0], [-w * 0.35, -len * 0.7], [0, -len], [w * 0.35, -len * 0.7], [w / 2, 0], [0, len * 0.12]]} fill={fill} sw={3} />
      <Line pts={[[0, -len * 0.9], [0, -len * 0.15]]} sw={1.4} color="#ffffff" jitter={0} opacity={0.9} />
    </g>
  );
}

/** Whiskers fanning out either side of a muzzle. */
function Whiskers({ x, y, spread = 10, len = 18, n = 2, gap = 6 }: { x: number; y: number; spread?: number; len?: number; n?: number; gap?: number }) {
  const out: ReactNode[] = [];
  for (const s of [-1, 1])
    for (let i = 0; i < n; i++) {
      const dy = i * gap;
      out.push(<Line key={`${s}${i}`} pts={[[x + s * spread, y + dy], [x + s * (spread + len), y + dy * 1.5 - 3 + i * 2]]} sw={1.8} jitter={0.3} />);
    }
  return <>{out}</>;
}

// ───────────────────────────── 208 Seal the Deal

const seal2: Recipe = ({ bare }) => (
  <>
    {!bare && <Glow id="sl2-glow" cx={104} cy={100} rx={96} ry={92} opacity={0.6} />}
    {!bare && <Ground x={100} y={188} w={130} />}
    {/* the ice floe it does business on */}
    <Ink d="M22,176 L44,164 L156,162 L184,174 L170,190 L36,192Z" fill={ICE.a} sw={3.6} />
    <Line pts={[[52, 176], [70, 172]]} sw={1.6} color="#ffffff" jitter={0} />
    {/* tail flippers, frosted at the tips */}
    <Shape pts={[[50, 168], [16, 150], [12, 166], [22, 172], [10, 184], [46, 180]]} fill={SL.dark} sw={4} />
    <Icicle x={14} y={168} len={-10} w={5} />
    {/* big sitting-up body */}
    <Ink d="M58,182 Q30,150 48,116 Q64,90 100,92 Q148,94 156,134 Q160,166 140,182Z" fill={SL.fur} sketch />
    <Ink d="M78,180 Q70,146 88,122 Q110,108 130,124 Q146,148 136,180Z" fill={SL.belly} sw={0} offset={false} />
    {[[56, 130], [64, 152], [70, 112], [148, 142], [144, 164], [52, 166]].map(([x, y], i) => (
      <circle key={i} cx={x} cy={y} r={3.2} fill={SL.spot} opacity={0.6} />
    ))}
    {/* left flipper holding out the contract */}
    <g transform="rotate(-8 50 140)">
      <Poly pts={[[14, 118], [62, 112], [66, 158], [20, 164]]} fill="#fffaf0" sw={3.4} />
      <Scrawl x={40} y={128} size={11} rot={-4}>DEAL</Scrawl>
      {[136, 142, 148].map((y) => (
        <Line key={y} pts={[[24, y], [56, y - 1]]} sw={1.2} jitter={0.3} opacity={0.5} />
      ))}
      {/* signed with a wet flipper print */}
      <Ink d="M34,150 Q44,146 52,152 Q50,160 42,160 Q34,158 34,150Z" fill={ICE.c} sw={1.8} offset={false} />
      <Drop x={46} y={168} s={0.4} />
    </g>
    <Shape pts={[[70, 128], [52, 140], [40, 148], [44, 156], [60, 152], [80, 142]]} fill={SL.dark} sw={3.8} />
    {/* frozen ruff of ice shards round the neck */}
    {[[-62, 18], [-40, 22], [-18, 24], [8, 24], [32, 22], [56, 18]].map(([r, l], i) => (
      <Shard key={i} x={106} y={86} len={l + 16} w={14} rot={r + 180} fill={i % 2 ? ICE.a : ICE.b} />
    ))}
    {/* the head */}
    <Blob cx={108} cy={70} rx={40} ry={34} fill={SL.fur} sketch />
    {/* swept-back frost quiff */}
    <Shard x={86} y={50} len={30} w={13} rot={-74} fill={ICE.b} />
    <Shard x={96} y={42} len={34} w={14} rot={-58} fill={ICE.a} />
    <Shard x={108} y={38} len={30} w={13} rot={-42} fill={ICE.b} />
    <Blob cx={114} cy={86} rx={19} ry={13} fill={SL.pale} sw={3.2} />
    {/* a businesslike brow, and a slight doubt in the eyes */}
    <Eye x={96} y={64} r={12} kind="googly" look={[0.6, -0.5]} />
    <Eye x={124} y={64} r={12} kind="googly" look={[0.8, -0.6]} />
    <Line pts={[[84, 48], [96, 45], [106, 49]]} sw={3} jitter={0.3} />
    <Line pts={[[116, 50], [126, 44], [136, 47]]} sw={3} jitter={0.3} />
    <ellipse cx={114} cy={80} rx={6} ry={4} fill="#1d1a2b" />
    <Mouth x={114} y={89} w={18} kind="grin" />
    <Whiskers x={114} y={84} spread={12} len={20} />
    <Blush x={86} y={84} />
    <Blush x={142} y={84} />
    {/* THE THUMBS UP: a big seal fore-flipper raised proud, ice cuff at the wrist... and no thumb at all */}
    <Shape pts={[[140, 116], [150, 96], [156, 80], [164, 82], [164, 100], [158, 120]]} fill={SL.dark} sw={4} />
    <g transform="rotate(12 166 54)">
      {/* the paddle: a broad rounded seal flipper, held up proud */}
      <Ink d="M156,88 Q144,70 146,46 Q148,22 168,20 Q188,22 190,46 Q192,70 180,88 Q168,94 156,88Z" fill={SL.dark} sketch />
      {/* faint finger bones under the skin */}
      {[-8, 0, 8].map((dx) => (
        <Line key={dx} pts={[[168 + dx * 0.7, 76], [168 + dx, 52], [168 + dx * 1.1, 34]]} sw={1.6} jitter={0.3} opacity={0.35} />
      ))}
      <Patch cx={160} cy={46} rx={5} ry={10} fill="#c5cddc" opacity={0.7} />
      {/* five little pale claws poking past the rounded tip */}
      {[-150, -120, -90, -60, -30].map((a) => {
        const r = (a * Math.PI) / 180;
        return (
          <g key={a} transform={`translate(${168 + Math.cos(r) * 21} ${45 + Math.sin(r) * 24.5}) rotate(${a + 90})`}>
            <Ink d="M-2.6,2 Q-2.2,-4 2.4,-7 Q1.4,-2.4 2.6,2Z" fill="#efe3c8" sw={1.8} offset={false} />
          </g>
        );
      })}
      {/* where a thumb should stick up: just a dashed outline of hope */}
<path d="M149,70 Q128,66 126,44 Q126,28 137,28 Q148,30 148,50" fill="#ffffff" fillOpacity={0.75} stroke="#1d1a2b" strokeWidth={2.4} strokeDasharray="4 3.5" strokeLinecap="round" />
      <Scrawl x={137} y={58} size={30} rot={-12} color="#2f4f9a">?</Scrawl>
    </g>
    <Poly pts={[[148, 98], [170, 104], [166, 118], [142, 112]]} fill={ICE.b} sw={3} />
    <Shard x={160} y={108} len={12} w={6} rot={110} />
    <Drop x={192} y={70} s={0.45} rot={20} />
    <Ticks x={172} y={24} r={18} n={3} from={-60} to={10} />
    <Drop x={186} y={78} s={0.45} rot={20} />
    {!bare && (
      <>
        <Snowflake x={30} y={50} s={1} />
        <Snowflake x={56} y={22} s={0.6} />
        <Sparkle x={150} y={18} s={0.45} fill="#d3f1ff" />
        <Sparkle x={24} y={96} s={0.35} fill="#fff" />
      </>
    )}
  </>
);

// ───────────────────────────── 209 Frostbull

/** One great flipper flung out wide, ice-gauntleted, drawn on the left; `flip` mirrors it. */
function BullFlipper({ flip }: { flip?: boolean }) {
  return (
    <g transform={flip ? 'translate(200 0) scale(-1 1)' : undefined}>
      <Shape pts={[[60, 116], [36, 98], [22, 82], [8, 70], [2, 54], [8, 40], [22, 38], [32, 50], [40, 66], [56, 86], [72, 100]]} fill={SL.deep} sw={4.4} />
      {[[6, 46, 0, 40], [12, 40, 8, 32], [20, 38, 18, 30]].map(([x1, y1, x2, y2], i) => (
        <Line key={i} pts={[[x1, y1], [x2, y2]]} sw={2.6} jitter={0} />
      ))}
      <Line pts={[[14, 52], [28, 74]]} sw={1.8} jitter={0.3} opacity={0.6} />
      <Line pts={[[24, 50], [36, 72]]} sw={1.8} jitter={0.3} opacity={0.6} />
      {/* ice gauntlet */}
      <Poly pts={[[30, 84], [50, 72], [60, 92], [40, 104]]} fill={ICE.b} sw={3.2} />
      <Shard x={40} y={84} len={16} w={7} rot={-70} />
      {/* clap motion lines */}
      <Line pts={[[26, 30], [32, 22]]} sw={2.6} jitter={0.2} />
      <Line pts={[[36, 38], [44, 32]]} sw={2.6} jitter={0.2} />
    </g>
  );
}

const seal3: Recipe = ({ bare }) => (
  <>
    <Glow id="sl3-glow" cx={100} cy={96} rx={104} ry={100} opacity={0.75} />
    {!bare && <Ground x={100} y={192} w={150} />}
    {/* ice-crystal mane: a frozen starburst behind the head */}
    {/* the berg it sits on */}
    <Poly pts={[[14, 184], [30, 166], [70, 172], [130, 168], [172, 164], [188, 184], [176, 198], [24, 198]]} fill={ICE.a} sw={4} />
    <Line pts={[[40, 182], [60, 178]]} sw={1.6} color="#ffffff" jitter={0} />
    <Line pts={[[140, 186], [162, 180]]} sw={1.6} color="#ffffff" jitter={0} />
    {/* tail flippers */}
    <Shape pts={[[150, 176], [186, 160], [194, 176], [182, 180], [190, 194], [150, 188]]} fill={SL.deep} sw={4} />
    {/* the lifeboat-sized body */}
    <Ink d="M26,182 Q12,140 40,112 Q70,90 100,92 Q134,90 162,112 Q190,140 174,182Z" fill="#a9b2c6" sketch />
    <Ink d="M56,182 Q48,150 70,130 Q100,116 130,130 Q152,150 144,182Z" fill={SL.belly} sw={0} offset={false} />
    {/* old battle scars and spots */}
    <Line pts={[[38, 140], [48, 150]]} sw={2.2} color={SL.spot} jitter={0.2} opacity={0.7} />
    <Line pts={[[44, 136], [54, 146]]} sw={2.2} color={SL.spot} jitter={0.2} opacity={0.7} />
    {[[34, 160], [160, 150], [166, 168], [150, 126], [46, 122]].map(([x, y], i) => (
      <circle key={i} cx={x} cy={y} r={3.6} fill={SL.spot} opacity={0.6} />
    ))}
    {/* frost-plate pauldrons on the shoulders */}
    <Poly pts={[[44, 112], [66, 100], [78, 116], [56, 128]]} fill={ICE.a} sw={3.4} />
    <Poly pts={[[156, 112], [134, 100], [122, 116], [144, 128]]} fill={ICE.a} sw={3.4} />
    <BullFlipper />
    <BullFlipper flip />
    {/* the huge head, Roman-nosed like a proper bull */}
    <Blob cx={100} cy={68} rx={44} ry={38} fill="#a9b2c6" sketch />
    <Ink d="M80,62 Q86,40 100,38 Q114,40 120,62 Q130,82 126,100 Q100,112 74,100 Q70,82 80,62Z" fill="#b9c2d4" sw={3.4} />
    {/* a crown of ice shards */}
    {[[-46, 62, 50, 26, ICE.a], [-22, 80, 40, 30, ICE.b], [0, 100, 36, 34, ICE.a], [22, 120, 40, 30, ICE.b], [46, 138, 50, 26, ICE.a]].map(([r, x, y, l, f], i) => (
      <Shard key={i} x={x as number} y={y as number} len={l as number} w={14} rot={r as number} fill={f as string} />
    ))}
    {/* furious googly eyes */}
    <Eye x={76} y={60} r={12} kind="googly" look={[0.3, 0.2]} />
    <Eye x={124} y={60} r={12} kind="googly" look={[-0.3, 0.2]} />
    <Line pts={[[60, 42], [76, 46], [90, 54]]} sw={4.4} jitter={0.3} />
    <Line pts={[[110, 54], [124, 46], [140, 42]]} sw={4.4} jitter={0.3} />
    <ellipse cx={100} cy={70} rx={8} ry={5} fill="#1d1a2b" />
    {/* the ROAR */}
    <Ink d="M80,80 Q100,74 120,80 Q124,100 100,108 Q76,100 80,80Z" fill={SH.gob} sw={3.6} offset={false} />
    <Blob cx={100} cy={100} rx={9} ry={5} fill="#ff8aa8" sw={2.2} />
    <Poly pts={[[84, 81], [88, 91], [92, 80]]} fill="#ffffff" sw={2} />
    <Poly pts={[[108, 80], [112, 91], [116, 81]]} fill="#ffffff" sw={2} />
    <Whiskers x={100} y={78} spread={22} len={22} n={3} gap={5} />
    <Blush x={60} y={78} r={7} />
    <Blush x={140} y={78} r={7} />
    {/* icicle beard */}
    {[[84, 104, 14], [92, 108, 20], [100, 110, 24], [108, 108, 20], [116, 104, 14]].map(([x, y, l], i) => (
      <Icicle key={i} x={x} y={y} len={l} w={7} />
    ))}
    {/* the roar's cold shockwave */}
    <Line pts={[[70, 122], [100, 132], [130, 122]]} sw={2.4} color={ICE.c} jitter={0.4} opacity={0.8} />
    {[[-1, 0], [1, 0]].map(([sx], i) => (
      <g key={i}>
        <Line pts={[[100 + sx * 30, 92], [100 + sx * 44, 96]]} sw={2.6} color={ICE.c} jitter={0.2} />
        <Line pts={[[100 + sx * 30, 100], [100 + sx * 42, 108]]} sw={2.6} color={ICE.c} jitter={0.2} />
      </g>
    ))}
    {!bare && (
      <>
        <Snowflake x={18} y={20} s={0.9} />
        <Snowflake x={184} y={22} s={0.8} />
        <Snowflake x={186} y={140} s={0.6} />
        <Sparkle x={14} y={140} s={0.4} fill="#fff" />
      </>
    )}
  </>
);

// ───────────────────────────── 210 Gobstopper

/** A little rowing boat with a startled fisherman. */
function Rowboat({ x, y, s = 1, rot = 0 }: { x: number; y: number; s?: number; rot?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <Line pts={[[-4, -6], [-4, -34]]} sw={2.4} jitter={0} />
      <Poly pts={[[-2, -32], [14, -10], [-2, -10]]} fill="#fffaf0" sw={2.4} />
      <Blob cx={-12} cy={-12} rx={5} ry={5} fill="#ffd9b8" sw={2.2} />
      <Ink d="M-18,-16 L-6,-16 L-8,-20 L-16,-20Z" fill="#ffd34d" sw={2} offset={false} />
      <circle cx={-13} cy={-12} r={1.2} fill="#1d1a2b" />
      <circle cx={-10} cy={-12} r={1.2} fill="#1d1a2b" />
      <Ink d="M-22,-6 L18,-6 L12,6 L-16,6 Z" fill="#ff6b6b" sw={2.8} />
      <Line pts={[[-18, 0], [14, 0]]} sw={1.6} color="#fffaf0" jitter={0} />
    </g>
  );
}

/** White comb-like gill rakers: bristles all round an oval, pointing inwards. */
function Rakers({ cx, cy, rx, ry, short }: { cx: number; cy: number; rx: number; ry: number; short?: boolean }) {
  const n = short ? 14 : 20, k = short ? 0.6 : 0.72;
  return (
    <>
      {Array.from({ length: n }, (_, i) => {
        const a = (i / n) * Math.PI * 2;
        const c = Math.cos(a), s = Math.sin(a);
        return <Line key={i} pts={[[cx + c * rx, cy + s * ry], [cx + c * rx * k, cy + s * ry * k]]} sw={short ? 1.6 : 2} color="#fffaf0" jitter={0} />;
      })}
    </>
  );
}

const shark2: Recipe = ({ bare }) => (
  <>
    {!bare && <Ink d="M-4,170 Q16,160 36,170 T76,170 T116,170 T156,170 T204,170 L204,204 L-4,204Z" fill="#8fd3ff" sw={3.6} />}
    {/* big forked tail */}
    <Shape pts={[[40, 118], [4, 70], [2, 90], [16, 122], [0, 162], [8, 168], [44, 140]]} fill={SH.dark} sw={4} />
    {/* tall dorsal fin, with the lilo snagged on it like a flag */}
    <Shape pts={[[62, 80], [74, 34], [82, 18], [92, 30], [104, 76]]} fill={SH.dark} sw={4.2} tension={0.6} />
    <g transform="rotate(-24 84 34)">
      <Shape pts={[[84, 24], [130, 20], [132, 34], [86, 38]]} fill={SH.lilo} tension={0.3} sw={3} />
      {[96, 108, 120].map((x) => (
        <Line key={x} pts={[[x, 23], [x, 35]]} sw={1.6} jitter={0} />
      ))}
    </g>
    {/* massive body */}
    <Blob cx={86} cy={118} rx={76} ry={48} fill={SH.skin} sketch />
    <Patch cx={88} cy={144} rx={58} ry={18} fill={SH.belly} />
    {/* spotted back */}
    {[[44, 92], [56, 104], [36, 112], [70, 90], [52, 124]].map(([x, y], i) => (
      <circle key={i} cx={x} cy={y} r={3} fill="#6f7891" opacity={0.55} />
    ))}
    {/* the head carries on round the front, snout over a cavernous round gape */}
    <Ink d="M110,76 Q146,56 176,62 Q198,72 200,108 Q202,146 186,166 Q164,184 132,174 Q114,168 112,150Z" fill={SH.skin} sketch />
    <Patch cx={160} cy={170} rx={26} ry={7} fill={SH.belly} />
    {/* long glowing gill slits wrapping round the neck */}
    {[0, 1, 2, 3, 4].map((i) => (
      <g key={i}>
        <Line pts={[[124 - i * 9, 82], [118 - i * 9, 118], [124 - i * 9, 156]]} sw={5} color="#8fd3ff" jitter={0} opacity={0.7} />
        <Line pts={[[124 - i * 9, 82], [118 - i * 9, 118], [124 - i * 9, 156]]} sw={2.4} jitter={0.4} />
      </g>
    ))}
    {/* pectoral fin */}
    <Shape pts={[[84, 146], [64, 178], [96, 168], [108, 150]]} fill={SH.dark} sw={3.8} />
    {/* THE GOB: a huge oval O, maroon lips all round */}
    <Blob cx={162} cy={118} rx={33} ry={46} fill={SH.gob} sw={4.6} rot={-6} wob={0.02} />
    <Blob cx={164} cy={119} rx={25} ry={38} fill={SH.pink} sw={2.6} rot={-6} wob={0.02} />
    {/* down the throat, ringed with white comb-like gill rakers */}
    <Blob cx={160} cy={116} rx={15} ry={25} fill="#7a2c48" sw={2.2} rot={-6} wob={0.02} />
    <Rakers cx={160} cy={116} rx={15} ry={25} />
    <Rakers cx={160} cy={116} rx={9} ry={16} short />
    {/* a little sea sloshing in over the bottom lip, and a boat sailing in on it */}
    <Ink d="M138,140 Q164,134 188,138 Q186,154 174,160 Q156,160 142,152Z" fill="#8fd3ff" sw={2} offset={false} />
    <Line pts={[[146, 146], [160, 143], [176, 146]]} sw={1.4} color="#ffffff" jitter={0} />
    <Rowboat x={166} y={144} s={0.72} rot={-6} />
    {/* lip shine */}
    <Line pts={[[138, 96], [146, 80], [158, 74]]} sw={2.2} color={SH.pink} jitter={0} opacity={0.8} />
    {/* the eye: wide, and a little pleased */}
    <Eye x={128} y={66} r={12} kind="wide" look={[0.4, -0.2]} />
    <Line pts={[[116, 48], [128, 44], [140, 50]]} sw={3.2} jitter={0.3} />
    <Blush x={114} y={84} />
    <Ticks x={186} y={40} r={14} n={3} from={-150} to={-30} />
    {!bare && (
      <>
        <Drop x={30} y={34} s={0.8} rot={-10} />
        <Drop x={126} y={20} s={0.6} rot={14} />
        <Drop x={22} y={186} s={0.5} />
        <Sparkle x={158} y={28} s={0.35} fill="#fff" />
      </>
    )}
  </>
);

// ───────────────────────────── 211 Megagob

/** A little beach hut, red and white stripes. */
function Hut({ x, y, s = 1, rot = 0 }: { x: number; y: number; s?: number; rot?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <Poly pts={[[-8, 0], [8, 0], [8, 14], [-8, 14]]} fill="#fffaf0" sw={2.4} />
      <Line pts={[[-3, 1], [-3, 13]]} sw={2.6} color="#ff6b6b" jitter={0} />
      <Line pts={[[3, 1], [3, 13]]} sw={2.6} color="#ff6b6b" jitter={0} />
      <Poly pts={[[-10, 1], [0, -8], [10, 1]]} fill="#6bc7ff" sw={2.4} />
    </g>
  );
}

const shark3: Recipe = ({ bare }) => {
  const sea = (
    <Ink d="M-6,168 Q14,156 30,166 Q50,176 70,164 Q100,150 130,164 Q150,176 170,164 Q188,156 206,166 L206,206 L-6,206Z" fill="#6fc0f0" sw={4} />
  );
  return (
    <>
      <Glow id="sh3-glow" cx={100} cy={100} rx={104} ry={100} color="#9fe0ff" opacity={0.6} />
      {/* spray thrown up either side of the yawn */}
      {[-1, 1].map((sx) =>
        [0, 1, 2, 3, 4].map((i) => (
          <Drop key={`${sx}${i}`} x={100 + sx * (64 + i * 7)} y={112 - i * 20} s={0.7 - i * 0.06} rot={sx * (10 + i * 12)} />
        )),
      )}
      {/* dorsal fin rising behind */}
      <Shape pts={[[78, 40], [96, 14], [104, 10], [110, 22], [122, 40]]} fill={SH.dark} sw={4.2} tension={0.6} />
      {/* pectoral fins flung out like wings */}
      <Shape pts={[[44, 130], [6, 116], [2, 128], [20, 150], [56, 152]]} fill={SH.dark} sw={4.2} />
      <Shape pts={[[156, 130], [194, 116], [198, 128], [180, 150], [144, 152]]} fill={SH.dark} sw={4.2} />
      {/* the colossal head, seen face-on */}
      <Ink d="M100,30 Q160,30 176,80 Q190,130 160,166 L40,166 Q10,130 24,80 Q40,30 100,30Z" fill={SH.skin} sketch />
      {/* gill slits round the sides */}
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <Line pts={[[30 + i * 5, 84 + i * 8], [26 + i * 5, 118 + i * 6], [36 + i * 5, 150]]} sw={2.6} jitter={0.4} />
          <Line pts={[[170 - i * 5, 84 + i * 8], [174 - i * 5, 118 + i * 6], [164 - i * 5, 150]]} sw={2.6} jitter={0.4} />
        </g>
      ))}
      {[[60, 44], [140, 44], [74, 36], [126, 36]].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={2.8} fill="#6f7891" opacity={0.55} />
      ))}
      {/* eyes perched on the far corners */}
      <Eye x={46} y={66} r={11} kind="wide" look={[0.5, 0.4]} />
      <Eye x={154} y={66} r={11} kind="wide" look={[-0.5, 0.4]} />
      <Blush x={40} y={86} />
      <Blush x={160} y={86} />
      {/* THE MEGAGOB */}
      <Blob cx={100} cy={112} rx={60} ry={52} fill={SH.gob} sw={5} wob={0.03} />
      <Blob cx={100} cy={116} rx={48} ry={42} fill="#7a2c48" sw={0} wob={0.02} />
      {/* concentric gill-raker rings drawing everything in */}
      <Blob cx={100} cy={118} rx={36} ry={30} fill={SH.pink} sw={2.4} wob={0.02} />
      <Blob cx={100} cy={120} rx={22} ry={18} fill="#ff6b8a" sw={2.2} wob={0.02} />
      <Ink d="M100,120 m-10,0 a10,8 0 1,1 20,0 a6,5 0 1,1 -12,0 a3,2.5 0 1,1 6,0" fill="none" sw={2} offset={false} />
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
        const a = (i / 8) * Math.PI * 2;
        return <Line key={i} pts={[[100 + Math.cos(a) * 46, 116 + Math.sin(a) * 40], [100 + Math.cos(a) * 38, 116 + Math.sin(a) * 33]]} sw={2} color={SH.pink} jitter={0} opacity={0.8} />;
      })}
      {/* everything being slurped in */}
      <Rowboat x={128} y={108} s={0.5} rot={30} />
      <g transform="rotate(40 74 100)">
        <Shape pts={[[62, 96], [88, 96], [88, 104], [62, 104]]} fill={SH.lilo} tension={0.3} sw={2.4} />
        <Line pts={[[71, 97], [71, 103]]} sw={1.2} jitter={0} />
        <Line pts={[[79, 97], [79, 103]]} sw={1.2} jitter={0} />
      </g>
      <Hut x={84} y={134} s={0.7} rot={-24} />
      <Drop x={118} y={140} s={0.5} rot={-40} />
      {/* lips */}
      <Line pts={[[46, 92], [70, 64], [100, 58], [130, 64], [154, 92]]} sw={3} color="#ffffff" jitter={0.2} opacity={0.6} />
      {sea}
      {/* the tide pouring in over the bottom lip */}
      <Ink d="M64,162 Q80,150 100,152 Q120,150 136,162 Q120,168 100,166 Q80,168 64,162Z" fill="#a8e0fa" sw={2.6} offset={false} />
      <Line pts={[[20, 182], [34, 178]]} sw={2} color="#ffffff" jitter={0} />
      <Line pts={[[150, 186], [168, 180]]} sw={2} color="#ffffff" jitter={0} />
      {!bare && (
        <>
          <Sparkle x={150} y={18} s={0.4} fill="#fff" />
          <Sparkle x={48} y={20} s={0.35} fill="#d3f1ff" />
          <Scribble x={100} y={190} w={40} h={6} n={6} rot={0} color="#3a8fc8" opacity={0.4} />
        </>
      )}
    </>
  );
};

export const CW_B_RECIPES: Record<string, Recipe> = { seal2, seal3, shark2, shark3 };

// ───────────────────────────── 209 Frostbull · Rare · "The Big Freeze"

/** A Cornish mine engine house: stone box, tall chimney. */
function EngineHouse({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <Poly pts={[[16, -46], [22, -46], [22, 0], [16, 0]]} fill="#8f8a7a" sw={2.4} />
      <Poly pts={[[-10, -26], [16, -26], [16, 0], [-10, 0]]} fill="#a49e8c" sw={2.6} />
      <Poly pts={[[-12, -25], [3, -38], [18, -25]]} fill="#6d6a5e" sw={2.4} />
      <Ink d="M-2,-18 Q1,-23 4,-18 L4,-10 L-2,-10Z" fill="#2c2a38" sw={1.6} offset={false} />
      <Line pts={[[15, -46], [23, -46]]} sw={3} jitter={0} />
    </g>
  );
}

/** A frozen wave: a curl of sea caught solid. */
function FrozenWave({ x, y, s = 1, flip }: { x: number; y: number; s?: number; flip?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <Ink d="M-22,0 Q-20,-26 2,-30 Q20,-30 22,-16 Q12,-22 4,-16 Q0,-8 10,0Z" fill={ICE.a} sw={3} />
      <Line pts={[[-12, -6], [-6, -20], [6, -24]]} sw={1.6} color="#ffffff" jitter={0} />
      <Icicle x={14} y={-20} len={8} w={4} />
    </g>
  );
}

const seal3Rare: Scene = {
  w: 220,
  h: 200,
  title: 'The Big Freeze',
  draw: () => (
    <>
      <Sky w={220} h={200} top="#5a6fb8" bottom="#d6f0ff" />
      {/* the cliff and an engine house looking on */}
      <Ink d="M-6,92 Q14,84 34,90 Q40,104 36,118 L-6,118Z" fill="#8f8a7a" sw={3.2} />
      <Ink d="M-6,92 Q14,84 34,90 L34,96 Q14,90 -6,100Z" fill="#cfe8f2" sw={2.4} offset={false} />
      <EngineHouse x={10} y={92} s={0.6} />
      {/* the Atlantic, frozen solid for a mile */}
      <Ink d="M-6,112 Q60,104 120,110 Q180,104 226,110 L226,206 L-6,206Z" fill={ICE.a} sw={3.2} />
      <Tone d="M-6,130 Q60,124 120,130 Q180,124 226,132 L226,206 L-6,206Z" fill={ICE.b} opacity={0.5} />
      {/* cracks running out from the rock */}
      <Line pts={[[110, 160], [70, 170], [40, 168], [10, 182]]} sw={2} jitter={0.6} opacity={0.6} />
      <Line pts={[[120, 162], [160, 178], [200, 176], [220, 190]]} sw={2} jitter={0.6} opacity={0.6} />
      <Line pts={[[70, 170], [60, 190]]} sw={1.6} jitter={0.6} opacity={0.5} />
      <FrozenWave x={14} y={140} s={0.8} />
      <FrozenWave x={204} y={130} s={0.7} flip />
      <FrozenWave x={190} y={176} s={0.9} flip />
      {/* a trawler iced in, crew bemused */}
      <g transform="rotate(-6 186 118)">
        <Boat x={186} y={116} s={0.7} hull="#ff8a6b" sail="#fffaf0" />
      </g>
      <Icicle x={176} y={120} len={8} w={4} />
      <Icicle x={194} y={119} len={6} w={4} />
      {/* a surfer stuck mid-wave */}
      <g transform="rotate(-20 24 182)">
        <Ink d="M8,184 Q24,176 40,184 Q24,190 8,184Z" fill="#ffd34d" sw={2.4} />
        <Line pts={[[24, 180], [24, 166]]} sw={2.6} jitter={0} />
        <Blob cx={24} cy={162} rx={4} ry={4} fill="#ffd9b8" sw={2} />
        <Line pts={[[16, 170], [32, 170]]} sw={2.4} jitter={0} />
      </g>
      {/* the rock */}
      <Ink d="M44,196 Q50,160 80,152 Q110,146 140,152 Q170,160 176,196Z" fill="#7a7668" sw={3.6} />
      <Ink d="M56,168 Q80,150 110,150 Q140,150 164,168 Q140,160 110,160 Q80,160 56,168Z" fill="#ffffff" sw={2} offset={false} />
      <Mon id="seal3" x={22} y={2} s={0.88} />
      {/* CLAP */}
      {/* CLAP! up in the clear sky above each flipper */}
      <Scrawl x={5} y={28} size={17} rot={-10} anchor="start" color="#2f4f9a">CLAP!</Scrawl>
      <Scrawl x={215} y={28} size={17} rot={10} anchor="end" color="#2f4f9a">CLAP!</Scrawl>
      <Snowflake x={14} y={62} s={0.5} />
      <Snowflake x={206} y={96} s={0.5} />
    </>
  ),
};

// ───────────────────────────── 211 Megagob · Rare · "Low Tide"

/** A little dinghy beached on its side. */
function Beached({ x, y, s = 1, rot = 0, hull, sail }: { x: number; y: number; s?: number; rot?: number; hull: string; sail?: string }) {
  return (
    <g transform={`rotate(${rot} ${x} ${y})`}>
      <Boat x={x} y={y} s={s} hull={hull} sail={sail} />
    </g>
  );
}

/** A tiny bemused local. */
function Local({ x, y, shirt }: { x: number; y: number; shirt: string }) {
  return (
    <g>
      <Poly pts={[[x - 4, y - 12], [x + 4, y - 12], [x + 5, y], [x - 5, y]]} fill={shirt} sw={2} />
      <Blob cx={x} cy={y - 17} rx={4.4} ry={4.4} fill="#ffd9b8" sw={2} />
      <circle cx={x - 1.5} cy={y - 17} r={0.9} fill="#1d1a2b" />
      <circle cx={x + 1.5} cy={y - 17} r={0.9} fill="#1d1a2b" />
      <Line pts={[[x - 4, y - 10], [x - 8, y - 20]]} sw={2} jitter={0} />
    </g>
  );
}

const shark3Rare: Scene = {
  w: 220,
  h: 200,
  title: 'Low Tide',
  draw: () => (
    <>
      <Sky w={220} h={200} top="#7cc8ef" bottom="#fff2c8" />
      <Cloud x={30} y={22} s={0.7} />
      <Cloud x={196} y={16} s={0.6} />
      {/* what's left of the sea, being hoovered into the yawn */}
      <Water y={96} w={220} h={200} fill="#6fc0f0" amp={3} period={20} />
      <Mon id="shark3" x={22} y={-6} s={0.88} />
      {/* the cove's cliffs */}
      <Ink d="M-6,40 Q20,34 40,50 Q48,90 34,130 L-6,140Z" fill="#9a8f7a" sw={3.4} />
      <Ink d="M-6,40 Q20,34 40,50 L38,56 Q18,42 -6,50Z" fill="#7fbf6a" sw={2.4} offset={false} />
      <Cottage x={6} y={50} w={18} h={13} wall="#fffaf0" roof="#7d8597" />
      <Ink d="M226,46 Q196,40 182,58 Q176,96 190,134 L226,140Z" fill="#9a8f7a" sw={3.4} />
      <Ink d="M226,46 Q196,40 182,58 L186,62 Q200,50 226,54Z" fill="#7fbf6a" sw={2.4} offset={false} />
      <Cottage x={196} y={56} w={18} h={13} wall="#fff3d6" roof="#c0533f" />
      {/* streams of tide pulled across the sand towards it */}
      {[[40, 150, 80, 140], [180, 150, 140, 140], [110, 170, 110, 148]].map(([x1, y1, x2, y2], i) => (
        <Line key={i} pts={[[x1, y1], [(x1 + x2) / 2 + 4, (y1 + y2) / 2], [x2, y2]]} sw={2} color="#3a8fc8" jitter={0.4} opacity={0.6} />
      ))}
      {/* the empty sand of the cove */}
      <Ink d="M-6,140 Q40,128 80,140 Q110,134 140,140 Q180,128 226,140 L226,206 L-6,206Z" fill="#f2deaa" sw={3.4} />
      <Tone d="M-6,170 Q60,160 120,172 Q180,164 226,176 L226,206 L-6,206Z" fill="#e4c98c" opacity={0.6} />
      {/* boats stranded on the sand */}
      <Beached x={40} y={168} s={0.9} rot={-18} hull="#ff8a6b" sail="#fffaf0" />
      <Beached x={176} y={176} s={0.8} rot={16} hull="#6bc7ff" />
      <Beached x={120} y={192} s={0.7} rot={-8} hull="#ffd34d" sail="#ff6b8a" />
      {/* a crab and some flapping fish left behind */}
      <Blob cx={86} cy={182} rx={7} ry={5} fill="#ff6b4d" sw={2.2} />
      <Line pts={[[80, 178], [76, 172]]} sw={2} jitter={0} />
      <Line pts={[[92, 178], [96, 172]]} sw={2} jitter={0} />
      <g transform="rotate(20 150 158)">
        <Ink d="M140,158 Q150,152 160,158 Q150,164 140,158Z M160,158 L166,153 L166,163Z" fill="#c9cfdd" sw={2} />
      </g>
      <Local x={74} y={162} shirt="#ff6b8a" />
      <Local x={150} y={190} shirt="#9be38f" />
      {/* the tide times board, now useless */}
      <Poly pts={[[196, 150], [216, 150], [216, 164], [196, 164]]} fill="#fffaf0" sw={2.4} />
      <Line pts={[[206, 164], [206, 180]]} sw={2.4} jitter={0} />
      <Scrawl x={206} y={161} size={9}>???</Scrawl>
      <Scrawl x={20} y={30} size={12} rot={-12} color="#2f4f9a">yaaawn</Scrawl>
    </>
  ),
};

export const CW_B_SCENES: Record<string, Scene> = { 'seal3-209': seal3Rare, 'shark3-211': shark3Rare };
