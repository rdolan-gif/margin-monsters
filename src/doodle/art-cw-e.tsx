// Set 2 Cornwall evolution art: Clawlossus (crab3 + scene), Gannet Rocket, Otterly Massive,
// Granite Grip, Mine Boss and Mack Attack.
import type { ReactNode } from 'react';
import type { Recipe } from './monsters';
import type { Scene } from './scenekit';
import { Blob, Blush, Bolt, Drop, Eye, Flame, Ground, Icicle, Ink, Line, Mouth, Pebble, Poly, Scribble, Shape, Snowflake, Sparkle, Stub, Ticks, blob, usePen } from './parts';
import { Boat, Cloud, FarGull, Mon, Ripples, Sky, Tone, Water } from './scenekit';

type P = [number, number];

/** A plain un-outlined tone patch (through the pen, so the red pen pales it). */
function Patch({ d, fill, opacity }: { d: string; fill: string; opacity?: number }) {
  const pen = usePen();
  return <path d={d} fill={pen.fill(fill)} opacity={opacity} />;
}

/** A smug/stoic half-lid dropped over an eye. */
function Lid({ x, y, r, fill, tilt = 0, low = 1.7 }: { x: number; y: number; r: number; fill: string; tilt?: number; low?: number }) {
  const d = `M${x - r - 1.5},${y + 1 + tilt} Q${x},${y - r * low} ${x + r + 1.5},${y + 1 - tilt} Q${x},${y + 3} ${x - r - 1.5},${y + 1 + tilt}Z`;
  return <Ink d={d} fill={fill} sw={3} offset={false} />;
}

/** A little electric crackle: a short yellow zig-zag with an ink edge. */
function Crackle({ pts, sw = 3 }: { pts: P[]; sw?: number }) {
  return (
    <g>
      <Line pts={pts} sw={sw + 3} smoothIt={false} jitter={0.3} />
      <Line pts={pts} sw={sw} color="#fff04d" smoothIt={false} jitter={0} />
    </g>
  );
}

/** A tiny mackerel (stripy back, silver belly). */
function Tiddler({ x, y, s = 1, rot = 0, icy }: { x: number; y: number; s?: number; rot?: number; icy?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <Poly pts={[[-14, 0], [-23, -7], [-21, 0], [-23, 7]]} fill={icy ? '#bfeaf5' : '#7cc0b4'} sw={2.4} />
      {icy && <Poly pts={[[-4, -6], [0, -13], [4, -6]]} fill="#d3f1ff" sw={2} />}
      <Ink d="M-15,0 Q0,-10 15,0 Q0,9 -15,0Z" fill="#dfe9f0" sw={2.6} />
      <Ink d="M-14,-1 Q0,-10 14,-1 Q0,-4 -14,-1Z" fill="#5fae9e" sw={0} offset={false} />
      <Line pts={[[-8, -4], [-6, -1], [-3, -5], [0, -1], [3, -5]]} sw={1.4} jitter={0} />
      <circle cx={9} cy={-1} r={1.8} fill="#1d1a2b" />
      {icy && <Line pts={[[6, -5], [12, -3]]} sw={1.6} jitter={0} />}
    </g>
  );
}

/** A pasty (golden, crimped). */
function Pasty({ x, y, s = 1, rot = 0 }: { x: number; y: number; s?: number; rot?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <Ink d="M-22,6 Q-20,-16 0,-18 Q20,-16 22,6 Q0,12 -22,6Z" fill="#f2c46d" sw={3.2} />
      <Line pts={[[-18, -6], [-12, -13], [-4, -16], [4, -16], [12, -13], [18, -6]]} sw={2} jitter={0.4} />
      <Scribble x={-10} y={-2} w={14} h={4} n={4} color="#c98b2e" opacity={0.6} rot={0} />
    </g>
  );
}

/** A barnacle: a little volcano of shell. */
function Barnacle({ x, y, r = 5 }: { x: number; y: number; r?: number }) {
  const pen = usePen();
  return (
    <g>
      <Blob cx={x} cy={y} rx={r} ry={r * 0.8} fill="#efe7d8" sw={2.4} wob={0.12} n={6} />
      <ellipse cx={x} cy={y - r * 0.1} rx={r * 0.35} ry={r * 0.25} fill={pen.ink} />
    </g>
  );
}

/** A big pincer pointing up (fingers open round whatever it is crushing). Local coords: palm at 0,0. */
function Pincer({ x, y, s = 1, rot = 0, flip, fill, crack, fleck, children }: { x: number; y: number; s?: number; rot?: number; flip?: boolean; fill: string; crack?: string; fleck?: string; children?: ReactNode }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${flip ? -s : s} ${s})`}>
      <Shape pts={[[-26, 30], [-34, 8], [-30, -16], [-36, -42], [-26, -58], [-14, -40], [-12, -20], [-4, -14], [6, -20], [10, -44], [22, -56], [30, -36], [32, -8], [24, 26], [0, 36]]} fill={fill} sketch tension={0.7} />
      <Line pts={[[-14, -16], [-4, -10], [8, -16]]} sw={3} />
      {crack && <Line pts={[[-24, 0], [-16, 10], [-20, 20]]} sw={2.4} color={crack} jitter={0.3} />}
      {crack && <Line pts={[[14, -2], [20, 10], [12, 20]]} sw={2.4} color={crack} jitter={0.3} />}
      {fleck &&
        [[-20, -30], [18, -36], [-6, 8], [10, 24], [-18, 18], [22, -12]].map(([dx, dy], i) => (
          <circle key={i} cx={dx} cy={dy} r={2.2} fill={fleck} opacity={0.7} />
        ))}
      {children}
    </g>
  );
}

// ───────────────────────────── 207 CLAWLOSSUS · rock

const CR = { shell: '#f6a183', plate: '#e07f62', leg: '#f08a6c', tip: '#7a3b2c', rock: '#c8bfa8', granite: '#b7ae9c', grass: '#7fbf6a', grass2: '#5fa05a', castle: '#d9d2c2', roof: '#8f8a7a' };

/** A colossal jointed leg: armoured, knobbly, with a dark tip. */
function BigLeg({ pts, w = 15 }: { pts: P[]; w?: number }) {
  const n = pts.length;
  const tip = pts[n - 1];
  const prev = pts[n - 2];
  const tx = prev[0] + (tip[0] - prev[0]) * 0.72;
  const ty = prev[1] + (tip[1] - prev[1]) * 0.72;
  return (
    <g>
      <Line pts={pts} sw={w} smoothIt={false} jitter={0.6} />
      <Line pts={pts} sw={w - 6} color={CR.leg} smoothIt={false} jitter={0} />
      <Line pts={[[tx, ty], tip]} sw={w - 8} color={CR.tip} jitter={0} />
      {pts.slice(1, -1).map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={w * 0.42} fill={CR.plate} stroke="#1d1a2b" strokeWidth={2.8} />
      ))}
    </g>
  );
}

/** St Michael's Mount, worn as a hat: granite island, trees and the castle on top. */
function MountHat() {
  return (
    <g>
      {/* the granite island, brim and all */}
      <Shape pts={[[34, 70], [48, 58], [62, 50], [72, 38], [86, 30], [100, 26], [116, 30], [130, 40], [142, 52], [158, 60], [168, 70], [140, 76], [100, 78], [60, 76]]} fill={CR.granite} sketch tension={0.7} />
      {/* green slopes and woodland */}
      <Ink d="M38,68 Q52,58 66,54 Q78,50 84,42 Q80,58 70,64 Q56,70 38,68Z" fill={CR.grass} sw={2.6} offset={false} />
      <Ink d="M164,68 Q150,60 138,56 Q128,52 124,44 Q126,58 136,64 Q150,70 164,68Z" fill={CR.grass} sw={2.6} offset={false} />
      {[[54, 58, 6], [64, 54, 7], [74, 50, 5.5], [138, 58, 6.5], [148, 60, 5.5], [130, 52, 5]].map(([x, y, r], i) => (
        <Blob key={i} cx={x} cy={y} rx={r} ry={r * 0.85} fill={i % 2 ? CR.grass2 : CR.grass} sw={2.4} wob={0.14} n={6} />
      ))}
      {/* rock cracks */}
      <Line pts={[[92, 44], [96, 54], [90, 66]]} sw={2.2} jitter={0.4} opacity={0.6} />
      <Line pts={[[112, 46], [116, 60]]} sw={2.2} jitter={0.4} opacity={0.6} />
      <Line pts={[[78, 70], [124, 70]]} sw={2} jitter={0.6} opacity={0.5} />
      {/* the castle: keep, chapel tower and a flag */}
      <Poly pts={[[80, 40], [80, 28], [120, 28], [120, 40]]} fill={CR.castle} sw={3} />
      <Poly pts={[[84, 28], [84, 22], [96, 22], [96, 28]]} fill={CR.castle} sw={2.6} />
      <Poly pts={[[104, 28], [104, 16], [116, 16], [116, 28]]} fill={CR.castle} sw={2.8} />
      {[105, 109, 113].map((x) => (
        <Line key={x} pts={[[x, 16], [x, 13.5]]} sw={2.6} jitter={0} />
      ))}
      {[86, 90, 94].map((x) => (
        <Line key={x} pts={[[x, 22], [x, 19.5]]} sw={2.4} jitter={0} />
      ))}
      <Line pts={[[110, 16], [110, 4]]} sw={1.8} jitter={0} />
      <Poly pts={[[110, 4], [122, 7], [110, 10]]} fill="#fff" sw={1.8} />
      <Line pts={[[110, 7], [122, 7]]} sw={1.2} jitter={0} />
      <Line pts={[[116, 4.4], [116, 9.6]]} sw={1.2} jitter={0} />
      {[[86, 33], [96, 33], [108, 22], [108, 33]].map(([x, y], i) => (
        <rect key={i} x={x} y={y} width={3.4} height={4.4} fill="#4a4458" />
      ))}
    </g>
  );
}

const crab3: Recipe = ({ bare }) => (
  <>
    {!bare && <Ground x={100} y={190} w={190} />}
    {!bare && (
      <>
        <Ripples pts={[[16, 178], [178, 182]]} />
        <Drop x={186} y={30} s={0.5} rot={20} />
      </>
    )}
    {/* eight colossal legs, planted like pillars */}
    {[-1, 1].map((s) =>
      [0, 1, 2, 3].map((i) => {
        const m = (x: number) => 100 + s * x;
        return <BigLeg key={`${s}${i}`} w={17 - i} pts={[[m(40), 118 + i * 6], [m(72 + i * 6), 106 + i * 12], [m(86 + i * 3), 150 + i * 4], [m(62 + i * 10), 196]]} />;
      }),
    )}
    {/* arms up to the claws */}
    <BigLeg pts={[[62, 112], [26, 118], [22, 100]]} w={16} />
    <BigLeg pts={[[140, 112], [176, 116], [180, 100]]} w={14} />
    {/* the boulder shell, barnacled and weedy */}
    <Poly
      pts={[[50, 124], [44, 104], [54, 96], [52, 80], [148, 80], [146, 96], [156, 104], [150, 124], [138, 150], [100, 162], [62, 150]]}
      fill={CR.shell}
      sw={5}
    />
    <Patch d="M56,132 Q66,150 100,156 Q134,150 146,132 Q128,146 100,148 Q72,146 56,132Z" fill={CR.plate} opacity={0.8} />
    <Pebble x={62} y={124} r={7} fill={CR.rock} />
    <Pebble x={140} y={122} r={6} fill="#d9cdb5" />
    <Barnacle x={76} y={142} r={5} />
    <Barnacle x={128} y={144} r={4.5} />
    <Barnacle x={142} y={136} r={3.6} />
    <Barnacle x={56} y={108} r={3.6} />
    {/* seaweed hanging off the brim */}
    <Line pts={[[50, 80], [44, 92], [50, 104], [44, 116]]} sw={4.5} color="#5fae6a" jitter={0.5} />
    <Line pts={[[150, 80], [156, 94], [150, 108]]} sw={4} color="#5fae6a" jitter={0.5} />
    {/* stoic old face: eye stalks peeking out from under the Mount */}
    <Line pts={[[84, 90], [78, 80]]} sw={5} />
    <Line pts={[[116, 90], [122, 80]]} sw={5} />
    <Eye x={76} y={88} r={11} kind="googly" look={[0.1, 0.5]} />
    <Eye x={124} y={88} r={11} kind="googly" look={[-0.1, 0.5]} />
    <Lid x={76} y={88} r={11} fill={CR.shell} tilt={1} low={0.9} />
    <Lid x={124} y={88} r={11} fill={CR.shell} tilt={-1} low={0.9} />
    <Line pts={[[86, 128], [100, 130], [114, 127]]} sw={4} jitter={0.4} />
    {/* barnacle-and-weed beard */}
    <Line pts={[[90, 136], [88, 150]]} sw={3.4} color="#5fae6a" jitter={0.5} />
    <Line pts={[[100, 138], [101, 154]]} sw={3.4} color="#5fae6a" jitter={0.5} />
    <Line pts={[[110, 136], [113, 149]]} sw={3.4} color="#5fae6a" jitter={0.5} />
    <Blush x={74} y={116} r={7} />
    <Blush x={126} y={116} r={7} />
    {/* St Michael's Mount, worn at a jaunty angle */}
    <g transform="rotate(-4 100 60) translate(100 0) scale(1.18 1) translate(-100 0)">
      <MountHat />
    </g>
    {/* one colossal claw (still pinching a fishing boat for scale), one merely enormous */}
    <g transform="rotate(-6 24 70)">
      <Shape pts={[[6, 110], [0, 84], [6, 62], [2, 26], [20, 44], [32, 56], [42, 28], [54, 58], [52, 90], [32, 110]]} fill={CR.shell} sw={5} sketch />
      <Line pts={[[18, 56], [26, 64], [36, 56]]} sw={3} />
      <Pebble x={18} y={86} r={8} fill={CR.rock} />
      <Barnacle x={40} y={92} r={4} />
      <Barnacle x={10} y={70} r={3.4} />
    </g>
    <g transform="rotate(-14 22 34)">
      <Ink d="M8,34 L36,34 L31,43 L13,43Z" fill="#8fd3ff" sw={2.6} />
      <Line pts={[[22, 34], [22, 18]]} sw={2} jitter={0} />
      <Shape pts={[[23, 19], [32, 30], [23, 30]]} fill="#fff" sw={1.8} />
    </g>
    <g transform="rotate(8 180 66)">
      <Shape pts={[[162, 106], [154, 80], [160, 52], [172, 66], [182, 44], [196, 66], [194, 92], [178, 108]]} fill={CR.shell} sw={4.6} sketch />
      <Line pts={[[166, 64], [172, 70], [180, 64]]} sw={2.6} />
      <Barnacle x={172} y={90} r={4} />
    </g>
    {/* a gull on the castle has no idea; a fishing boat parked by its foot */}
    {!bare && (
      <>
        <FarGull x={150} y={30} s={0.55} />
        <g transform="rotate(-8 100 190)"><Boat x={100} y={190} s={0.5} hull="#6bc7ff" sail="#fffaf0" /></g>
      </>
    )}
  </>
);

const crab3Rare: Scene = {
  w: 220,
  h: 200,
  title: 'Low Tide in Mount\u2019s Bay',
  draw: () => (
    <>
      <Sky w={220} h={200} top="#7fc4f0" bottom="#ffe6b0" />
      <Cloud x={30} y={26} s={0.8} />
      <Cloud x={196} y={18} s={0.9} />
      <Cloud x={176} y={58} s={0.5} fill="#fff6e0" />
      {/* the far coast: Marazion's houses on the shore, hills behind */}
      <Ink d="M-6,96 Q30,80 70,88 Q120,92 160,84 Q196,78 226,86 L226,112 L-6,112Z" fill="#9fcf86" sw={3} />
      <Tone d="M-6,104 Q60,96 120,102 Q180,98 226,100 L226,112 L-6,112Z" fill="#7fb36a" />
      {[[2, 96], [16, 94], [30, 96], [196, 92], [208, 94]].map(([x, y], i) => (
        <g key={i}>
          <Poly pts={[[x, y], [x + 10, y], [x + 10, y + 8], [x, y + 8]]} fill="#fffaf0" sw={2} />
          <Poly pts={[[x - 1, y + 1], [x + 5, y - 5], [x + 11, y + 1]]} fill="#7d8597" sw={2} />
        </g>
      ))}
      {/* the sea, way out; the bay is wet sand at low tide */}
      <Water y={108} w={220} h={130} fill="#6fbfe6" amp={2} period={20} />
      <Ink d="M-6,128 Q50,120 110,126 Q170,132 226,122 L226,206 L-6,206Z" fill="#f2deaa" sw={3.2} />
      <Tone d="M-6,150 Q60,140 120,150 Q180,158 226,146 L226,206 L-6,206Z" fill="#e6cd92" opacity={0.7} />
      {/* rockpools left by the tide */}
      <Blob cx={26} cy={160} rx={18} ry={6} fill="#8fd3ff" sw={2.6} />
      <Blob cx={198} cy={176} rx={16} ry={5} fill="#8fd3ff" sw={2.6} />
      <Blob cx={186} cy={140} rx={10} ry={3.6} fill="#8fd3ff" sw={2.2} />
      {/* the causeway, cobbles leading straight to its feet */}
      <Ink d="M64,206 Q80,172 100,158 L118,158 Q112,176 104,206Z" fill="#cfc6b8" sw={3} />
      {[[78, 196], [92, 196], [84, 184], [96, 184], [92, 172], [104, 172], [102, 163], [112, 163]].map(([x, y], i) => (
        <Blob key={i} cx={x} cy={y} rx={5 - (196 - y) / 18} ry={2.4} fill="#b4ab99" sw={1.6} wob={0.1} n={6} />
      ))}
      {/* tiny tourists on the causeway, looking up */}
      {[[86, 178, '#ff6b8a'], [96, 168, '#6bc7ff']].map(([x, y, c], i) => (
        <g key={i}>
          <Line pts={[[x as number, (y as number) + 2], [x as number, (y as number) + 8]]} sw={2} jitter={0} />
          <Blob cx={x as number} cy={(y as number) - 1} rx={2.6} ry={3.4} fill={c as string} sw={1.6} />
          <circle cx={x as number} cy={(y as number) - 6} r={2.2} fill="#ffe0c2" stroke="#1d1a2b" strokeWidth={1.4} />
        </g>
      ))}
      {/* Clawlossus, not moving */}
      <Mon id="crab3" x={18} y={8} s={0.92} />
      {/* little boats left high and dry around its legs */}
      <g transform="rotate(-12 30 186)"><Boat x={30} y={186} s={0.7} hull="#ff8a6b" sail="#fffaf0" /></g>
      <g transform="rotate(10 176 194)"><Boat x={176} y={194} s={0.65} hull="#6bc7ff" /></g>
      <Boat x={204} y={124} s={0.4} hull="#fff35c" sail="#fff" />
      <Boat x={10} y={118} s={0.35} hull="#ff8a6b" sail="#fff" />
      <Ripples pts={[[150, 150], [60, 146]]} />
      <FarGull x={36} y={60} s={0.5} />
      <FarGull x={196} y={42} s={0.45} />
      <Sparkle x={204} y={98} s={0.35} fill="#fff" />
    </>
  ),
};

// ───────────────────────────── 224 GANNET ROCKET · zap

const GN = { body: '#fbfaf4', wing: '#f4f2ea', grey: '#b9c1d1', head: '#ffe38a', head2: '#d9b24a', beak: '#b9c7d6', tip: '#2f2c3a', zap: '#fff04d' };

const gannet2: Recipe = ({ bare }) => (
  <>
    {/* the lightning exhaust, out the back */}
    <Crackle pts={[[30, 26], [18, 10], [30, 12], [16, -4]]} sw={3.4} />
    <Crackle pts={[[12, 62], [2, 50], [12, 48], [-2, 36]]} sw={3} />
    <Crackle pts={[[60, 10], [56, -2], [66, 0], [62, -10]]} sw={2.6} />
    {!bare && (
      <>
        <Line pts={[[4, 100], [34, 124]]} sw={3} jitter={0.6} opacity={0.6} />
        <Line pts={[[96, 2], [120, 24]]} sw={3} jitter={0.6} opacity={0.6} />
        <Line pts={[[0, 142], [22, 160]]} sw={2.6} jitter={0.6} opacity={0.5} />
        <Bolt x={172} y={40} s={0.8} rot={24} />
        <Sparkle x={26} y={176} s={0.6} />
      </>
    )}
    <g transform="translate(104 106) scale(1.1) rotate(38) translate(-100 -100)">
      {/* rocket tail: two black-tipped tail fins */}
      <Poly pts={[[46, 92], [4, 70], [14, 92], [0, 100], [14, 108], [4, 130], [46, 110]]} fill={GN.wing} sw={4} />
      <Poly pts={[[4, 70], [14, 92], [0, 100], [14, 108], [4, 130], [-6, 120], [2, 100], [-6, 80]]} fill={GN.tip} sw={3} />
      {/* back wing: a swept fin */}
      <Poly pts={[[110, 82], [70, 66], [30, 46], [8, 44], [36, 62], [24, 66], [60, 82]]} fill={GN.wing} sw={4} />
      <Poly pts={[[30, 46], [8, 44], [36, 62], [24, 66], [16, 58], [6, 54]]} fill={GN.tip} sw={2.6} />
      {/* the sonic-boom vapour cone, peeling off its head */}
      <Ink d="M180,101 C160,70 136,52 108,44 Q122,100 108,158 C136,150 160,132 180,101Z" fill="#eef7ff" sw={2.6} opacity={0.75} offset={false} />
      <Line pts={[[150, 62], [128, 52]]} sw={2} jitter={0.3} opacity={0.6} />
      <Line pts={[[150, 140], [128, 150]]} sw={2} jitter={0.3} opacity={0.6} />
      {/* torpedo body */}
      <Blob cx={90} cy={102} rx={62} ry={34} fill={GN.body} sketch />
      <Scribble x={70} y={114} w={34} h={7} n={7} color={GN.grey} opacity={0.55} rot={-4} />
      {/* fifteen mackerel and counting: tally marks on the belly */}
      {[0, 1, 2].map((g) => (
        <g key={g}>
          {[0, 1, 2, 3].map((k) => (
            <Line key={k} pts={[[56 + g * 18 + k * 3, 110], [56 + g * 18 + k * 3, 120]]} sw={1.8} jitter={0.2} />
          ))}
          <Line pts={[[54 + g * 18, 119], [67 + g * 18, 111]]} sw={1.8} jitter={0.2} />
        </g>
      ))}
      {/* front wing swept right back like a rocket fin, bolt tip */}
      <Poly pts={[[112, 112], [70, 124], [34, 146], [14, 160], [44, 150], [36, 162], [70, 140], [104, 126]]} fill={GN.wing} sw={4} />
      <Poly pts={[[34, 146], [14, 160], [44, 150], [36, 162], [28, 160], [24, 152]]} fill={GN.tip} sw={2.6} />
      <Line pts={[[44, 148], [56, 140], [48, 146], [64, 136]]} sw={2.2} color={GN.zap} smoothIt={false} jitter={0} />
      {/* head, butter yellow, with a streamlined crest */}
      <Blob cx={142} cy={98} rx={33} ry={28} fill={GN.head} sketch />
      <Scribble x={124} y={92} w={14} h={8} n={4} color={GN.head2} opacity={0.55} rot={60} />
      {/* dagger beak, nose cone */}
      <Poly pts={[[160, 88], [204, 102], [160, 110]]} fill={GN.beak} sw={4} />
      <Line pts={[[162, 100], [198, 102]]} sw={2.2} jitter={0} />
      {/* flying goggles over the pale eye */}
      <Line pts={[[112, 98], [134, 94]]} sw={4.4} jitter={0} />
      <Line pts={[[112, 98], [134, 94]]} sw={2} color="#c98a4a" jitter={0} />
      <Line pts={[[142, 104], [154, 104], [162, 102]]} sw={4} jitter={0.3} />
      <circle cx={146} cy={92} r={14} fill="#bfe4ff" stroke="#1d1a2b" strokeWidth={3.2} />
      <Eye x={146} y={92} r={10} kind="wide" pale look={[0.8, 0.3]} brow={-4} />
      <circle cx={146} cy={92} r={12} fill="none" stroke="#6cb8f0" strokeWidth={2.4} />
      <Line pts={[[139, 84], [143, 81]]} sw={2} color="#fff" jitter={0} />
      <Blush x={132} y={110} r={5} />
    </g>
    {/* number sixteen, fleeing for its life */}
    <Tiddler x={182} y={186} s={0.85} rot={10} />
    <Line pts={[[164, 180], [158, 178]]} sw={2} jitter={0.2} opacity={0.6} />
    <Drop x={196} y={168} s={0.35} />
    <Crackle pts={[[132, 130], [140, 140], [134, 144], [146, 156]]} sw={2.4} />
  </>
);

// ───────────────────────────── 225 OTTERLY MASSIVE · splash

const OT = { fur: '#8b6347', dark: '#6b4a30', tail: '#7a5638', belly: '#efd9b8', cloth: '#fff6ea', check: '#ff8a8a', plate: '#e9f4ff' };

const otter2: Recipe = ({ bare }) => (
  <>
    {/* the sea it is floating in */}
    {!bare ? (
      <>
        <Ink d="M-4,158 Q24,148 50,158 T102,158 T154,158 T206,156 L206,206 L-4,206Z" fill="#8fd3ff" sw={3.4} />
        <Ripples pts={[[22, 182], [170, 188], [96, 194]]} />
      </>
    ) : (
      <Ripples pts={[[24, 176], [176, 180]]} />
    )}
    {/* tail, flopping in the water */}
    <Shape pts={[[30, 146], [8, 156], [2, 146], [14, 138], [34, 134]]} fill={OT.tail} />
    {/* the rubber ring it outgrew, now stuck on its foot */}
    {/* feet sticking up: webbed toes */}
    <Shape pts={[[28, 102], [12, 80], [16, 72], [24, 78], [28, 70], [34, 76], [40, 72], [42, 84], [40, 106]]} fill={OT.dark} tension={0.6} />
    <Blob cx={30} cy={96} rx={11} ry={6} fill="#ff6b8a" sw={3} rot={-20} />
    <Line pts={[[22, 98], [26, 92]]} sw={3} color="#fffaf0" jitter={0} />
    <Line pts={[[34, 100], [38, 94]]} sw={3} color="#fffaf0" jitter={0} />
    {/* the beach ball of an otter */}
    <Ink d={blob(96, 128, 82, 62, { wob: 0.03, seed: 2251 })} fill={OT.fur} sketch />
    <Ink d={blob(96, 110, 72, 44, { wob: 0.05, seed: 2252 })} fill="#c99d72" sw={0} offset={false} />
    {[[30, 120], [36, 138], [160, 134], [166, 118], [60, 150], [130, 152]].map(([x, y], i) => (
      <Line key={i} pts={[[x, y], [x + (x < 96 ? -4 : 4), y + 5]]} sw={2} color="#5b3e28" jitter={0.3} opacity={0.6} />
    ))}
    <Scribble x={40} y={160} w={30} h={8} n={7} color="#5b3e28" opacity={0.45} rot={-10} />
    <Scribble x={90} y={172} w={30} h={7} n={7} color="#5b3e28" opacity={0.45} rot={-2} />
    <Scribble x={146} y={168} w={22} h={7} n={6} color="#5b3e28" opacity={0.45} rot={20} />
    {/* bulging ticks: it is SO round */}
    <Ticks x={96} y={128} r={92} n={3} from={140} to={170} len={8} />
    <Ticks x={96} y={128} r={92} n={2} from={20} to={40} len={8} />
    {/* the tablecloth spread over its belly */}
    <Ink d="M30,98 Q40,70 96,68 Q152,70 162,96 Q156,110 150,104 Q142,114 134,106 Q124,116 114,108 Q104,118 94,108 Q84,118 74,108 Q64,116 56,106 Q46,112 40,104 Q34,108 30,98Z" fill={OT.cloth} sw={3.6} />
    {[54, 74, 94, 114, 134].map((x) => (
      <Line key={x} pts={[[x, 74], [x + 2, 104]]} sw={4} color={OT.check} jitter={0.3} opacity={0.6} />
    ))}
    <Line pts={[[38, 88], [158, 88]]} sw={4} color={OT.check} jitter={0.3} opacity={0.6} />
    {/* six places laid round the rim */}
    {[[48, 92], [72, 98], [124, 98], [148, 92], [62, 78], [134, 78]].map(([x, y], i) => (
      <Blob key={i} cx={x} cy={y} rx={9} ry={4} fill={OT.plate} sw={2.4} wob={0.06} />
    ))}
    {/* the mountain of pasties in the middle, a teapot and a candle */}
    <Pasty x={92} y={86} s={0.72} rot={-6} />
    <Pasty x={104} y={80} s={0.66} rot={8} />
    <Pasty x={96} y={70} s={0.6} rot={-2} />
    <g transform="translate(128 74)">
      <Blob cx={0} cy={0} rx={9} ry={8} fill="#8fd3ff" sw={2.6} />
      <Line pts={[[8, -2], [14, -6]]} sw={3} jitter={0} />
      <Line pts={[[-10, -4], [-13, 2], [-8, 4]]} sw={2.4} jitter={0} />
      <Line pts={[[-3, -9], [3, -9]]} sw={3} jitter={0} />
    </g>
    <Poly pts={[[64, 76], [70, 76], [70, 60], [64, 60]]} fill="#fffaf0" sw={2.2} />
    <Line pts={[[67, 60], [67, 56]]} sw={1.6} jitter={0} />
    <Flame x={67} y={55} s={0.3} />
    {/* a dinner guest: a little crab with its own fork */}
    <g transform="translate(44 80)">
      <Line pts={[[-6, 2], [-12, 10]]} sw={2.4} jitter={0} />
      <Line pts={[[6, 2], [12, 10]]} sw={2.4} jitter={0} />
      <Blob cx={0} cy={0} rx={9} ry={6.5} fill="#f6a183" sw={2.6} />
      <Line pts={[[-3, -5], [-4, -11]]} sw={2} jitter={0} />
      <Line pts={[[3, -5], [4, -11]]} sw={2} jitter={0} />
      <circle cx={-4} cy={-12} r={2.6} fill="#fff" stroke="#1d1a2b" strokeWidth={1.4} />
      <circle cx={4} cy={-12} r={2.6} fill="#fff" stroke="#1d1a2b" strokeWidth={1.4} />
      <circle cx={-3.4} cy={-11.6} r={1.1} fill="#1d1a2b" />
      <circle cx={4.6} cy={-11.6} r={1.1} fill="#1d1a2b" />
      <Line pts={[[10, -2], [16, -14]]} sw={1.8} jitter={0} />
      <Line pts={[[14, -15], [16, -19]]} sw={1.4} jitter={0} />
      <Line pts={[[17, -14], [19, -18]]} sw={1.4} jitter={0} />
    </g>
    {/* crumbs */}
    <circle cx={116} cy={104} r={1.6} fill="#c98b2e" />
    <circle cx={80} cy={104} r={1.6} fill="#c98b2e" />
    <circle cx={110} cy={60} r={1.4} fill="#c98b2e" />
    {/* stubby little arms holding knife and fork aloft */}
    <g transform="rotate(-20 160 118)">
      <Line pts={[[168, 100], [168, 76]]} sw={4.2} jitter={0} />
      <Line pts={[[168, 100], [168, 76]]} sw={1.8} color="#d6dae4" jitter={0} />
      <Line pts={[[164, 76], [164, 68]]} sw={1.8} jitter={0} />
      <Line pts={[[168, 76], [168, 66]]} sw={1.8} jitter={0} />
      <Line pts={[[172, 76], [172, 68]]} sw={1.8} jitter={0} />
    </g>
    <Stub x={168} y={118} w={13} h={18} rot={-160} fill={OT.dark} />
    {/* head, chins and all, propped on top of the ball */}
    <Ink d={blob(162, 82, 32, 28, { rot: -10, seed: 2253 })} fill={OT.fur} sketch />
    <Blob cx={140} cy={60} rx={8} ry={7} fill={OT.fur} sw={3.2} />
    <Blob cx={182} cy={56} rx={8} ry={7} fill={OT.fur} sw={3.2} />
    {/* chubby cheeks */}
    <Blob cx={142} cy={96} rx={12} ry={10} fill={OT.fur} sw={3} />
    <Blob cx={184} cy={92} rx={12} ry={10} fill={OT.fur} sw={3} />
    <Line pts={[[148, 108], [162, 112], [178, 106]]} sw={2.6} jitter={0.3} />
    <Ink d={blob(162, 92, 17, 12, { seed: 2254 })} fill={OT.belly} sw={3} />
    <Blob cx={162} cy={86} rx={6} ry={4.2} fill="#2f2c3a" sw={2.2} />
    <Mouth x={162} y={96} w={12} kind="cat" />
    <Line pts={[[148, 90], [128, 84]]} sw={1.6} jitter={0} />
    <Line pts={[[148, 95], [128, 96]]} sw={1.6} jitter={0} />
    <Line pts={[[176, 88], [196, 80]]} sw={1.6} jitter={0} />
    <Line pts={[[176, 93], [196, 94]]} sw={1.6} jitter={0} />
    <Eye x={150} y={72} r={7} kind="happy" />
    <Eye x={172} y={70} r={7} kind="happy" />
    <Blush x={140} y={86} r={5} />
    <Blush x={186} y={82} r={5} />
    {/* napkin tucked under the chins */}
    <Poly pts={[[148, 110], [176, 108], [164, 126]]} fill="#fffaf0" sw={2.8} />
    <Line pts={[[158, 112], [166, 112]]} sw={2.4} color={OT.check} jitter={0} />
    {/* other arm, with the fork */}
    <g transform="rotate(30 124 112)">
      <Line pts={[[124, 98], [124, 72]]} sw={4.2} jitter={0} />
      <Line pts={[[124, 98], [124, 72]]} sw={1.8} color="#d6dae4" jitter={0} />
      <Ink d="M120,72 Q124,62 128,72Z" fill="#d6dae4" sw={2} offset={false} />
    </g>
    <Stub x={130} y={118} w={13} h={18} rot={160} fill={OT.dark} />
    {/* full-tummy bubbles */}
    <Blob cx={118} cy={34} rx={6} ry={6} fill="#e6f7ff" sw={2.2} />
    <Blob cx={128} cy={22} rx={4} ry={4} fill="#e6f7ff" sw={2} />
    {!bare && <Drop x={190} y={140} s={0.5} rot={20} />}
  </>
);

// ───────────────────────────── 226 GRANITE GRIP · rock

const LB = { shell: '#4f8ad1', dark: '#3f78bf', pale: '#7fb0e8', granite: '#bdb3a2', fleck: '#7a7062', crack: '#ff9f5a', wicker: '#d9a35a', boat: '#ff8a6b' };

const lobster2: Recipe = ({ bare }) => (
  <>
    {!bare && <Ground x={100} y={190} w={170} />}
    {/* long sweeping antennae */}
    <Line pts={[[92, 70], [76, 46], [60, 34], [44, 30]]} sw={2.6} />
    <Line pts={[[108, 70], [124, 46], [140, 34], [156, 30]]} sw={2.6} />
    {/* walking legs braced wide */}
    {[-1, 1].map((s) => [0, 1, 2].map((i) => (
      <Line key={`${s}${i}`} pts={[[100 + s * 26, 128 + i * 9], [100 + s * 48, 136 + i * 10], [100 + s * 54, 160 + i * 8]]} sw={4.2} />
    )))}
    {/* big fan tail, spread on the ground */}
    <Shape pts={[[76, 158], [60, 184], [82, 192], [100, 188], [118, 192], [140, 184], [124, 158]]} fill={LB.dark} />
    <Line pts={[[100, 162], [100, 188]]} sw={2} jitter={0.3} opacity={0.6} />
    <Line pts={[[84, 166], [74, 186]]} sw={2} jitter={0.3} opacity={0.6} />
    <Line pts={[[116, 166], [126, 186]]} sw={2} jitter={0.3} opacity={0.6} />
    {/* arms flung up: it CAN lift them now */}
    <Ink d="M74,100 Q44,98 36,74 L50,68 Q56,86 78,88Z" fill={LB.dark} sw={4} />
    <Ink d="M126,100 Q156,98 164,74 L150,68 Q144,86 122,88Z" fill={LB.dark} sw={4} />
    <Blob cx={44} cy={78} rx={11} ry={10} fill={LB.shell} sw={3.4} />
    <Blob cx={156} cy={78} rx={11} ry={10} fill={LB.shell} sw={3.4} />
    {/* armoured body, spiky shoulders */}
    <Poly pts={[[70, 96], [62, 84], [76, 86], [80, 72], [92, 80], [100, 66], [108, 80], [120, 72], [124, 86], [138, 84], [130, 96]]} fill={LB.shell} sw={3.6} />
    <Ink d={blob(100, 118, 36, 46, { wob: 0.04, seed: 2261 })} fill={LB.shell} sketch />
    <Patch d="M84,122 Q100,114 116,122 L113,154 Q100,160 87,154Z" fill={LB.pale} />
    <Line pts={[[84, 136], [116, 136]]} sw={2.2} jitter={0.3} opacity={0.6} />
    <Line pts={[[86, 148], [114, 148]]} sw={2.2} jitter={0.3} opacity={0.6} />
    <Line pts={[[70, 110], [80, 100]]} sw={2.2} jitter={0.3} opacity={0.5} />
    <Line pts={[[130, 110], [120, 100]]} sw={2.2} jitter={0.3} opacity={0.5} />
    {/* stalky eyes, now smug */}
    <Line pts={[[92, 82], [86, 62]]} sw={4.2} />
    <Line pts={[[108, 82], [114, 62]]} sw={4.2} />
    <Eye x={84} y={56} r={10} kind="googly" look={[0.2, 0.3]} brow={-4} />
    <Eye x={116} y={56} r={10} kind="googly" look={[-0.2, 0.3]} brow={4} />
    <Lid x={84} y={56} r={10} fill={LB.shell} low={1.1} />
    <Lid x={116} y={56} r={10} fill={LB.shell} low={1.1} />
    <Mouth x={100} y={104} w={20} kind="smirk" />
    <Blush x={80} y={102} r={5} />
    <Blush x={120} y={102} r={5} />
    <Pincer x={38} y={66} s={0.9} rot={-14} fill={LB.granite} crack={LB.crack} fleck={LB.fleck} />
    <Pincer x={162} y={66} s={0.9} rot={14} flip fill={LB.granite} crack={LB.crack} fleck={LB.fleck} />
    {/* the lobster pot, crushed flat in the left claw */}
    <g transform="rotate(-24 27 34)">
      <Ink d="M8,36 Q10,22 27,22 Q44,22 46,36 Q27,42 8,36Z" fill={LB.wicker} sw={3} />
      {[15, 22, 29, 36].map((x) => (
        <Line key={x} pts={[[x, 24], [x + 2, 38]]} sw={1.6} jitter={0.4} />
      ))}
      <Line pts={[[10, 30], [44, 30]]} sw={1.6} jitter={0.4} />
      <Line pts={[[46, 30], [54, 24]]} sw={2.2} jitter={0.4} />
      <Line pts={[[8, 32], [0, 26]]} sw={2.2} jitter={0.4} />
    </g>
    {/* the boat, snapped clean in two in the right claw */}
    <g transform="rotate(22 173 34)">
      <Ink d="M150,30 L170,30 L170,44 L156,44Z" fill={LB.boat} sw={2.8} />
      <Ink d="M176,30 L198,30 L192,44 L176,44Z" fill={LB.boat} sw={2.8} />
      <Line pts={[[170, 30], [173, 35], [170, 39], [173, 44]]} sw={2} smoothIt={false} jitter={0} />
      <Line pts={[[176, 30], [173, 35], [176, 39], [173, 44]]} sw={2} smoothIt={false} jitter={0} />
      <Line pts={[[186, 30], [188, 16]]} sw={2.2} jitter={0} />
      <Poly pts={[[188, 17], [197, 27], [187, 27]]} fill="#fffaf0" sw={2} />
    </g>
    {/* splinters and dust */}
    {!bare && (
      <>
        <Line pts={[[12, 54], [6, 60]]} sw={2.4} jitter={0} />
        <Line pts={[[194, 56], [198, 64]]} sw={2.4} jitter={0} />
        <Pebble x={22} y={180} r={6} />
        <Pebble x={180} y={182} r={5} />
      </>
    )}
    <Ticks x={38} y={50} r={34} n={3} from={-200} to={-150} />
    <Ticks x={162} y={50} r={34} n={3} from={-30} to={20} />
  </>
);

// ───────────────────────────── 227 MINE BOSS · rock

const BD = { back: '#a4a3b2', back2: '#8d8c9c', dark: '#2f2c3a', face: '#f6f3ec', claw: '#f2e6c8', hat: '#e9c46a', tin: '#e3e8f2', cart: '#9a6b44' };

const badger2: Recipe = ({ bare }) => (
  <>
    {!bare && <Ground x={100} y={190} w={180} />}
    {/* the mine cart, piled with tin ore */}
    <g>
      <Poly pts={[[4, 132], [56, 132], [50, 172], [10, 172]]} fill={BD.cart} sw={3.6} />
      <Line pts={[[8, 146], [52, 146]]} sw={2} jitter={0.3} opacity={0.6} />
      <Line pts={[[30, 132], [30, 172]]} sw={2} jitter={0.3} opacity={0.6} />
      <Blob cx={18} cy={178} rx={7} ry={7} fill="#6f6e80" sw={3} />
      <Blob cx={44} cy={178} rx={7} ry={7} fill="#6f6e80" sw={3} />
      {[[14, 126, 9], [30, 120, 10], [46, 126, 8], [24, 112, 7], [40, 112, 6]].map(([x, y, r], i) => (
        <Blob key={i} cx={x} cy={y} rx={r} ry={r * 0.8} fill={i % 2 ? '#cfc6b8' : BD.tin} sw={2.6} wob={0.16} n={6} />
      ))}
      <Sparkle x={32} y={104} s={0.45} fill="#fff" />
      <Sparkle x={8} y={114} s={0.35} fill="#fff" />
    </g>
    {/* stout little legs, one foot tapping */}
    <Stub x={84} y={168} w={22} h={20} fill={BD.dark} foot={BD.dark} />
    <g transform="rotate(-12 124 170)">
      <Stub x={120} y={166} w={22} h={20} fill={BD.dark} foot={BD.dark} />
    </g>
    <Ticks x={136} y={186} r={14} n={3} from={-60} to={10} len={6} />
    {/* barrel of a body: grey coat, black front */}
    <Ink d={blob(104, 128, 50, 48, { wob: 0.04, seed: 2271 })} fill={BD.back} sketch />
    <Ink d={blob(104, 138, 30, 36, { wob: 0.04, seed: 2272 })} fill="#5e5a70" sw={3} offset={false} />
    {[[64, 110], [70, 128], [140, 108], [144, 126], [62, 146]].map(([x, y], i) => (
      <Line key={i} pts={[[x, y], [x + (x < 100 ? -5 : 5), y + 6]]} sw={2.2} color="#6f6e80" jitter={0.3} />
    ))}
    {/* a pick over the shoulder */}
    <g transform="rotate(34 160 90)">
      <Line pts={[[160, 150], [160, 66]]} sw={9.5} jitter={0} />
      <Line pts={[[160, 150], [160, 66]]} sw={5} color="#c98a4a" jitter={0} />
      <Ink d="M138,72 Q160,54 182,72 Q160,64 138,72Z" fill="#d6dae4" sw={3.4} offset={false} />
    </g>
    {/* arms folded. ZERO patience */}
    <Ink d="M58,120 Q66,140 104,142 Q132,142 140,128 L144,142 Q132,156 100,156 Q64,154 54,132Z" fill={BD.dark} sw={3.6} />
    <Ink d="M150,118 Q144,140 108,140 Q80,138 72,130 L70,144 Q84,154 110,152 Q148,150 156,128Z" fill={BD.dark} sw={3.6} />
    {[[66, 134], [72, 138], [78, 140]].map(([x, y], i) => (
      <g key={i}>
        <Line pts={[[x, y], [x + 4, y + 6]]} sw={4.6} jitter={0} />
        <Line pts={[[x, y], [x + 4, y + 6]]} sw={2} color={BD.claw} jitter={0} />
      </g>
    ))}
    {/* foreman's badge */}
    <Blob cx={130} cy={110} rx={8} ry={8} fill="#ff6b6b" sw={2.6} />
    <Sparkle x={130} y={110} s={0.38} fill={BD.hat} />
    {/* ears */}
    <Blob cx={66} cy={58} rx={10} ry={9} fill={BD.dark} sw={3.4} />
    <Blob cx={142} cy={58} rx={10} ry={9} fill={BD.dark} sw={3.4} />
    {/* the white head, face on, tapering to a snout */}
    <Shape pts={[[64, 66], [76, 48], [104, 42], [132, 48], [144, 66], [140, 88], [126, 104], [112, 116], [96, 116], [82, 104], [68, 88]]} fill={BD.face} sketch tension={0.9} />
    {/* the two black stripes, running over the eyes */}
    <Shape pts={[[72, 56], [84, 48], [92, 74], [100, 104], [96, 106], [80, 86], [70, 70]]} fill={BD.dark} sw={2.6} tension={0.8} />
    <Shape pts={[[136, 56], [124, 48], [116, 74], [108, 104], [112, 106], [128, 86], [138, 70]]} fill={BD.dark} sw={2.6} tension={0.8} />
    <Eye x={84} y={74} r={8.5} kind="angry" look={[0.3, 0.2]} />
    <Eye x={124} y={74} r={8.5} kind="angry" look={[-0.3, 0.2]} />
    <Blob cx={104} cy={108} rx={9} ry={6.5} fill={BD.dark} sw={2.8} />
    <circle cx={101} cy={106} r={1.6} fill="#fff" />
    <Line pts={[[94, 120], [104, 117], [114, 120]]} sw={3.2} jitter={0.3} />
    <Blush x={72} y={92} r={5} />
    <Blush x={136} y={92} r={5} />
    {/* steam out the ears */}
    {[[48, 52, -1], [160, 52, 1]].map(([x, y, d], i) => (
      <g key={i}>
        <Line pts={[[x, y], [x + d * 6, y - 6], [x, y - 12], [x + d * 6, y - 18], [x + d * 2, y - 24]]} sw={5.4} jitter={0} />
        <Line pts={[[x, y], [x + d * 6, y - 6], [x, y - 12], [x + d * 6, y - 18], [x + d * 2, y - 24]]} sw={2.6} color="#fffaf0" jitter={0} />
        <Line pts={[[x + d * 12, y + 2], [x + d * 18, y - 4], [x + d * 14, y - 10]]} sw={4.6} jitter={0} />
        <Line pts={[[x + d * 12, y + 2], [x + d * 18, y - 4], [x + d * 14, y - 10]]} sw={2} color="#fffaf0" jitter={0} />
      </g>
    ))}
    {/* hard hat with TWO candles */}
    <Poly pts={[[66, 48], [62, 32], [70, 30], [74, 46]]} fill="#fffaf0" sw={2.6} />
    <Poly pts={[[142, 48], [146, 32], [138, 30], [134, 46]]} fill="#fffaf0" sw={2.6} />
    <Flame x={66} y={30} s={0.38} rot={-12} />
    <Flame x={142} y={30} s={0.38} rot={12} />
    <Ink d="M70,52 Q70,20 104,18 Q138,20 138,52 Q104,46 70,52Z" fill={BD.hat} sw={4} />
    <Line pts={[[62, 52], [146, 52]]} sw={5} />
    <Line pts={[[62, 52], [146, 52]]} sw={2} color="#c99a3a" jitter={0} />
    <Line pts={[[104, 20], [104, 46]]} sw={2} opacity={0.5} />
    <Line pts={[[86, 26], [84, 46]]} sw={1.6} opacity={0.35} />
    <Line pts={[[122, 26], [124, 46]]} sw={1.6} opacity={0.35} />
    {!bare && (
      <>
        <Pebble x={190} y={182} r={6} />
        <Pebble x={174} y={186} r={4} fill="#e6dccb" />
        <Sparkle x={182} y={140} s={0.45} fill="#e6dccb" />
      </>
    )}
  </>
);

// ───────────────────────────── 228 MACK ATTACK · frost

const MK = { belly: '#e6edf3', back: '#5fae9e', ice: '#d3f1ff', tail: '#bfeaf5', welly: '#ffd23f' };

const mackerel2: Recipe = ({ bare }) => (
  <>
    {/* the shoal of a thousand (well, nine), in formation behind */}
    {[[26, 36, -8], [52, 22, -8], [18, 62, -6], [44, 52, -6], [30, 170, 8], [56, 182, 8], [14, 148, 6], [150, 176, 4], [176, 160, 2]].map(([x, y, r], i) => (
      <Tiddler key={i} x={x} y={y} s={0.72} rot={r} icy />
    ))}
    {/* the big one: forked ice tail */}
    <Poly pts={[[46, 104], [8, 70], [20, 104], [6, 140]]} fill={MK.tail} sw={4.2} />
    <Line pts={[[16, 86], [30, 102]]} sw={1.8} jitter={0} opacity={0.6} />
    {/* dorsal crown of icicle spikes */}
    <Poly pts={[[70, 80], [72, 44], [86, 70], [94, 30], [106, 64], [118, 26], [124, 64], [138, 40], [140, 76]]} fill={MK.ice} sw={3.6} />
    <Poly pts={[[86, 140], [90, 170], [102, 146], [112, 170], [120, 144]]} fill={MK.ice} sw={3.2} />
    {/* bigger, sleeker body */}
    <Ink d={blob(104, 106, 76, 40, { wob: 0.03, seed: 2281 })} fill={MK.belly} sketch />
    <Patch d="M34,100 Q52,66 104,64 Q156,64 176,92 Q156,94 136,98 Q88,108 34,100Z" fill={MK.back} />
    {[[50, 92], [68, 80], [88, 74], [108, 72], [128, 76], [148, 82]].map(([x, y], i) => (
      <Line key={i} pts={[[x, y + 12], [x + 4, y + 4], [x - 2, y - 2], [x + 3, y - 8]]} sw={3.2} />
    ))}
    <Scribble x={64} y={124} w={40} h={8} n={7} color="#9fb4c8" opacity={0.6} />
    {/* frost armour plates down the side */}
    {[[70, 112], [90, 116], [110, 116]].map(([x, y], i) => (
      <Poly key={i} pts={[[x - 8, y], [x, y - 6], [x + 8, y], [x, y + 6]]} fill={MK.ice} sw={2.4} />
    ))}
    <Line pts={[[128, 94], [120, 112], [128, 130]]} sw={2.8} jitter={0.3} />
    {/* the face: fierce now */}
    <Eye x={150} y={92} r={13} kind="angry" look={[0.4, 0.1]} />
    <Blush x={142} y={116} r={5} />
    {/* chomped onto a paddler's welly */}
    <g transform="rotate(-20 186 120)">
      <Ink d="M176,96 L196,96 L196,128 L210,134 L210,146 L176,146Z" fill={MK.welly} sw={3.4} />
      <Line pts={[[176, 102], [196, 102]]} sw={2.4} jitter={0} />
      <Line pts={[[176, 140], [210, 140]]} sw={2.2} jitter={0} opacity={0.6} />
    </g>
    {/* the jaws with icicle fangs */}
    <Ink d="M152,112 Q170,104 186,108 L180,118 Q166,118 156,122Z" fill={MK.belly} sw={3.4} />
    <Ink d="M154,126 Q170,134 184,130 L178,122 Q166,124 156,122Z" fill={MK.belly} sw={3.4} />
    <Icicle x={170} y={110} len={9} w={4} />
    <Icicle x={178} y={110} len={8} w={4} />
    <Poly pts={[[168, 129], [171, 121], [174, 129]]} fill={MK.ice} sw={2.2} />
    {/* frosty breath */}
    <Line pts={[[186, 82], [194, 76], [198, 80]]} sw={2.2} jitter={0.3} opacity={0.6} />
    <Ticks x={104} y={106} r={78} n={4} from={-140} to={-60} len={8} />
    {!bare && (
      <>
        <Snowflake x={178} y={30} s={1} />
        <Snowflake x={84} y={186} s={0.7} />
        <Sparkle x={140} y={18} s={0.45} fill={MK.ice} />
      </>
    )}
  </>
);


export const CW_E_RECIPES: Record<string, Recipe> = { crab3, gannet2, otter2, lobster2, badger2, mackerel2 };
export const CW_E_SCENES: Record<string, Scene> = { 'crab3-207': crab3Rare };
