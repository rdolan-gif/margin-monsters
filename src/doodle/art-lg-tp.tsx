// Legend art: The Torn Page · 404 THE FIRST DOODLE, the reward for collecting all three legendaries.
// The original exercise-book page, its three torn pieces taped back together: the very first
// margin monster, drawn long ago in chunky pencil. Its head is Kernowyrm's (granite dragon, round
// eye, toothy grin, spiky crest), its heart is Millstorm's (a beating heart with little cogs) and
// its wings are Lumenwing's (scalloped feathers strung with bulbs).
import type { ReactNode } from 'react';
import type { Recipe } from './monsters';
import { Ink, Line, Poly, Sparkle, usePen } from './parts';
import { Mon, Sky, Tone, Windows, LatticeTower, type P, type Scene } from './scenekit';

const TP = {
  paper: '#fffcf0',
  paperShade: '#efe5c8',
  rule: '#8fb4ef',
  margin: '#ef6a6f',
  pencil: '#4a4853',
  tape: '#f3e7b4',
  gold: '#ffd75a',
  heart: '#ff7d8a',
  bulb: '#ffe25a',
  kw: '#7ff5e0',
  ms: '#fff04d',
  lw: '#ff8ad8',
};

/** A soft radial glow (dropped by the teacher's pens). */
function Glow({ id, cx, cy, rx, ry, color, opacity = 0.8 }: { id: string; cx: number; cy: number; rx: number; ry: number; color: string; opacity?: number }) {
  const pen = usePen();
  if (pen.redpen) return null;
  return (
    <>
      <defs>
        <radialGradient id={id}>
          <stop offset="0" stopColor={color} stopOpacity={1} />
          <stop offset="0.5" stopColor={color} stopOpacity={0.4} />
          <stop offset="1" stopColor={color} stopOpacity={0} />
        </radialGradient>
      </defs>
      <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill={`url(#${id})`} opacity={opacity} />
    </>
  );
}

/** A chunky old pencil stroke: a faint graphite smudge, the main line, and a lighter second go. */
function Pencil({ d, w = 2.6, fill }: { d: string; w?: number; fill?: string }) {
  const pen = usePen();
  const c = pen.redpen ? pen.ink : TP.pencil;
  return (
    <g fill="none" strokeLinecap="round" strokeLinejoin="round">
      {fill && <path d={d} fill={pen.fill(fill)} stroke="none" opacity={pen.redpen ? 1 : 0.5} />}
      {!pen.redpen && <path d={d} stroke={c} strokeWidth={w * 2.4} opacity={0.1} transform="translate(0.8 1.2)" />}
      <path d={d} stroke={c} strokeWidth={w * 1.12} opacity={0.9} />
      <path d={d} stroke={c} strokeWidth={w * 0.4} opacity={0.5} transform="translate(-1.1 0.7)" />
    </g>
  );
}

/** Coloured-pencil scribble shading, clipped to nothing in particular (a kid colouring in). */
function Shade({ x, y, w, h, n, color, rot = -30, sw = 1.4, opacity = 0.55 }: { x: number; y: number; w: number; h: number; n: number; color: string; rot?: number; sw?: number; opacity?: number }) {
  const pen = usePen();
  const c = pen.redpen ? pen.ink : color;
  let d = '';
  for (let i = 0; i < n; i++) {
    const t = n === 1 ? 0.5 : i / (n - 1);
    const xx = x - w / 2 + w * t;
    d += ` M${xx},${y - h / 2} L${xx + (i % 2 ? 2 : -2)},${y + h / 2}`;
  }
  return <path d={d} stroke={c} strokeWidth={sw} opacity={pen.redpen ? 0.35 : opacity} strokeLinecap="round" fill="none" transform={`rotate(${rot} ${x} ${y})`} />;
}

/** A pencil cog: a ring with stubby teeth and a hub. */
function PencilCog({ x, y, r, teeth = 8 }: { x: number; y: number; r: number; teeth?: number }) {
  let t = '';
  for (let i = 0; i < teeth; i++) {
    const a = (i / teeth) * Math.PI * 2;
    t += ` M${x + Math.cos(a) * r},${y + Math.sin(a) * r} L${x + Math.cos(a) * (r + 3.4)},${y + Math.sin(a) * (r + 3.4)}`;
  }
  return (
    <g>
      <Pencil d={`M${x + r},${y} A${r},${r} 0 1 1 ${x + r - 0.01},${y - 0.4}`} w={2} />
      <Pencil d={t} w={2.6} />
      <Pencil d={`M${x + 2.2},${y} A2.2,2.2 0 1 1 ${x + 2.19},${y - 0.3}`} w={1.6} />
    </g>
  );
}

/** A little pencil light bulb hanging off the wing, coloured in yellow. */
function PencilBulb({ x, y, a = 0 }: { x: number; y: number; a?: number }) {
  const pen = usePen();
  return (
    <g transform={`rotate(${a} ${x} ${y})`}>
      {!pen.redpen && <circle cx={x} cy={y + 4} r={6.5} fill={TP.bulb} opacity={0.35} />}
      <Pencil d={`M${x},${y - 3} L${x},${y} M${x - 3.4},${y + 4} A3.4,3.8 0 1 0 ${x + 3.4},${y + 4} A3.4,3.8 0 1 0 ${x - 3.4},${y + 4}Z`} w={1.6} fill={TP.bulb} />
      <Pencil d={`M${x - 6},${y + 2} l-2,-1 M${x + 6},${y + 2} l2,-1 M${x},${y + 10.5} l0,2`} w={1.1} />
    </g>
  );
}

/** A strip of old sticky tape across a tear. */
function Tape({ x, y, rot }: { x: number; y: number; rot: number }) {
  const pen = usePen();
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot})`}>
      <path d="M-13,-4.5 L13,-5 L12,-2 L13.5,1 L12.5,4.6 L-13,5 L-12,2 L-13.6,-1Z" fill={pen.redpen ? 'none' : TP.tape} opacity={0.62} stroke={pen.ink} strokeWidth={0.8} strokeOpacity={0.35} />
      {!pen.redpen && <path d="M-10,-2.6 L9,-2.9" stroke="#fff" strokeWidth={1} opacity={0.6} />}
    </g>
  );
}

// The page (unrotated), with its bottom-right corner curling up.
const PAGE = 'M16,14 L184,14 L184,164 Q176,170 160,190 L16,190Z';
// The tears: the HEAD piece is top-left, the HEART piece bottom-left, the WINGS piece on the right.
const TEAR_TOP: P[] = [[122, 14], [118, 22], [124, 30], [117, 40], [122, 50], [115, 60], [121, 70], [113, 80], [117, 90], [109, 98]];
const TEAR_LEFT: P[] = [[109, 98], [100, 93], [92, 99], [82, 92], [72, 98], [62, 91], [52, 97], [42, 91], [32, 97], [24, 92], [16, 96]];
const TEAR_DOWN: P[] = [[109, 98], [116, 108], [111, 118], [120, 128], [114, 138], [123, 148], [117, 158], [126, 168], [120, 178], [128, 190]];

function Tear({ pts }: { pts: P[] }) {
  const pen = usePen();
  const d = 'M' + pts.map((p) => p.join(',')).join(' L');
  return (
    <g fill="none" strokeLinejoin="round" strokeLinecap="round">
      {!pen.redpen && <path d={d} stroke={TP.paperShade} strokeWidth={3.4} />}
      <path d={d} stroke={pen.ink} strokeWidth={1.1} opacity={0.65} />
      <path d={d} stroke={pen.ink} strokeWidth={0.7} opacity={0.35} transform="translate(1.6 1.2)" />
    </g>
  );
}

/** The whole reunited page with the First Doodle on it (page coordinates, 200×200). */
function FirstDoodle({ bare }: { bare?: boolean }) {
  const pen = usePen();
  const rules: ReactNode[] = [];
  for (let y = 30; y < 190; y += 11) rules.push(<line key={y} x1={14} x2={186} y1={y} y2={y} stroke={pen.redpen ? pen.ink : TP.rule} strokeWidth={1} opacity={pen.redpen ? 0.3 : 0.85} />);
  // feathers along the trailing edge of the big wing, each with a centre quill
  const quills: [P, P][] = [[[112, 102], [176, 46]], [[112, 104], [170, 70]], [[110, 106], [160, 88]], [[108, 108], [146, 104]], [[106, 110], [128, 114]]];
  return (
    <g transform="rotate(-3 100 100)">
      {!bare && <path d={PAGE} fill="none" stroke={pen.redpen ? 'none' : TP.gold} strokeWidth={9} opacity={0.45} strokeLinejoin="round" />}
      {/* the page itself */}
      <Ink d={PAGE} fill={TP.paper} sw={3.2} />
      <clipPath id="tp-page">
        <path d={PAGE} />
      </clipPath>
      <g clipPath="url(#tp-page)">
        {rules}
        <line x1={34} x2={34} y1={10} y2={194} stroke={pen.redpen ? pen.ink : TP.margin} strokeWidth={1.4} opacity={pen.redpen ? 0.4 : 0.9} />
        {/* a little age-yellowing toward the edges */}
        {!pen.redpen && <path d="M16,14 L184,14 L184,22 Q100,18 16,24Z" fill="#e9d9a8" opacity={0.35} />}
      </g>
      <Tear pts={TEAR_TOP} />
      <Tear pts={TEAR_LEFT} />
      <Tear pts={TEAR_DOWN} />

      {/* ── the First Doodle, in chunky old pencil ── */}
      {/* the far wing, peeking out behind */}
      <Pencil d="M62,106 Q42,92 24,100 Q32,106 28,114 Q40,114 38,124 Q50,120 56,126 Q60,116 66,114" w={2.4} fill="#e7ecf6" />
      <Pencil d="M58,108 L34,106 M58,112 L42,120" w={1.3} />
      {/* tail curling round to a spade tip */}
      <Pencil d="M116,140 Q142,166 160,152 Q170,142 160,134" w={2.8} />
      <Pencil d="M104,150 Q140,178 166,158" w={2.2} />
      <Pencil d="M160,134 L154,124 L168,126 Z" w={2.4} fill="#cfd3dc" />
      {/* stubby legs with claws */}
      <Pencil d="M70,150 L66,172 Q72,177 82,172 L84,156" w={2.8} fill="#eceef3" />
      <Pencil d="M98,156 L100,174 Q107,179 116,173 L112,152" w={2.8} fill="#eceef3" />
      <Pencil d="M67,175 l-2,3 M73,176 l-1,3.4 M79,175 l0,3.4 M102,177 l-1,3 M108,178 l0,3.4 M114,175 l1,3.2" w={1.4} />
      {/* the big wing, sweeping up and out (Lumenwing's) */}
      <Pencil d="M100,108 Q110,66 146,44 Q164,32 178,34 Q182,48 174,56 Q180,70 168,76 Q174,92 158,94 Q160,108 142,108 Q138,120 120,116 Q114,118 106,112" w={3} fill="#eef3fb" />
      {quills.map(([a, b], i) => (
        <g key={i}>
          <Pencil d={`M${a[0]},${a[1]} Q${(a[0] + b[0]) / 2 + 4},${(a[1] + b[1]) / 2 - 6} ${b[0]},${b[1]}`} w={1.5} />
        </g>
      ))}
      {/* feather barbs */}
      <Pencil d="M150,58 l-3,6 M158,52 l-2,7 M146,76 l-4,5 M154,72 l-3,6 M136,92 l-4,4 M142,88 l-3,5" w={1.1} />
      <Shade x={150} y={70} w={30} h={20} n={8} color="#9fc7ff" rot={-40} opacity={0.4} />
      {/* bulbs strung along the leading edge */}
      <PencilBulb x={108} y={78} a={-14} />
      <PencilBulb x={122} y={58} a={-10} />
      <PencilBulb x={140} y={44} a={-6} />
      <PencilBulb x={160} y={34} a={0} />
      {/* the round body, with the heart (Millstorm's) */}
      <Pencil d="M58,128 Q56,98 88,96 Q122,96 124,128 Q124,158 90,160 Q58,160 58,128Z" w={3} fill="#f4f1ea" />
      {!pen.redpen && <circle cx={88} cy={126} r={18} fill={TP.gold} opacity={0.35} />}
      <Pencil d="M88,138 C82,132 72,126 73,118 C74,110 84,110 88,117 C92,110 102,110 103,118 C104,126 94,132 88,138Z" w={2.8} fill={TP.heart} />
      <Shade x={86} y={124} w={18} h={14} n={7} color="#e0455a" rot={-30} opacity={0.45} />
      <Pencil d="M68,112 l-4,-3 M108,112 l4,-3 M68,132 l-4,2 M108,132 l4,2" w={1.4} />
      <PencilCog x={106} y={146} r={5.6} />
      <PencilCog x={70} y={146} r={4.4} teeth={7} />
      {/* the neck */}
      <Pencil d="M52,74 Q50,88 64,102 M76,74 Q76,86 86,96" w={2.8} />
      <Pencil d="M58,86 l6,-2 M62,94 l7,-2" w={1.3} />
      {/* the head (Kernowyrm's): granite dragon, round eye, toothy grin, spiky crest */}
      <Pencil d="M50,40 Q42,28 34,22 Q46,26 54,36" w={2.6} />
      <Pencil d="M62,35 Q60,24 66,18 Q70,28 70,35" w={2.6} />
      <Pencil d="M40,62 Q34,38 58,34 Q80,30 90,42 L108,46 Q118,50 114,60 Q106,70 88,70 Q72,77 56,74 Q42,72 40,62Z" w={3} fill="#e2e1de" />
      <Pencil d="M42,46 L32,46 L40,52 L30,56 L40,60 L32,66 L42,68" w={2.2} />
      <Pencil d="M52,56 a2.5,2.5 0 1 0 0.1,0 M48,64 a1.8,1.8 0 1 0 0.1,0 M60,66 a1.6,1.6 0 1 0 0.1,0" w={1.4} />
      {/* the eye: big, round, and very proud of itself */}
      <Pencil d="M77,48 A6,6 0 1 1 76.9,47.6" w={2.4} fill="#ffffff" />
      {!pen.redpen && <circle cx={73} cy={49} r={2.8} fill={TP.pencil} />}
      {pen.redpen && <circle cx={73} cy={49} r={2.8} fill={pen.ink} />}
      <circle cx={72} cy={48} r={0.9} fill="#fff" />
      <Pencil d="M62,40 Q70,36 78,40" w={2.2} />
      <Pencil d="M104,50 q2,-2 3,1" w={1.6} />
      <Pencil d="M84,62 Q96,67 110,58" w={2.2} />
      <Pencil d="M88,63 l1.6,4 l2,-3.4 M95,64.4 l1.6,4 l2,-3.8 M102,62.4 l1.6,3.6 l2,-3.8" w={1.4} />
      {/* the kid's motion swooshes */}
      <Pencil d="M24,138 q6,4 4,10 M178,104 q-2,6 2,10" w={1.3} />

      {/* sticky tape holding the three pieces back together */}
      <Tape x={120} y={36} rot={6} />
      <Tape x={58} y={95} rot={-82} />
      <Tape x={118} y={152} rot={20} />
      <Tape x={24} y={94} rot={-76} />

      {/* the curled corner */}
      {!pen.redpen && <path d="M184,164 Q172,166 160,190 L170,192 Z" fill="#000" opacity={0.12} />}
      <Ink d="M184,164 Q170,172 160,190 Q168,174 170,166 Q176,164 184,164Z" fill={TP.paperShade} sw={2.4} offset={false} />
    </g>
  );
}

const tornpage: Recipe = ({ bare }) => (
  <>
    {!bare && <Glow id="tp-halo" cx={100} cy={102} rx={104} ry={104} color={TP.gold} opacity={0.75} />}
    <FirstDoodle bare={bare} />
    {!bare && (
      <>
        <Sparkle x={10} y={40} s={0.55} />
        <Sparkle x={190} y={120} s={0.6} />
        <Sparkle x={14} y={178} s={0.45} />
        <Sparkle x={188} y={22} s={0.4} fill="#fff" />
      </>
    )}
  </>
);

// ───────────────────────────── 404 scene: "Head, Heart and Wings"

/** A Cornish engine house on a cliff top. */
function EngineHouse({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <Poly pts={[[x, y], [x + 16, y], [x + 16, y - 22], [x + 8, y - 30], [x, y - 22]]} fill="#b7ad9c" sw={2.2} />
      <Ink d={`M${x + 5},${y - 4} L${x + 5},${y - 14} Q${x + 8},${y - 19} ${x + 11},${y - 14} L${x + 11},${y - 4}Z`} fill="#3a3550" sw={1.6} offset={false} />
      <Poly pts={[[x + 17, y], [x + 24, y], [x + 22.5, y - 40], [x + 18.5, y - 40]]} fill="#a39a8a" sw={2.2} />
    </g>
  );
}

/** A glowing trail of light (wide soft glow, bright core, a few motes). */
function Trail({ d, color, motes }: { d: string; color: string; motes: P[] }) {
  const pen = usePen();
  const c = pen.redpen ? pen.ink : color;
  return (
    <g fill="none" strokeLinecap="round">
      {!pen.redpen && <path d={d} stroke={c} strokeWidth={12} opacity={0.18} />}
      {!pen.redpen && <path d={d} stroke={c} strokeWidth={5} opacity={0.4} />}
      <path d={d} stroke={pen.redpen ? pen.ink : '#fffbe6'} strokeWidth={1.8} strokeDasharray={pen.redpen ? '3 4' : undefined} opacity={0.95} />
      {motes.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={1.6} fill={pen.redpen ? pen.ink : '#fff'} opacity={0.9} />
      ))}
    </g>
  );
}

const tornpageScene: Scene = {
  w: 200,
  h: 282,
  title: 'Head, Heart and Wings',
  draw: () => (
    <>
      <Sky w={200} h={282} top="#151338" bottom="#3d2f6b" />
      {/* golden light pouring out of the page */}
      <Glow id="tp-sc-halo" cx={100} cy={112} rx={130} ry={120} color="#ffcf4a" opacity={0.65} />
      <Glow id="tp-sc-core" cx={100} cy={112} rx={70} ry={70} color="#fff3b8" opacity={0.6} />
      {/* rays */}
      {[-70, -45, -20, 20, 45, 70, 110, 135, 160, 200, 225, 250].map((a) => {
        const r = (a * Math.PI) / 180;
        return <Tone key={a} d={`M100,112 L${100 + Math.cos(r - 0.07) * 190},${112 + Math.sin(r - 0.07) * 190} L${100 + Math.cos(r + 0.07) * 190},${112 + Math.sin(r + 0.07) * 190}Z`} fill="#ffe89a" opacity={0.12} />;
      })}
      {/* stars */}
      {([[18, 54], [182, 50], [30, 100], [176, 92], [12, 150], [190, 140], [60, 30], [150, 26]] as P[]).map(([x, y], i) => (
        <Sparkle key={i} x={x} y={y} s={i % 3 ? 0.28 : 0.4} fill={i % 2 ? '#fff' : '#fff36b'} />
      ))}

      {/* the three legendaries, faint and ghostly, looking on */}
      <g opacity={0.26}>
        <Mon id="kernowyrm" x={-52} y={92} s={0.62} />
      </g>
      <g opacity={0.26}>
        <Mon id="lumenwing" x={124} y={74} s={0.6} />
      </g>
      <g opacity={0.3}>
        <Mon id="millstorm" x={58} y={18} s={0.42} />
      </g>

      {/* the map below: sea on the left, the land rolling east */}
      <Ink d="M-6,206 Q30,198 60,204 Q100,196 140,202 Q176,196 206,200 L206,290 L-6,290Z" fill="#4b7a5e" sw={2.6} />
      <Tone d="M-6,212 Q40,206 80,212 Q130,204 206,210 L206,224 Q100,216 -6,226Z" fill="#6aa27a" opacity={0.55} />
      <Ink d="M-6,222 Q14,214 26,226 Q30,250 -6,260Z" fill="#3f6fa8" sw={2.2} />
      {/* Cornwall: a granite cliff with an engine house */}
      <Poly pts={[[-6, 236], [-6, 190], [10, 187], [32, 188], [36, 196], [31, 203], [39, 212], [34, 222], [42, 236]]} fill="#8d877e" sw={2.6} />
      <Tone d="M-6,186 L32,187 L35,193 Q14,190 -6,194Z" fill="#7fbf6a" opacity={0.95} />
      <Line pts={[[24, 196], [28, 204], [22, 212]]} sw={1.4} jitter={0.3} opacity={0.5} />
      <Line pts={[[8, 200], [12, 214]]} sw={1.4} jitter={0.3} opacity={0.45} />
      <EngineHouse x={6} y={188} />
      {/* Manchester: a mill and its chimneys, glowing windows */}
      <Poly pts={[[112, 190], [120, 190], [119, 179], [113, 179]]} fill="#9c4f3d" sw={2.2} />
      <Poly pts={[[111, 179], [121, 179], [121, 176], [111, 176]]} fill="#7c3b2e" sw={1.8} />
      <Poly pts={[[80, 190], [87, 190], [86, 181], [81, 181]]} fill="#9c4f3d" sw={2.2} />
      <Ink d="M76,208 L124,208 L124,190 L76,190Z" fill="#a8523f" sw={2.4} />
      <Poly pts={[[74, 190], [126, 190], [121, 184], [79, 184]]} fill="#4a4d63" sw={2} />
      <Windows x={81} y={193} cols={5} rows={2} dx={8.4} dy={7} w={4} h={4.5} fill="#ffe08a" />
      {/* Fylde: the tower on the prom, lit up */}
      <LatticeTower x={176} base={206} top={150} w={18} lights />
      <Line pts={[[150, 206], [204, 206]]} sw={2} jitter={0.3} />

      {/* three trails of light, one from each region, flowing up into the page */}
      <Trail d="M24,170 Q20,140 44,128" color={TP.kw} motes={[[22, 156], [30, 136]]} />
      <Trail d="M178,138 Q182,118 158,104" color={TP.lw} motes={[[178, 124], [168, 108]]} />

      {/* the reunited page, floating in the light */}
      <Mon id="tornpage" x={34} y={50} s={0.66} />
      {/* Manchester's trail rises off the mill roof straight into the bottom of the page */}
      <Trail d="M100,184 Q92,180 98,175 Q104,170 100,165" color={TP.ms} motes={[[95, 177]]} />
      <Sparkle x={36} y={54} s={0.45} />
      <Sparkle x={168} y={160} s={0.5} />
      <Sparkle x={160} y={46} s={0.35} fill="#fff" />
    </>
  ),
};

export const LG_TP_RECIPES: Record<string, Recipe> = { tornpage };
export const LG_TP_SCENES: Record<string, Scene> = { 'tornpage-404': tornpageScene };
