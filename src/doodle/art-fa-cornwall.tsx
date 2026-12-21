// Extra Full Art scenes for cornwall (200×282, full bleed).
import { Blob, Ink, Line, Poly, Shape, Sparkle, Scribble, smooth, usePen } from './parts';
import type { P, Scene } from './scenekit';
import { Cloud, FarGull, Mon, Ripples, Sky, Tone, Water } from './scenekit';

/** A tapering tube (tentacles) as a closed path around a centreline. */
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

/** A little party hat (cone, stripes, pom-pom). */
function PartyHat({ x, y, s = 1, rot = 0, fill = '#ff6bb5', stripe = '#fff35c' }: { x: number; y: number; s?: number; rot?: number; fill?: string; stripe?: string }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <Poly pts={[[-9, 0], [9, 0], [0, -24]]} fill={fill} sw={2.6} />
      <Line pts={[[-6, -8], [5, -5]]} sw={2.6} color={stripe} jitter={0} />
      <Line pts={[[-3, -16], [3, -14]]} sw={2.4} color={stripe} jitter={0} />
      <Blob cx={0} cy={-25} rx={3.6} ry={3.6} fill={stripe} sw={2} />
    </g>
  );
}

/** A small background spider crab, wading in the shallows. */
function MiniCrab({ x, y, s = 1, hat, flip }: { x: number; y: number; s?: number; hat?: string; flip?: boolean }) {
  const pen = usePen();
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      {[-1, 1].map((d) =>
        [0, 1, 2].map((i) => (
          <Line key={`${d}${i}`} pts={[[d * 6, -2 + i * 2], [d * (14 + i * 2), -9 + i * 4], [d * (18 + i * 3), 6]]} sw={2} smoothIt={false} jitter={0} />
        )),
      )}
      <Poly pts={[[-10, 0], [-8, -9], [-3, -7], [0, -12], [3, -7], [8, -9], [10, 0], [5, 4], [-5, 4]]} fill="#f6a183" sw={2.4} />
      <Line pts={[[-3, -9], [-5, -17]]} sw={1.8} jitter={0} />
      <Line pts={[[3, -9], [5, -18]]} sw={1.8} jitter={0} />
      <circle cx={-5} cy={-18} r={2.8} fill={pen.fill('#fff')} stroke={pen.ink} strokeWidth={1.4} />
      <circle cx={5} cy={-19} r={2.8} fill={pen.fill('#fff')} stroke={pen.ink} strokeWidth={1.4} />
      <circle cx={-4.4} cy={-17.6} r={1.2} fill={pen.ink} />
      <circle cx={5.6} cy={-18.6} r={1.2} fill={pen.ink} />
      <Shape pts={[[-12, -6], [-18, -14], [-12, -16], [-10, -10]]} fill="#f6a183" sw={1.8} />
      {hat && <PartyHat x={5} y={-21} s={0.45} rot={12} fill={hat} />}
    </g>
  );
}

/** A sagging line of bunting flags. */
function Bunting({ x0, x1, y, sag, n }: { x0: number; x1: number; y: number; sag: number; n: number }) {
  const cols = ['#ff5a6a', '#fff35c', '#5ac8ff', '#8dff8a', '#ff9ccb', '#ffa64d'];
  const pt = (t: number): P => [x0 + (x1 - x0) * t, y + Math.sin(Math.PI * t) * sag];
  return (
    <g>
      <Line pts={Array.from({ length: 12 }, (_, i) => pt(i / 11))} sw={1.8} jitter={0} />
      {Array.from({ length: n }, (_, i) => {
        const t = (i + 0.5) / n;
        const [bx, by] = pt(t);
        return <Poly key={i} pts={[[bx - 6, by], [bx + 6, by + 0.5], [bx, by + 12]]} fill={cols[i % cols.length]} sw={2} />;
      })}
    </g>
  );
}

/** A Cornish pasty, crimp on top. */
function Pasty({ x, y, s = 1, rot = 0 }: { x: number; y: number; s?: number; rot?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <Ink d="M-22,8 Q-20,-14 0,-15 Q20,-14 22,8Z" fill="#f5c26b" sw={2.8} />
      {[-15, -9, -3, 3, 9, 15].map((dx) => (
        <Line key={dx} pts={[[dx - 2, -10 + Math.abs(dx) * 0.25], [dx + 2, -14 + Math.abs(dx) * 0.25]]} sw={1.8} jitter={0} />
      ))}
      <Scribble x={-6} y={0} w={18} h={4} color="#c98a3a" opacity={0.6} />
    </g>
  );
}

// ───────────────────────────── 127 Pinchy McCrabface · Full Art · "Crabs Are Having a Do"

const crabFull: Scene = {
  w: 200,
  h: 282,
  title: 'Shallows Shindig',
  draw: () => (
    <>
      <Sky w={200} h={282} top="#ff9f6b" bottom="#ffe9a8" />
      {/* a low golden sun sinking behind the island castle */}
      <circle cx={184} cy={146} r={30} fill="#fff3b0" opacity={0.5} />
      <Blob cx={184} cy={146} rx={16} ry={16} fill="#fff06b" sw={3} />
      <Cloud x={46} y={82} s={0.45} fill="#ffd6c2" />
      <FarGull x={98} y={98} s={0.5} />
      <FarGull x={114} y={90} s={0.4} />
      {/* the mount: a rocky island with a castle on top */}
      <Ink d="M112,150 Q122,134 136,130 L144,116 L164,114 L172,128 Q186,134 196,150Z" fill="#8f8a9c" sw={2.8} />
      <Tone d="M120,146 Q130,138 146,136 Q160,138 168,146Z" fill="#7bb86a" opacity={0.8} />
      <Poly pts={[[144, 116], [164, 116], [164, 100], [144, 100]]} fill="#c9bfae" sw={2.4} />
      <Poly pts={[[148, 100], [156, 100], [156, 90], [148, 90]]} fill="#c9bfae" sw={2.2} />
      {[144, 152, 160].map((x) => (
        <Poly key={x} pts={[[x, 100], [x + 4, 100], [x + 4, 96], [x, 96]]} fill="#c9bfae" sw={1.8} />
      ))}
      <Line pts={[[152, 90], [152, 80]]} sw={1.6} jitter={0} />
      <Poly pts={[[152, 80], [160, 82], [152, 85]]} fill="#fffaf0" sw={1.4} />
      {/* evening sea, glittering */}
      <Water y={148} w={200} h={282} fill="#5aa7c8" amp={2} />
      <Tone d="M166,154 L194,154 L204,200 L156,200Z" fill="#ffe680" opacity={0.45} />
      <Ripples pts={[[140, 166], [154, 178], [130, 186], [20, 160], [70, 170]]} />
      {/* the party crowd wading in the shallows */}
      <MiniCrab x={20} y={170} s={0.8} hat="#5ac8ff" />
      <MiniCrab x={44} y={164} s={0.7} flip />
      <MiniCrab x={70} y={168} s={0.75} hat="#8dff8a" />
      <MiniCrab x={98} y={162} s={0.65} flip hat="#ffa64d" />
      <MiniCrab x={124} y={170} s={0.72} />
      <MiniCrab x={176} y={166} s={0.75} hat="#ff5a6a" flip />
      <MiniCrab x={8} y={192} s={0.95} flip />
      <MiniCrab x={190} y={190} s={1} hat="#fff35c" />
      {/* wet sand */}
      <Ink d="M-6,206 Q60,196 110,202 Q160,208 206,198 L206,288 L-6,288Z" fill="#f3dca6" sw={3.2} />
      <Tone d="M-6,230 Q70,220 130,228 Q170,232 206,224 L206,288 L-6,288Z" fill="#e8c98a" />
      {/* bunting strung between two posts */}
      <Ink d="M4,56 L10,56 L10,170 L4,170Z" fill="#b08860" sw={2.4} />
      <Ink d="M190,56 L196,56 L196,166 L190,166Z" fill="#b08860" sw={2.4} />
      <Bunting x0={7} x1={193} y={60} sag={24} n={11} />
      {/* confetti */}
      {[[30, 104], [84, 120], [178, 104], [112, 76], [60, 72], [40, 140]].map(([x, y], i) => (
        <Poly key={i} pts={[[x, y], [x + 5, y + 1], [x + 4, y + 5], [x - 1, y + 4]]} fill={['#ff5a6a', '#5ac8ff', '#fff35c', '#8dff8a', '#ff9ccb', '#ffa64d'][i]} sw={1.4} />
      ))}
      <Mon id="crab" x={10} y={56} s={0.9} />
      {/* party hat on Pinchy's left eye stalk, a kazoo in the little claw */}
      <PartyHat x={85} y={108} s={1.05} rot={-12} />
      <g transform="rotate(-24 166 136)">
        <Poly pts={[[166, 134], [184, 131], [184, 139], [166, 140]]} fill="#ff5a6a" sw={2.2} />
        <Poly pts={[[184, 129], [192, 126], [192, 144], [184, 141]]} fill="#fff35c" sw={2.2} />
      </g>
      <Line pts={[[194, 116], [200, 110]]} sw={2} jitter={0} />
      <Line pts={[[196, 124], [204, 122]]} sw={2} jitter={0} />
      <Sparkle x={170} y={158} s={0.35} fill="#fff" />
    </>
  ),
};

// ───────────────────────────── 128 Eight Frights · Full Art · "Midnight Pasty Heist"

const octopusFull: Scene = {
  w: 200,
  h: 282,
  title: 'Midnight Pasty Heist',
  draw: () => (
    <>
      <Sky w={200} h={282} top="#1c2350" bottom="#3f4a80" />
      {/* moon and stars */}
      <Blob cx={72} cy={40} rx={11} ry={11} fill="#fff6c8" sw={2.8} />
      <Blob cx={68} cy={37} rx={2.4} ry={2.4} fill="#efe3a8" sw={1.2} />
      {[[40, 44], [178, 74], [16, 120], [100, 36], [150, 92]].map(([x, y], i) => (
        <Sparkle key={i} x={x} y={y} s={0.25} fill="#fff6a8" />
      ))}
      {/* the hill of fishermen's cottages, all with the lights on */}
      <Ink d="M-6,120 Q40,92 100,96 Q160,100 206,80 L206,200 L-6,200Z" fill="#3d5a52" sw={3} />
      {[
        [6, 112, '#e9e2d0', '#5b6078'],
        [34, 104, '#d8e4ea', '#7a5060'],
        [64, 102, '#efe0c4', '#5b6078'],
        [140, 96, '#e9e2d0', '#7a5060'],
        [170, 88, '#d8e4ea', '#5b6078'],
        [18, 136, '#efe0c4', '#5b6078'],
        [50, 130, '#e9e2d0', '#5b6078'],
        [150, 124, '#efe0c4', '#7a5060'],
        [178, 116, '#e9e2d0', '#5b6078'],
      ].map(([x, y, wall, roof], i) => {
        const cx = x as number;
        const cy = y as number;
        return (
          <g key={i}>
            <Poly pts={[[cx, cy], [cx + 22, cy], [cx + 22, cy + 16], [cx, cy + 16]]} fill={wall as string} sw={2.4} />
            <Poly pts={[[cx - 2, cy + 1], [cx + 11, cy - 8], [cx + 24, cy + 1]]} fill={roof as string} sw={2.4} />
            <Poly pts={[[cx + 3, cy + 4], [cx + 8, cy + 4], [cx + 8, cy + 10], [cx + 3, cy + 10]]} fill={i % 3 === 1 ? '#4a5276' : '#ffe680'} sw={1.6} />
            <Poly pts={[[cx + 14, cy + 4], [cx + 19, cy + 4], [cx + 19, cy + 10], [cx + 14, cy + 10]]} fill="#ffe680" sw={1.6} />
          </g>
        );
      })}
      {/* harbour wall with a lamp */}
      <Ink d="M-6,150 L206,150 L206,166 L-6,166Z" fill="#9a94a8" sw={2.8} />
      {[10, 34, 58, 82, 106, 130, 154, 178].map((x) => (
        <Line key={x} pts={[[x, 152], [x, 164]]} sw={1.2} jitter={0} opacity={0.4} />
      ))}
      <Line pts={[[118, 150], [118, 120]]} sw={2.4} jitter={0} />
      <Poly pts={[[113, 120], [123, 120], [121, 112], [115, 112]]} fill="#ffe680" sw={2} />
      {/* night water, with the moon's wobbly reflection */}
      <Water y={166} w={200} h={282} fill="#2f4f86" amp={2} />
      <Tone d="M156,170 L176,170 L180,196 L152,196Z" fill="#fff6c8" opacity={0.25} />
      <Ripples pts={[[26, 180], [36, 192], [150, 178], [176, 190], [90, 176]]} />
      {/* the alibi: a big ghost-shaped ink cloud drifting off in the water */}
      <g opacity={0.92}>
        <Shape pts={[[158, 166], [182, 168], [194, 186], [196, 212], [184, 206], [176, 216], [166, 206], [156, 216], [150, 202], [146, 182]]} fill="#5a4a7c" />
        <Blob cx={164} cy={184} rx={4.5} ry={5.5} fill="#fff" sw={1.6} />
        <Blob cx={180} cy={184} rx={4.5} ry={5.5} fill="#fff" sw={1.6} />
        <Blob cx={172} cy={198} rx={3.5} ry={4.5} fill="#2c2240" sw={1.6} />
      </g>
      {/* the octopus, mid-heist */}
      <Mon id="octopus" x={4} y={42} s={0.86} />
      {/* the little fishing boat it's climbing out of */}
      <Ink d="M-10,206 L150,200 Q144,236 120,250 L4,254 Q-6,236 -10,206Z" fill="#e2574c" sw={3.4} />
      <Ink d="M-10,206 L150,200 L148,212 L-8,218Z" fill="#fffaf0" sw={2.8} />
      <Tone d="M0,232 L136,228 Q130,240 120,246 L6,250Z" fill="#b8403a" opacity={0.6} />
      <text x={64} y={242} fontSize={10} fontFamily="Permanent Marker, cursive" textAnchor="middle" fill="#fffaf0" stroke="#1d1a2b" strokeWidth={0.6} transform="rotate(-2 64 242)">
        PZ 8
      </text>
      {/* arms draped over the gunwale, each with a pasty */}
      <Ink d={tube([[34, 196], [26, 212], [30, 226], [40, 230]], 14, 5)} fill="#cdb0ec" sw={3.2} />
      <Ink d={tube([[96, 194], [108, 210], [104, 224], [94, 228]], 14, 5)} fill="#cdb0ec" sw={3.2} />
      <Pasty x={18} y={232} s={0.6} rot={-30} />
      <Pasty x={110} y={234} s={0.55} rot={24} />
      {/* a crate of the rest of the haul */}
      <Poly pts={[[-4, 186], [24, 186], [24, 204], [-4, 204]]} fill="#c8955a" sw={2.6} />
      <Line pts={[[-4, 195], [24, 195]]} sw={1.6} jitter={0} />
      <Pasty x={10} y={182} s={0.5} rot={-6} />
      <Cloud x={84} y={78} s={0.32} fill="#5c6698" />
    </>
  ),
};

export const FA_CORNWALL_SCENES: Record<string, Scene> = {
  'crab-127': crabFull,
  'octopus-128': octopusFull,
};
