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
import { Blob, Blush, Bolt, Drop, Eye, Flame, Ground, INK, Ink, Leaf, Line, Mouth, Pebble, Poly, Scribble, Shape, Sparkle, Stub, Ticks, Wisp, blob, smooth, usePen } from './parts';
import { Bricks, Flower, Rain, Ripples } from './scenekit';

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

/** The folded wing as a stack of cracked roof slates, longest at the bottom, fanning back from the shoulder. */
function SlateWing() {
  const slabs: { a: number; L: number; fill: string }[] = [
    { a: 170, L: 64, fill: '#555c70' },
    { a: 158, L: 60, fill: '#646b80' },
    { a: 146, L: 54, fill: '#555c70' },
    { a: 134, L: 46, fill: '#646b80' },
  ];
  return (
    <g>
      {slabs.map(({ a, L, fill }, i) => (
        <g key={i} transform={`translate(${96 - i * 2} ${104 + i * 4}) rotate(${a})`}>
          <Poly pts={[[0, -7], [L - 10, -8], [L, -1], [L - 6, 7], [0, 7]]} fill={fill} sw={3} />
          <Line pts={[[6, -4.5], [L - 12, -5.5]]} sw={1.8} color="#9ea6bb" jitter={0} />
          <Line pts={[[L * 0.45, -7], [L * 0.52, -1], [L * 0.48, 4]]} sw={1.4} jitter={0} smoothIt={false} opacity={0.7} />
        </g>
      ))}
      {/* the covert slab over the shoulder */}
      <Poly pts={[[104, 104], [96, 96], [70, 102], [56, 114], [62, 126], [90, 124], [106, 116]]} fill="#7a8297" sw={3.4} />
      <Line pts={[[66, 112], [94, 104]]} sw={1.6} color="#d4d9e4" jitter={0} />
      <Line pts={[[82, 108], [86, 116], [80, 122]]} sw={1.4} jitter={0} smoothIt={false} opacity={0.7} />
    </g>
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
    {/* slate wing: overlapping roof-slate flight feathers under a big covert slab */}
    <SlateWing />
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

/** A big digging paw with long pale claws, pointing along +x from 0,0. */
function DigPaw({ x, y, rot, s = 1 }: { x: number; y: number; rot: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      {[-9, -3, 3, 9].map((k, i) => (
        <Poly key={i} pts={[[10, k - 3.4], [30 - Math.abs(k) * 0.5, k + 1], [10, k + 3.4]]} fill="#fffaf0" sw={2.4} />
      ))}
      <Shape pts={[[-16, -10], [4, -14], [16, -8], [16, 8], [4, 14], [-16, 10]]} fill={ML.paw} sw={3.6} tension={0.6} />
      <Line pts={[[0, -6], [6, 0], [0, 6]]} sw={1.8} jitter={0} opacity={0.6} smoothIt={false} />
    </g>
  );
}

const mole2: Recipe = ({ bare }) => (
  <>
    {!bare && <Ground x={100} y={192} w={170} />}
    {/* the signpost of everywhere it's already been */}
    <Line pts={[[18, 16], [18, 180]]} sw={7} jitter={0.3} />
    <Line pts={[[18, 16], [18, 180]]} sw={3.4} color="#c69a5e" jitter={0} />
    <Sign x={18} y={24} w={42} text="SALFORD" dir={1} />
    <Sign x={18} y={39} w={38} text="BOLTON" dir={1} />
    <Sign x={18} y={54} w={36} text="WIGAN" dir={1} />
    {/* the hole it is erupting out of */}
    <Ink d={blob(62, 170, 46, 14, { wob: 0.06 })} fill="#3a2a22" sw={3.4} />
    {/* dirt spraying up behind it */}
    {!bare && (
      <>
        <Line pts={[[34, 150], [26, 118]]} sw={2.2} opacity={0.55} />
        <Line pts={[[50, 144], [46, 104]]} sw={2.2} opacity={0.55} />
      </>
    )}
    <Pebble x={30} y={108} r={5} fill="#a47c5b" />
    <Pebble x={52} y={92} r={6.5} fill="#8a6447" />
    <Pebble x={72} y={76} r={4} fill="#d8c39d" />
    <Pebble x={40} y={132} r={4} fill="#d8c39d" />
    {/* helmet-lamp beam, blazing ahead of the drill */}
    <Patch d="M136,62 L206,20 L206,74Z" fill="#fff6b0" opacity={0.55} />
    {/* side-on, charging up out of the ground at full tilt */}
    <Blob cx={88} cy={130} rx={54} ry={38} rot={-20} fill={ML.fur} sketch />
    <Patch d={blob(98, 148, 30, 12, { rot: -20 })} fill={ML.belly} />
    <Scribble x={60} y={130} w={22} h={8} n={5} color="#2f2a3a" opacity={0.5} rot={-20} />
    <Scribble x={84} y={108} w={18} h={7} n={4} color="#2f2a3a" opacity={0.45} rot={-20} />
    {/* stubby tail flicking up */}
    <Line pts={[[40, 152], [30, 154], [24, 148]]} sw={4.4} />
    {/* back claw dug in at the lip of the hole */}
    <DigPaw x={88} y={164} rot={8} s={0.85} />
    {/* the lip of the hole, with the rear end still in it */}
    <Shape pts={[[-6, 198], [-6, 172], [12, 164], [34, 168], [52, 176], [80, 178], [104, 172], [124, 182], [116, 198]]} fill="#a47c5b" tension={0.8} />
    <Scribble x={36} y={184} w={30} h={8} color="#6e4f37" opacity={0.6} rot={-6} />
    <Pebble x={110} y={186} r={6} fill="#d8c39d" />
    {/* head, helmet and specs, side-on */}
    <g transform="translate(120 104) rotate(-18)">
      <Blob cx={0} cy={0} rx={32} ry={27} fill={ML.fur} sketch />
      {/* bigger mining helmet, lamp at the front */}
      <Ink d="M-30,-10 Q-30,-46 2,-46 Q32,-44 32,-12 Z" fill={ML.helmet} sketch />
      <Line pts={[[-34, -10], [42, -14]]} sw={7} jitter={0.4} />
      <Line pts={[[-32, -10], [40, -14]]} sw={3} color={ML.helmet} jitter={0} />
      <Line pts={[[0, -44], [2, -14]]} sw={2} jitter={0} opacity={0.5} />
      <Blob cx={26} cy={-28} rx={9} ry={10} fill="#fffbe0" sw={3.2} />
      <circle cx={27} cy={-28} r={4.4} fill="#fff36b" />
      {/* specs: near lens, the far one peeking over the snout, arm back to the ear */}
      <circle cx={28} cy={2} r={7} fill="#eef6ff" stroke={INK} strokeWidth={3} />
      <Line pts={[[-10, -2], [-22, -4]]} sw={3} jitter={0} />
      <circle cx={8} cy={0} r={11.5} fill="#eef6ff" stroke={INK} strokeWidth={3.4} />
      <Line pts={[[19, 1], [21, 1]]} sw={3} jitter={0} />
      <Eye x={10} y={1} r={6.2} kind="dot" look={[0.7, 0]} />
      <Line pts={[[-4, -11], [16, -10]]} sw={3.8} jitter={0.3} />
      <Mouth x={14} y={18} w={16} kind="teeth" />
      <Blush x={-8} y={14} r={5} />
    </g>
    {/* the pink star snout is the chuck now... */}
    <Blob cx={144} cy={96} rx={9} ry={27} rot={-15} fill={ML.snout} sw={3.6} />
    {/* ...and a huge drill IS the nose */}
    <Ink d="M146,68 L198,84 L158,124Z" fill={ML.steel} sketch />
    {[0.16, 0.34, 0.52, 0.7, 0.86].map((t, i) => {
      const ax = 146 + (198 - 146) * t;
      const ay = 68 + (84 - 68) * t;
      const bx = 158 + (198 - 158) * t;
      const by = 124 + (84 - 124) * t;
      return <Line key={i} pts={[[ax, ay], [bx + 7, by - 4]]} sw={3} color={ML.steelDark} jitter={0} />;
    })}
    <Ink d="M146,68 L198,84 L158,124Z" fill="none" sw={4} />
    <Patch d="M152,76 L186,84 L156,96Z" fill="#fff" opacity={0.7} />
    {/* spin lines round the drill */}
    <Line pts={[[146, 58], [166, 56], [186, 66]]} sw={2.6} opacity={0.65} />
    <Line pts={[[166, 130], [184, 122], [196, 104]]} sw={2.6} opacity={0.65} />
    {!bare && <Ticks x={198} y={84} r={5} n={3} from={-70} to={50} len={7} />}
    {/* rubble off the drill bit */}
    <Pebble x={190} y={140} r={5} fill="#a47c5b" />
    <Pebble x={178} y={40} r={4} fill="#d8c39d" />
    {/* front claws reaching forward, clawing at the air */}
    <Ink d={tube([[110, 150], [126, 150], [140, 146]], 16, 13)} fill={ML.fur} sw={3.6} />
    <DigPaw x={142} y={146} rot={-8} s={1.1} />
    {!bare && (
      <>
        <Pebble x={86} y={22} r={4} fill="#e3c89a" />
        <Sparkle x={160} y={170} s={0.4} />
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

/** A little umbrella hat on an elastic chin strap, tilted on the head. */
function BrollyHat({ x, y, rot = 0 }: { x: number; y: number; rot?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot})`}>
      <Line pts={[[0, -14], [0, 6]]} sw={2.6} jitter={0} />
      <Ink d="M-20,-12 Q-18,-30 0,-31 Q18,-30 20,-12 Q15,-16 10,-12 Q5,-16 0,-12 Q-5,-16 -10,-12 Q-15,-16 -20,-12Z" fill="#ff6b6b" sw={3} />
      <Ink d="M-10,-12 Q-8,-28 0,-31 Q-2,-20 0,-12 Q-5,-16 -10,-12Z" fill="#fff3b0" sw={2} offset={false} />
      <Ink d="M10,-12 Q8,-28 0,-31 Q2,-20 0,-12 Q5,-16 10,-12Z" fill="#fff3b0" sw={2} offset={false} />
      <circle cx={0} cy={-32} r={2.2} fill={INK} />
    </g>
  );
}

const commonfrog2: Recipe = ({ bare }) => (
  <>
    {/* the storm it croaked up: a great bruised thundercloud across the top */}
    <Ink d="M-6,44 C-14,30 0,16 16,22 C18,8 42,4 54,16 C62,2 92,0 102,14 C112,0 142,2 148,18 C160,6 186,10 186,28 C204,26 210,46 196,50 L-6,50Z" fill="#8796b1" sw={3.6} />
    <Ink d="M4,48 C8,38 22,36 30,42 C38,32 58,32 64,42 C74,34 92,36 96,44 C108,34 128,36 134,44 C144,36 164,38 170,46 C180,40 196,42 198,50Z" fill="#6f7d99" sw={2.6} offset={false} />
    {/* rain pouring down out of it, in sheets */}
    <Rain x0={4} x1={196} y0={54} y1={176} n={bare ? 18 : 30} len={13} seed={5} />
    {[8, 22, 150, 166, 182, 196].map((x, i) => (
      <Line key={i} pts={[[x, 56 + (i % 3) * 6], [x - 10, 168 - (i % 2) * 14]]} sw={2.6} color="#4f8fd6" jitter={0} opacity={0.8} />
    ))}
    {[[14, 100], [188, 96], [30, 152], [176, 140]].map(([x, y], i) => (
      <Drop key={i} x={x} y={y} s={0.5} />
    ))}
    <Bolt x={14} y={70} s={0.7} rot={14} />
    <Bolt x={188} y={72} s={0.65} rot={-12} />
    {/* the puddle, now a pond */}
    <Ink d={blob(100, 182, 96, 12, { wob: 0.08 })} fill="#8fd3ff" sw={3.2} />
    <Ripples pts={[[18, 184], [168, 180], [100, 190]]} />
    <Splash x={22} y={180} />
    <Splash x={180} y={182} s={0.9} />
    {/* standing up tall on its back legs */}
    {[-1, 1].map((s) => {
      const X = (x: number) => 100 + s * (x - 100);
      return (
        <g key={s}>
          <Ink d={tube([[X(84), 150], [X(60), 156], [X(50), 168]], 22, 14)} fill={FR.leg} sw={3.8} />
          <Ink d={tube([[X(50), 168], [X(66), 176], [X(76), 182]], 14, 9)} fill={FR.leg} sw={3.6} />
          <Shape pts={[[X(76), 180], [X(56), 184], [X(48), 192], [X(62), 189], [X(68), 194], [X(76), 189], [X(84), 192], [X(84), 184]]} fill={FR.leg} sw={3.2} />
          <Scribble x={X(62) - 8} y={158} w={16} h={7} n={4} color="#3f7d3a" opacity={0.5} />
        </g>
      );
    })}
    {/* tall pear-shaped body */}
    <Blob cx={100} cy={132} rx={34} ry={36} fill={FR.skin} sketch />
    <Patch d={blob(100, 150, 20, 14)} fill="#c9ec9f" />
    {[[74, 120], [126, 118], [122, 148], [78, 150]].map(([x, y], i) => (
      <Blob key={i} cx={x} cy={y} rx={5} ry={4.2} fill={FR.spot} sw={2.2} />
    ))}
    {/* arms flung right up into the cloud, summoning */}
    {[-1, 1].map((s) => {
      const X = (x: number) => 100 + s * (x - 100);
      return (
        <g key={s}>
          <Ink d={tube([[X(74), 116], [X(50), 100], [X(36), 74], [X(32), 60]], 15, 9)} fill={FR.leg} sw={4} />
          {[-14, 0, 14].map((a) => (
            <Line key={a} pts={[[X(32), 60], [X(32) + s * (a * 0.55 - 2), 46 + Math.abs(a) * 0.3]]} sw={4.6} />
          ))}
          {[-14, 0, 14].map((a) => (
            <circle key={a} cx={X(32) + s * (a * 0.55 - 2)} cy={46 + Math.abs(a) * 0.3} r={3} fill={FR.leg} stroke={INK} strokeWidth={1.8} />
          ))}
          <Swish x={X(32)} y={52} s={s as 1 | -1} />
        </g>
      );
    })}
    {/* the throat sac, blown up HUGE */}
    <Blob cx={100} cy={112} rx={36} ry={28} fill="#fff6d0" sw={4} />
    <Patch d={blob(84, 104, 11, 6, { rot: -30 })} fill="#fff" opacity={0.95} />
    <circle cx={97} cy={98} r={2.6} fill="#fff" />
    <path d="M118,104 q6,8 4,18 M110,124 q-8,4 -16,2" fill="none" stroke="#e3cf8a" strokeWidth={2} strokeLinecap="round" />
    {/* wide head, eyes up at the clouds */}
    <Blob cx={100} cy={82} rx={42} ry={20} fill={FR.skin} sketch />
    <Blob cx={80} cy={66} rx={14} ry={13} fill={FR.skin} />
    <Blob cx={120} cy={66} rx={14} ry={13} fill={FR.skin} />
    <Patch d="M60,76 Q72,80 78,92 Q66,92 58,84Z" fill={FR.mask} />
    <Patch d="M140,76 Q128,80 122,92 Q134,92 142,84Z" fill={FR.mask} />
    <Eye x={80} y={66} r={9.5} kind="googly" look={[0.1, -0.8]} />
    <Eye x={120} y={66} r={9.5} kind="googly" look={[-0.1, -0.8]} />
    <Ink d="M76,88 Q100,100 124,88 Q100,94 76,88Z" fill="#5b2236" sw={3} offset={false} />
    <Blush x={66} y={92} r={5} />
    <Blush x={134} y={92} r={5} />
    {/* the little brolly hat, which is doing nothing */}
    <BrollyHat x={100} y={64} rot={-8} />
    {/* CROAK */}
    <Ticks x={100} y={112} r={38} n={3} from={150} to={205} len={8} />
    <Ticks x={100} y={112} r={38} n={3} from={-25} to={30} len={8} />
    {!bare && <Scrawl x={34} y={140} size={11} text="CROAK!" rot={-10} />}
  </>
);

/** Little magic swirls coming off a summoning hand (s mirrors them). */
function Swish({ x, y, s }: { x: number; y: number; s: 1 | -1 }) {
  return (
    <>
      <Line pts={[[x - s * 10, y + 8], [x - s * 16, y - 2], [x - s * 12, y - 10]]} sw={2} opacity={0.6} />
      <Line pts={[[x + s * 10, y + 10], [x + s * 18, y + 2]]} sw={2} opacity={0.6} />
    </>
  );
}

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

/** A cabbage. */
function Cabbage({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <Blob cx={0} cy={0} rx={7} ry={5.6} fill="#9be38f" sw={2.2} />
      <Line pts={[[-3, -3], [0, 2], [3, -3]]} sw={1.4} jitter={0} opacity={0.6} />
    </g>
  );
}

const gardensnail2: Recipe = ({ bare }) => {
  const cx = 84;
  const cy = 124;
  const spiral: P[] = [];
  for (let i = 0; i < 30; i++) {
    const a = 2.4 + i * 0.42;
    const r = 50 - i * 1.62;
    spiral.push([cx + 2 + Math.cos(a) * r * 1.2, cy + 14 + Math.sin(a) * r * 0.8]);
  }
  /** Height of the top of the shell at x (the allotment's ground line). */
  const top = (x: number) => cy - 56 * Math.sqrt(Math.max(0, 1 - ((x - cx) / 76) ** 2));
  return (
    <>
      {!bare && <Ground x={100} y={190} w={190} />}
      {/* speed lines and dust. it is going flat out. */}
      <Line pts={[[0, 166], [14, 166]]} sw={2.6} opacity={0.55} jitter={0} />
      <Line pts={[[0, 178], [10, 178]]} sw={2.6} opacity={0.55} jitter={0} />
      <Line pts={[[0, 60], [12, 60]]} sw={2.4} opacity={0.5} jitter={0} />
      <Line pts={[[0, 84], [8, 84]]} sw={2.4} opacity={0.5} jitter={0} />
      {/* long slimy foot, stretched and straining */}
      <Ink d="M4,184 Q8,170 96,170 Q148,168 156,140 Q160,112 176,106 Q198,102 196,126 Q194,156 174,176 Q160,190 104,190 Q12,192 4,184Z" fill={GS.foot} sketch />
      <Scribble x={44} y={182} w={56} h={6} n={10} color="#a3967f" opacity={0.6} rot={0} />
      <Line pts={[[150, 166], [158, 158]]} sw={1.8} jitter={0} opacity={0.5} />
      <Line pts={[[142, 170], [150, 162]]} sw={1.8} jitter={0} opacity={0.5} />
      {/* eye stalks, one with the shopping */}
      <Line pts={[[172, 108], [166, 86], [164, 70]]} sw={4.6} />
      <Line pts={[[188, 108], [194, 88], [194, 74]]} sw={4.6} />
      <Eye x={164} y={66} r={9} kind="googly" look={[0.5, 0.2]} brow={-4} />
      <Eye x={194} y={70} r={8} kind="googly" look={[-0.1, 0.2]} brow={4} />
      <Ink d="M166,92 Q174,80 182,92" fill="none" sw={2.4} offset={false} />
      <Ink d="M162,92 L186,92 L184,112 L164,112Z" fill="#ffffff" sw={2.8} />
      <Scrawl x={174} y={106} size={7} text="SHOP" />
      {/* gritted teeth: this is heavy */}
      <Mouth x={182} y={132} w={14} kind="teeth" />
      <Blush x={170} y={126} r={4} />
      <Drop x={196} y={110} s={0.4} />
      <Drop x={160} y={120} s={0.36} rot={-20} />
      {/* the shell suit, absolutely enormous now */}
      <Blob cx={cx} cy={cy} rx={76} ry={56} fill={GS.shell} sketch />
      <Patch d="M18,128 Q30,100 84,98 Q138,100 152,128 Q124,114 84,114 Q44,114 18,128Z" fill={GS.teal} />
      <Patch d="M16,146 Q30,176 84,178 Q138,176 154,146 Q126,166 84,166 Q42,166 16,146Z" fill={GS.pink} />
      <Line pts={spiral} sw={3.6} jitter={0} />
      {/* ...with the whole allotment on top: soil, grass edge, rows of veg */}
      <Shape pts={[...[12, 24, 40, 62, 84, 106, 128, 144, 156].map((x) => [x, top(x) - 2] as P), ...[148, 128, 106, 84, 62, 40, 20].map((x) => [x, top(x) + 16] as P)]} fill={GS.soil} sw={3.2} tension={0.8} />
      <Line pts={[20, 40, 62, 84, 106, 128, 148].map((x) => [x, top(x) - 1] as P)} sw={4} color={GS.grass} jitter={0} />
      <Line pts={[30, 60, 84, 108, 138].map((x) => [x, top(x) + 9] as P)} sw={1.6} color="#6e4f37" jitter={0} opacity={0.7} />
      <g transform="translate(38 92) scale(1.2) translate(-38 -92)">
      {/* greenhouse */}
      <Ink d="M20,96 L20,64 L38,48 L56,64 L56,82Z" fill="#dff4ff" sw={3} />
      <Line pts={[[38, 48], [38, 88]]} sw={1.6} jitter={0} />
      <Line pts={[[20, 74], [56, 72]]} sw={1.6} jitter={0} />
      <Patch d="M23,66 L34,56 L34,64 L23,72Z" fill="#fff" opacity={0.9} />
      <Blob cx={28} cy={86} rx={4} ry={3.4} fill="#ff6b6b" sw={1.6} />
      <Blob cx={46} cy={80} rx={4} ry={3.4} fill="#ff6b6b" sw={1.6} />
      </g>
      <g transform="translate(72 74) scale(1.15) translate(-72 -74)">
      {/* bean-pole wigwam, beans climbing */}
      <Line pts={[[62, 76], [72, 26]]} sw={2.8} jitter={0.2} />
      <Line pts={[[82, 72], [72, 26]]} sw={2.8} jitter={0.2} />
      <Line pts={[[70, 74], [72, 26]]} sw={2.4} jitter={0.2} />
      <Line pts={[[64, 64], [70, 54], [66, 44], [72, 34]]} sw={2} color="#3f8a3a" jitter={0} />
      <Leaf x={66} y={58} s={0.5} rot={-150} />
      <Leaf x={78} y={50} s={0.5} rot={-20} />
      <Leaf x={70} y={40} s={0.45} rot={-140} />
      <circle cx={76} cy={62} r={2.2} fill="#ff6b6b" stroke={INK} strokeWidth={1.2} />
      <circle cx={66} cy={48} r={2.2} fill="#ff6b6b" stroke={INK} strokeWidth={1.2} />
      </g>
      {/* a sunflower taller than anything */}
      <Line pts={[[96, 70], [98, 30]]} sw={3} jitter={0.3} />
      <Leaf x={98} y={54} s={0.7} rot={-30} />
      <Leaf x={96} y={60} s={0.6} rot={-150} />
      <Flower x={98} y={28} fill="#ffd34d" s={2} />
      <g transform="translate(126 86) scale(1.2) translate(-126 -86)">
      {/* the shed */}
      <Ink d="M110,82 L110,52 L142,52 L142,88Z" fill="#c69a5e" sw={3} />
      <Poly pts={[[106, 54], [126, 36], [146, 54]]} fill="#7d8597" sw={3} />
      <Ink d="M116,84 L116,62 L126,62 L126,84Z" fill="#8a6447" sw={2.2} offset={false} />
      <circle cx={124} cy={74} r={1.2} fill={INK} />
      <Ink d="M131,60 L139,60 L139,68 L131,68Z" fill="#dff4ff" sw={2} />
      <Line pts={[[110, 70], [142, 70]]} sw={1.2} jitter={0} opacity={0.35} />
      </g>
      {/* rows of cabbages along the front */}
      <Cabbage x={58} y={78} />
      <Cabbage x={88} y={72} s={0.9} />
      <Cabbage x={104} y={74} s={0.9} />
      <Cabbage x={150} y={98} />
      <Cabbage x={16} y={104} s={0.9} />
      {!bare && (
        <>
          <Drop x={182} y={30} s={0.5} />
          <Sparkle x={150} y={30} s={0.4} fill="#b6ef9e" />
        </>
      )}
    </>
  );
};

export const MC_N_RECIPES: Record<string, Recipe> = {
  wasp2, newt2, jay2, woodpigeon2, mole2, commonfrog2, cranefly2, gardensnail2,
};
export const MC_N_SCENES: Record<string, Scene> = {};
