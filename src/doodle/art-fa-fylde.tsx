// Extra Full Art scenes for fylde (200×282, full bleed).
import type { Scene } from './scenekit';
import { Blob, Ink, Line, Poly, Sparkle, blob, usePen } from './parts';
import { Bulbs, Cloud, FarGull, LatticeTower, Mon, Ripples, Sky, Tone, Water } from './scenekit';

/** A soft, un-outlined glow (goes through the pen, so the red pen pales it). */
function Glow({ cx, cy, r, fill, opacity = 0.35 }: { cx: number; cy: number; r: number; fill: string; opacity?: number }) {
  const pen = usePen();
  return <circle cx={cx} cy={cy} r={r} fill={pen.fill(fill)} opacity={pen.redpen ? 0 : opacity} />;
}

/** A little name tag on a bridle. */
function Tag({ x, y, name, s = 1 }: { x: number; y: number; name: string; s?: number }) {
  const pen = usePen();
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <Poly pts={[[-9, -4], [9, -4], [9, 5], [-9, 5]]} fill="#fff35c" sw={1.8} />
      <text x={0} y={3} fontSize={7} fontFamily="Patrick Hand, cursive" textAnchor="middle" fill={pen.ink}>
        {name}
      </text>
    </g>
  );
}

/** A sandcastle with a paper flag. */
function Sandcastle({ x, y, s = 1, flag = '#ff5a5a' }: { x: number; y: number; s?: number; flag?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <Ink d="M-18,0 L-14,-22 L14,-22 L18,0Z" fill="#f2cf7a" sw={2.6} />
      <Poly pts={[[-14, -22], [-14, -28], [-9, -28], [-9, -24], [-3, -24], [-3, -28], [3, -28], [3, -24], [9, -24], [9, -28], [14, -28], [14, -22]]} fill="#f2cf7a" sw={2.2} />
      <Ink d="M-4,0 L-4,-8 Q0,-13 4,-8 L4,0Z" fill="#c9a35a" sw={2} offset={false} />
      <Line pts={[[0, -28], [0, -42]]} sw={1.6} jitter={0} />
      <Poly pts={[[0, -42], [10, -39], [0, -36]]} fill={flag} sw={1.6} />
    </g>
  );
}

// ───────────────────────────── 131 Hee-Haw Haw · Full Art · "Seaside Rock Star"

const donkeyFull: Scene = {
  w: 200,
  h: 282,
  title: 'Seaside Rock Star',
  draw: () => (
    <>
      <Sky w={200} h={282} top="#5b4f9e" bottom="#ffb37a" />
      {/* the sun going down into the Irish Sea */}
      <Glow cx={70} cy={118} r={34} fill="#ffd27a" opacity={0.45} />
      <Blob cx={70} cy={116} rx={20} ry={20} fill="#ffcf5c" sw={3} />
      <Cloud x={28} y={70} s={0.45} fill="#ffd9e8" />
      <Cloud x={118} y={92} s={0.38} fill="#ffe4c4" />
      <FarGull x={104} y={62} s={0.5} />
      <FarGull x={122} y={72} s={0.38} />
      <Water y={114} w={200} h={150} fill="#7b77c9" amp={1.6} period={18} />
      <Tone d="M52,122 L88,122 L82,128 L58,128Z" fill="#ffd27a" opacity={0.7} />
      <Tone d="M58,132 L82,132 L78,136 L62,136Z" fill="#ffd27a" opacity={0.6} />
      {/* the tower, lit up for the evening */}
      <LatticeTower x={164} base={140} top={42} w={42} fill="#d04b3a" lights />
      {/* the illuminations along the prom */}
      <Bulbs x0={-6} x1={146} y={40} sag={22} n={11} />
      <Bulbs x0={184} x1={210} y={60} sag={6} n={3} />
      {/* the sand */}
      <Ink d="M-6,138 Q60,132 120,138 Q170,142 206,136 L206,288 L-6,288Z" fill="#f3d99a" sw={3} />
      <Tone d="M-6,150 Q80,146 206,152 L206,158 Q80,152 -6,156Z" fill="#e3c37e" opacity={0.6} />
      {/* the donkey line-up, each with its name on */}
      {[
        [96, 104, 'ED'],
        [124, 106, 'DOT'],
        [152, 108, 'MO'],
        [178, 110, 'SUE'],
      ].map(([x, y, n], i) => (
        <g key={i}>
          <Mon id="donkey" x={x as number} y={y as number} s={0.2} />
          <Tag x={(x as number) + 12} y={(y as number) + 25} name={n as string} s={0.55} />
        </g>
      ))}
      {/* sandcastles and a lost bucket */}
      <Sandcastle x={150} y={160} s={0.45} flag="#5ae0ff" />
      {/* a spare stick of rock, planted like a flag */}
      <g transform="rotate(8 188 200)">
        <Ink d="M182,160 Q188,154 194,160 L194,206 L182,206Z" fill="#ff9cc9" sw={2.6} />
        {[168, 180, 192].map((y) => (
          <Line key={y} pts={[[182, y + 4], [194, y]]} sw={2} jitter={0} color="#d7263d" />
        ))}
        <Blob cx={188} cy={159} rx={6} ry={2.6} fill="#fffaf0" sw={1.8} />
      </g>
      <Sandcastle x={168} y={222} s={0.72} />
      <Ink d="M8,170 L24,170 L22,184 L10,184Z" fill="#5ae0ff" sw={2.2} />
      <Line pts={[[8, 170], [16, 162], [24, 170]]} sw={1.6} jitter={0} />
      {/* the star himself */}
      <Mon id="donkey" x={-6} y={84} s={0.94} />
      {/* his bridle and name tag */}
      <Line pts={[[32, 176], [46, 180], [62, 179], [74, 174]]} sw={2.2} jitter={0} color="#3fae6a" />
      <Line pts={[[74, 174], [84, 192]]} sw={1.6} jitter={0} />
      <Tag x={86} y={198} name="ROCKY" s={1.05} />
      <Sparkle x={112} y={86} s={0.32} fill="#fff6a8" />
      <Sparkle x={20} y={100} s={0.28} fill="#fff6a8" />
    </>
  ),
};

// ───────────────────────────── 132 Moon Jellyfish · Full Art · "Miles From Shore"

const jellyFull: Scene = {
  w: 200,
  h: 282,
  title: 'Miles From Shore',
  draw: () => (
    <>
      <Sky w={200} h={282} top="#141a3d" bottom="#3c4a86" />
      {[[16, 52], [44, 34], [150, 44], [186, 84], [24, 96], [138, 104], [182, 128]].map(([x, y], i) => (
        <Sparkle key={i} x={x} y={y} s={0.26 + (i % 3) * 0.06} fill="#fff6a8" />
      ))}
      {/* the enormous full moon */}
      <Glow cx={92} cy={80} r={54} fill="#fff6c8" opacity={0.16} />
      <Glow cx={92} cy={80} r={44} fill="#fff6c8" opacity={0.2} />
      <Ink d={blob(92, 80, 36, 36, { wob: 0.02 })} fill="#fff6c8" sw={3.2} />
      <Blob cx={80} cy={70} rx={7} ry={6} fill="#ece2a8" sw={1.8} />
      <Blob cx={104} cy={92} rx={9} ry={7} fill="#ece2a8" sw={1.8} />
      <Blob cx={102} cy={66} rx={4} ry={4} fill="#ece2a8" sw={1.6} />
      <Blob cx={76} cy={96} rx={4} ry={3} fill="#ece2a8" sw={1.6} />
      {/* the tide, WAY out */}
      <Ink d="M-6,126 Q100,122 206,126 L206,131 Q100,127 -6,131Z" fill="#5e7ec8" sw={2} />
      <Tone d="M84,127 L100,127 L98,129 L86,129Z" fill="#fff6c8" opacity={0.8} />
      {/* miles of flat wet sand */}
      <Ink d="M-6,130 Q100,126 206,130 L206,288 L-6,288Z" fill="#8a87a8" sw={3} />
      <Tone d="M78,132 L106,132 L130,288 L52,288Z" fill="#fff6c8" opacity={0.12} />
      {[[30, 140, 40], [120, 146, 34], [10, 160, 30], [150, 168, 44], [60, 150, 26]].map(([x, y, w], i) => (
        <Line key={i} pts={[[x, y], [x + w / 2, y - 1.5], [x + w, y]]} sw={1.4} jitter={0} opacity={0.4} />
      ))}
      {/* the lighthouse, still on duty */}
      <Tone d="M30,54 L206,22 L206,48Z" fill="#fff6a8" opacity={0.14} />
      <Ink d="M16,148 L20,64 L36,64 L40,148Z" fill="#fffaf0" sw={3} />
      <Ink d="M18,108 L38,108 L38.8,122 L17.2,122Z" fill="#ff6b6b" sw={2} offset={false} />
      <Ink d="M19,80 L37,80 L37.6,92 L18.4,92Z" fill="#ff6b6b" sw={2} offset={false} />
      <Poly pts={[[14, 64], [42, 64], [42, 60], [14, 60]]} fill="#5e6b8a" sw={2.2} />
      <Poly pts={[[19, 60], [37, 60], [37, 48], [19, 48]]} fill="#fff36b" sw={2.2} />
      <Poly pts={[[16, 48], [40, 48], [28, 36]]} fill="#5e6b8a" sw={2.2} />
      <Ink d="M8,148 L48,148 L48,154 L8,154Z" fill="#b8b2c9" sw={2.4} />
      {/* the TIDE BACK SOON sign */}
      <Line pts={[[176, 196], [178, 156]]} sw={3} jitter={0.3} />
      <g transform="rotate(5 176 158)">
        <Poly pts={[[152, 146], [200, 146], [200, 166], [152, 166]]} fill="#fffaf0" sw={2.4} />
        <text x={176} y={155} fontSize={7} fontFamily="Patrick Hand, cursive" textAnchor="middle" fill="#d7263d">
          TIDE BACK
        </text>
        <text x={176} y={163} fontSize={7} fontFamily="Patrick Hand, cursive" textAnchor="middle" fill="#d7263d">
          SOON
        </text>
      </g>
      {/* an abandoned deckchair */}
      <g transform="translate(24 204)">
        <Line pts={[[-14, 0], [6, -30]]} sw={2.6} jitter={0} />
        <Line pts={[[12, 0], [-4, -20]]} sw={2.6} jitter={0} />
        <Line pts={[[-10, -12], [18, -12]]} sw={2.6} jitter={0} />
        <Ink d="M4,-30 L-10,-12 Q2,-8 14,-12 L16,-28Z" fill="#5ae0ff" sw={2} offset={false} />
        <Line pts={[[-4, -26], [10, -27]]} sw={1.6} jitter={0} color="#fffaf0" />
        <Line pts={[[-7, -19], [13, -20]]} sw={1.6} jitter={0} color="#fffaf0" />
      </g>
      {/* the puddle with the moon in it */}
      <Ink d={blob(164, 214, 32, 8, { wob: 0.05 })} fill="#4b5a96" sw={2.6} />
      <Blob cx={160} cy={214} rx={8} ry={3.6} fill="#fff6c8" sw={1.6} />
      <Ripples pts={[[136, 216], [176, 211]]} />
      {/* the jelly, glowing and patient */}
      <Glow cx={106} cy={150} r={56} fill="#c7b3ff" opacity={0.16} />
      <Glow cx={106} cy={150} r={40} fill="#e3e0ff" opacity={0.18} />
      <Mon id="jelly" x={24} y={88} s={0.82} />
    </>
  ),
};

export const FA_FYLDE_SCENES: Record<string, Scene> = {
  'donkey-131': donkeyFull,
  'jelly-132': jellyFull,
};
