// Legend art: The Torn Page. Millstorm (402), the Manchester legendary: a storm titan of rain cloud
// and mill cogs, keeping the HEART of the original doodle beating in its chest.
import type { ReactNode } from 'react';
import type { Recipe } from './monsters';
import type { Scene } from './scenekit';
import { Bricks, Mon, Rain, Ripples, Sky, Tone, Windows } from './scenekit';
import { Blob, Bolt, Ink, Line, Poly, Sparkle, usePen } from './parts';

type P = [number, number];

const MS = { cloud: '#6c7698', cloud2: '#8892b2', cloud3: '#a9b1cc', dark: '#4b5372', brass: '#e0ac4c', copper: '#cf7d4e', iron: '#7d8496', zap: '#fff04d', glow: '#fff6b8', paper: '#fffdf4', rule: '#8fb2e8', margin: '#e65a63', pencil: '#5d5b6b' };

/** A soft glow (un-outlined), gone under the teacher's pen. */
function Glow({ x, y, r, fill, opacity = 0.35 }: { x: number; y: number; r: number; fill: string; opacity?: number }) {
  const pen = usePen();
  if (pen.redpen) return null;
  return <circle cx={x} cy={y} r={r} fill={fill} opacity={opacity} />;
}

/** A mill cog: toothed wheel with a hub and spokes. */
function Cog({ x, y, r, teeth = 10, fill = MS.brass, rot = 0, sw = 3.4 }: { x: number; y: number; r: number; teeth?: number; fill?: string; rot?: number; sw?: number }) {
  const pen = usePen();
  const pts: P[] = [];
  const ri = r * 0.8;
  for (let i = 0; i < teeth; i++) {
    const a0 = ((i / teeth) * 360 + rot) * (Math.PI / 180);
    const step = (Math.PI * 2) / teeth;
    const at = (a: number, rr: number): P => [x + Math.cos(a) * rr, y + Math.sin(a) * rr];
    pts.push(at(a0, ri), at(a0 + step * 0.12, r), at(a0 + step * 0.45, r), at(a0 + step * 0.57, ri));
  }
  const spokes: ReactNode[] = [];
  for (let i = 0; i < 4; i++) {
    const a = ((i * 90 + rot + 20) * Math.PI) / 180;
    spokes.push(<Line key={i} pts={[[x + Math.cos(a) * r * 0.22, y + Math.sin(a) * r * 0.22], [x + Math.cos(a) * r * 0.62, y + Math.sin(a) * r * 0.62]]} sw={sw * 0.8} jitter={0.3} />);
  }
  return (
    <g>
      <Poly pts={pts} fill={fill} sw={sw} />
      <circle cx={x} cy={y} r={r * 0.62} fill="none" stroke={pen.ink} strokeWidth={sw * 0.6} opacity={0.7} />
      {spokes}
      <Blob cx={x} cy={y} rx={r * 0.22} ry={r * 0.22} fill={MS.iron} sw={sw * 0.8} />
    </g>
  );
}

/** Electric crackle: a yellow zig-zag with an ink edge. */
function Crackle({ pts, sw = 3 }: { pts: P[]; sw?: number }) {
  return (
    <g>
      <Line pts={pts} sw={sw + 3} smoothIt={false} jitter={0.3} />
      <Line pts={pts} sw={sw} color={MS.zap} smoothIt={false} jitter={0} />
    </g>
  );
}

// The torn fragment (its own 0,0 is the centre). Ragged on the left, top and bottom: the bits that
// tore away from the HEAD (Cornwall) above-left and the WINGS (Fylde) to the right.
const TORN: P[] = [
  [-26, -24], [-18, -27], [-12, -23], [-4, -28], [4, -24], [10, -29], [17, -25], [25, -27],
  [27, -17], [24, -9], [28, -1], [25, 7], [28, 15], [25, 24],
  [17, 27], [10, 23], [2, 28], [-6, 24], [-13, 28], [-20, 24], [-27, 26],
  [-24, 16], [-28, 8], [-24, -1], [-28, -9], [-24, -16],
];

/** A ragged piece of lined exercise-book paper with the old pencil HEART on it. */
function HeartPage({ x, y, s = 1, rot = -6 }: { x: number; y: number; s?: number; rot?: number }) {
  const pen = usePen();
  const d = 'M' + TORN.map((p) => p.join(',')).join(' L') + 'Z';
  const id = `ms-torn-${Math.round(x)}-${Math.round(y)}`;
  const heart = 'M0,15 C-6,9 -19,2 -18,-7 C-17,-15 -6,-16 0,-7 C6,-16 17,-15 18,-7 C19,2 6,9 0,15Z';
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <Ink d={d} fill={MS.paper} sw={3} />
      <clipPath id={id}>
        <path d={d} />
      </clipPath>
      <g clipPath={`url(#${id})`}>
        {[-20, -12, -4, 4, 12, 20].map((yy) => (
          <line key={yy} x1={-30} y1={yy} x2={30} y2={yy} stroke={pen.redpen ? pen.ink : MS.rule} strokeWidth={1.1} opacity={pen.redpen ? 0.3 : 0.9} />
        ))}
        <line x1={-17} y1={-30} x2={-17} y2={30} stroke={pen.redpen ? pen.ink : MS.margin} strokeWidth={1.3} opacity={pen.redpen ? 0.4 : 0.9} />
        {/* the heart glows through the paper */}
        <Glow x={0} y={1} r={17} fill="#ffe36b" opacity={0.45} />
        {/* the big old pencil heart, gone over twice, with a scribble of shading */}
        <path d={heart} fill="none" stroke={pen.redpen ? pen.ink : MS.pencil} strokeWidth={2.2} strokeLinejoin="round" transform="translate(0 1)" />
        <path d={heart} fill="none" stroke={pen.redpen ? pen.ink : MS.pencil} strokeWidth={0.9} opacity={0.6} transform="translate(-1.4 0.2) rotate(2)" />
        {[[-12, -6, -4, 4], [-9, -9, 0, 3], [-6, 0, 0, 7]].map(([a, b, c, e], i) => (
          <line key={i} x1={a} y1={b} x2={c} y2={e} stroke={pen.redpen ? pen.ink : MS.pencil} strokeWidth={0.8} opacity={0.5} />
        ))}
        {/* a sliver of the doodle's outline running off where the head tore away, and off to the wings */}
        <path d="M-30,-26 Q-22,-18 -20,-10" fill="none" stroke={pen.redpen ? pen.ink : MS.pencil} strokeWidth={1.6} opacity={0.8} />
        <path d="M22,-8 Q27,-4 32,-6 M20,10 Q27,12 32,9" fill="none" stroke={pen.redpen ? pen.ink : MS.pencil} strokeWidth={1.6} opacity={0.8} />
        {/* beat lines */}
        <path d="M-22,-16 l-3,-3 M22,-16 l3,-3 M-21,14 l-3,2" stroke={pen.redpen ? pen.ink : MS.pencil} strokeWidth={1.1} opacity={0.7} />
      </g>
      <path d={d} fill="none" stroke={pen.ink} strokeWidth={0.9} opacity={0.5} transform="translate(-1.2 0.8)" />
    </g>
  );
}

// ───────────────────────────── 402 MILLSTORM

const millstorm: Recipe = ({ bare }) => (
  <>
    {/* rain pouring out of the bottom of the titan */}
    <Rain x0={40} x1={170} y0={160} y1={194} n={26} len={10} seed={4} />
    {!bare && <Bolt x={14} y={24} s={0.8} rot={-14} />}
    {!bare && <Bolt x={188} y={28} s={0.7} rot={16} />}
    {/* big back cloud mass: shoulders of thunderhead */}
    <Blob cx={100} cy={96} rx={70} ry={54} fill={MS.dark} sw={4.2} />
    {/* shoulder cogs grinding behind the cloud */}
    <Cog x={36} y={64} r={27} teeth={11} fill={MS.brass} rot={8} />
    <Cog x={166} y={62} r={25} teeth={10} fill={MS.copper} rot={-4} />
    {/* storm funnel tapering down into rain */}
    <Ink d="M52,128 Q60,160 80,170 Q88,184 100,176 Q112,186 122,170 Q142,160 148,128Z" fill={MS.cloud} sw={4.2} sketch />
    <Line pts={[[74, 150], [92, 160], [112, 156]]} sw={2.2} jitter={0.4} opacity={0.6} />
    {/* arms: billowing cloud with cog-knuckled fists */}
    <Blob cx={34} cy={104} rx={20} ry={28} fill={MS.cloud} rot={16} sketch />
    <Blob cx={166} cy={104} rx={20} ry={28} fill={MS.cloud} rot={-16} sketch />
    <Blob cx={24} cy={142} rx={17} ry={15} fill={MS.dark} sketch />
    <Blob cx={176} cy={142} rx={17} ry={15} fill={MS.dark} sketch />
    <Cog x={24} y={142} r={10} teeth={8} fill={MS.brass} rot={12} sw={2.6} />
    <Cog x={176} y={142} r={10} teeth={8} fill={MS.copper} rot={0} sw={2.6} />
    {/* lightning crackling from the fists */}
    <Crackle pts={[[16, 156], [8, 166], [16, 170], [4, 184], [12, 186], [2, 198]]} />
    <Crackle pts={[[184, 156], [194, 166], [186, 172], [198, 186]]} />
    {/* chest: the main cloud body */}
    <Blob cx={100} cy={104} rx={52} ry={40} fill={MS.cloud} sketch />
    <Blob cx={62} cy={92} rx={18} ry={14} fill={MS.cloud2} sw={3.2} />
    <Blob cx={138} cy={92} rx={18} ry={14} fill={MS.cloud2} sw={3.2} />
    <Line pts={[[54, 112], [60, 120], [70, 118]]} sw={2.2} jitter={0.4} opacity={0.6} />
    <Line pts={[[146, 112], [140, 120], [130, 118]]} sw={2.2} jitter={0.4} opacity={0.6} />
    {/* little gears turning under the heart */}
    <Cog x={66} y={128} r={11} teeth={8} fill={MS.copper} rot={10} sw={2.6} />
    <Cog x={136} y={128} r={11} teeth={8} fill={MS.brass} rot={0} sw={2.6} />
    {/* the HEART of the Torn Page, set in the chest like a glowing core */}
    <Glow x={100} y={108} r={38} fill="#ffe14d" opacity={0.35} />
    <Glow x={100} y={108} r={30} fill="#fff3a0" opacity={0.55} />
    {[-150, -110, -70, -30, 30, 150, 200, 340].map((a) => {
      const r = (a * Math.PI) / 180;
      return <Line key={a} pts={[[100 + Math.cos(r) * 33, 108 + Math.sin(r) * 31], [100 + Math.cos(r) * 41, 108 + Math.sin(r) * 38]]} sw={2.6} color={MS.zap} jitter={0} />;
    })}
    <HeartPage x={100} y={108} s={0.95} />
    <Crackle pts={[[70, 102], [62, 110], [68, 114], [56, 120]]} sw={2.2} />
    <Crackle pts={[[130, 102], [138, 110], [132, 114], [146, 122]]} sw={2.2} />
    {/* head: a thundercloud with two mill chimneys for horns, still smoking */}
    <Poly pts={[[72, 40], [66, 6], [78, 6], [84, 34]]} fill="#b0533e" sw={3.4} />
    <Poly pts={[[128, 40], [134, 6], [122, 6], [116, 34]]} fill="#b0533e" sw={3.4} />
    <Line pts={[[67, 14], [77, 14]]} sw={1.6} jitter={0} opacity={0.6} />
    <Line pts={[[68, 24], [80, 24]]} sw={1.6} jitter={0} opacity={0.6} />
    <Line pts={[[123, 14], [133, 14]]} sw={1.6} jitter={0} opacity={0.6} />
    <Line pts={[[121, 24], [132, 24]]} sw={1.6} jitter={0} opacity={0.6} />
    <Blob cx={100} cy={52} rx={36} ry={28} fill={MS.cloud2} sketch />
    <Blob cx={74} cy={40} rx={13} ry={11} fill={MS.cloud3} sw={3.2} />
    <Blob cx={126} cy={40} rx={13} ry={11} fill={MS.cloud3} sw={3.2} />
    <Blob cx={100} cy={32} rx={16} ry={12} fill={MS.cloud3} sw={3.2} />
    {/* blazing eyes and a heavy storm brow */}
    <Ink d="M76,54 Q86,47 95,56 Q86,62 76,54Z" fill={MS.glow} sw={3} />
    <Ink d="M124,54 Q114,47 105,56 Q114,62 124,54Z" fill={MS.glow} sw={3} />
    <circle cx={87} cy={55.5} r={2.6} fill="#1d1a2b" />
    <circle cx={113} cy={55.5} r={2.6} fill="#1d1a2b" />
    <Line pts={[[72, 46], [86, 46], [97, 52]]} sw={4.6} jitter={0.3} />
    <Line pts={[[128, 46], [114, 46], [103, 52]]} sw={4.6} jitter={0.3} />
    {/* a grim jagged mouth with lightning behind the teeth */}
    <Ink d="M82,68 Q100,64 118,68 Q114,80 100,80 Q86,80 82,68Z" fill={MS.dark} sw={3.2} />
    <Line pts={[[86, 70], [91, 75], [95, 69], [100, 76], [105, 69], [109, 75], [114, 70]]} sw={2.6} color={MS.zap} smoothIt={false} jitter={0} />
    {/* chimney smoke */}
    {!bare && <Blob cx={62} cy={4} rx={8} ry={4} fill="#c9c3dd" sw={2} />}
    {!bare && <Blob cx={140} cy={4} rx={8} ry={4} fill="#c9c3dd" sw={2} />}
    <Sparkle x={150} y={150} s={0.6} />
    <Sparkle x={48} y={36} s={0.5} />
  </>
);

// ───────────────────────────── 402 scene: the storm over the mills

/** A red-brick mill with lit windows. */
function Mill({ x, y, w, h, fill = '#a8523f', cols, rows }: { x: number; y: number; w: number; h: number; fill?: string; cols: number; rows: number }) {
  return (
    <g>
      <Ink d={`M${x},${y} L${x + w},${y} L${x + w},${y + h} L${x},${y + h}Z`} fill={fill} sw={3} />
      <Poly pts={[[x - 2, y], [x + w + 2, y], [x + w - 4, y - 9], [x + 4, y - 9]]} fill="#4a4d63" sw={2.6} />
      <Bricks x={x} y={y} w={w} h={h} row={7} opacity={0.28} />
      <Windows x={x + 5} y={y + 7} cols={cols} rows={rows} dx={(w - 10) / cols} dy={17} w={7} h={11} fill="#ffe08a" />
    </g>
  );
}

function Chimney({ x, base, top, w = 12, fill = '#9c4f3d' }: { x: number; base: number; top: number; w?: number; fill?: string }) {
  return (
    <g>
      <Ink d={`M${x - w / 2},${top} L${x + w / 2},${top} L${x + w / 2 + 3},${base} L${x - w / 2 - 3},${base}Z`} fill={fill} sw={2.8} />
      <Bricks x={x - w / 2} y={top} w={w} h={base - top} row={6} opacity={0.3} />
      <Ink d={`M${x - w / 2 - 2},${top} L${x + w / 2 + 2},${top} L${x + w / 2 + 2},${top - 6} L${x - w / 2 - 2},${top - 6}Z`} fill="#7c3b2e" sw={2.4} />
    </g>
  );
}

/** A big forked lightning strike. */
function Strike({ pts, w = 4 }: { pts: P[]; w?: number }) {
  return (
    <g>
      <Glow x={pts[pts.length - 1][0]} y={pts[pts.length - 1][1]} r={14} fill="#fff6b8" opacity={0.55} />
      <Line pts={pts} sw={w + 4} smoothIt={false} jitter={0} />
      <Line pts={pts} sw={w} color="#fff7a8" smoothIt={false} jitter={0} />
    </g>
  );
}

const millstormScene: Scene = {
  w: 200,
  h: 282,
  title: 'The Heart of the Storm',
  draw: () => (
    <>
      <Sky w={200} h={282} top="#14142e" bottom="#4b4f7a" />
      {/* the storm rolling in behind */}
      <Tone d="M-6,10 Q40,-4 80,14 Q120,0 160,16 Q190,6 206,18 L206,60 Q150,46 100,58 Q50,44 -6,60Z" fill="#2c2d52" opacity={0.9} />
      <Tone d="M-6,120 Q100,98 206,118 L206,190 L-6,190Z" fill="#6b5a8a" opacity={0.35} />
      {/* the titan looms */}
      <Mon id="millstorm" x={-10} y={30} s={1.1} />
      {/* lightning off the clouds onto the chimneys */}
      <Strike pts={[[24, 42], [12, 70], [24, 76], [8, 110], [20, 114], [14, 146]]} />
      <Strike pts={[[178, 44], [190, 74], [178, 80], [194, 116], [184, 120], [188, 150]]} />
      {/* far mills on the skyline */}
      <Ink d="M56,206 L144,206 L144,240 L56,240Z" fill="#7a4f5a" sw={2.6} />
      <Windows x={64} y={212} cols={6} rows={2} dx={12} dy={13} w={5} h={7} fill="#ffe08a" />
      {/* the mills and their chimneys */}
      <Chimney x={14} base={210} top={152} />
      <Chimney x={188} base={210} top={156} w={11} />
      <Mill x={-6} y={196} w={58} h={46} cols={3} rows={2} />
      <Mill x={148} y={198} w={60} h={44} fill="#b25a44" cols={3} rows={2} />
      {/* sparks where the bolts hit */}
      <Sparkle x={14} y={142} s={0.7} />
      <Sparkle x={188} y={146} s={0.6} />
      {/* canal and towpath, rain-slick */}
      <Ink d="M-6,240 L206,240 L206,252 L-6,252Z" fill="#6a6f88" sw={2.6} />
      <Tone d="M30,243 L52,243 L48,251 L34,251Z" fill="#ffe680" opacity={0.4} />
      <Tone d="M150,243 L172,243 L168,251 L154,251Z" fill="#ffe680" opacity={0.4} />
      <Ink d="M-6,252 Q100,248 206,252 L206,288 L-6,288Z" fill="#3c4a72" sw={2.8} />
      <Tone d="M70,256 L110,256 L104,286 L76,286Z" fill="#fff1a0" opacity={0.25} />
      <Ripples pts={[[20, 262], [60, 270], [120, 264], [160, 274], [90, 278]]} />
      <Rain x0={0} x1={200} y0={20} y1={276} n={60} len={10} seed={11} />
    </>
  ),
};

export const LG_MS_RECIPES: Record<string, Recipe> = { millstorm };
export const LG_MS_SCENES: Record<string, Scene> = { 'millstorm-402': millstormScene };
