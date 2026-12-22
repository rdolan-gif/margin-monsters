// Legend art: The Torn Page. 403 LUMENWING, the Fylde legendary: a great bird of light born from
// the illuminations and the sea wind. Its wings are strung with glowing bulbs, and set into them
// are the torn scraps of the original doodle's wings (lined exercise paper, red margin, old pencil).
import type { ReactNode } from 'react';
import type { Recipe } from './monsters';
import { Blob, Line, Poly, Shape, Sparkle, usePen } from './parts';
import { Bulbs, LatticeTower, Mon, Sky, Water, type P, type Scene } from './scenekit';

const LW = { body: '#fff6cf', wing: '#ffe48a', under: '#bfeaff', deep: '#ffc94d', beak: '#ffb347', tail: '#9fe3ff' };
const BULB = ['#ff5a8a', '#fff36b', '#5ae0ff', '#8dff8a', '#ffa64d', '#c58cff'];

/** Soft radiant glow (dropped by the teacher's pens). */
function Glow({ id, cx, cy, rx, ry, color, opacity = 0.7 }: { id: string; cx: number; cy: number; rx: number; ry: number; color: string; opacity?: number }) {
  const pen = usePen();
  if (pen.redpen) return null;
  return (
    <>
      <defs>
        <radialGradient id={id}>
          <stop offset="0" stopColor={color} stopOpacity={1} />
          <stop offset="0.5" stopColor={color} stopOpacity={0.45} />
          <stop offset="1" stopColor={color} stopOpacity={0} />
        </radialGradient>
      </defs>
      <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill={`url(#${id})`} opacity={opacity} />
    </>
  );
}

/** One illumination bulb with a halo. */
function Bulb({ x, y, i, r = 3.4 }: { x: number; y: number; i: number; r?: number }) {
  const pen = usePen();
  const c = BULB[i % BULB.length];
  return (
    <g>
      {!pen.redpen && <circle cx={x} cy={y} r={r * 2.4} fill={c} opacity={0.35} />}
      <Blob cx={x} cy={y} rx={r} ry={r * 1.2} fill={c} sw={1.8} />
      {!pen.redpen && <circle cx={x - r * 0.3} cy={y - r * 0.4} r={r * 0.35} fill="#fff" />}
    </g>
  );
}

/** A scrap of the Torn Page: lined exercise paper, red margin, an old pencil doodle of wing feathers. */
function TornScrap({ id, pts, margin, rot = 0, cx, cy }: { id: string; pts: P[]; margin: number; rot?: number; cx: number; cy: number }) {
  const pen = usePen();
  const d = 'M' + pts.map((p) => p.join(',')).join(' L') + 'Z';
  const xs = pts.map((p) => p[0]);
  const ys = pts.map((p) => p[1]);
  const [x0, x1, y0, y1] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)];
  const rules: ReactNode[] = [];
  for (let y = y0 + 4; y < y1; y += 6.5) rules.push(<line key={y} x1={x0} x2={x1} y1={y} y2={y} stroke={pen.redpen ? pen.ink : '#6f9be0'} strokeWidth={0.9} opacity={0.75} />);
  const pencil = pen.redpen ? pen.ink : '#55525f';
  // the old doodle: three big scalloped feathers drawn in heavy pencil
  const feathers: ReactNode[] = [];
  for (let k = 0; k < 3; k++) {
    const fx = cx - 13 + k * 12;
    const fy = cy - 4 + k * 2;
    let barbs = '';
    for (let j = 0; j < 4; j++) barbs += ` M${fx + 1},${fy - 8 + j * 5} l-5,4 M${fx + 1},${fy - 8 + j * 5} l5,4`;
    feathers.push(
      <path key={k} d={`M${fx - 2},${fy + 12} Q${fx + 2},${fy} ${fx},${fy - 13}${barbs}`} fill="none" stroke={pencil} strokeWidth={1.6} strokeLinecap="round" opacity={0.85} />,
    );
  }
  return (
    <g transform={`rotate(${rot} ${cx} ${cy})`}>
      <defs>
        <clipPath id={id}>
          <path d={d} />
        </clipPath>
      </defs>
      <path d={d} fill={pen.fill('#fdfbf2')} transform="translate(1.5 1.5)" />
      <path d={d} fill={pen.fill('#fdfbf2')} />
      <g clipPath={`url(#${id})`}>
        {rules}
        <line x1={margin} x2={margin} y1={y0} y2={y1} stroke={pen.redpen ? pen.ink : '#e8505b'} strokeWidth={1.3} opacity={0.85} />
        {feathers}
        <path d={`M${cx - 20},${cy + 14} q18,-6 36,4`} fill="none" stroke={pencil} strokeWidth={1.4} opacity={0.6} />
      </g>
      <path d={d} fill="none" stroke={pen.ink} strokeWidth={2.6} strokeLinejoin="round" />
    </g>
  );
}

/** A long tapering flight feather from base b to tip t. */
function Feather({ b, t, w, fill }: { b: P; t: P; w: number; fill: string }) {
  const dx = t[0] - b[0], dy = t[1] - b[1];
  const L = Math.hypot(dx, dy);
  const nx = -dy / L, ny = dx / L;
  const at = (k: number, s: number): P => [b[0] + dx * k + nx * s, b[1] + dy * k + ny * s];
  return (
    <g>
      <Shape pts={[at(0, -w * 0.4), at(0.45, -w * 0.55), at(0.85, -w * 0.35), t, at(0.88, w * 0.4), at(0.45, w * 0.55), at(0, w * 0.4)]} fill={fill} sw={3.4} tension={0.8} />
      <Line pts={[at(0.08, 0), at(0.8, 0)]} sw={1.4} jitter={0.2} opacity={0.55} />
    </g>
  );
}

/** One great raised wing, drawn as the left wing; the right one is a mirror. */
function GreatWing({ side }: { side: 'L' | 'R' }) {
  const pen = usePen();
  const R = side === 'R';
  // primaries fan out from the wrist, secondaries hang off the arm; every tip is hung with a bulb
  const prim: [P, P][] = [
    [[44, 36], [8, 8]],
    [[42, 42], [4, 28]],
    [[42, 48], [4, 50]],
    [[46, 56], [10, 72]],
    [[52, 64], [20, 92]],
  ];
  const sec: [P, P][] = [
    [[60, 74], [36, 108]],
    [[70, 84], [54, 120]],
    [[80, 92], [72, 128]],
  ];
  const feathers = [...prim, ...sec];
  return (
    <g transform={R ? 'translate(200 0) scale(-1 1)' : undefined}>
      {/* streaming wind off the wing */}
      <Line pts={[[30, 112], [14, 122], [2, 118]]} sw={2.2} jitter={0.4} color={pen.redpen ? undefined : '#ffffff'} opacity={0.85} />
      {feathers.map(([b, t], i) => (
        <Feather key={i} b={b} t={t} w={i < 5 ? 17 : 19} fill={i % 2 ? LW.under : LW.wing} />
      ))}
      {/* the arm of the wing: the coverts, swept up to the wrist */}
      <Shape pts={[[94, 80], [80, 60], [62, 40], [46, 26], [34, 24], [32, 36], [40, 52], [54, 70], [70, 88], [86, 100], [96, 98]]} fill={LW.wing} sw={4.4} tension={0.7} sketch />
      {/* the Torn Page scrap, set into the coverts */}
      {R ? (
        <TornScrap id="lw-scrap-r" cx={60} cy={60} rot={-42} margin={74} pts={[[42, 46], [50, 44], [56, 48], [64, 43], [72, 47], [80, 46], [80, 56], [76, 62], [82, 70], [76, 78], [66, 76], [58, 80], [50, 74], [42, 76], [44, 66], [38, 60], [44, 54]]} />
      ) : (
        <TornScrap id="lw-scrap-l" cx={60} cy={60} rot={-42} margin={46} pts={[[40, 46], [48, 44], [56, 40], [64, 46], [72, 42], [80, 48], [78, 56], [82, 64], [78, 74], [68, 78], [60, 74], [52, 80], [44, 74], [46, 64], [38, 58]]} />
      )}
      {/* bulbs strung along the leading edge, and one at every feather tip */}
      {[[84, 64], [70, 48], [56, 34], [40, 22]].map(([x, y], i) => (
        <Bulb key={'e' + i} x={x} y={y} i={i + (R ? 4 : 1)} r={2.6} />
      ))}
      {feathers.map(([, [x, y]], i) => (
        <Bulb key={i} x={x + (i < 2 ? 3 : 1)} y={y + (i < 2 ? 3 : 2)} i={i + (R ? 3 : 0)} r={3.2} />
      ))}
    </g>
  );
}

/** A long trailing ribbon of light (the tail). */
function Streamer({ pts, color, sw }: { pts: P[]; color: string; sw: number }) {
  const pen = usePen();
  return (
    <g>
      {!pen.redpen && <Line pts={pts} sw={sw + 7} color={color} opacity={0.3} jitter={0} />}
      <Line pts={pts} sw={sw + 3.6} jitter={0.3} />
      <Line pts={pts} sw={sw} color={pen.redpen ? pen.fill(color) : color} jitter={0} />
    </g>
  );
}

/** A fierce glowing eye: almond white, gold iris, heavy lid. */
function LightEye({ x, y, flip }: { x: number; y: number; flip?: boolean }) {
  const pen = usePen();
  const s = flip ? -1 : 1;
  return (
    <g transform={`translate(${x} ${y}) scale(${s} 1)`}>
      <Shape pts={[[-7, 1], [-2, -5], [6, -6], [9, 2], [3, 6], [-4, 5]]} fill="#fff" sw={2.6} tension={0.8} />
      <circle cx={1} cy={0} r={4.4} fill={pen.fill('#ffc23d')} stroke={pen.ink} strokeWidth={1.4} />
      <circle cx={1.4} cy={0.2} r={2} fill={pen.ink} />
      <circle cx={0} cy={-1.4} r={0.9} fill="#fff" />
      {/* the heavy brow-lid, sloping down to the beak */}
      <path d="M-9,-3 L-4,-8 L9,-10 L10,-5 Q2,-6 -6,-2 Z" fill={pen.fill(LW.deep)} stroke={pen.ink} strokeWidth={2.4} strokeLinejoin="round" />
    </g>
  );
}

const lumenwing: Recipe = ({ bare }) => (
  <>
    <Glow id="lw-glow" cx={100} cy={92} rx={104} ry={100} color="#fff3a8" opacity={bare ? 0.75 : 0.9} />
    {/* the tail: long ribbons of light streaming away in the wind */}
    <Streamer pts={[[94, 132], [84, 154], [62, 166], [40, 168], [24, 180], [18, 196]]} color={LW.tail} sw={4.2} />
    <Streamer pts={[[100, 134], [104, 160], [94, 178], [100, 198]]} color="#ff9ad0" sw={4.2} />
    <Streamer pts={[[106, 132], [118, 152], [140, 162], [162, 162], [178, 174], [182, 192]]} color="#fff36b" sw={4.2} />
    {/* tail fan */}
    <Feather b={[96, 122]} t={[78, 160]} w={14} fill={LW.under} />
    <Feather b={[104, 122]} t={[122, 160]} w={14} fill={LW.under} />
    <Feather b={[100, 124]} t={[100, 168]} w={16} fill={LW.wing} />
    {[[40, 168], [94, 178], [162, 162], [78, 160], [122, 160], [100, 168]].map(([x, y], i) => (
      <Bulb key={i} x={x} y={y} i={i + 1} r={2.8} />
    ))}
    <GreatWing side="L" />
    <GreatWing side="R" />
    {/* body: a proud breast of light */}
    <Shape pts={[[100, 66], [116, 74], [124, 96], [118, 118], [106, 132], [94, 132], [82, 118], [76, 96], [84, 74]]} fill={LW.body} sw={4.4} sketch />
    <Chevrons />
    {/* crest: three swept plumes of light, each tipped with a bulb */}
    <Shape pts={[[92, 46], [74, 32], [66, 20], [80, 26], [98, 40]]} fill={LW.deep} sw={3} />
    <Shape pts={[[97, 42], [94, 26], [100, 16], [106, 26], [103, 42]]} fill={LW.deep} sw={3} />
    <Shape pts={[[108, 46], [126, 32], [134, 20], [120, 26], [102, 40]]} fill={LW.deep} sw={3} />
    <Bulb x={66} y={20} i={0} r={3} />
    <Bulb x={100} y={15} i={1} r={3.2} />
    <Bulb x={134} y={20} i={2} r={3} />
    {/* head */}
    <Blob cx={100} cy={58} rx={20} ry={18} fill={LW.body} sw={4.4} sketch />
    <LightEye x={88} y={55} flip />
    <LightEye x={112} y={55} />
    {/* hooked golden beak */}
    <Shape pts={[[93, 63], [107, 63], [104, 72], [100, 80], [97, 72]]} fill={LW.beak} sw={3.2} tension={0.6} />
    <Line pts={[[96, 68], [104, 68]]} sw={1.4} jitter={0} opacity={0.6} />
    {!bare && (
      <>
        <Sparkle x={170} y={150} s={0.5} fill="#fff" />
        <Sparkle x={30} y={140} s={0.45} fill="#fff" />
      </>
    )}
  </>
);

/** Feather chevrons down the breast. */
function Chevrons() {
  const pen = usePen();
  return (
    <>
      {[94, 106, 118].map((y) => (
        <path key={y} d={`M91,${y - 4} q9,8 18,0`} fill="none" stroke={pen.ink} strokeWidth={1.8} opacity={0.55} />
      ))}
    </>
  );
}

export const LG_LW_RECIPES: Record<string, Recipe> = { lumenwing };

// ───────────────────────────── 403 scene: over Blackpool prom at night

function WindStreak({ pts, opacity = 0.75 }: { pts: P[]; opacity?: number }) {
  const pen = usePen();
  return <Line pts={pts} sw={2} jitter={0.3} color={pen.redpen ? undefined : '#dff4ff'} opacity={opacity} />;
}

function Pier({ x0, x1, y }: { x0: number; x1: number; y: number }) {
  const legs: ReactNode[] = [];
  for (let x = x0 + 4; x < x1; x += 9) legs.push(<Line key={x} pts={[[x, y], [x, y + 12]]} sw={1.6} jitter={0} />);
  const lights: ReactNode[] = [];
  for (let x = x0 + 6, i = 0; x < x1; x += 8, i++) lights.push(<circle key={x} cx={x} cy={y - 1.5} r={1.4} fill={BULB[i % BULB.length]} />);
  return (
    <g>
      {legs}
      <Poly pts={[[x0, y - 1], [x1, y - 1], [x1, y + 2], [x0, y + 2]]} fill="#6b5a73" sw={1.8} />
      <Poly pts={[[x1 - 14, y - 1], [x1 - 12, y - 8], [x1 - 4, y - 8], [x1 - 2, y - 1]]} fill="#fff0c8" sw={1.6} />
      {lights}
    </g>
  );
}

const lumenwingScene: Scene = {
  w: 200,
  h: 282,
  title: 'Lumenwing over the Illuminations',
  draw: () => (
    <>
      <Sky w={200} h={282} top="#0f1340" bottom="#5a2a78" />
      {/* searchlights sweeping up from the prom */}
      <SearchBeam x={30} y={214} a={-62} />
      <SearchBeam x={176} y={214} a={-118} />
      {/* stars */}
      {[[18, 52], [182, 60], [150, 30], [40, 26], [190, 104], [10, 110], [60, 46]].map(([x, y], i) => (
        <Sparkle key={i} x={x} y={y} s={0.28} fill="#fffbe0" />
      ))}
      {/* the sea, whipped up by the wind */}
      <Water y={222} w={200} h={70} fill="#2a3f7a" amp={3.5} period={16} />
      {/* the far piers */}
      <Pier x0={4} x1={58} y={224} />
      <Pier x0={128} x1={196} y={226} />
      {/* the prom, the tower and the lights */}
      <Poly pts={[[-4, 210], [204, 214], [204, 222], [-4, 218]]} fill="#3b2f52" sw={2.4} />
      <LatticeTower x={160} base={213} top={128} w={30} lights />
      <Bulbs x0={-4} x1={150} y={182} sag={14} n={14} />
      <Bulbs x0={170} x1={206} y={190} sag={6} n={4} />
      {/* the wind */}
      <WindStreak pts={[[-4, 120], [30, 116], [60, 124], [80, 118]]} />
      <WindStreak pts={[[130, 70], [160, 64], [190, 70], [206, 64]]} />
      <WindStreak pts={[[-4, 170], [24, 164], [44, 170]]} opacity={0.6} />
      <WindStreak pts={[[150, 104], [176, 98], [206, 104]]} opacity={0.6} />
      <Mon id="lumenwing" x={7} y={46} s={0.93} />
      {/* spray off the waves */}
      <WindStreak pts={[[10, 236], [40, 230], [70, 236]]} opacity={0.5} />
    </>
  ),
};

function SearchBeam({ x, y, a }: { x: number; y: number; a: number }) {
  const pen = usePen();
  if (pen.redpen) return null;
  return (
    <g transform={`rotate(${a} ${x} ${y})`}>
      <path d={`M${x},${y} L${x + 260},${y - 22} L${x + 260},${y + 22} Z`} fill="#fff6c8" opacity={0.13} />
    </g>
  );
}

export const LG_LW_SCENES: Record<string, Scene> = { 'lumenwing-403': lumenwingScene };
