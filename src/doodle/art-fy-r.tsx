// Set 2 Fylde evolution art: Big Chill Cod / Cod Almighty (cod line) and Honk Squadron / Pink Typhoon (goose line).
import type { ReactNode } from 'react';
import type { Recipe } from './monsters';
import type { Scene } from './scenekit';
import { Blob, Blush, Eye, Icicle, Ink, Leaf, Line, Mouth, Poly, Shape, Snowflake, Sparkle, Ticks, usePen } from './parts';
import { Boat, Cloud, FarGull, LatticeTower, Mon, Sky, Tone, Water } from './scenekit';

type P = [number, number];

function Dot({ cx, cy, r, fill }: { cx: number; cy: number; r: number; fill?: string }) {
  const pen = usePen();
  return <circle cx={cx} cy={cy} r={r} fill={fill ? pen.fill(fill) : pen.ink} />;
}

function Txt({ x, y, size, children, rot = 0, fill }: { x: number; y: number; size: number; children: ReactNode; rot?: number; fill?: string }) {
  const pen = usePen();
  return (
    <text x={x} y={y} fontSize={size} fontFamily="Permanent Marker, cursive" textAnchor="middle" fill={pen.redpen ? pen.ink : fill ?? pen.ink} transform={rot ? `rotate(${rot} ${x} ${y})` : undefined}>
      {children}
    </text>
  );
}

// ───────────────────────────── cod line

const CD = { body: '#c4b77f', spot: '#8f8352', belly: '#f4f0dc', fin: '#a89a62', ice: '#d3f1ff', ice2: '#a8dcf6', ice3: '#7fc3ea', fork: '#e9c98a' };

/** An ice-armour plate: a faceted pale-blue slab with a glint. */
function Plate({ pts, fill = CD.ice, glint }: { pts: P[]; fill?: string; glint?: [P, P] }) {
  return (
    <g>
      <Poly pts={pts} fill={fill} sw={3.2} />
      {glint && <Line pts={glint} sw={2.4} color="#ffffff" jitter={0} />}
    </g>
  );
}

/** A wooden chip fork: a little two-pronged stick. */
function ChipFork({ x, y, s = 1, rot = 0 }: { x: number; y: number; s?: number; rot?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <Poly pts={[[-3, 0], [3, 0], [3.4, -14], [4, -26], [1.4, -26], [0.6, -16], [-0.6, -16], [-1.4, -26], [-4, -26], [-3.4, -14]]} fill={CD.fork} sw={2.4} />
    </g>
  );
}

/** The armoured cod body, drawn head-left in the base cod's frame. `big` = the titan. */
function ArmouredCod({ big }: { big?: boolean }) {
  const k = big ? 1 : 0;
  return (
    <g>
      {/* ice-blade tail */}
      <Poly pts={[[156, 124], [194, 88 - k * 10], [184, 122], [200, 166 + k * 10], [156, 138]]} fill={CD.ice2} sw={4} />
      <Line pts={[[170, 112], [186, 100]]} sw={2.2} color="#fff" jitter={0} />
      {/* crystal dorsal fins */}
      <Poly pts={[[58, 104], [64, 70 - k * 10], [76, 88], [84, 62 - k * 12], [96, 98]]} fill={CD.ice2} sw={3.6} />
      <Poly pts={[[96, 98], [106, 66 - k * 12], [116, 84], [126, 70 - k * 10], [134, 102]]} fill={CD.ice2} sw={3.6} />
      <Poly pts={[[132, 104], [146, 84 - k * 8], [160, 118]]} fill={CD.ice2} sw={3.6} />
      {/* belly fins as icicle spikes */}
      <Poly pts={[[96, 154], [104, 180 + k * 4], [114, 156]]} fill={CD.ice2} sw={3.2} />
      <Poly pts={[[126, 150], [136, 172 + k * 4], [144, 144]]} fill={CD.ice2} sw={3.2} />
      {/* body */}
      <Shape pts={[[22, 124], [38, 102], [80, 94], [130, 98], [164, 120], [164, 138], [130, 156], [80, 162], [38, 152]]} fill={CD.body} sketch />
      <Ink d="M40,152 Q80,166 130,156 L150,144 Q100,152 46,140 Z" fill={CD.belly} sw={0} />
      {[[96, 128], [150, 128], [122, 132], [110, 146], [138, 146]].map(([x, y], i) => (
        <Dot key={i} cx={x} cy={y} r={2.6} fill={CD.spot} />
      ))}
      {/* back armour plates */}
      <Plate pts={[[72, 98], [100, 92], [132, 98], [128, 116], [100, 112], [76, 116]]} glint={[[82, 102], [98, 99]]} />
      <Plate pts={[[132, 100], [162, 120], [150, 128], [128, 116]]} fill={CD.ice2} />
      {big && <Plate pts={[[100, 112], [128, 116], [150, 128], [146, 140], [104, 134]]} fill={CD.ice} glint={[[110, 120], [124, 122]]} />}
      <Line pts={[[54, 122], [100, 134], [160, 130]]} sw={2.6} color="#f8f6ea" jitter={0} />
      {/* shoulder pauldron over the gill */}
      <Plate pts={[[54, 102], [78, 96], [84, 122], [74, 152], [56, 148], [64, 124]]} fill={CD.ice2} glint={[[62, 106], [74, 102]]} />
      {/* helmet with a brow ridge */}
      <Plate pts={[[20, 120], [28, 102], [46, 90], [62, 90], [58, 104], [44, 102], [30, 108]]} glint={[[32, 102], [44, 95]]} />
      {big && <Poly pts={[[46, 90], [52, 74], [58, 90]]} fill={CD.ice} sw={3} />}
      {/* the fin, still crossed like arms, now in an ice gauntlet */}
      <Shape pts={[[70, 130], [98, 128], [102, 140], [74, 144]]} fill={CD.fin} />
      <Plate pts={[[82, 128], [100, 126], [104, 142], [86, 144]]} fill={CD.ice} />
      {/* snooty face */}
      <Eye x={42} y={116} r={10} kind="sleepy" look={[-0.4, -0.4]} lid={CD.body} brow={big ? -1 : undefined} />
      <Mouth x={28} y={134} w={12} kind="smirk" />
      <Blush x={48} y={134} r={4.5} />
      <Line pts={[[34, 148], [34, 158]]} sw={2.6} />
      <Icicle x={34} y={158} len={12} w={6} />
      <Icicle x={88} y={161} len={11} w={5} />
      <Icicle x={60} y={152} len={9} w={4} />
    </g>
  );
}

/** A chippy fryer basket that just went out. */
function Fryer({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <Poly pts={[[-22, -10], [22, -10], [18, 12], [-18, 12]]} fill="#c9ccd6" sw={3} />
      {[-12, -4, 4, 12].map((dx) => (
        <Line key={dx} pts={[[dx, -8], [dx * 0.85, 10]]} sw={1.4} jitter={0} opacity={0.7} />
      ))}
      <Line pts={[[22, -6], [40, -14]]} sw={4} jitter={0} />
      <Icicle x={-12} y={12} len={8} w={4} />
      <Icicle x={8} y={12} len={10} w={4} />
      <Poly pts={[[-22, -10], [22, -10], [18, -4], [-18, -4]]} fill={CD.ice} sw={2.4} />
    </g>
  );
}

const cod2: Recipe = ({ bare }) => (
  <>
    {!bare && (
      <>
        <Snowflake x={176} y={28} s={1} />
        <Snowflake x={28} y={40} s={0.7} />
        <Snowflake x={186} y={186} s={0.6} />
        <Fryer x={42} y={176} s={0.95} />
        <Txt x={44} y={152} size={11} rot={-10} fill="#3f6fd8">fzzt…</Txt>
      </>
    )}
    {/* frosty breath / cold aura */}
    <Line pts={[[10, 70], [22, 64], [16, 56], [28, 50]]} sw={2.6} color="#7fc3ea" jitter={0.4} />
    <g transform="translate(-6 -16) rotate(-12 100 130) scale(1.08)">
      <ArmouredCod />
    </g>
    <Txt x={60} y={30} size={15} rot={-14} fill="#3f6fd8">HMPH.</Txt>
    <Sparkle x={150} y={56} s={0.5} fill="#ffffff" />
  </>
);

/** The crown: an ice band bristling with chip forks. */
function ForkCrown() {
  return (
    <g>
      {[[-20, -30], [-10, -14], [0, 0], [10, 14], [20, 30]].map(([dx, r], i) => (
        <ChipFork key={i} x={dx} y={-2} s={i === 2 ? 1.05 : 0.9} rot={r} />
      ))}
      <Poly pts={[[-24, -6], [24, -6], [22, 6], [-22, 6]]} fill={CD.ice} sw={3} />
      <Poly pts={[[-4, -2], [0, -7], [4, -2], [0, 3]]} fill="#ff6b8a" sw={2} />
      <Line pts={[[-18, -2], [-8, -3]]} sw={2} color="#fff" jitter={0} />
    </g>
  );
}

const cod3: Recipe = ({ bare }) => (
  <>
    {!bare && (
      <>
        {/* the ice it is bursting up through */}
        <Poly pts={[[20, 200], [34, 160], [48, 200]]} fill={CD.ice} sw={3} />
        <Poly pts={[[150, 200], [170, 150], [186, 200]]} fill={CD.ice2} sw={3} />
        <Poly pts={[[176, 200], [192, 168], [204, 200]]} fill={CD.ice} sw={3} />
        <Snowflake x={180} y={40} s={1} />
        <Snowflake x={24} y={96} s={0.8} />
      </>
    )}
    {/* cold aura behind the titan */}
    {!bare && <Blob cx={116} cy={100} rx={84} ry={80} fill="#eaf8ff" sw={2.4} />}
    {!bare && <Blob cx={116} cy={100} rx={66} ry={62} fill="#d3f1ff" sw={0} />}
    {/* the fish bursting up out of the sea, head high */}
    <g transform="translate(108 120) rotate(25) scale(1.12) translate(-110 -128)">
      <ArmouredCod big />
    </g>
    {/* the icy spray it burst out of */}
    <Poly pts={[[96, 200], [112, 170], [124, 186], [138, 160], [150, 184], [166, 166], [176, 200]]} fill={CD.ice} sw={3.2} />
    <Line pts={[[116, 180], [122, 176]]} sw={2} color="#fff" jitter={0} />
    {/* crown of chip forks, sat on the helmet */}
    <g transform="translate(66 42) rotate(18) scale(1.15)">
      <ForkCrown />
    </g>
    {/* batter thrown at it, frozen solid mid-air and bouncing off */}
    {/* a ladle of batter, frozen solid and bouncing off */}
    <Blob cx={18} cy={186} rx={11} ry={7} fill="#fff2b8" sw={3} wob={0.2} />
    <Blob cx={62} cy={190} rx={7} ry={5} fill="#fff2b8" sw={2.6} wob={0.2} />
    <Ticks x={40} y={190} r={16} n={3} from={-160} to={-20} len={6} />
    <Txt x={30} y={150} size={18} rot={-10} fill="#d7263d">NOT</Txt>
    <Txt x={38} y={168} size={12} rot={-8} fill="#d7263d">battered.</Txt>
    <Ticks x={66} y={36} r={30} n={4} from={-170} to={-10} len={7} />
    <Sparkle x={112} y={28} s={0.5} fill="#ffffff" />
  </>
);

// ───────────────────────────── goose line

const GS = { body: '#c6b9ab', belly: '#efe6dc', wing: '#9e9184', dark: '#6d5f55', tail: '#7b6e64', pink: '#ff8fc2', strap: '#8a5a3c', glass: '#bfe8ff', scarf: '#ff5f9e', grass: '#9be38f', grass2: '#6dbb63' };

/** A small far-off goose in the V. */
function MiniGoose({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <Line pts={[[-2, 0], [8, -12], [16, -18]]} sw={3} jitter={0.3} />
      <Line pts={[[-2, 0], [8, 10], [16, 16]]} sw={3} jitter={0.3} />
      <Blob cx={0} cy={0} rx={10} ry={5} fill={GS.body} sw={2.4} />
      <Line pts={[[-8, -1], [-18, -3]]} sw={3.4} jitter={0} />
      <Poly pts={[[-18, -5], [-25, -3], [-18, -1]]} fill={GS.pink} sw={1.8} />
    </g>
  );
}

/** Aviator goggles: strap round the head, two round lenses. */
function Goggles({ x, y, r = 8, up }: { x: number; y: number; r?: number; up?: boolean }) {
  return (
    <g>
      <Line pts={[[x - r * 2.2, y], [x + r * 2.6, y + 2]]} sw={5} color={GS.strap} jitter={0} />
      <circle cx={x - r * 1.05} cy={y} r={r} fill={up ? GS.glass : 'none'} stroke="#1d1a2b" strokeWidth={3.2} />
      <circle cx={x + r * 1.05} cy={y} r={r} fill={up ? GS.glass : 'none'} stroke="#1d1a2b" strokeWidth={3.2} />
      {up && <Line pts={[[x - r * 1.4, y - r * 0.4], [x - r * 0.9, y - r * 0.7]]} sw={2} color="#fff" jitter={0} />}
    </g>
  );
}

const goose2: Recipe = ({ bare }) => (
  <>
    {/* the squadron in a V behind */}
    {!bare && (
      <>
        <Leaf x={70} y={176} s={0.9} rot={-20} />
        <Leaf x={30} y={150} s={0.7} rot={160} />
      </>
    )}
    {/* back wing raised high */}
    <Poly pts={[[108, 92], [116, 50], [140, 6], [154, 12], [148, 22], [166, 22], [156, 34], [174, 38], [160, 50], [176, 58], [156, 66], [146, 94]]} fill={GS.wing} sw={4} />
    <Poly pts={[[140, 6], [154, 12], [148, 22], [166, 22], [156, 34], [174, 38], [160, 50], [176, 58], [162, 62], [156, 52], [148, 42], [146, 28]]} fill={GS.dark} sw={3} />
    <Line pts={[[124, 50], [140, 40]]} sw={2.2} jitter={0.4} />
    <Line pts={[[128, 70], [148, 62]]} sw={2.2} jitter={0.4} />
    {/* tail and trailing pink feet */}
    <Shape pts={[[150, 104], [184, 96], [178, 120], [152, 122]]} fill={GS.tail} />
    <Poly pts={[[160, 128], [186, 124], [172, 138]]} fill={GS.pink} sw={3} />
    <Poly pts={[[154, 132], [178, 136], [160, 146]]} fill={GS.pink} sw={3} />
    {/* body */}
    <Ink d="M58,108 Q70,82 116,84 Q160,88 162,112 Q156,134 110,136 Q70,136 58,108Z" fill={GS.body} sketch />
    <Blob cx={104} cy={124} rx={38} ry={10} fill={GS.belly} sw={0} />
    {/* scarf streaming back */}
    <Ink d="M62,94 Q90,88 112,86 Q132,84 146,90 L140,98 Q126,92 112,96 Q90,104 66,106Z" fill={GS.scarf} sw={3.2} />
    {/* front wing, swept down and back */}
    <Poly pts={[[82, 104], [128, 100], [136, 130], [150, 156], [138, 156], [140, 170], [126, 166], [124, 182], [112, 172], [104, 186], [98, 160], [88, 132]]} fill={GS.wing} sw={4} />
    <Poly pts={[[136, 130], [150, 156], [138, 156], [140, 170], [126, 166], [124, 182], [112, 172], [104, 186], [100, 168], [114, 158], [126, 146]]} fill={GS.dark} sw={3} />
    <Line pts={[[98, 118], [120, 116]]} sw={2.2} jitter={0.4} />
    <Line pts={[[102, 136], [124, 132]]} sw={2.2} jitter={0.4} />
    {/* neck stretched forward, the leader */}
    <Ink d="M64,104 Q50,84 46,62 Q48,50 60,52 Q62,74 78,96Z" fill={GS.dark} />
    <Blob cx={50} cy={50} rx={22} ry={18} fill={GS.dark} sketch />
    {/* beak open: HONK */}
    <Shape pts={[[32, 44], [6, 42], [4, 48], [30, 52]]} fill={GS.pink} tension={0.5} />
    <Shape pts={[[32, 56], [10, 60], [12, 64], [32, 62]]} fill={GS.pink} tension={0.5} />
    <Line pts={[[28, 42], [28, 54]]} sw={3} jitter={0} />
    <Eye x={50} y={50} r={8} kind="googly" look={[-0.6, 0]} />
    <Goggles x={52} y={36} r={7} up />
    <Ticks x={8} y={52} r={10} n={3} from={-220} to={-140} len={9} />
    <Txt x={56} y={32} size={20} rot={-12}>HONK!</Txt>
    {/* the squadron, in a V behind the leader */}
    <MiniGoose x={172} y={86} s={0.95} />
    <MiniGoose x={192} y={68} s={0.75} />
    <MiniGoose x={164} y={150} s={0.95} />
    <MiniGoose x={186} y={170} s={0.75} />
    <Txt x={178} y={118} size={10} rot={-6}>honk</Txt>
  </>
);

/** Marsh grass, bent flat by the downdraught. */
function FlatGrass({ x, y, s = 1, dir = 1 }: { x: number; y: number; s?: number; dir?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${dir * s} ${s})`}>
      <Shape pts={[[0, 0], [24, -6], [36, -4], [22, -2], [6, 4]]} fill={GS.grass} sw={2.6} />
      <Shape pts={[[2, 2], [20, -12], [30, -14], [18, -6], [8, 4]]} fill={GS.grass2} sw={2.6} />
    </g>
  );
}

const goose3: Recipe = ({ bare }) => (
  <>
    {/* the typhoon of wind and leaves under it */}
    {!bare && (
      <>
        <FlatGrass x={10} y={192} s={1} dir={-1} />
        <FlatGrass x={36} y={196} s={0.9} dir={-1} />
        <FlatGrass x={164} y={194} s={1} />
        <FlatGrass x={190} y={190} s={0.9} />
      </>
    )}
    <Line pts={[[30, 168], [70, 154], [130, 154], [170, 166], [150, 182], [100, 188], [56, 180], [70, 168], [110, 166], [140, 172]]} sw={6.5} jitter={0.3} />
    <Line pts={[[30, 168], [70, 154], [130, 154], [170, 166], [150, 182], [100, 188], [56, 180], [70, 168], [110, 166], [140, 172]]} sw={3} color={GS.grass} jitter={0} />
    <Leaf x={30} y={140} s={1.1} rot={-160} />
    <Leaf x={170} y={140} s={1.1} rot={-20} />
    <Leaf x={150} y={186} s={0.8} rot={10} />
    <Leaf x={46} y={184} s={0.8} rot={190} />
    {/* two enormous wings mid-downstroke, pink-tipped */}
    {[1, -1].map((d) => (
      <g key={d} transform={d < 0 ? 'translate(200 0) scale(-1 1)' : undefined}>
        <Poly pts={[[118, 96], [150, 56], [192, 18], [204, 32], [192, 40], [206, 54], [192, 62], [206, 78], [190, 84], [202, 102], [184, 106], [192, 124], [170, 122], [168, 136], [146, 128], [124, 124]]} fill={GS.wing} sw={4.2} />
        <Poly pts={[[192, 18], [204, 32], [192, 40], [206, 54], [192, 62], [206, 78], [190, 84], [202, 102], [184, 106], [192, 124], [176, 122], [178, 108], [170, 94], [178, 80], [174, 64], [182, 48], [178, 34]]} fill={GS.pink} sw={3} />
        <Line pts={[[136, 84], [170, 62]]} sw={2.4} jitter={0.4} />
        <Line pts={[[140, 104], [172, 92]]} sw={2.4} jitter={0.4} />
        <Line pts={[[140, 118], [164, 114]]} sw={2.4} jitter={0.4} />
        {/* motion arcs */}
        <Line pts={[[178, 16], [196, 20], [210, 32]]} sw={2.2} jitter={0} opacity={0.6} />
      </g>
    ))}
    {/* big pink feet dangling */}
    <Line pts={[[88, 142], [84, 166]]} sw={5} />
    <Line pts={[[112, 142], [116, 166]]} sw={5} />
    <Poly pts={[[66, 176], [84, 162], [100, 176]]} fill={GS.pink} sw={3.4} />
    <Poly pts={[[100, 176], [116, 162], [134, 176]]} fill={GS.pink} sw={3.4} />
    {/* body */}
    <Ink d="M64,110 Q66,80 100,78 Q134,80 136,110 Q136,148 100,150 Q64,148 64,110Z" fill={GS.body} sketch />
    <Blob cx={100} cy={128} rx={26} ry={18} fill={GS.belly} sw={0} />
    <Line pts={[[86, 118], [92, 124], [98, 118]]} sw={1.8} jitter={0} opacity={0.5} />
    <Line pts={[[102, 132], [108, 138], [114, 132]]} sw={1.8} jitter={0} opacity={0.5} />
    {/* scarf whipping in the gale */}
    <Ink d="M80,86 Q100,94 120,86 Q140,80 150,64 L158,70 Q148,92 128,98 Q100,106 80,96Z" fill={GS.scarf} sw={3.2} />
    {/* neck and head, honking down at the marsh */}
    <Ink d="M88,90 Q84,62 90,44 L106,44 Q104,64 112,90Z" fill={GS.dark} />
    <Blob cx={96} cy={38} rx={24} ry={20} fill={GS.dark} sketch />
    <Shape pts={[[76, 36], [40, 30], [36, 38], [74, 44]]} fill={GS.pink} tension={0.5} />
    <Shape pts={[[76, 48], [44, 54], [46, 60], [78, 54]]} fill={GS.pink} tension={0.5} />
    <Line pts={[[70, 32], [70, 48]]} sw={3} jitter={0} />
    <Eye x={94} y={40} r={9} kind="angry" look={[-0.6, 0.1]} />
    <Eye x={110} y={40} r={7} kind="angry" look={[-0.6, 0.1]} />
    <Goggles x={100} y={24} r={7} up />
    <Ticks x={38} y={44} r={12} n={3} from={-220} to={-140} len={10} />
    <Txt x={44} y={32} size={20} rot={-10}>HONK!!</Txt>
    <Sparkle x={160} y={160} s={0.5} fill="#ffd1e6" />
  </>
);

export const FY_R_RECIPES: Record<string, Recipe> = { cod2, cod3, goose2, goose3 };

// ───────────────────────────── 290 Cod Almighty · "Frozen Fleetwood"

function FrozenBoat({ x, y, s = 1, hull }: { x: number; y: number; s?: number; hull: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <Boat x={0} y={0} hull={hull} />
      <Poly pts={[[-20, 6], [20, 6], [16, 12], [-16, 12]]} fill={CD.ice} sw={2.4} />
      <Icicle x={-10} y={6} len={8} w={4} />
      <Icicle x={6} y={6} len={10} w={4} />
      <Ink d="M-6,-30 Q0,-34 6,-30 L4,-24 Q0,-26 -4,-24Z" fill="#fff" sw={2} offset={false} />
    </g>
  );
}

function ChippyVan({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <Poly pts={[[-30, -24], [14, -24], [30, -10], [30, 8], [-30, 8]]} fill="#fff3b0" sw={3} />
      <Poly pts={[[14, -22], [27, -10], [14, -10]]} fill="#bfe8ff" sw={2.2} />
      <Poly pts={[[-26, -18], [6, -18], [6, -4], [-26, -4]]} fill="#ff8a6b" sw={2.2} />
      <Txt x={-10} y={-7} size={8} fill="#fffaf0">CHIPS</Txt>
      <Blob cx={-16} cy={10} rx={6} ry={6} fill="#4a4458" sw={2.4} />
      <Blob cx={18} cy={10} rx={6} ry={6} fill="#4a4458" sw={2.4} />
      {[[-36, -14], [-40, -4], [-36, 4]].map(([lx, ly], i) => (
        <Line key={i} pts={[[lx, ly], [lx - 12, ly]]} sw={2.2} jitter={0} />
      ))}
    </g>
  );
}

const cod3Rare: Scene = {
  w: 220,
  h: 200,
  title: 'Frozen Fleetwood',
  draw: () => (
    <>
      <Sky w={220} h={200} top="#8fb4e6" bottom="#e8f6ff" />
      <Cloud x={40} y={24} s={0.8} fill="#dfe9f6" />
      <Cloud x={190} y={30} s={0.7} fill="#dfe9f6" />
      {/* Blackpool Tower, far down the coast */}
      <LatticeTower x={198} base={104} top={60} w={14} />
      {/* the Irish Sea, freezing over in rings */}
      <Water y={100} w={220} h={200} fill="#9fd0ef" amp={3} period={20} />
      <Tone d="M-6,120 Q110,108 226,124 L226,140 Q110,128 -6,140Z" fill="#d3f1ff" opacity={0.8} />
      <Tone d="M-6,154 Q110,142 226,158 L226,170 Q110,160 -6,172Z" fill="#d3f1ff" opacity={0.8} />
      {/* Fleetwood fish dock on the left */}
      <Ink d="M-6,100 L56,100 L56,206 L-6,206Z" fill="#b4ab99" sw={3.2} />
      <Line pts={[[-6, 118], [56, 118]]} sw={2} jitter={0} opacity={0.6} />
      <Line pts={[[-6, 140], [56, 140]]} sw={2} jitter={0} opacity={0.6} />
      <Ink d="M-6,78 L30,78 L30,100 L-6,100Z" fill="#e7dccb" sw={3} />
      <Poly pts={[[-8, 80], [12, 64], [32, 80]]} fill="#7d8597" sw={3} />
      <Txt x={13} y={93} size={6}>FISH DOCK</Txt>
      {/* the chippy van legging it along the dock */}
      <ChippyVan x={28} y={98} s={0.62} />
      {/* fishing boats frozen in */}
      <FrozenBoat x={74} y={122} s={0.8} hull="#ff8a6b" />
      <FrozenBoat x={200} y={140} s={0.75} hull="#6bc7ff" />
      <FarGull x={150} y={20} s={0.55} />
      {/* ice heaving up round the titan */}
      <Poly pts={[[70, 206], [86, 160], [100, 206]]} fill="#d3f1ff" sw={3} />
      <Poly pts={[[176, 206], [196, 162], [212, 206]]} fill="#a8dcf6" sw={3} />
      <Mon id="cod3" x={44} y={10} s={0.88} />
      <Snowflake x={26} y={50} s={0.6} />
      <Snowflake x={206} y={180} s={0.6} />
      <Sparkle x={130} y={186} s={0.4} fill="#fff" />
    </>
  ),
};

// ───────────────────────────── 292 Pink Typhoon · "The Big Flap"

function Cow({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {[-10, -4, 6, 12].map((lx) => (
        <Line key={lx} pts={[[lx, 4], [lx, 14]]} sw={2.6} jitter={0} />
      ))}
      <Blob cx={0} cy={0} rx={16} ry={9} fill="#fffaf0" sw={2.6} />
      <Blob cx={4} cy={-2} rx={5} ry={4} fill="#3b3848" sw={0} />
      <Blob cx={-18} cy={-6} rx={7} ry={6} fill="#fffaf0" sw={2.4} />
      <Blob cx={-21} cy={-3} rx={4} ry={3} fill="#ffb3c7" sw={1.8} />
      <circle cx={-17} cy={-9} r={1.4} fill="#1d1a2b" />
      {/* the salute */}
      <Line pts={[[-12, 2], [-22, -10], [-16, -14]]} sw={2.6} jitter={0} smoothIt={false} />
    </g>
  );
}

const goose3Rare: Scene = {
  w: 220,
  h: 200,
  title: 'The Big Flap',
  draw: () => (
    <>
      <Sky w={220} h={200} top="#ffb3d1" bottom="#fff1d6" />
      <Cloud x={30} y={26} s={0.7} fill="#ffe1ec" />
      <Cloud x={196} y={40} s={0.6} fill="#ffe1ec" />
      {/* the far squadron */}
      {[[150, 18], [162, 24], [174, 30], [138, 24], [126, 30]].map(([x, y], i) => (
        <FarGull key={i} x={x} y={y} s={0.35} />
      ))}
      {/* the salt marsh, creeks and flattened grass */}
      <Ink d="M-6,118 Q110,108 226,118 L226,206 L-6,206Z" fill="#a9d98a" sw={3} />
      <Tone d="M-6,150 Q40,140 90,156 Q140,170 226,150 L226,164 Q140,182 90,170 Q40,154 -6,166Z" fill="#9fd0ef" />
      {[[10, 132], [40, 128], [180, 130], [206, 136], [20, 184], [196, 186], [150, 196]].map(([x, y], i) => (
        <FlatGrass key={i} x={x} y={y} s={0.7} dir={x < 110 ? -1 : 1} />
      ))}
      {/* the cows, saluting */}
      <Cow x={26} y={108} s={0.8} />
      <Cow x={196} y={110} s={0.75} />
      <Cow x={176} y={178} s={0.9} />
      <Mon id="goose3" x={18} y={0} s={0.92} />
    </>
  ),
};

export const FY_R_SCENES: Record<string, Scene> = { 'cod3-290': cod3Rare, 'goose3-292': goose3Rare };
