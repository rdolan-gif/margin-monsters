// Set 2 Manchester evolution art: eight stage 2s.
// 273 Mega Mither (wasp2), 274 Brew Master (newt2), 275 Jay Ghost (jay2), 276 Cobble Golem (woodpigeon2),
// 277 Mole Driller (mole2), 278 Rainmaker (commonfrog2), 279 Daddy Long Haunt (cranefly2),
// 280 Shell Shock (gardensnail2).
// Each keeps its base's colours and signature bits (the wasp's lolly, the newt's kettle and fiery crest,
// the jay's ghost hem and blue wing bars, the pigeon's pink breast, the mole's helmet and specs, the frog's
// brown mask and rain cloud, the crane fly's spare leg, the snail's shell-suit spiral and garden), just
// bigger, bolder and sillier.
import type { ReactNode } from 'react';
import type { Recipe } from './monsters';
import type { Scene } from './scenekit';
import { Blob, Blush, Bolt, Drop, Eye, Flame, Ground, INK, Ink, Leaf, Line, Mouth, Pebble, Poly, Scribble, Shape, Sparkle, Stub, Ticks, Wisp, Wing, blob, smooth, usePen } from './parts';
import { Bricks, Cloud, Flower, Rain, Ripples } from './scenekit';

type P = [number, number];

// ───────────────────────────── shared helpers

/** A plain un-outlined tone patch (goes through the pen, so the red pen pales it). */
function Patch({ d, fill, opacity }: { d: string; fill: string; opacity?: number }) {
  const pen = usePen();
  return <path d={d} fill={pen.fill(fill)} opacity={opacity} />;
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

/** Hand-lettered marker text. */
function Scrawl({ x, y, size, text, rot = 0, fill }: { x: number; y: number; size: number; text: string; rot?: number; fill?: string }) {
  const pen = usePen();
  return (
    <text x={x} y={y} fontSize={size} fontFamily="Permanent Marker, cursive" textAnchor="middle" fill={fill ? pen.fill(fill) : pen.ink} stroke={fill ? pen.ink : undefined} strokeWidth={fill ? 0.8 : undefined} transform={rot ? `rotate(${rot} ${x} ${y})` : undefined}>
      {text}
    </text>
  );
}

/** A tapering tube (tails, legs, stalks) as a closed path around a centreline. */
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

/** A thin jointed insect leg: ink with a coloured core. */
function Leg({ pts, fill = '#6d6a7c', sw = 5 }: { pts: P[]; fill?: string; sw?: number }) {
  return (
    <g>
      <Line pts={pts} sw={sw} jitter={0.4} smoothIt={false} />
      <Line pts={pts} sw={sw * 0.42} color={fill} jitter={0} smoothIt={false} />
    </g>
  );
}

/** A see-through insect wing with a few vein lines. */
function GlassWing({ cx, cy, rx, ry, rot = 0, fill = '#eaf6ff', op = 0.92 }: { cx: number; cy: number; rx: number; ry: number; rot?: number; fill?: string; op?: number }) {
  return (
    <g transform={`rotate(${rot} ${cx} ${cy})`} opacity={op}>
      <Blob cx={cx} cy={cy} rx={rx} ry={ry} fill={fill} sw={3.4} wob={0.04} />
      <Line pts={[[cx - rx * 0.85, cy], [cx, cy - ry * 0.2], [cx + rx * 0.8, cy]]} sw={1.4} jitter={0} opacity={0.5} />
      <Line pts={[[cx - rx * 0.4, cy - ry * 0.1], [cx + rx * 0.1, cy + ry * 0.5]]} sw={1.2} jitter={0} opacity={0.4} />
      <Line pts={[[cx + rx * 0.2, cy - ry * 0.15], [cx + rx * 0.6, cy + ry * 0.45]]} sw={1.2} jitter={0} opacity={0.4} />
    </g>
  );
}

/** An electric zig-zag: an ink stroke with a bright core. */
function Spark({ pts, color = '#fff04d', sw = 5 }: { pts: P[]; color?: string; sw?: number }) {
  return (
    <>
      <Line pts={pts} sw={sw} smoothIt={false} jitter={0.3} />
      <Line pts={pts} sw={sw * 0.45} color={color} smoothIt={false} jitter={0} />
    </>
  );
}

// ───────────────────────────── 273 MEGA MITHER · wasp · zap

const WS = { y: '#ffe14d', k: '#2f2c3a', wing: '#fffbe0' };

/** A zig-zag lightning stripe across an ellipse (cx, cy, rx, ry), from y0 down h. */
function zigBand(cx: number, cy: number, rx: number, ry: number, y0: number, h: number, n = 8) {
  const hw = (y: number) => rx * Math.sqrt(Math.max(0, 1 - ((y - cy) / ry) ** 2)) + 1;
  const top: P[] = [];
  const bot: P[] = [];
  const w0 = hw(y0);
  const w1 = hw(y0 + h);
  for (let i = 0; i <= n; i++) {
    top.push([cx - w0 + (2 * w0 * i) / n, y0 + (i % 2 ? -4 : 3)]);
    bot.push([cx + w1 - (2 * w1 * i) / n, y0 + h + (i % 2 ? -3 : 4)]);
  }
  return 'M' + [...top, ...bot].map((p) => p.map((v) => v.toFixed(1)).join(',')).join(' L') + 'Z';
}

/** A ceramic insulator stack on a stalk, like the top of a pylon. */
function Insulator({ from, to }: { from: P; to: P }) {
  const [x0, y0] = from;
  const [x1, y1] = to;
  const a = (Math.atan2(y1 - y0, x1 - x0) * 180) / Math.PI + 90;
  return (
    <>
      <Line pts={[from, to]} sw={4} jitter={0.3} />
      {[0.45, 0.65, 0.85].map((t) => {
        const x = x0 + (x1 - x0) * t;
        const y = y0 + (y1 - y0) * t;
        return <Blob key={t} cx={x} cy={y} rx={6.5 - t * 2} ry={2.6} rot={a} fill="#f4f1ea" sw={2.2} />;
      })}
    </>
  );
}

const wasp2: Recipe = ({ bare }) => {
  const ab = { cx: 100, cy: 146, rx: 36, ry: 34 };
  return (
    <>
      <Glow id="mc-wasp2-glow" cx={100} cy={92} rx={96} ry={88} color="#fff36b" opacity={0.55} />
      {!bare && <Ground x={100} y={190} w={80} />}
      {/* four big buzzing wings, crackling between the tips */}
      <GlassWing cx={44} cy={56} rx={40} ry={17} rot={-26} fill={WS.wing} />
      <GlassWing cx={156} cy={56} rx={40} ry={17} rot={26} fill={WS.wing} />
      <GlassWing cx={50} cy={88} rx={28} ry={11} rot={-6} fill={WS.wing} />
      <GlassWing cx={150} cy={88} rx={28} ry={11} rot={6} fill={WS.wing} />
      <Spark pts={[[10, 44], [16, 58], [8, 66], [16, 80], [24, 86]]} />
      <Spark pts={[[190, 44], [184, 58], [192, 66], [184, 80], [176, 86]]} />
      {/* legs */}
      <Leg pts={[[84, 118], [62, 146], [70, 170]]} fill={WS.y} sw={5.4} />
      <Leg pts={[[80, 108], [62, 120], [50, 132]]} fill={WS.y} sw={5.4} />
      <Leg pts={[[116, 118], [130, 150], [140, 158]]} fill={WS.y} sw={5.4} />
      {/* fat abdomen with lightning-bolt stripes */}
      <Ink d={blob(ab.cx, ab.cy, ab.rx, ab.ry, { wob: 0.03 })} fill={WS.y} sketch />
      <Patch d={zigBand(ab.cx, ab.cy, ab.rx, ab.ry, 124, 10)} fill={WS.k} />
      <Patch d={zigBand(ab.cx, ab.cy, ab.rx, ab.ry, 148, 10)} fill={WS.k} />
      <Patch d={zigBand(ab.cx, ab.cy, ab.rx, ab.ry, 170, 6, 6)} fill={WS.k} />
      <Ink d={blob(ab.cx, ab.cy, ab.rx, ab.ry, { wob: 0.03 })} fill="none" />
      <Patch d={blob(86, 136, 6, 4)} fill="#fff" opacity={0.7} />
      {/* the stinger is a live wire */}
      <Bolt x={101} y={186} s={0.6} rot={180} />
      {/* thorax, with a high-voltage sign */}
      <Blob cx={100} cy={106} rx={28} ry={18} fill={WS.k} />
      <Poly pts={[[100, 94], [112, 116], [88, 116]]} fill={WS.y} sw={2.6} />
      <Poly pts={[[101, 100], [96, 108], [100, 108], [98, 114], [104, 106], [100, 106], [103, 100]]} fill={WS.k} sw={1.2} />
      {/* head */}
      <Insulator from={[86, 44]} to={[64, 16]} />
      <Insulator from={[114, 44]} to={[136, 16]} />
      <Spark pts={[[64, 16], [56, 22], [62, 26], [52, 30]]} sw={4} />
      <Spark pts={[[136, 16], [144, 22], [138, 26], [148, 30]]} sw={4} />
      <Blob cx={100} cy={66} rx={38} ry={31} fill={WS.y} sketch />
      <Patch d="M70,82 Q100,104 130,82 Q128,96 100,99 Q72,96 70,82Z" fill={WS.k} opacity={0.88} />
      <Eye x={84} y={62} r={13} kind="angry" look={[0.5, 0.4]} brow={-5} />
      <Eye x={116} y={62} r={13} kind="angry" look={[-0.5, 0.4]} brow={5} />
      <Mouth x={100} y={84} w={18} kind="fangs" />
      <Blush x={70} y={78} r={5} />
      <Blush x={130} y={78} r={5} />
      {/* the stolen ice lolly, now a double */}
      <Line pts={[[42, 140], [42, 160]]} sw={5} />
      <Line pts={[[42, 140], [42, 160]]} sw={2.4} color="#e8c48c" jitter={0} />
      <Ink d="M28,140 L28,112 Q28,100 42,100 Q56,100 56,112 L56,140Z" fill="#ff9ccb" />
      <Patch d="M30,118 L54,118 L54,128 L30,128Z" fill="#fff36b" />
      <Line pts={[[30, 118], [54, 118]]} sw={1.6} jitter={0} />
      <Line pts={[[30, 128], [54, 128]]} sw={1.6} jitter={0} />
      <Ink d="M44,104 Q40,98 34,104" fill="none" sw={1.6} offset={false} />
      {/* ...and the whole picnic */}
      <Ink d="M138,132 Q160,100 182,132" fill="none" sw={4} offset={false} />
      <Ink d="M156,124 L174,92 L182,96 L166,128Z" fill="#f2c27a" sw={3} />
      <Line pts={[[170, 102], [176, 104]]} sw={1.4} jitter={0} />
      <Line pts={[[166, 110], [172, 112]]} sw={1.4} jitter={0} />
      <Ink d="M144,128 L146,110 L152,110 L154,128Z" fill="#8fd3ff" sw={2.6} />
      <Ink d="M132,130 L188,130 L184,166 L136,166Z" fill="#d9a35f" />
      {[142, 152, 162, 172].map((x) => (
        <Line key={x} pts={[[x, 134], [x - 1, 162]]} sw={1.4} jitter={0} opacity={0.5} />
      ))}
      <Line pts={[[134, 148], [186, 148]]} sw={1.4} jitter={0} opacity={0.5} />
      <Ink d="M130,128 L190,128 L186,138 L134,138Z" fill="#ff8a7a" sw={2.8} />
      {[138, 150, 162, 174].map((x) => (
        <rect key={x} x={x} y={129} width={6} height={4.5} fill="#fff" opacity={0.85} />
      ))}
      <Stub x={128} y={142} w={9} h={14} rot={-70} fill={WS.y} />
      {!bare && (
        <>
          <Bolt x={22} y={176} s={0.6} rot={-16} />
          <Bolt x={182} y={182} s={0.5} rot={18} />
          <Sparkle x={24} y={26} s={0.45} />
          <Scrawl x={176} y={26} size={11} text="BZZZT" rot={12} />
        </>
      )}
    </>
  );
};

// ───────────────────────────── 274 BREW MASTER · smooth newt · blaze

const NW = { skin: '#c2a780', dark: '#b59a74', belly: '#ff9f5a', spot: '#3b3848' };

function Kettle({ x, y, s = 1, fill = '#dfe6f0', steam = true }: { x: number; y: number; s?: number; fill?: string; steam?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <Ink d="M10,-9 Q18,-12 21,-23 L17,-24 Q14,-16 9,-15Z" fill={fill} sw={2.8} />
      <Ink d="M-11,-12 Q-19,-12 -18,-6 Q-17,-1 -12,-3" fill="none" sw={3} offset={false} />
      <Ink d="M-12,0 Q-14,-17 -6,-19 L6,-19 Q14,-17 12,0Z" fill={fill} sw={3.2} />
      <Patch d="M-8,-4 Q-9,-13 -4,-16 L-2,-16 Q-6,-10 -5,-3Z" fill="#fff" opacity={0.75} />
      <Ink d="M-6,-19 Q-5,-24 0,-24 Q5,-24 6,-19Z" fill={fill} sw={2.6} />
      <Blob cx={0} cy={-25} rx={2.6} ry={2} fill="#3b3848" sw={1.8} />
      {steam && <Line pts={[[22, -28], [26, -34], [22, -40], [26, -46]]} sw={2} opacity={0.5} />}
    </g>
  );
}

const newt2: Recipe = ({ bare }) => {
  const row: [number, number, string][] = [
    [50, 128, '#dfe6f0'], [76, 128, '#ff8a7a'], [102, 128, '#fff3c8'], [128, 128, '#7fd6c8'],
    [63, 104, '#7fd6c8'], [89, 104, '#dfe6f0'], [115, 104, '#ff8a7a'],
    [76, 80, '#fff3c8'], [102, 80, '#dfe6f0'],
    [89, 56, '#ff8a7a'],
  ];
  return (
    <>
      <Glow id="mc-newt2-glow" cx={92} cy={100} rx={84} ry={80} color="#ffb060" opacity={0.45} />
      {!bare && <Ground x={100} y={188} w={170} />}
      {/* long curly tail */}
      <Ink d={tube([[46, 156], [22, 158], [10, 172], [20, 184], [34, 180], [32, 170]], 22, 6)} fill={NW.dark} sketch />
      <Patch d="M40,168 Q24,170 18,176 Q22,180 30,176 Q36,172 44,172Z" fill={NW.belly} />
      {/* back legs */}
      <Stub x={58} y={162} w={15} h={20} rot={24} fill={NW.dark} foot={NW.dark} />
      <Stub x={136} y={162} w={15} h={20} rot={-20} fill={NW.dark} foot={NW.dark} />
      {/* long body */}
      <Blob cx={96} cy={154} rx={62} ry={26} fill={NW.skin} sketch />
      <Patch d="M40,162 Q96,188 152,162 Q150,176 96,180 Q42,176 40,162Z" fill={NW.belly} />
      {[[56, 146], [74, 150], [92, 146], [110, 150], [128, 146], [146, 150], [66, 162], [100, 164], [134, 162]].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={2.8} fill={NW.spot} />
      ))}
      {[[70, 174], [96, 177], [122, 174]].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={2.2} fill={NW.spot} />
      ))}
      {/* the fiery crest: one long hob */}
      {[38, 54, 70, 86, 102, 118, 134, 148].map((x, i) => (
        <Flame key={x} x={x} y={134 - (i % 2) * 2} s={0.4 + (i % 2) * 0.1} rot={-8 + i * 2.5} />
      ))}
      {/* a pyramid of kettles, all on the boil */}
      {row.map(([x, y, c], i) => (
        <Kettle key={i} x={x} y={y} s={1.05} fill={c} steam={i >= 7} />
      ))}
      {/* the top one is whistling */}
      <Ticks x={89} y={30} r={10} n={3} from={-160} to={-20} len={6} />
      <Line pts={[[112, 30], [118, 22], [114, 16]]} sw={2.4} opacity={0.5} />
      {/* front legs */}
      <Stub x={84} y={168} w={14} h={16} rot={8} fill={NW.dark} foot={NW.dark} />
      <Stub x={118} y={168} w={14} h={16} rot={-8} fill={NW.dark} foot={NW.dark} />
      {/* head, sweating, eyes on every kettle */}
      <Blob cx={166} cy={138} rx={30} ry={23} fill={NW.skin} sketch />
      <Patch d="M142,148 Q166,164 192,148 Q190,158 166,160 Q144,158 142,148Z" fill={NW.belly} />
      <Eye x={158} y={126} r={10.5} kind="googly" look={[-0.6, -0.7]} />
      <Eye x={178} y={128} r={8.5} kind="googly" look={[-0.6, -0.7]} />
      <Line pts={[[148, 112], [160, 110]]} sw={3} jitter={0.3} />
      <Mouth x={172} y={146} w={16} kind="wobble" />
      <Blush x={150} y={144} r={4.5} />
      <Drop x={192} y={114} s={0.45} rot={12} />
      {/* someone finally made it a brew. it hasn't noticed. */}
      <Ink d="M172,166 L194,166 L192,186 L174,186Z" fill="#fffaf0" sw={3.2} />
      <Ink d="M194,170 Q200,172 199,177 Q198,182 193,181" fill="none" sw={2.6} offset={false} />
      <Patch d="M175,168 L191,168 L191,172 L175,172Z" fill="#a8683c" />
      <Line pts={[[180, 162], [182, 156], [180, 150]]} sw={1.8} opacity={0.5} />
      {!bare && (
        <>
          <Sparkle x={22} y={40} s={0.5} fill="#ffcf8a" />
          <Flame x={176} y={64} s={0.5} rot={14} />
          <Scrawl x={170} y={36} size={12} text="x40" rot={-8} />
        </>
      )}
    </>
  );
};

// ───────────────────────────── 275 JAY GHOST · jay · spook

const JY = { buff: '#e9c3b5', wing: '#c9a89c', feather: '#7d6458', ghost: '#efe6ff', blue: '#5aa8ff', crest: '#f3e6e0' };

/** The jay's blue barred wing patch. */
function JayBars({ x, y, w, h, rot = 0 }: { x: number; y: number; w: number; h: number; rot?: number }) {
  return (
    <g transform={`rotate(${rot} ${x + w / 2} ${y + h / 2})`}>
      <Ink d={`M${x},${y} L${x + w},${y - 2} L${x + w + 2},${y + h} L${x + 2},${y + h + 2}Z`} fill={JY.blue} sw={2.8} offset={false} />
      {[0.25, 0.5, 0.75].map((t) => (
        <Line key={t} pts={[[x + w * t, y], [x + w * t + 1, y + h]]} sw={1.8} jitter={0} />
      ))}
    </g>
  );
}

const jay2: Recipe = ({ bare }) => (
  <>
    <Glow id="mc-jay2-glow" cx={100} cy={100} rx={92} ry={90} color="#e6dbff" opacity={0.8} />
    {/* no legs any more: one long genie swirl of ghost */}
    <Ink d={tube([[102, 120], [100, 152], [84, 176], [56, 184], [30, 176], [22, 158], [34, 146], [46, 154]], 66, 5)} fill={JY.ghost} sw={3.6} opacity={0.94} />
    <Line pts={[[72, 168], [56, 172], [40, 166]]} sw={1.8} opacity={0.35} />
    <Line pts={[[118, 150], [112, 166]]} sw={1.8} opacity={0.35} />
    {/* black tail and white rump */}
    <Shape pts={[[70, 110], [36, 118], [34, 132], [72, 126]]} fill="#2f2c3a" />
    {/* left wing flung up like a cape, its tips trailing off as smoke */}
    <Shape pts={[[86, 100], [66, 80], [44, 56], [26, 36], [16, 40], [20, 54], [10, 62], [20, 72], [10, 82], [24, 90], [18, 100], [36, 104], [34, 114], [54, 112], [70, 118]]} fill={JY.wing} sw={4} />
    <Line pts={[[22, 58], [56, 88]]} sw={1.8} color={JY.feather} jitter={0} />
    <Line pts={[[22, 82], [56, 102]]} sw={1.8} color={JY.feather} jitter={0} />
    <Line pts={[[40, 104], [62, 110]]} sw={1.6} color={JY.feather} jitter={0} />
    <JayBars x={40} y={60} w={24} h={11} rot={42} />
    <Wisp x={20} y={34} s={0.5} rot={-30} />
    {/* right wing, straight through a brick wall */}
    <Shape pts={[[120, 96], [156, 92], [190, 100], [194, 110], [184, 112], [190, 120], [176, 122], [180, 130], [160, 126], [128, 120]]} fill={JY.wing} sw={4} />
    <JayBars x={132} y={98} w={20} h={10} rot={4} />
    <Ink d="M154,74 L176,74 L176,152 L154,152Z" fill="#c9765a" sw={3.2} opacity={0.95} />
    <Bricks x={154} y={74} w={22} h={78} row={7} opacity={0.4} />
    <Line pts={[[176, 98], [182, 94]]} sw={2} jitter={0} />
    <Line pts={[[176, 116], [184, 118]]} sw={2} jitter={0} />
    <Line pts={[[154, 96], [148, 92]]} sw={2} jitter={0} />
    {/* body */}
    <Blob cx={100} cy={110} rx={40} ry={32} fill={JY.buff} sketch />
    <Patch d={blob(104, 122, 22, 14)} fill="#fbf1ea" />
    {/* streaky crest, up in a fright */}
    <Shape pts={[[126, 40], [96, 22], [112, 28], [100, 14], [120, 24], [118, 14], [134, 28], [138, 46]]} fill={JY.crest} sw={3.4} />
    {[[106, 24, 116, 32], [118, 22, 126, 32], [128, 26, 132, 36]].map(([x0, y0, x1, y1], i) => (
      <Line key={i} pts={[[x0, y0], [x1, y1]]} sw={1.8} jitter={0} />
    ))}
    {/* head */}
    <Blob cx={118} cy={62} rx={29} ry={26} fill={JY.buff} sketch />
    <Line pts={[[140, 74], [128, 86], [114, 88]]} sw={5.4} jitter={0.3} />
    <Poly pts={[[144, 54], [170, 60], [144, 70]]} fill="#3a3746" sw={3.4} />
    <Eye x={114} y={58} r={11} kind="pale" look={[0.3, 0.3]} />
    <Eye x={134} y={56} r={8} kind="pale" look={[0.3, 0.3]} />
    <Mouth x={124} y={78} w={10} kind="wobble" />
    <Blush x={104} y={76} r={5} />
    {/* the acorn map: every X is wrong */}
    <g transform="rotate(-6 96 152)">
      <Ink d="M66,134 L126,132 L128,170 L64,172Z" fill="#f6e7c1" sw={3.2} />
      <Line pts={[[72, 160], [84, 148], [96, 158], [106, 144], [118, 150]]} sw={1.4} jitter={0} opacity={0.5} />
      {[[76, 144], [92, 152], [110, 160], [118, 142], [84, 164]].map(([x, y], i) => (
        <g key={i}>
          <Line pts={[[x - 3.5, y - 3.5], [x + 3.5, y + 3.5]]} sw={2.4} color="#e0443a" jitter={0} />
          <Line pts={[[x + 3.5, y - 3.5], [x - 3.5, y + 3.5]]} sw={2.4} color="#e0443a" jitter={0} />
        </g>
      ))}
    </g>
    <Blob cx={62} cy={150} rx={8} ry={12} rot={-20} fill={JY.wing} sw={3} />
    <Blob cx={130} cy={148} rx={8} ry={12} rot={20} fill={JY.wing} sw={3} />
    {!bare && (
      <>
        <Scrawl x={30} y={24} size={20} text="?" rot={-12} />
        <Scrawl x={182} y={44} size={16} text="?" rot={10} />
        <Wisp x={186} y={170} s={0.5} rot={10} />
      </>
    )}
  </>
);

// ───────────────────────────── 276 COBBLE GOLEM · wood pigeon · rock

const WP = { stone: '#aab2c4', dark: '#8a92a6', grout: '#7d8597', breast: '#d9a6b8', neck: '#3fae6a' };

/** The body as a patch of cobbled street: rows of rounded setts inside an ellipse. */
function Cobbles({ cx, cy, rx, ry, chest }: { cx: number; cy: number; rx: number; ry: number; chest: [number, number, number] }) {
  const out: ReactNode[] = [];
  const greys = ['#aab2c4', '#b8bfcf', '#9ea6b8', '#c3c9d6'];
  const pinks = ['#d9a6b8', '#e6b8c8', '#c993a6'];
  let k = 0;
  for (let j = 0, y = cy - ry + 12; y < cy + ry - 6; j++, y += 15) {
    for (let x = cx - rx + (j % 2 ? 12 : 1); x < cx + rx; x += 22) {
      const e = ((x - cx) / (rx - 7)) ** 2 + ((y - cy) / (ry - 6)) ** 2;
      if (e > 1) continue;
      const inChest = Math.hypot(x - chest[0], y - chest[1]) < chest[2];
      const fill = inChest ? pinks[k % 3] : greys[k % 4];
      out.push(<Blob key={`${j}-${x}`} cx={x} cy={y} rx={10} ry={6.6} fill={fill} sw={2.2} wob={0.12} n={6} />);
      k++;
    }
  }
  return <>{out}</>;
}

/** A golem arm: a chain of boulders ending in a big fist. */
function RockArm({ pts, fist, dark }: { pts: P[]; fist: P; dark?: boolean }) {
  return (
    <>
      {pts.map(([x, y], i) => (
        <Blob key={i} cx={x} cy={y} rx={11 - i} ry={9 - i * 0.6} fill={i % 2 ? WP.dark : WP.stone} sw={3.2} wob={0.14} n={6} />
      ))}
      <Blob cx={fist[0]} cy={fist[1]} rx={17} ry={15} fill={dark ? WP.dark : '#bfc6d4'} sw={3.8} wob={0.2} n={5} sketch />
      {[-7, 0, 7].map((k) => (
        <Line key={k} pts={[[fist[0] + k, fist[1] - 12], [fist[0] + k, fist[1] - 3]]} sw={2} jitter={0} />
      ))}
    </>
  );
}

const woodpigeon2: Recipe = ({ bare }) => (
  <>
    {!bare && <Ground x={100} y={190} w={150} />}
    {/* stone legs */}
    <Stub x={80} y={160} w={16} h={18} fill="#ff8fa3" />
    <Stub x={116} y={160} w={16} h={18} fill="#ff8fa3" />
    {[72, 80, 88].map((x) => <Line key={x} pts={[[80, 178], [x, 186]]} sw={5} />)}
    {[108, 116, 124].map((x) => <Line key={x} pts={[[116, 178], [x, 186]]} sw={5} />)}
    {/* stubby slate tail */}
    <Shape pts={[[44, 134], [14, 142], [18, 158], [46, 150]]} fill={WP.dark} />
    {/* raised arm, shaking out an empty birdseed sack */}
    <RockArm pts={[[48, 102], [38, 84], [34, 66]]} fist={[34, 50]} />
    <g transform="rotate(180 34 26)">
      <Ink d="M18,14 L50,14 L46,40 L22,40Z" fill="#e8d6b0" sw={3.2} />
      <Line pts={[[18, 14], [24, 10], [30, 14], [36, 10], [42, 14], [50, 10]]} sw={2} jitter={0} smoothIt={false} />
    </g>
    <Scrawl x={34} y={28} size={9} text="SEED" />
    <ellipse cx={58} cy={30} rx={2.6} ry={1.8} fill="#e2c37a" stroke={INK} strokeWidth={1.2} />
    <Ticks x={34} y={26} r={20} n={3} from={-20} to={30} len={6} />
    {/* a whole cobbled street, rolled up into a pigeon */}
    <Blob cx={98} cy={120} rx={60} ry={52} n={8} wob={0.08} fill={WP.grout} sketch />
    <Cobbles cx={98} cy={120} rx={60} ry={52} chest={[128, 126, 32]} />
    <Blob cx={98} cy={120} rx={60} ry={52} n={8} wob={0.08} fill="none" />
    {/* slate wing */}
    <Wing cx={72} cy={124} rx={34} ry={18} rot={16} fill={WP.dark} feathers={3} />
    {/* moss in the cracks, a weed on the shoulder */}
    <Blob cx={140} cy={156} rx={7} ry={3.4} fill="#9be38f" sw={2.2} />
    <Leaf x={68} y={74} s={0.7} rot={-60} />
    <Leaf x={70} y={74} s={0.6} rot={-130} fill="#b6ef9e" />
    {/* slamming the other fist down: the pavement cracks */}
    <RockArm pts={[[152, 122], [162, 140], [168, 154]]} fist={[174, 170]} dark />
    <Line pts={[[156, 188], [166, 182], [174, 189], [186, 183], [196, 189]]} sw={2.2} jitter={0} smoothIt={false} />
    <Pebble x={194} y={156} r={5} />
    <Pebble x={150} y={180} r={4} />
    {/* neck and head, small and very pleased with itself */}
    <Blob cx={120} cy={74} rx={22} ry={14} fill={WP.stone} sw={4} />
    <Scribble x={104} y={70} w={20} h={7} n={5} color={WP.neck} opacity={0.9} sw={3} />
    <Blob cx={108} cy={82} rx={11} ry={5.5} fill="#ffffff" sw={2.6} />
    <Blob cx={126} cy={48} rx={25} ry={22} fill={WP.stone} sketch />
    <Line pts={[[116, 30], [120, 36]]} sw={1.8} jitter={0} opacity={0.6} />
    <Line pts={[[110, 52], [116, 50], [114, 58]]} sw={1.6} jitter={0} opacity={0.6} smoothIt={false} />
    <Poly pts={[[148, 42], [168, 49], [148, 56]]} fill="#ffb3a0" sw={3} />
    <circle cx={162} cy={49} r={2} fill="#ffe066" />
    <Eye x={132} y={44} r={9.5} kind="angry" look={[0.4, 0.2]} brow={-3} />
    <Blush x={124} y={60} r={4.5} />
    {!bare && (
      <>
        <Pebble x={22} y={180} r={7} fill="#bdb3a4" />
        <Sparkle x={182} y={30} s={0.4} fill="#e2c37a" />
        <Ticks x={174} y={170} r={22} n={3} from={-130} to={-50} len={7} />
      </>
    )}
  </>
);

// ───────────────────────────── 277 MOLE DRILLER · mole · rock

const ML = { fur: '#5a5268', belly: '#7a7290', helmet: '#ffd34d', snout: '#ff9fb8', paw: '#e3c89a', steel: '#c9d3e0', steelDark: '#8e9ab0' };

/** Wooden signpost arm pointing left or right. */
function Sign({ x, y, w, text, dir }: { x: number; y: number; w: number; text: string; dir: 1 | -1 }) {
  const x1 = x + dir * w;
  const tip = x1 + dir * 7;
  return (
    <>
      <Poly pts={[[x, y - 6], [x1, y - 6], [tip, y], [x1, y + 6], [x, y + 6]]} fill="#e8c48c" sw={2.6} />
      <Scrawl x={(x + x1) / 2 + dir * 2} y={y + 3} size={7.5} text={text} />
    </>
  );
}

const mole2: Recipe = ({ bare }) => (
  <>
    {!bare && <Ground x={100} y={190} w={160} />}
    {/* the signpost of everywhere it's already been */}
    <Line pts={[[18, 16], [18, 176]]} sw={7} jitter={0.3} />
    <Line pts={[[18, 16], [18, 176]]} sw={3.4} color="#c69a5e" jitter={0} />
    <Sign x={18} y={24} w={42} text="SALFORD" dir={1} />
    <Sign x={18} y={39} w={38} text="BOLTON" dir={1} />
    <Sign x={18} y={54} w={36} text="WIGAN" dir={1} />
    {/* bursting out of a crater */}
    <Shape pts={[[8, 190], [24, 166], [60, 154], [136, 154], [176, 164], [194, 190]]} fill="#a47c5b" tension={0.8} />
    <Scribble x={28} y={174} w={26} h={8} color="#6e4f37" opacity={0.6} rot={-10} />
    <Scribble x={150} y={174} w={24} h={8} color="#6e4f37" opacity={0.6} rot={10} />
    {/* velvet body, leaning into the dig */}
    <Blob cx={100} cy={120} rx={50} ry={52} fill={ML.fur} sketch rot={-8} />
    <Patch d={blob(104, 146, 28, 20)} fill={ML.belly} />
    <Scribble x={62} y={110} w={18} h={10} n={4} color="#2f2a3a" opacity={0.5} rot={70} />
    {/* back paw braced on the ground */}
    <Shape pts={[[66, 150], [44, 148], [34, 160], [42, 172], [62, 172], [74, 162]]} fill={ML.paw} tension={0.6} />
    {[[36, 162], [40, 170]].map(([x, y], i) => (
      <Poly key={i} pts={[[x + 2, y - 3], [x - 8, y], [x + 2, y + 3]]} fill="#fffaf0" sw={2.2} />
    ))}
    {/* bigger mining helmet, lamp blazing */}
    <Patch d="M134,52 L198,24 L198,76Z" fill="#fff6b0" opacity={0.5} />
    <Ink d="M62,82 Q60,40 100,36 Q142,38 144,78 Z" fill={ML.helmet} sketch />
    <Line pts={[[56, 82], [150, 76]]} sw={7} jitter={0.4} />
    <Line pts={[[58, 82], [148, 76]]} sw={3} color={ML.helmet} jitter={0} />
    <Line pts={[[100, 38], [102, 76]]} sw={2} jitter={0} opacity={0.5} />
    <Blob cx={132} cy={56} rx={11} ry={10} fill="#fffbe0" sw={3.2} />
    <circle cx={132} cy={56} r={4.6} fill="#fff36b" />
    {/* specs */}
    <circle cx={98} cy={98} r={11} fill="#eef6ff" stroke={INK} strokeWidth={3.4} />
    <circle cx={124} cy={96} r={10} fill="#eef6ff" stroke={INK} strokeWidth={3.4} />
    <Line pts={[[109, 97], [114, 96]]} sw={3} jitter={0} />
    <Line pts={[[87, 96], [70, 92]]} sw={3} jitter={0} />
    <Eye x={100} y={99} r={6} kind="dot" look={[0.6, 0.2]} />
    <Eye x={126} y={97} r={5.5} kind="dot" look={[0.6, 0.2]} />
    <Line pts={[[88, 84], [106, 88]]} sw={3.6} jitter={0.3} />
    <Line pts={[[116, 86], [132, 84]]} sw={3.2} jitter={0.3} />
    {/* spin lines behind the drill */}
    <Line pts={[[148, 84], [166, 80], [182, 86]]} sw={2.4} opacity={0.6} />
    <Line pts={[[148, 150], [166, 154], [182, 146]]} sw={2.4} opacity={0.6} />
    {/* the drill nose */}
    <Ink d="M142,92 L198,118 L142,144Z" fill={ML.steel} sketch />
    {[154, 166, 178, 190].map((x) => {
      const h = 26 * (1 - (x - 142) / 56);
      return <Line key={x} pts={[[x - 7, 118 - h], [x + 5, 118 + h]]} sw={2.6} color={ML.steelDark} jitter={0} />;
    })}
    <Ink d="M142,92 L198,118 L142,144Z" fill="none" sw={3.8} />
    <Patch d="M148,100 L184,114 L148,106Z" fill="#fff" opacity={0.75} />
    {/* the pink star snout is the chuck now */}
    <Blob cx={138} cy={118} rx={11} ry={18} fill={ML.snout} sw={3.6} />
    <ellipse cx={136} cy={110} rx={2} ry={2.8} fill={INK} />
    <ellipse cx={136} cy={126} rx={2} ry={2.8} fill={INK} />
    <Line pts={[[124, 112], [106, 108]]} sw={1.8} jitter={0} />
    <Line pts={[[124, 120], [104, 122]]} sw={1.8} jitter={0} />
    <Mouth x={118} y={136} w={16} kind="teeth" />
    <Blush x={90} y={118} r={5} />
    <Ticks x={198} y={118} r={6} n={3} from={-60} to={60} len={8} />
    <Pebble x={186} y={156} r={6} fill="#a47c5b" />
    <Pebble x={194} y={142} r={4} fill="#d8c39d" />
    <Pebble x={190} y={90} r={4.5} fill="#a47c5b" />
    {/* front shovel paw gripping the drill handle */}
    <Shape pts={[[116, 156], [134, 144], [156, 146], [164, 158], [156, 170], [132, 172]]} fill={ML.paw} tension={0.6} />
    {[[162, 152], [166, 160], [162, 168]].map(([x, y], i) => (
      <Poly key={i} pts={[[x - 2, y - 3], [x + 8, y], [x - 2, y + 3]]} fill="#fffaf0" sw={2.2} />
    ))}
    {!bare && (
      <>
        <Pebble x={76} y={20} r={4} fill="#e3c89a" />
        <Sparkle x={186} y={176} s={0.4} />
      </>
    )}
  </>
);

// ───────────────────────────── 278 RAINMAKER · common frog · splash

const FR = { skin: '#8fd17a', leg: '#86c96f', spot: '#5d9a52', mask: '#8a5e3c', belly: '#f4f0c8', sac: '#eef7cf', storm: '#9aa9c2' };

/** A splash crown where a drop hits the puddle. */
function Splash({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <Line pts={[[-7, 0], [-10, -8]]} sw={2.2} jitter={0} />
      <Line pts={[[0, -1], [0, -10]]} sw={2.2} jitter={0} />
      <Line pts={[[7, 0], [10, -8]]} sw={2.2} jitter={0} />
    </g>
  );
}

const commonfrog2: Recipe = ({ bare }) => (
  <>
    {/* the storm it croaked up */}
    <Cloud x={62} y={40} s={1.15} fill={FR.storm} />
    <Cloud x={138} y={38} s={1.2} fill="#8796b1" />
    <Cloud x={100} y={46} s={0.9} fill={FR.storm} />
    {[[40, 58], [62, 60], [84, 62], [118, 62], [140, 60], [162, 58]].map(([x, y], i) => (
      <Line key={i} pts={[[x, y], [x - 4, y + 14]]} sw={2.4} jitter={0} />
    ))}
    <Rain x0={16} x1={186} y0={62} y1={170} n={bare ? 14 : 26} len={11} seed={3} />
    <Drop x={30} y={96} s={0.6} />
    <Drop x={176} y={104} s={0.55} />
    {/* the puddle, now a pond */}
    <Ink d={blob(100, 180, 94, 13, { wob: 0.08 })} fill="#8fd3ff" sw={3.2} />
    <Ripples pts={[[22, 182], [156, 178], [96, 186]]} />
    <Splash x={30} y={178} />
    <Splash x={172} y={180} s={0.9} />
    {/* folded back legs */}
    {[-1, 1].map((s) => {
      const X = (x: number) => 100 + s * (x - 100);
      return (
        <g key={s}>
          <Shape pts={[[X(64), 140], [X(26), 144], [X(18), 168], [X(44), 180], [X(72), 174]]} fill={FR.leg} />
          <Shape pts={[[X(44), 178], [X(16), 180], [X(8), 188], [X(26), 186], [X(32), 192], [X(46), 186]]} fill={FR.leg} sw={3.4} />
          <Scribble x={X(44) - 9} y={154} w={18} h={8} n={4} color="#3f7d3a" opacity={0.5} />
        </g>
      );
    })}
    {/* body */}
    <Blob cx={100} cy={150} rx={48} ry={34} fill={FR.skin} sketch />
    <Patch d={blob(100, 164, 28, 16)} fill={FR.belly} />
    {[[64, 136], [138, 134], [130, 160]].map(([x, y], i) => (
      <Blob key={i} cx={x} cy={y} rx={5.5} ry={4.5} fill={FR.spot} sw={2.2} />
    ))}
    {/* arms flung up, conducting the weather */}
    {[-1, 1].map((s) => {
      const X = (x: number) => 100 + s * (x - 100);
      return (
        <g key={s}>
          <Ink d={tube([[X(66), 138], [X(44), 120], [X(32), 94]], 14, 9)} fill={FR.leg} sw={4} />
          {[-12, 0, 12].map((a) => (
            <Line key={a} pts={[[X(32), 94], [X(32) + s * (a * 0.5 - 2), 80 + Math.abs(a) * 0.3]]} sw={4.6} />
          ))}
          <Shape pts={[[X(24), 86], [X(30), 74], [X(38), 76], [X(40), 90]]} fill={FR.leg} sw={2.6} />
          {[-12, 0, 12].map((a) => (
            <circle key={a} cx={X(32) + s * (a * 0.5 - 2)} cy={80 + Math.abs(a) * 0.3} r={2.8} fill={FR.leg} stroke={INK} strokeWidth={1.8} />
          ))}
        </g>
      );
    })}
    {/* the throat sac, blown up to bursting */}
    <Blob cx={100} cy={128} rx={30} ry={20} fill={FR.sac} sw={3.8} />
    <Patch d={blob(88, 122, 8, 5)} fill="#fff" opacity={0.85} />
    {/* wide head, eyes up at the clouds */}
    <Blob cx={100} cy={98} rx={52} ry={26} fill={FR.skin} sketch />
    <Blob cx={74} cy={76} rx={17} ry={15} fill={FR.skin} />
    <Blob cx={126} cy={76} rx={17} ry={15} fill={FR.skin} />
    <Patch d="M54,90 Q68,96 74,108 Q60,108 50,98Z" fill={FR.mask} />
    <Patch d="M146,90 Q132,96 126,108 Q140,108 150,98Z" fill={FR.mask} />
    <Eye x={74} y={76} r={11} kind="googly" look={[0.1, -0.8]} />
    <Eye x={126} y={76} r={11} kind="googly" look={[-0.1, -0.8]} />
    <Ink d="M70,104 Q100,122 130,104 Q100,112 70,104Z" fill="#5b2236" sw={3.4} offset={false} />
    <Blush x={58} y={110} r={6} />
    <Blush x={142} y={110} r={6} />
    {/* CROAK */}
    <Ticks x={100} y={128} r={34} n={3} from={150} to={210} len={8} />
    <Ticks x={100} y={128} r={34} n={3} from={-30} to={30} len={8} />
    {!bare && (
      <>
        <Scrawl x={100} y={70} size={10} text="CROAK!" rot={-4} />
      </>
    )}
  </>
);

// ───────────────────────────── 279 DADDY LONG HAUNT · crane fly · spook

const CF = { body: '#d9c8f5', head: '#e4d8fb', leg: '#b9a6e6', glow: '#efe6ff', wing: '#f6f2ff' };

const cranefly2: Recipe = ({ bare }) => (
  <>
    <Glow id="mc-cf2-glow" cx={100} cy={92} rx={96} ry={92} color="#e2d6ff" opacity={0.9} />
    {!bare && <Ground x={100} y={190} w={120} />}
    {/* legs. so many legs. */}
    <Leg pts={[[90, 84], [50, 40], [20, 54], [6, 20]]} fill={CF.leg} sw={4.8} />
    <Leg pts={[[110, 84], [150, 40], [180, 54], [194, 20]]} fill={CF.leg} sw={4.8} />
    <Leg pts={[[88, 90], [36, 82], [12, 120], [4, 150]]} fill={CF.leg} sw={4.8} />
    <Leg pts={[[112, 90], [164, 82], [188, 120], [196, 150]]} fill={CF.leg} sw={4.8} />
    <Leg pts={[[90, 96], [52, 128], [40, 186]]} fill={CF.leg} sw={4.8} />
    <Leg pts={[[110, 96], [148, 128], [160, 186]]} fill={CF.leg} sw={4.8} />
    <Leg pts={[[94, 98], [70, 150], [72, 188]]} fill={CF.leg} sw={4.8} />
    <Leg pts={[[106, 98], [130, 150], [128, 188]]} fill={CF.leg} sw={4.8} />
    {/* wispy, tattered ghost wings */}
    <g opacity={0.82}>
      <Shape pts={[[92, 80], [60, 62], [24, 70], [30, 78], [20, 86], [40, 84], [36, 92], [60, 86]]} fill={CF.wing} sw={3} />
      <Shape pts={[[108, 80], [140, 62], [176, 70], [170, 78], [180, 86], [160, 84], [164, 92], [140, 86]]} fill={CF.wing} sw={3} />
    </g>
    {/* toilet roll on one foot, rubber duck on another, a toothbrush on a third */}
    <g transform="translate(14 138) rotate(-10)">
      <Ink d="M-9,-11 L9,-11 L9,11 L-9,11Z" fill="#fffaf0" sw={3} />
      <Blob cx={0} cy={-11} rx={9} ry={3.6} fill="#f1ece0" sw={2.6} />
      <Blob cx={0} cy={-11} rx={3} ry={1.4} fill="#c9b99a" sw={1.6} />
      <Ink d="M9,6 L14,24 L5,24 L-1,11" fill="#fffaf0" sw={2.6} />
    </g>
    <g transform="translate(188 158)">
      <Blob cx={0} cy={4} rx={10} ry={7} fill="#ffd84d" sw={2.8} />
      <Blob cx={-4} cy={-6} rx={6} ry={5.6} fill="#ffd84d" sw={2.6} />
      <Poly pts={[[-10, -6], [-16, -4], [-10, -2]]} fill="#ff8a3d" sw={2} />
      <circle cx={-5} cy={-7} r={1.4} fill={INK} />
    </g>
    <g transform="rotate(-30 18 34)">
      <Ink d="M4,32 L34,32 L34,36 L4,36Z" fill="#7fd6c8" sw={2.4} />
      <Ink d="M28,26 L36,26 L36,32 L28,32Z" fill="#fffaf0" sw={2} />
    </g>
    {/* long dangly ghost-tail body */}
    <Ink d="M90,96 Q84,136 92,160 Q98,176 92,188 Q104,182 108,166 Q116,140 110,96Z" fill={CF.body} sketch />
    {[116, 132, 148].map((y) => (
      <Line key={y} pts={[[90, y], [110, y]]} sw={1.8} jitter={0} opacity={0.5} />
    ))}
    <Blob cx={100} cy={88} rx={18} ry={15} fill={CF.body} sketch />
    {/* halteres */}
    <Line pts={[[84, 86], [74, 94]]} sw={2.4} jitter={0} />
    <circle cx={73} cy={95} r={3.4} fill={CF.body} stroke={INK} strokeWidth={2} />
    {/* head: no longer scared of you */}
    <Line pts={[[92, 36], [80, 20], [70, 18]]} sw={2.8} />
    <Line pts={[[108, 36], [120, 20], [130, 18]]} sw={2.8} />
    <Blob cx={100} cy={54} rx={26} ry={22} fill={CF.head} sketch />
    <Blob cx={88} cy={50} rx={10} ry={12} fill="#2f2c3a" sw={3} />
    <Blob cx={112} cy={50} rx={10} ry={12} fill="#2f2c3a" sw={3} />
    <circle cx={89} cy={52} r={3.4} fill="#fff36b" />
    <circle cx={111} cy={52} r={3.4} fill="#fff36b" />
    <Ink d="M86,66 Q100,78 114,66 Q100,72 86,66Z" fill="#5b2236" sw={2.8} offset={false} />
    <Blush x={78} y={64} r={4} />
    <Blush x={122} y={64} r={4} />
    {/* still carrying a spare, plastered on */}
    <g transform="rotate(-24 150 140)">
      <Leg pts={[[132, 140], [148, 132], [168, 140]]} fill={CF.leg} sw={4.8} />
      <Shape pts={[[142, 130], [152, 130], [152, 138], [142, 138]]} fill="#ffd0b0" sw={2} />
    </g>
    {!bare && (
      <>
        <Wisp x={40} y={20} s={0.55} rot={-10} />
        <Wisp x={168} y={176} s={0.5} rot={12} />
        <Wisp x={160} y={24} s={0.45} rot={8} />
      </>
    )}
  </>
);

// ───────────────────────────── 280 SHELL SHOCK · garden snail · sprout

const GS = { shell: '#a98ef0', teal: '#5fd3c6', pink: '#ff8ac0', foot: '#d8ccb8', grass: '#7fbf6a', soil: '#8a6447' };

const gardensnail2: Recipe = ({ bare }) => {
  const cx = 84;
  const cy = 128;
  const spiral: P[] = [];
  for (let i = 0; i < 30; i++) {
    const a = 2.4 + i * 0.42;
    const r = 50 - i * 1.6;
    spiral.push([cx + Math.cos(a) * r, cy + 4 + Math.sin(a) * r * 0.92]);
  }
  return (
    <>
      {!bare && <Ground x={100} y={188} w={180} />}
      {/* speed lines. it is going flat out. */}
      <Line pts={[[4, 160], [22, 160]]} sw={2.4} opacity={0.5} jitter={0} />
      <Line pts={[[2, 172], [18, 172]]} sw={2.4} opacity={0.5} jitter={0} />
      {/* long slimy foot */}
      <Ink d="M20,180 Q26,168 100,168 Q148,166 158,140 Q162,118 176,110 Q196,104 194,126 Q192,152 172,174 Q158,188 104,188 Q30,190 20,180Z" fill={GS.foot} sketch />
      <Scribble x={62} y={178} w={44} h={6} n={8} color="#a3967f" opacity={0.6} rot={0} />
      {/* eye stalks, one with the shopping */}
      <Line pts={[[174, 112], [166, 90], [162, 74]]} sw={4.4} />
      <Line pts={[[186, 112], [192, 90], [194, 78]]} sw={4.4} />
      <Eye x={162} y={70} r={9} kind="googly" look={[0.4, 0.3]} />
      <Eye x={194} y={74} r={8} kind="googly" look={[-0.2, 0.3]} />
      <Ink d="M164,98 Q172,86 180,98" fill="none" sw={2.4} offset={false} />
      <Ink d="M160,98 L184,98 L182,120 L162,120Z" fill="#ffffff" sw={2.8} />
      <Scrawl x={172} y={113} size={7} text="SHOP" />
      <Mouth x={184} y={138} w={12} kind="grin" />
      <Blush x={172} y={134} r={4} />
      {/* shell suit, bigger, in a proper spiral */}
      <Blob cx={cx} cy={cy + 4} rx={56} ry={52} fill={GS.shell} sketch />
      <Patch d="M38,112 Q56,84 90,84 Q120,88 130,112 Q110,100 86,102 Q60,102 38,112Z" fill={GS.teal} />
      <Patch d="M34,148 Q44,172 82,178 Q118,176 134,150 Q112,164 84,164 Q56,162 34,148Z" fill={GS.pink} />
      <Line pts={spiral} sw={3.4} jitter={0} />
      {/* ...with a whole allotment on top */}
      <Ink d="M30,102 Q44,74 84,72 Q124,72 140,100 Q112,86 84,86 Q54,86 30,102Z" fill={GS.soil} sw={3.2} />
      <Ink d="M30,100 Q44,72 84,70 Q124,70 140,98 Q124,82 84,80 Q48,80 30,100Z" fill={GS.grass} sw={2.6} offset={false} />
      {/* greenhouse */}
      <Ink d="M36,82 L36,58 L48,46 L60,58 L60,78Z" fill="#dff4ff" sw={3} />
      <Line pts={[[48, 46], [48, 80]]} sw={1.6} jitter={0} />
      <Line pts={[[36, 66], [60, 66]]} sw={1.6} jitter={0} />
      <Patch d="M38,60 L46,52 L46,58 L38,64Z" fill="#fff" opacity={0.9} />
      <Leaf x={52} y={74} s={0.5} rot={-70} />
      {/* bean poles and a sunflower */}
      <Line pts={[[70, 76], [76, 36]]} sw={2.6} jitter={0.2} />
      <Line pts={[[82, 76], [76, 36]]} sw={2.6} jitter={0.2} />
      <Leaf x={74} y={56} s={0.55} rot={-150} />
      <Leaf x={78} y={46} s={0.5} rot={-20} />
      <Line pts={[[94, 74], [96, 30]]} sw={2.6} jitter={0.3} />
      <Leaf x={96} y={52} s={0.6} rot={-30} />
      <Flower x={96} y={26} fill="#ffd34d" s={1.6} />
      {/* shed */}
      <Ink d="M106,82 L106,58 L132,58 L132,84Z" fill="#c69a5e" sw={3} />
      <Poly pts={[[102, 60], [119, 46], [136, 60]]} fill="#7d8597" sw={3} />
      <Ink d="M112,82 L112,66 L120,66 L120,82Z" fill="#8a6447" sw={2.2} offset={false} />
      <circle cx={118} cy={74} r={1.2} fill={INK} />
      <Line pts={[[124, 62], [124, 82]]} sw={1.2} jitter={0} opacity={0.4} />
      {/* cabbages along the front */}
      <Blob cx={64} cy={82} rx={6} ry={5} fill="#9be38f" sw={2.2} />
      <Blob cx={140} cy={94} rx={6} ry={5} fill="#9be38f" sw={2.2} />
      {!bare && (
        <>
          <Drop x={150} y={30} s={0.5} />
          <Leaf x={20} y={40} s={0.8} rot={-30} />
          <Sparkle x={184} y={30} s={0.4} fill="#b6ef9e" />
        </>
      )}
    </>
  );
};

export const MC_N_RECIPES: Record<string, Recipe> = {
  wasp2, newt2, jay2, woodpigeon2, mole2, commonfrog2, cranefly2, gardensnail2,
};
export const MC_N_SCENES: Record<string, Scene> = {};
