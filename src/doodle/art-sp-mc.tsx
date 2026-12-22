// Set 2 Full Arts (200×282, full bleed) and the Blue Pen secret for Manchester.
import { Blob, Bolt, Drop, INK, Ink, Leaf, Line, Poly, Sparkle, usePen } from './parts';
import type { Scene } from './scenekit';
import { Bricks, Cloud, Mon, Note, Rain, Ripples, Sky, Tone, Windows } from './scenekit';

type P = [number, number];

/** Hand-written text that goes through the pen. */
function Scrawl({ x, y, size, text, rot = 0, font = 'Permanent Marker, cursive', fill, anchor = 'middle' }: { x: number; y: number; size: number; text: string; rot?: number; font?: string; fill?: string; anchor?: 'start' | 'middle' | 'end' }) {
  const pen = usePen();
  return (
    <text x={x} y={y} fontSize={size} fontFamily={font} textAnchor={anchor} fill={fill ? pen.fill(fill) : pen.ink} stroke={fill ? pen.ink : undefined} strokeWidth={fill ? 0.7 : undefined} transform={rot ? `rotate(${rot} ${x} ${y})` : undefined}>
      {text}
    </text>
  );
}

/** A soft un-outlined glow (dropped under the teacher's pen). */
function Glow({ x, y, r, fill, opacity = 0.35 }: { x: number; y: number; r: number; fill: string; opacity?: number }) {
  const pen = usePen();
  if (pen.redpen) return null;
  return <circle cx={x} cy={y} r={r} fill={fill} opacity={opacity} />;
}

/** Seeded scatter of points in a box. */
function scatter(x0: number, y0: number, x1: number, y1: number, n: number, seed: number): P[] {
  let a = seed * 7919;
  const r = () => ((a = (a * 9301 + 49297) % 233280) / 233280);
  return Array.from({ length: n }, () => [x0 + r() * (x1 - x0), y0 + r() * (y1 - y0)] as P);
}

/** Sun-ray fan from a point. */
function Rays({ x, y, n, len, fill, opacity = 0.35, from = 0, to = 360, width = 0.09 }: { x: number; y: number; n: number; len: number; fill: string; opacity?: number; from?: number; to?: number; width?: number }) {
  return (
    <>
      {Array.from({ length: n }, (_, i) => {
        const a = ((from + ((to - from) * (i + 0.5)) / n) * Math.PI) / 180;
        const p1: P = [x + Math.cos(a - width) * len, y + Math.sin(a - width) * len];
        const p2: P = [x + Math.cos(a + width) * len, y + Math.sin(a + width) * len];
        return <Tone key={i} d={`M${x},${y} L${p1[0]},${p1[1]} L${p2[0]},${p2[1]}Z`} fill={fill} opacity={opacity} />;
      })}
    </>
  );
}

/** A little worker bee clocking on. */
function TinyBee({ x, y, s = 1, rot = 0 }: { x: number; y: number; s?: number; rot?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <Blob cx={-2} cy={-6} rx={4} ry={5} fill="#eaf6ff" sw={1.4} rot={-20} />
      <Blob cx={0} cy={0} rx={6} ry={4.4} fill="#ffd23f" sw={1.8} />
      <Line pts={[[-1.5, -3.6], [-1.5, 3.6]]} sw={1.8} jitter={0} />
      <Line pts={[[2, -3.4], [2, 3.4]]} sw={1.8} jitter={0} />
      <circle cx={4.2} cy={-1} r={0.9} fill={INK} />
    </g>
  );
}

/** A narrowboat, side on. */
function Narrowboat({ x, y, s = 1, rot = 0, hull = '#2f6b4f', cabin = '#c8553d' }: { x: number; y: number; s?: number; rot?: number; hull?: string; cabin?: string }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <Ink d="M-40,0 L40,0 Q46,0 44,8 L-44,8 Q-46,0 -40,0Z" fill={hull} sw={2.4} />
      <Ink d="M-34,-12 L30,-12 L30,0 L-34,0Z" fill={cabin} sw={2.2} />
      {[-26, -14, -2, 10, 22].map((cx) => (
        <Blob key={cx} cx={cx} cy={-6} rx={3} ry={3} fill="#ffe08a" sw={1.4} />
      ))}
      <Line pts={[[-40, 4], [40, 4]]} sw={1.2} jitter={0} opacity={0.6} />
    </g>
  );
}

/** A duck, legging it. */
function Duck({ x, y, s = 1, flip = false }: { x: number; y: number; s?: number; flip?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <Blob cx={0} cy={0} rx={8} ry={5} fill="#d9c7a0" sw={1.8} />
      <Blob cx={7} cy={-5} rx={3.6} ry={3.4} fill="#3d8f5a" sw={1.6} />
      <Poly pts={[[10, -5], [14, -4], [10, -3]]} fill="#f2a03d" sw={1.2} />
      <Ink d="M-4,-2 Q-8,-12 -14,-10 Q-10,-4 -4,-1Z" fill="#c8b48a" sw={1.4} />
    </g>
  );
}

/** A terraced house front. */
function Terrace({ x, y, w, h, wall = '#b25a44', roof = '#4a4d63', lit = '#ffe08a', door = '#2f5fd0', snow = false }: { x: number; y: number; w: number; h: number; wall?: string; roof?: string; lit?: string; door?: string; snow?: boolean }) {
  return (
    <>
      <Poly pts={[[x - 3, y], [x + w + 3, y], [x + w - 4, y - 12], [x + 4, y - 12]]} fill={snow ? '#f4f8ff' : roof} sw={2.4} />
      <Ink d={`M${x},${y} L${x + w},${y} L${x + w},${y + h} L${x},${y + h}Z`} fill={wall} sw={2.6} />
      <Bricks x={x} y={y} w={w} h={h} row={6} opacity={0.25} />
      <Ink d={`M${x + 5},${y + 8} L${x + w * 0.45},${y + 8} L${x + w * 0.45},${y + 22} L${x + 5},${y + 22}Z`} fill={lit} sw={1.8} />
      <Ink d={`M${x + w * 0.58},${y + 8} L${x + w - 5},${y + 8} L${x + w - 5},${y + 22} L${x + w * 0.58},${y + 22}Z`} fill={lit} sw={1.8} />
      {h > 40 && <Ink d={`M${x + w * 0.6},${y + h - 22} L${x + w - 6},${y + h - 22} L${x + w - 6},${y + h} L${x + w * 0.6},${y + h}Z`} fill={door} sw={1.8} />}
      {h > 40 && <Ink d={`M${x + 5},${y + h - 22} L${x + w * 0.45},${y + h - 22} L${x + w * 0.45},${y + h - 8} L${x + 5},${y + h - 8}Z`} fill={lit} sw={1.8} />}
    </>
  );
}

// ───────────────────────────── 321 Grafter Supreme · Full Art · "Clocking On"

const bee3Full: Scene = {
  w: 200,
  h: 282,
  title: 'Clocking On',
  draw: () => (
    <>
      <Sky w={200} h={282} top="#ff9a6b" bottom="#ffe7a0" />
      {/* a 6am sun coming up behind the whole city */}
      <Rays x={100} y={120} n={14} len={260} fill="#fff6c8" opacity={0.45} />
      <Glow x={100} y={120} r={70} fill="#fff3a0" opacity={0.5} />
      <Blob cx={100} cy={128} rx={38} ry={38} fill="#ffd86b" sw={2.6} />
      {/* the Town Hall clock tower, left */}
      <Ink d="M10,90 L36,90 L36,230 L10,230Z" fill="#c9a77a" sw={2.6} />
      <Poly pts={[[8, 90], [38, 90], [23, 46]]} fill="#7e8f6e" sw={2.6} />
      <Line pts={[[23, 46], [23, 34]]} sw={2} jitter={0} />
      <Blob cx={23} cy={108} rx={9} ry={9} fill="#fffaf0" sw={2.2} />
      <Line pts={[[23, 108], [23, 101], [23, 108], [28, 110]]} sw={1.6} jitter={0} smoothIt={false} />
      <Windows x={14} y={126} cols={2} rows={5} dx={11} dy={18} w={6} h={11} fill="#ffe9a0" />
      {/* the tall glass tower, right, with its famous overhang */}
      <Ink d="M166,40 L190,40 L190,230 L166,230Z" fill="#8fb4d8" sw={2.6} />
      <Ink d="M162,92 L194,92 L194,100 L162,100Z" fill="#6f95bd" sw={2.2} />
      {[52, 64, 76, 112, 124, 136, 148, 160, 172, 184, 196, 208].map((y) => (
        <Line key={y} pts={[[167, y], [189, y]]} sw={1} jitter={0} opacity={0.5} />
      ))}
      <Tone d="M168,42 L174,42 L174,228 L168,228Z" fill="#ffffff" opacity={0.4} />
      {/* mill chimneys and rooftops along the bottom */}
      <Ink d="M44,150 L54,150 L56,236 L42,236Z" fill="#9c4f3d" sw={2.4} />
      <Ink d="M140,160 L150,160 L152,236 L138,236Z" fill="#9c4f3d" sw={2.4} />
      <Ink d="M-6,200 L206,200 L206,288 L-6,288Z" fill="#a54a3a" sw={3} />
      <Poly pts={[[-6, 200], [206, 200], [200, 190], [0, 190]]} fill="#4a4d63" sw={2.6} />
      <Bricks x={-6} y={200} w={212} h={84} row={7} opacity={0.28} />
      <Windows x={4} y={208} cols={9} rows={3} dx={22} dy={22} w={10} h={14} fill="#ffe08a" />
      {/* and out of every window: the whole workforce, streaming to the boss */}
      {(
        [
          [16, 216, 0.8, -40], [36, 196, 0.85, -50], [52, 176, 0.9, -60], [60, 154, 0.85, -70],
          [148, 214, 0.8, -140], [164, 194, 0.85, -130], [176, 172, 0.9, -120], [182, 150, 0.85, -110],
          [110, 220, 0.7, -95], [92, 232, 0.7, -80], [130, 240, 0.65, -100], [70, 240, 0.65, -70],
          [12, 160, 0.75, -20], [190, 128, 0.75, -160], [6, 128, 0.7, 0], [30, 140, 0.7, -30],
          [194, 176, 0.7, -150], [44, 74, 0.7, 20], [158, 66, 0.7, 160],
        ] as [number, number, number, number][]
      ).map(([x, y, s, rot], i) => (
        <g key={i}>
          <TinyBee x={x} y={y} s={s} rot={rot * 0} />
        </g>
      ))}
      {/* buzz trails */}
      <Line pts={[[18, 226], [28, 206], [42, 190], [54, 168]]} sw={1.2} jitter={0.5} opacity={0.45} />
      <Line pts={[[150, 224], [160, 204], [172, 184], [180, 160]]} sw={1.2} jitter={0.5} opacity={0.45} />
      <Mon id="bee3" x={0} y={34} s={1.0} />
      <Sparkle x={36} y={56} s={0.5} />
      <Sparkle x={168} y={30} s={0.45} />
      <Sparkle x={190} y={110} s={0.35} fill="#fffaf0" />
    </>
  ),
};

// ───────────────────────────── 322 Tidal Tom · Full Art · "Who Opened the Lock?"

const canalcat3Full: Scene = {
  w: 200,
  h: 282,
  title: 'Who Opened the Lock?',
  draw: () => (
    <>
      <Sky w={200} h={282} top="#26365e" bottom="#4f7fa8" />
      <Cloud x={30} y={40} s={1.1} fill="#6d7c9e" />
      <Cloud x={164} y={56} s={1.2} fill="#5b6a8e" />
      <Rain x0={0} x1={200} y0={30} y1={160} n={26} seed={3} />
      {/* the old iron railway viaduct striding across the back */}
      <Ink d="M-6,104 L206,96 L206,110 L-6,118Z" fill="#9c3f34" sw={2.6} />
      {[10, 60, 110, 160].map((x, i) => (
        <g key={x}>
          <Ink d={`M${x},${116 - i * 2} L${x + 8},${116 - i * 2} L${x + 8},${180} L${x},${180}Z`} fill="#7c3b2e" sw={2.2} />
          <Line pts={[[x + 8, 112 - i * 2], [x + 28, 134 - i * 2], [x + 50, 110 - i * 2]]} sw={1.6} jitter={0} opacity={0.7} />
        </g>
      ))}
      <Bricks x={-6} y={98} w={212} h={14} row={5} opacity={0.3} />
      {/* warehouses either side of the basin */}
      <Ink d="M-6,128 L36,128 L36,200 L-6,200Z" fill="#b25a44" sw={2.6} />
      <Windows x={2} y={136} cols={2} rows={3} dx={16} dy={20} w={8} h={12} fill="#ffe08a" />
      <Ink d="M168,124 L206,124 L206,200 L168,200Z" fill="#a8604c" sw={2.6} />
      <Windows x={174} y={132} cols={2} rows={3} dx={14} dy={20} w={7} h={12} fill="#ffe08a" />
      {/* the canal itself, stood straight up on end */}
      <Ink d="M-6,210 Q40,196 100,206 Q160,196 206,210 L206,288 L-6,288Z" fill="#3f8fb8" sw={3} />
      <Ink d="M24,214 Q14,150 50,100 Q76,52 100,40 Q124,52 150,100 Q186,150 176,214Z" fill="#3fa3d8" sw={3.2} />
      <Tone d="M56,206 Q52,160 76,110 Q92,74 100,64 Q108,74 124,110 Q148,160 144,206Z" fill="#8fd6ff" opacity={0.6} />
      {[[40, 190, 160, 190], [46, 160, 154, 160], [54, 132, 146, 132], [68, 104, 132, 104]].map(([x0, y0, x1, y1], i) => (
        <Line key={i} pts={[[x0, y0], [(x0 + x1) / 2 - 14, y0 - 6], [(x0 + x1) / 2 + 14, y0 + 4], [x1, y1]]} sw={1.8} jitter={0.4} opacity={0.6} />
      ))}
      {/* curling crests at the top of the column */}
      <Ink d="M46,128 Q30,118 34,102 Q44,110 54,108Z" fill="#a9e0f7" sw={2.2} />
      <Ink d="M154,128 Q170,118 166,102 Q156,110 146,108Z" fill="#a9e0f7" sw={2.2} />
      {/* the smashed lock gates flung either side */}
      <g transform="rotate(-24 22 214)">
        <Ink d="M4,180 L40,180 L40,224 L4,224Z" fill="#5b3a2a" sw={2.6} />
        <Line pts={[[4, 195], [40, 195]]} sw={1.6} jitter={0} />
        <Line pts={[[4, 210], [40, 210]]} sw={1.6} jitter={0} />
        <Line pts={[[40, 184], [64, 176]]} sw={3.4} jitter={0} />
      </g>
      <g transform="rotate(26 178 214)">
        <Ink d="M160,180 L196,180 L196,224 L160,224Z" fill="#5b3a2a" sw={2.6} />
        <Line pts={[[160, 195], [196, 195]]} sw={1.6} jitter={0} />
        <Line pts={[[160, 210], [196, 210]]} sw={1.6} jitter={0} />
        <Line pts={[[160, 184], [136, 176]]} sw={3.4} jitter={0} />
      </g>
      {/* narrowboats tossed about like bath toys */}
      <Narrowboat x={30} y={92} s={0.55} rot={-34} />
      <Narrowboat x={172} y={98} s={0.52} rot={28} hull="#2f4f8f" cabin="#e8c25a" />
      <Duck x={150} y={46} s={0.8} />
      <Duck x={48} y={56} s={0.7} flip />
      {[[24, 160], [176, 158], [66, 236], [138, 240], [100, 244]].map(([x, y], i) => (
        <Drop key={i} x={x} y={y} s={0.55} rot={i * 40 - 60} />
      ))}
      <Mon id="canalcat3" x={6} y={64} s={0.94} />
      <Ripples pts={[[30, 254], [100, 262], [168, 252]]} />
    </>
  ),
};

// ───────────────────────────── 323 Pebble Tank · Full Art · "Spring Has Sprung"

const hedgehog3Full: Scene = {
  w: 200,
  h: 282,
  title: 'Spring Has Sprung',
  draw: () => (
    <>
      <Sky w={200} h={282} top="#8fc4ff" bottom="#fff0c8" />
      <Rays x={100} y={150} n={12} len={240} fill="#ffffff" opacity={0.3} />
      {/* end-of-winter snow shaken off in great clumps */}
      {scatter(0, 30, 200, 170, 22, 11).map(([x, y], i) => (
        <Blob key={i} cx={x} cy={y} rx={2.4 + (i % 3)} ry={2 + (i % 2)} fill="#ffffff" sw={1.4} />
      ))}
      <Mon id="hedgehog3" x={-50} y={-4} s={1.12} />
      {/* snow sliding off its spines */}
      <Ink d="M24,62 Q44,46 70,54 Q60,64 44,64 Q34,70 24,62Z" fill="#ffffff" sw={2} />
      <Ink d="M100,46 Q122,36 140,54 Q126,56 114,52 Q104,54 100,46Z" fill="#ffffff" sw={2} />
      {/* the row of terraces it's been sleeping behind, all rattling */}
      <g transform="rotate(-3 30 238)">
        <Terrace x={-8} y={230} w={52} h={80} snow />
        <Ink d="M24,206 L32,206 L32,218 L24,218Z" fill="#8f3f32" sw={1.8} />
      </g>
      <g transform="rotate(2 100 236)">
        <Terrace x={48} y={234} w={52} h={80} wall="#a8604c" snow door="#3d8f5a" />
      </g>
      <g transform="rotate(-2 160 234)">
        <Terrace x={104} y={232} w={52} h={80} wall="#b8674f" snow door="#e8c25a" />
        <Ink d="M140,208 L148,208 L148,220 L140,220Z" fill="#8f3f32" sw={1.8} />
      </g>
      <Terrace x={160} y={228} w={46} h={80} wall="#a54a3a" snow door="#d7263d" />
      {/* roof slates and chimney pots popping off */}
      {(
        [
          [18, 200, -30], [80, 206, 20], [128, 196, -10], [186, 202, 34], [64, 190, 50],
        ] as [number, number, number][]
      ).map(([x, y, r], i) => (
        <g key={i} transform={`rotate(${r} ${x} ${y})`}>
          <Ink d={`M${x - 5},${y - 3} L${x + 5},${y - 3} L${x + 5},${y + 3} L${x - 5},${y + 3}Z`} fill="#4a4d63" sw={1.6} />
        </g>
      ))}
      {/* shake lines */}
      {[[12, 224], [60, 222], [116, 224], [170, 220]].map(([x, y], i) => (
        <g key={i}>
          <Line pts={[[x - 4, y], [x - 8, y - 6]]} sw={1.6} jitter={0} />
          <Line pts={[[x + 4, y], [x + 8, y - 6]]} sw={1.6} jitter={0} />
        </g>
      ))}
      {/* the first crocus of spring, stamped right next to a giant foot */}
      <Leaf x={186} y={272} s={0.5} rot={-20} fill="#9be38f" />
      <Scrawl x={150} y={112} size={14} text="YAWWN!" rot={12} fill="#fff36b" />
      <Scrawl x={34} y={226} size={10} text="RATTLE" rot={-8} fill="#ffffff" />
      <Scrawl x={156} y={224} size={10} text="RATTLE" rot={6} fill="#ffffff" />
    </>
  ),
};

// ───────────────────────────── 324 Rave Rat · Full Art · "Rooftop Rave"

function Laser({ x, y, a, len, fill }: { x: number; y: number; a: number; len: number; fill: string }) {
  const pen = usePen();
  if (pen.redpen) return null;
  const r = (a * Math.PI) / 180;
  return <line x1={x} y1={y} x2={x + Math.cos(r) * len} y2={y + Math.sin(r) * len} stroke={fill} strokeWidth={2.2} opacity={0.8} strokeLinecap="round" />;
}

function DiscoBall({ x, y, r, rope = 30 }: { x: number; y: number; r: number; rope?: number }) {
  return (
    <>
      <Line pts={[[x, y - r - rope], [x, y - r]]} sw={1.4} jitter={0} />
      <Glow x={x} y={y} r={r * 2} fill="#e7f3ff" opacity={0.35} />
      <Blob cx={x} cy={y} rx={r} ry={r} fill="#cfd8e8" sw={2} />
      <Line pts={[[x - r, y], [x + r, y]]} sw={0.9} jitter={0} opacity={0.6} />
      <Line pts={[[x - r * 0.8, y - r * 0.55], [x + r * 0.8, y - r * 0.55]]} sw={0.9} jitter={0} opacity={0.6} />
      <Line pts={[[x - r * 0.8, y + r * 0.55], [x + r * 0.8, y + r * 0.55]]} sw={0.9} jitter={0} opacity={0.6} />
      <Line pts={[[x, y - r], [x, y + r]]} sw={0.9} jitter={0} opacity={0.6} />
      <Sparkle x={x - r * 0.4} y={y - r * 0.4} s={r / 30} fill="#ffffff" />
    </>
  );
}

function CrowdRat({ x, y, s = 1, stick = '#7dff8a', arm = 1 }: { x: number; y: number; s?: number; stick?: string; arm?: 1 | -1 }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <Glow x={arm * 12} y={-30} r={7} fill={stick} opacity={0.5} />
      <Line pts={[[arm * 5, -12], [arm * 10, -22]]} sw={2.4} jitter={0} />
      <Ink d={`M${arm * 9},-21 L${arm * 15},-37`} fill="none" sw={3.6} />
      <Line pts={[[arm * 9, -21], [arm * 15, -37]]} sw={2.4} color={stick} jitter={0} />
      <Blob cx={0} cy={0} rx={10} ry={12} fill="#6b5a4e" sw={2} />
      <Blob cx={-7} cy={-12} rx={4} ry={4} fill="#c9a89a" sw={1.6} />
      <Blob cx={7} cy={-12} rx={4} ry={4} fill="#c9a89a" sw={1.6} />
      <circle cx={-3} cy={-4} r={1.3} fill="#fff" />
      <circle cx={3} cy={-4} r={1.3} fill="#fff" />
    </g>
  );
}

const rat2Full: Scene = {
  w: 200,
  h: 282,
  title: 'Rooftop Rave',
  draw: () => (
    <>
      <Sky w={200} h={282} top="#140f33" bottom="#4a1f6b" />
      {/* Northern Quarter skyline after midnight */}
      <Ink d="M-6,150 L30,150 L30,240 L-6,240Z" fill="#2a2450" sw={2.4} />
      <Windows x={2} y={158} cols={2} rows={4} dx={13} dy={18} w={6} h={9} fill="#ff8ad8" />
      <Ink d="M30,170 L64,170 L64,240 L30,240Z" fill="#3a2d5e" sw={2.4} />
      <Windows x={36} y={178} cols={2} rows={3} dx={14} dy={18} w={7} h={9} fill="#ffe08a" />
      <Ink d="M146,140 L176,140 L176,240 L146,240Z" fill="#2e285a" sw={2.4} />
      <Windows x={151} y={148} cols={2} rows={4} dx={13} dy={18} w={6} h={9} fill="#7dd8ff" />
      <Ink d="M176,162 L206,162 L206,240 L176,240Z" fill="#3a2d5e" sw={2.4} />
      <Windows x={182} y={170} cols={1} rows={3} dx={0} dy={18} w={9} h={9} fill="#ffe08a" />
      {/* a tower crane doubling as a disco-ball rig */}
      <Line pts={[[18, 150], [18, 26]]} sw={2.6} jitter={0} />
      <Line pts={[[26, 150], [26, 26]]} sw={2.6} jitter={0} />
      {[40, 60, 80, 100, 120, 140].map((y) => (
        <Line key={y} pts={[[18, y], [26, y - 12]]} sw={1.2} jitter={0} />
      ))}
      <Line pts={[[4, 26], [200, 26]]} sw={2.8} jitter={0} />
      <Line pts={[[4, 32], [200, 32]]} sw={1.4} jitter={0} />
      {/* lasers, everywhere, from the decks */}
      {[-160, -140, -120, -100, -80, -60, -40, -20].map((a, i) => (
        <Laser key={a} x={100} y={200} a={a} len={260} fill={['#7dff8a', '#ff4fd8', '#5ad8ff', '#fff36b'][i % 4]} />
      ))}
      <DiscoBall x={58} y={52} r={10} rope={16} />
      <DiscoBall x={140} y={58} r={13} rope={20} />
      <DiscoBall x={184} y={50} r={8} rope={14} />
      {/* the rooftop: speaker stacks either side */}
      <Ink d="M-6,236 L206,236 L206,288 L-6,288Z" fill="#2c2340" sw={3} />
      {[[2, 186], [170, 186]].map(([x, y]) => (
        <g key={x}>
          <Ink d={`M${x},${y} L${x + 30},${y} L${x + 30},${y + 50} L${x},${y + 50}Z`} fill="#2a2a32" sw={2.4} />
          <Blob cx={x + 15} cy={y + 14} rx={9} ry={9} fill="#55556a" sw={2} />
          <Blob cx={x + 15} cy={y + 36} rx={7} ry={7} fill="#55556a" sw={2} />
          <circle cx={x + 15} cy={y + 14} r={3} fill={INK} />
          <circle cx={x + 15} cy={y + 36} r={2.4} fill={INK} />
        </g>
      ))}
      {/* the famous kettle, on the speaker, brewing between tunes */}
      <Ink d="M176,174 Q174,160 186,160 Q198,160 196,174Z" fill="#e8eef8" sw={2} />
      <Line pts={[[176, 168], [168, 162]]} sw={2.2} jitter={0} />
      <Ink d="M182,160 Q186,152 190,160" fill="none" sw={1.8} />
      <Line pts={[[168, 158], [164, 146], [170, 136]]} sw={1.4} jitter={0.6} opacity={0.7} />
      <Mon id="rat2" x={-6} y={46} s={1.06} />
      <Bolt x={30} y={120} s={0.6} rot={-20} />
      <Bolt x={170} y={110} s={0.55} rot={20} />
      {/* and the crowd: every rat in the Northern Quarter */}
      <CrowdRat x={14} y={250} s={0.95} stick="#7dff8a" arm={1} />
      <CrowdRat x={44} y={256} s={0.9} stick="#ff4fd8" arm={-1} />
      <CrowdRat x={74} y={252} s={0.95} stick="#5ad8ff" arm={1} />
      <CrowdRat x={128} y={254} s={0.95} stick="#fff36b" arm={-1} />
      <CrowdRat x={158} y={250} s={0.9} stick="#7dff8a" arm={1} />
      <CrowdRat x={188} y={256} s={0.95} stick="#ff4fd8" arm={-1} />
      <CrowdRat x={102} y={262} s={0.85} stick="#ff4fd8" arm={1} />
    </>
  ),
};

// ───────────────────────────── 330 Wheelie Warlord · Blue Pen secret · "Risk Assessment"

const fox3Secret: Scene = {
  w: 220,
  h: 200,
  title: 'Risk Assessment',
  draw: () => (
    <>
      {/* the risk assessment form it was asked to fill in */}
      <g transform="rotate(4 172 100)">
        <Poly pts={[[128, 16], [212, 16], [212, 136], [128, 136]]} fill="#fffaf0" sw={2.8} />
        <Scrawl x={170} y={31} size={9.5} text="RISK ASSESSMENT" />
        <Line pts={[[134, 36], [206, 36]]} sw={1.4} jitter={0} />
        {(
          [
            ['Fire?', 'yes'],
            ['More fire?', 'yes'],
            ['Helmet?', 'no'],
            ['Bin permit?', 'no'],
            ['Brakes?', '???'],
          ] as [string, string][]
        ).map(([q, a], i) => (
          <g key={q}>
            <Scrawl x={134} y={58 + i * 14} size={8.5} text={q} font="Patrick Hand, cursive" anchor="start" />
            <Poly pts={[[188, 50 + i * 14], [198, 50 + i * 14], [198, 60 + i * 14], [188, 60 + i * 14]]} fill="#fffaf0" sw={1.4} />
            {a === 'yes' && <Line pts={[[188, 55 + i * 14], [192, 60 + i * 14], [201, 46 + i * 14]]} sw={2} jitter={0} smoothIt={false} />}
            {a === 'no' && <Line pts={[[188, 50 + i * 14], [198, 60 + i * 14]]} sw={2} jitter={0} />}
            {a === 'no' && <Line pts={[[198, 50 + i * 14], [188, 60 + i * 14]]} sw={2} jitter={0} />}
            {a === '???' && <Scrawl x={193} y={59 + i * 14} size={8} text="?" />}
          </g>
        ))}
        <Scrawl x={170} y={130} size={8} text="Overall risk: LOL" font="Patrick Hand, cursive" rot={-3} />
      </g>
      <Note x={2} y={154} w={62} h={30} rot={-4} lines={['The bin men have', 'asked to move to', 'a different class.']} size={6.5} />
      <Mon id="fox3" x={4} y={12} s={0.62} />
      {/* the teacher's annotations */}
      <Line pts={[[96, 146], [86, 136], [72, 122]]} sw={1.8} jitter={0.4} />
      <Poly pts={[[68, 116], [70, 126], [77, 121]]} fill="#1d1a2b" sw={1.4} />
      <Scrawl x={104} y={156} size={7.5} text="this is NOT a" font="Patrick Hand, cursive" rot={-4} />
      <Scrawl x={104} y={165} size={7.5} text="hazard light!" font="Patrick Hand, cursive" rot={-4} />
      
      {/* the grade */}
      <Ink d="M140,166 Q138,144 168,142 Q200,142 202,160 Q202,178 170,178 Q144,178 140,166Z" fill="none" sw={2.2} />
      <Scrawl x={170} y={162} size={15} text="F" />
      <Scrawl x={170} y={173} size={7} text="for FIRE. See me." font="Patrick Hand, cursive" />
      <Scrawl x={110} y={190} size={11} text="Bins are for RUBBISH!" rot={-3} />
    </>
  ),
};

export const SP_MC_SCENES: Record<string, Scene> = {
  'bee3-321': bee3Full,
  'canalcat3-322': canalcat3Full,
  'hedgehog3-323': hedgehog3Full,
  'rat2-324': rat2Full,
  'fox3-330': fox3Secret,
};
