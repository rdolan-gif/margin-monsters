// Element backdrops for Common and Uncommon cards (220×200 art window, no monster: the card's own
// monster drawing sits on top, centred, feet around y≈165).
import type { ReactNode } from 'react';
import { Bolt, Ink, Leaf, Line, Poly, Shape, Snowflake, Swirl, usePen } from './parts';
import type { P, Scene } from './scenekit';
import { Cloud, Rain, Sky, Tone } from './scenekit';

const W = 220;
const H = 200;

/** A soft, un-outlined glow behind the middle so the monster's ink reads clearly. */
function Glow({ cx = 110, cy = 100, rx = 92, ry = 82, color, opacity = 1, id }: { cx?: number; cy?: number; rx?: number; ry?: number; color: string; opacity?: number; id: string }) {
  const pen = usePen();
  if (pen.redpen) return null;
  return (
    <>
      <defs>
        <radialGradient id={id}>
          <stop offset="0" stopColor={color} stopOpacity={opacity} />
          <stop offset="0.6" stopColor={color} stopOpacity={opacity * 0.6} />
          <stop offset="1" stopColor={color} stopOpacity={0} />
        </radialGradient>
      </defs>
      <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill={`url(#${id})`} />
    </>
  );
}

/** A wavy ground band from y down, filled. */
function Hill({ pts, fill, sw = 3 }: { pts: P[]; fill: string; sw?: number }) {
  return <Shape pts={[[-8, H + 8], [-8, pts[0][1]], ...pts, [W + 8, pts[pts.length - 1][1]], [W + 8, H + 8]]} fill={fill} sw={sw} tension={0.6} />;
}

/** Blades of grass leaning with the wind. */
function Grass({ x, y, lean = 6, n = 3, s = 1, opacity }: { x: number; y: number; lean?: number; n?: number; s?: number; opacity?: number }) {
  const out: ReactNode[] = [];
  for (let i = 0; i < n; i++) {
    const dx = (i - (n - 1) / 2) * 4 * s;
    const h = (10 + (i % 2) * 5) * s;
    out.push(<Line key={i} pts={[[x + dx, y], [x + dx + lean * 0.4 * s, y - h * 0.6], [x + dx + lean * s, y - h]]} sw={2} jitter={0.2} opacity={opacity} />);
  }
  return <>{out}</>;
}

/** A tiny twinkle: a plus with a dot. */
function Twinkle({ x, y, s = 1, color = '#fff6c9' }: { x: number; y: number; s?: number; color?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <Line pts={[[-4, 0], [4, 0]]} sw={1.8} jitter={0} color={color} />
      <Line pts={[[0, -4], [0, 4]]} sw={1.8} jitter={0} color={color} />
    </g>
  );
}

// ───────────────────────────── zap: a stormy evening by the telegraph line

const zap: Scene = {
  w: W,
  h: H,
  title: 'Static in the Air',
  draw: () => (
    <>
      <Sky w={W} h={H} top="#7d73a3" bottom="#e2dcef" />
      <Glow color="#f6f2ff" opacity={0.75} cy={104} id="zap-glow" />
      {/* heavy clouds along the top */}
      <Tone d="M-6,-6 L226,-6 L226,14 Q110,22 -6,14Z" fill="#5e5783" />
      <Cloud x={72} y={12} s={0.8} fill="#8a83ad" />
      <Cloud x={150} y={14} s={0.85} fill="#8a83ad" />
      <Cloud x={12} y={18} s={0.95} fill="#6c6590" />
      <Cloud x={208} y={16} s={1} fill="#6c6590" />
      {/* forks of lightning down the edges */}
      <Line pts={[[18, 28], [10, 40], [20, 40], [8, 62], [16, 66], [6, 86]]} sw={3} color="#fff36b" smoothIt={false} jitter={0} />
      <Line pts={[[200, 28], [210, 40], [198, 42], [212, 66]]} sw={3} color="#fff36b" smoothIt={false} jitter={0} />
      <Bolt x={196} y={92} s={0.55} rot={14} />
      {/* telegraph poles and their wires, up high */}
      <Line pts={[[14, 168], [12, 56]]} sw={4} jitter={0.4} />
      <Line pts={[[2, 62], [26, 60]]} sw={3} jitter={0} />
      <Line pts={[[206, 170], [208, 64]]} sw={4} jitter={0.4} />
      <Line pts={[[194, 70], [220, 68]]} sw={3} jitter={0} />
      <Line pts={[[4, 61], [60, 74], [110, 78], [160, 76], [198, 69]]} sw={1.4} jitter={0} opacity={0.45} />
      <Line pts={[[24, 60], [70, 70], [120, 72], [168, 70], [216, 67]]} sw={1.4} jitter={0} opacity={0.45} />
      {/* rain at the sides only */}
      <Rain x0={0} x1={34} y0={30} y1={160} n={9} seed={3} />
      <Rain x0={186} x1={220} y0={30} y1={160} n={9} seed={7} />
      {/* wet field and puddles */}
      <Hill pts={[[0, 166], [60, 163], [120, 165], [180, 162], [220, 165]]} fill="#7e8f86" />
      <Tone d="M-6,178 Q110,170 226,180 L226,206 L-6,206Z" fill="#6c7d75" opacity={0.6} />
      <Ink d="M30,182 Q52,176 74,182 Q52,188 30,182Z" fill="#c8c2e2" sw={2} />
      <Ink d="M146,186 Q172,179 198,186 Q172,193 146,186Z" fill="#c8c2e2" sw={2} />
      <Line pts={[[38, 182], [46, 181]]} sw={1.6} color="#fff36b" jitter={0} />
      <Line pts={[[160, 186], [170, 185]]} sw={1.6} color="#fffaf0" jitter={0} />
    </>
  ),
};

// ───────────────────────────── gust: a breezy hilltop with a kite

const gust: Scene = {
  w: W,
  h: H,
  title: 'Blustery Hilltop',
  draw: () => (
    <>
      <Sky w={W} h={H} top="#8fd0f5" bottom="#f1faff" />
      <Glow color="#ffffff" opacity={0.55} cy={100} id="gust-glow" />
      <Cloud x={28} y={22} s={0.7} />
      <Cloud x={176} y={14} s={0.55} />
      {/* wind lines curling across the top and sides */}
      <Swirl x={74} y={18} s={0.5} rot={0} />
      <Line pts={[[92, 16], [130, 14], [150, 18]]} sw={2} jitter={0} opacity={0.5} />
      <Swirl x={18} y={96} s={0.45} rot={10} />
      <Line pts={[[2, 60], [22, 56], [36, 60]]} sw={2} jitter={0} opacity={0.5} />
      <Line pts={[[184, 112], [204, 108], [222, 112]]} sw={2} jitter={0} opacity={0.5} />
      <Line pts={[[190, 130], [212, 127]]} sw={2} jitter={0} opacity={0.5} />
      {/* a kite tugging on its string, top right */}
      <Poly pts={[[196, 32], [212, 46], [198, 64], [184, 46]]} fill="#ff8fb1" sw={2.6} />
      <Line pts={[[196, 34], [198, 62]]} sw={1.4} jitter={0} />
      <Line pts={[[186, 46], [210, 46]]} sw={1.4} jitter={0} />
      <Line pts={[[198, 64], [192, 74], [200, 84], [194, 94]]} sw={1.6} jitter={0} />
      {[[193, 74], [199, 84], [195, 93]].map(([x, y], i) => (
        <Poly key={i} pts={[[x - 3, y - 2], [x + 3, y + 2], [x - 3, y + 2], [x + 3, y - 2]]} fill={['#fff36b', '#7fd6ff', '#ff8fb1'][i]} sw={1.4} />
      ))}
      <Line pts={[[198, 64], [212, 100], [216, 150]]} sw={1} jitter={0} opacity={0.45} />
      {/* windsock on the left edge */}
      <Line pts={[[10, 172], [10, 112]]} sw={3.4} jitter={0.3} />
      <Ink d="M11,114 L36,118 L36,128 L11,132Z" fill="#ff9a5a" sw={2.4} />
      <Ink d="M19,115 L19,131 M27,117 L27,129" fill="none" sw={1.6} offset={false} />
      {/* leaves blowing past */}
      <Leaf x={46} y={40} s={0.5} rot={30} />
      <Leaf x={162} y={44} s={0.45} rot={-20} fill="#ffd36b" />
      <Leaf x={204} y={150} s={0.45} rot={60} />
      <Leaf x={22} y={150} s={0.4} rot={10} fill="#ffb36b" />
      {/* the hilltop */}
      <Hill pts={[[0, 172], [50, 164], [110, 160], [170, 163], [220, 170]]} fill="#a8dc86" />
      <Tone d="M-6,184 Q110,174 226,186 L226,206 L-6,206Z" fill="#8fcb70" opacity={0.6} />
      <Grass x={28} y={170} lean={9} n={4} />
      <Grass x={190} y={170} lean={9} n={4} />
      <Grass x={80} y={190} lean={8} n={3} opacity={0.6} />
      <Grass x={150} y={192} lean={8} n={3} opacity={0.6} />
    </>
  ),
};

// ───────────────────────────── frost: a frozen pond in the snow

function Pine({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <Line pts={[[0, 0], [0, 10]]} sw={4} jitter={0} />
      <Poly pts={[[-16, 2], [16, 2], [0, -26]]} fill="#7fb9a6" sw={2.8} />
      <Poly pts={[[-12, -16], [12, -16], [0, -40]]} fill="#7fb9a6" sw={2.8} />
      <Ink d="M-12,-17 Q0,-12 12,-17 L0,-40Z" fill="#ffffff" sw={0} offset={false} opacity={0.75} />
      <Ink d="M-15,1 Q0,6 15,1 L8,-10 Q0,-6 -8,-10Z" fill="#ffffff" sw={0} offset={false} opacity={0.75} />
    </g>
  );
}

const frost: Scene = {
  w: W,
  h: H,
  title: 'Frozen Pond',
  draw: () => (
    <>
      <Sky w={W} h={H} top="#b9e0fb" bottom="#f5fbff" />
      <Glow color="#ffffff" opacity={0.6} cy={100} id="frost-glow" />
      {/* a snowy bough across the top, with icicles */}
      <Ink d="M-8,-8 L228,-8 L228,8 Q190,14 150,9 Q110,4 70,10 Q30,15 -8,8Z" fill="#fbfdff" sw={3} />
      {[[14, 11, 14], [30, 12, 9], [52, 11, 16], [86, 8, 10], [132, 7, 12], [168, 10, 15], [190, 11, 9], [208, 10, 13]].map(([x, y, l], i) => (
        <Poly key={i} pts={[[x - 3, y], [x + 3, y], [x + 0.5, y + l]]} fill="#d3f1ff" sw={2.2} />
      ))}
      {/* snowflakes round the edges */}
      <Snowflake x={18} y={44} s={0.6} />
      <Snowflake x={204} y={52} s={0.7} />
      <Snowflake x={14} y={100} s={0.45} />
      <Snowflake x={208} y={108} s={0.5} />
      <Snowflake x={110} y={26} s={0.4} />
      {[[40, 30], [66, 40], [160, 32], [186, 80], [34, 72], [196, 136], [24, 128]].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={1.8} fill="#ffffff" stroke="#1d1a2b" strokeWidth={1} opacity={0.8} />
      ))}
      {/* snowy pines at the edges */}
      <Pine x={8} y={160} s={1.1} />
      <Pine x={212} y={162} s={1.2} />
      {/* snowdrifts and the frozen pond */}
      <Hill pts={[[0, 164], [40, 160], [100, 166], [160, 162], [220, 160]]} fill="#fbfdff" />
      <Ink d="M38,180 Q110,164 182,180 Q110,196 38,180Z" fill="#bfe6f7" sw={2.6} />
      <Line pts={[[70, 178], [86, 182], [96, 178]]} sw={1.4} jitter={0} opacity={0.5} />
      <Line pts={[[130, 182], [146, 177], [156, 181]]} sw={1.4} jitter={0} opacity={0.5} />
      <Line pts={[[100, 172], [118, 170]]} sw={2} color="#ffffff" jitter={0} />
      <Tone d="M-6,192 Q40,186 60,194 L-6,206Z" fill="#dcecf8" />
      <Tone d="M226,190 Q180,186 164,196 L226,206Z" fill="#dcecf8" />
    </>
  ),
};

// ───────────────────────────── spook: a moonlit churchyard, more cosy than creepy

function Grave({ x, y, w = 16, h = 22, rot = 0, fill = '#9a93b8' }: { x: number; y: number; w?: number; h?: number; rot?: number; fill?: string }) {
  return (
    <g transform={`rotate(${rot} ${x} ${y})`}>
      <Ink d={`M${x - w / 2},${y} L${x - w / 2},${y - h + w / 2} Q${x - w / 2},${y - h} ${x},${y - h} Q${x + w / 2},${y - h} ${x + w / 2},${y - h + w / 2} L${x + w / 2},${y}Z`} fill={fill} sw={2.6} />
      <Line pts={[[x - w * 0.25, y - h * 0.55], [x + w * 0.25, y - h * 0.55]]} sw={1.4} jitter={0} opacity={0.6} />
    </g>
  );
}

const spook: Scene = {
  w: W,
  h: H,
  title: 'Moonlit Mist',
  draw: () => (
    <>
      <Sky w={W} h={H} top="#4a3f7a" bottom="#8b7fb8" />
      {/* moonlight pooled behind the middle */}
      <Glow color="#efe8ff" opacity={0.95} rx={100} ry={92} cy={104} id="spook-glow" />
      {/* the moon and stars */}
      <circle cx={188} cy={30} r={24} fill="#fff7cc" opacity={0.25} />
      <Ink d="M188,14 A16,16 0 1,0 188,46 A16,16 0 1,0 188,14Z" fill="#fff4b8" sw={3} />
      <circle cx={182} cy={26} r={3} fill="#e8d98a" />
      <circle cx={192} cy={36} r={2} fill="#e8d98a" />
      <Twinkle x={20} y={16} />
      <Twinkle x={60} y={10} s={0.8} />
      <Twinkle x={140} y={14} s={0.7} />
      <Twinkle x={12} y={58} s={0.7} />
      <Twinkle x={208} y={76} s={0.8} />
      {/* a crooked bare branch reaching in from the top left */}
      <Line pts={[[-6, 36], [18, 32], [36, 26], [52, 30]]} sw={4} jitter={0.6} />
      <Line pts={[[18, 32], [24, 20], [22, 10]]} sw={2.4} jitter={0.4} />
      <Line pts={[[36, 26], [44, 16]]} sw={2.2} jitter={0.4} />
      <Line pts={[[44, 29], [52, 40]]} sw={2} jitter={0.4} />
      {/* crooked fence on the right, graves on the left */}
      {[176, 190, 204, 218].map((x, i) => (
        <Poly key={x} pts={[[x - 3, 170], [x + 3, 170], [x + 3 + (i % 2 ? 2 : -2), 130 + (i % 2) * 6], [x + (i % 2 ? 2 : -2), 124 + (i % 2) * 6], [x - 3 + (i % 2 ? 2 : -2), 130 + (i % 2) * 6]]} fill="#6f6597" sw={2.4} />
      ))}
      <Line pts={[[170, 142], [222, 146]]} sw={3} jitter={0.6} />
      <Line pts={[[170, 158], [222, 156]]} sw={3} jitter={0.6} />
      <Grave x={14} y={170} w={18} h={30} rot={-8} />
      <Grave x={34} y={172} w={13} h={18} rot={6} fill="#867ea8" />
      {/* the hill and the mist */}
      <Hill pts={[[0, 168], [60, 164], [120, 167], [180, 163], [220, 168]]} fill="#5e5490" />
      <Tone d="M-6,170 Q20,160 50,168 Q80,160 110,170 Q140,160 170,168 Q200,160 226,170 L226,186 Q110,178 -6,186Z" fill="#e6defa" opacity={0.45} />
      <Tone d="M-6,186 Q30,178 70,186 Q110,178 150,186 Q190,178 226,186 L226,206 L-6,206Z" fill="#d8cff2" opacity={0.35} />
      <Line pts={[[54, 182], [74, 178], [94, 182]]} sw={1.6} color="#f3eefe" jitter={0} opacity={0.8} />
      <Line pts={[[130, 190], [152, 186], [172, 190]]} sw={1.6} color="#f3eefe" jitter={0} opacity={0.8} />
    </>
  ),
};

export const BACKDROPS_2: Record<string, Scene> = { zap, gust, frost, spook };
