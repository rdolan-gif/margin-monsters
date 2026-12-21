// Doodle recipes and scene art for the new manchester monsters (milestone 2).
import type { Recipe } from './monsters';
import type { Scene } from './scenekit';
import { Bricks, Cloud, Mon, Note, Rain, Ripples, Sky, Water, Windows } from './scenekit';
import {
  Blob, BirdLeg, Blush, Bolt, Drop, Eye, Flame, Ground, INK, Icicle, Ink, Leaf, Line, Mouth, Pebble, Poly, Scribble, Shape, Snowflake, Sparkle, Stub, Swirl, Ticks, Wing, Wisp, blob, usePen,
} from './parts';

type P = [number, number];

/** A soft un-outlined glow (vanishes under the red pen). */
function Glow({ cx, cy, r, fill, opacity = 0.4 }: { cx: number; cy: number; r: number; fill: string; opacity?: number }) {
  const pen = usePen();
  if (pen.redpen) return null;
  return <circle cx={cx} cy={cy} r={r} fill={fill} opacity={opacity} />;
}

/** Plain text in the pen's ink. */
function Scrawl({ x, y, size, text, rot = 0, font = 'Permanent Marker, cursive', fill }: { x: number; y: number; size: number; text: string; rot?: number; font?: string; fill?: string }) {
  const pen = usePen();
  return (
    <text x={x} y={y} fontSize={size} fontFamily={font} textAnchor="middle" fill={fill ? pen.fill(fill) : pen.ink} stroke={fill ? pen.ink : undefined} strokeWidth={fill ? 0.7 : undefined} transform={rot ? `rotate(${rot} ${x} ${y})` : undefined}>
      {text}
    </text>
  );
}

function Heart({ x, y, s = 1, fill = '#ff6b8a' }: { x: number; y: number; s?: number; fill?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <Ink d="M0,6 C-11,-1 -8,-11 0,-5 C8,-11 11,-1 0,6Z" fill={fill} sw={2.6} offset={false} />
    </g>
  );
}

// ───────────────────────────── 048 Frozen Stiff · Canal Heron · frost

const heron: Recipe = ({ bare }) => (
  <>
    {!bare && (
      <>
        {/* the frozen canal it has been staring at since Tuesday */}
        <Ink d={blob(108, 184, 74, 9, { wob: 0.03 })} fill="#dcf6fb" sw={3} />
        <Line pts={[[60, 184], [74, 182], [80, 187]]} sw={1.6} jitter={0} opacity={0.6} />
        <Line pts={[[140, 181], [152, 186], [166, 183]]} sw={1.6} jitter={0} opacity={0.6} />
        {/* the fish, under the ice, having a lovely time */}
        <g transform="translate(150 186) scale(0.5)">
          <Ink d="M-14,0 Q0,-9 14,0 Q0,9 -14,0Z" fill="#ffb98a" sw={3} />
          <Poly pts={[[-14, 0], [-22, -6], [-22, 6]]} fill="#ffb98a" sw={2.6} />
          <circle cx={7} cy={-1} r={2} fill={INK} />
        </g>
        <Snowflake x={34} y={48} s={0.9} />
        <Snowflake x={176} y={118} s={0.65} />
        <Sparkle x={52} y={86} s={0.4} fill="#d3f1ff" />
      </>
    )}
    {/* tail */}
    <Shape pts={[[66, 122], [36, 146], [46, 152], [72, 136]]} fill="#8e96a8" />
    {/* the longest legs on the canal */}
    <BirdLeg x={92} y={134} len={48} fill="#d8bf7a" toe={9} lean={-2} />
    <BirdLeg x={110} y={134} len={48} fill="#d8bf7a" toe={9} lean={2} />
    <Blob cx={96} cy={116} rx={40} ry={26} rot={-16} fill="#b7c0cf" sketch />
    <Wing cx={86} cy={114} rx={32} ry={14} rot={-14} fill="#9aa3b6" feathers={3} featherColor="#5f6a82" />
    <Scribble x={64} y={104} w={22} h={8} n={5} color="#93dbea" opacity={0.9} sw={2.4} />
    {/* frost on the wing */}
    <Icicle x={70} y={126} len={13} w={6} />
    <Icicle x={84} y={128} len={9} w={5} />
    <Icicle x={98} y={128} len={15} w={6} />
    {/* scraggy chest plumes */}
    <Shape pts={[[118, 98], [134, 110], [132, 134], [126, 126], [121, 138], [114, 122]]} fill="#eef1f6" />
    {/* long S-neck */}
    <Ink d="M112,106 Q138,94 128,76 Q118,62 126,48 L142,50 Q132,62 142,76 Q154,100 128,114Z" fill="#e8ecf3" />
    <Line pts={[[134, 66], [136, 76], [140, 86]]} sw={2.2} jitter={0.3} opacity={0.7} />
    {/* head, with a little drift of snow settled on top */}
    <Blob cx={136} cy={44} rx={19} ry={14} fill="#eef1f6" sketch />
    <Shape pts={[[121, 40], [134, 33], [150, 38], [138, 42]]} fill="#2f2c3a" sw={3} />
    <Line pts={[[124, 38], [104, 32], [92, 38]]} sw={3} />
    <Blob cx={134} cy={30} rx={11} ry={4.5} fill="#ffffff" sw={2.6} />
    {/* dagger beak, with icicles on it */}
    <Poly pts={[[150, 40], [190, 48], [150, 54]]} fill="#f2c94c" sw={3.6} />
    <Line pts={[[152, 47], [182, 48]]} sw={1.6} jitter={0} />
    <Icicle x={166} y={52} len={14} w={5} />
    <Icicle x={178} y={50} len={9} w={4} />
    <Eye x={140} y={44} r={7.5} kind="wide" look={[0.7, 0.5]} />
    <Line pts={[[132, 35], [148, 37]]} sw={3} color="#93dbea" jitter={0.3} />
    <Blush x={132} y={54} r={5} />
  </>
);

// ───────────────────────────── 049 One for Sorrow · Magpie · spook

const MP = { black: '#2c2a38', wing: '#363445', white: '#fbfbff', sheen: '#5ec2b7', sheen2: '#8a8cff' };

const magpie: Recipe = ({ bare }) => (
  <>
    {!bare && (
      <>
        <Ground x={110} y={188} w={80} />
        <Sparkle x={178} y={30} s={0.5} fill="#e3d6ff" />
        <Sparkle x={20} y={150} s={0.4} />
      </>
    )}
    {/* Kevin: the imaginary second magpie, for "two for joy" */}
    <g transform="translate(40 92) rotate(-8)">
      <Shape pts={[[0, -24], [14, -16], [18, 0], [20, 22], [10, 14], [2, 22], [-6, 14], [-16, 22], [-15, 2], [-12, -16]]} fill="#e3d6ff" sw={3} />
      <Poly pts={[[15, -14], [27, -10], [15, -6]]} fill="#e3d6ff" sw={2.4} />
      <Blob cx={-1} cy={4} rx={8} ry={10} fill="#f6f1ff" sw={2} />
      <circle cx={4} cy={-13} r={2.4} fill={INK} />
      <circle cx={12} cy={-13} r={1.8} fill={INK} />
      <Line pts={[[2, -6], [6, -4], [10, -6]]} sw={1.8} jitter={0} />
      <Line pts={[[-18, -28], [-12, -32]]} sw={1.8} jitter={0} opacity={0.6} />
      <Line pts={[[22, -26], [28, -30]]} sw={1.8} jitter={0} opacity={0.6} />
    </g>
    {/* long glossy tail */}
    <Shape pts={[[78, 146], [34, 178], [40, 188], [56, 184], [92, 158]]} fill={MP.black} />
    <Line pts={[[44, 180], [78, 154]]} sw={3} color={MP.sheen} jitter={0} />
    <Line pts={[[50, 184], [82, 160]]} sw={2} color={MP.sheen2} jitter={0} />
    <BirdLeg x={102} y={160} len={20} fill="#3b3848" toe={7} />
    <BirdLeg x={122} y={160} len={20} fill="#3b3848" toe={7} lean={2} />
    <Blob cx={112} cy={128} rx={36} ry={37} fill={MP.black} sketch pinch={0.2} />
    <Blob cx={122} cy={138} rx={21} ry={24} fill={MP.white} />
    <Wing cx={94} cy={128} rx={15} ry={28} rot={18} fill={MP.wing} feathers={2} featherColor={MP.sheen} />
    {/* the white shoulder patch */}
    <Blob cx={92} cy={112} rx={9} ry={14} rot={18} fill={MP.white} sw={3.2} />
    <Scribble x={86} y={136} w={14} h={7} n={4} color={MP.sheen2} opacity={0.8} rot={60} />
    {/* head */}
    <Blob cx={124} cy={76} rx={29} ry={26} fill={MP.black} sketch />
    <Poly pts={[[148, 74], [174, 80], [148, 87]]} fill="#3b3848" sw={3.8} />
    {/* a shiny ring for the hoard */}
    <circle cx={176} cy={88} r={8} fill="none" stroke={INK} strokeWidth={6} />
    <circle cx={176} cy={88} r={8} fill="none" stroke="#ffd34d" strokeWidth={2.6} />
    <Poly pts={[[171, 78], [176, 72], [181, 78], [176, 82]]} fill="#9fe8ff" sw={2.2} />
    <Sparkle x={188} y={72} s={0.35} fill="#fff" />
    {/* sad eyes, glancing back at Kevin */}
    <Eye x={118} y={70} r={10.5} kind="googly" look={[-0.7, 0.1]} brow={3} />
    <Eye x={140} y={68} r={7.5} kind="googly" look={[-0.7, 0.1]} brow={-2} />
    <Blush x={112} y={90} r={5.5} />
    {/* one for sorrow */}
    <Drop x={104} y={86} s={0.32} fill="#e3d6ff" />
  </>
);

// ───────────────────────────── 050 Puddle Jumper · Mallard · splash

const mallard: Recipe = ({ bare }) => (
  <>
    {!bare && (
      <>
        <Ink d={blob(100, 182, 72, 10, { wob: 0.03 })} fill="#8fd3ff" sw={3.2} />
        <Drop x={36} y={160} s={0.7} rot={-30} />
        <Drop x={166} y={158} s={0.6} rot={30} />
        <Drop x={54} y={146} s={0.45} rot={-20} />
        <Ticks x={100} y={178} r={60} n={4} from={-170} to={-10} len={8} />
        {[[30, 30], [60, 18], [160, 14], [186, 40], [20, 80]].map(([x, y], i) => (
          <Line key={i} pts={[[x, y], [x - 4, y + 12]]} sw={2.4} jitter={0} />
        ))}
      </>
    )}
    {/* yellow wellies, obviously */}
    <Ink d="M76,154 L94,154 L94,170 L104,170 Q110,171 110,177 L110,182 L76,182Z" fill="#ffd23f" sw={3.6} />
    <Ink d="M106,154 L124,154 L124,170 L134,170 Q140,171 140,177 L140,182 L106,182Z" fill="#ffd23f" sw={3.6} />
    <Line pts={[[76, 160], [94, 160]]} sw={2} jitter={0} />
    <Line pts={[[106, 160], [124, 160]]} sw={2} jitter={0} />
    {/* curly drake tail */}
    <Shape pts={[[58, 118], [32, 110], [36, 126], [58, 134]]} fill="#c9ccd8" />
    <Line pts={[[42, 112], [38, 100], [46, 96], [48, 104]]} sw={3} />
    <Blob cx={98} cy={130} rx={46} ry={30} fill="#d2d5e0" sketch />
    <Scribble x={66} y={140} w={30} h={8} n={6} color="#8d95ad" opacity={0.5} />
    {/* brown chest */}
    <Blob cx={130} cy={122} rx={20} ry={22} fill="#a8735a" />
    <Wing cx={86} cy={122} rx={30} ry={14} rot={-6} fill="#b7a998" feathers={3} />
    <Blob cx={100} cy={130} rx={9} ry={4.5} fill="#6b74ff" sw={2.4} />
    {/* the other wing flung up: WAHEY */}
    <Wing cx={150} cy={104} rx={10} ry={20} rot={-40} fill="#b7a998" feathers={2} />
    {/* green head and white collar */}
    <Blob cx={124} cy={74} rx={28} ry={26} fill="#3fae6a" sketch />
    <Scribble x={104} y={62} w={18} h={6} n={4} color="#c58cff" opacity={0.7} sw={2.2} />
    <Line pts={[[104, 96], [124, 101], [144, 94]]} sw={7} jitter={0.3} />
    <Line pts={[[104, 96], [124, 101], [144, 94]]} sw={3.4} color="#ffffff" jitter={0} />
    {/* bill, wide open with glee */}
    <Shape pts={[[144, 70], [176, 72], [180, 80], [148, 82]]} fill="#ffd23f" tension={0.5} />
    <Shape pts={[[146, 84], [172, 88], [150, 94]]} fill="#ffb83d" tension={0.5} sw={3.4} />
    <circle cx={160} cy={74} r={1.6} fill={INK} />
    <Eye x={118} y={68} r={10} kind="wide" look={[0.4, -0.5]} />
    <Eye x={138} y={66} r={7} kind="wide" look={[0.4, -0.5]} />
    <Blush x={112} y={86} r={5} />
  </>
);

// ───────────────────────────── 051 Caw Blimey · Carrion Crow · gust

const CR = { body: '#34323f', wing: '#2a2836', hi: '#8d8aa3' };

const crow: Recipe = ({ bare }) => (
  <>
    {!bare && (
      <>
        <Ground x={96} y={188} w={76} />
        <Swirl x={18} y={110} s={0.9} rot={-10} />
        <Line pts={[[4, 70], [30, 66], [48, 70]]} sw={2.6} opacity={0.7} />
        <Line pts={[[8, 150], [34, 146], [50, 150]]} sw={2.4} opacity={0.7} />
        <Line pts={[[150, 176], [176, 172], [196, 176]]} sw={2.2} opacity={0.6} />
        <Leaf x={176} y={138} s={0.7} rot={40} />
      </>
    )}
    {/* everything blown backwards */}
    <Shape pts={[[126, 142], [178, 150], [184, 164], [124, 158]]} fill={CR.wing} />
    <Line pts={[[140, 152], [176, 156]]} sw={1.8} color={CR.hi} jitter={0} />
    <BirdLeg x={86} y={160} len={22} fill="#3b3848" toe={7} lean={-8} />
    <BirdLeg x={106} y={160} len={22} fill="#3b3848" toe={7} lean={-2} />
    <Wing cx={136} cy={114} rx={28} ry={12} rot={16} fill={CR.wing} feathers={3} featherColor={CR.hi} />
    <Blob cx={100} cy={128} rx={36} ry={38} rot={-14} fill={CR.body} sketch />
    {/* ruffled back feathers */}
    <Poly pts={[[124, 108], [150, 102], [136, 116], [158, 118], [138, 126], [152, 136], [130, 134]]} fill={CR.body} sw={3.6} />
    <Scribble x={84} y={130} w={22} h={8} n={5} color={CR.hi} opacity={0.6} />
    {/* front wing braced against the gale */}
    <Wing cx={68} cy={126} rx={12} ry={24} rot={34} fill={CR.wing} feathers={2} featherColor={CR.hi} />
    {/* head, leaning in */}
    <Blob cx={80} cy={76} rx={29} ry={26} fill={CR.body} sketch />
    <Poly pts={[[94, 54], [118, 46], [104, 60], [124, 60], [102, 68]]} fill={CR.body} sw={3.2} />
    <Poly pts={[[56, 70], [24, 80], [56, 88]]} fill="#4d4a5c" sw={3.8} />
    <Line pts={[[50, 78], [32, 80]]} sw={1.6} color={CR.hi} jitter={0} />
    {/* squinting into it */}
    <Eye x={72} y={70} r={9.5} kind="sleepy" look={[-0.6, 0.2]} lid={CR.body} brow={-3} />
    <Eye x={93} y={68} r={7} kind="sleepy" look={[-0.6, 0.2]} lid={CR.body} brow={3} />
    <Blush x={88} y={88} r={5} />
    {/* there goes cap number twelve */}
    <g transform="rotate(24 160 44)">
      <Ink d="M138,50 Q142,32 160,32 Q176,34 178,46 Q188,48 190,54 Q166,56 138,54Z" fill="#8a7b6a" sw={3.6} />
      <Line pts={[[148, 40], [172, 38]]} sw={1.4} jitter={0.4} opacity={0.6} />
    </g>
    <Line pts={[[114, 48], [130, 44]]} sw={2.2} opacity={0.6} />
    <Line pts={[[116, 58], [134, 58]]} sw={2} opacity={0.6} />
  </>
);

// ───────────────────────────── 052 Rattery Pack · Brown Rat · zap

const RT = { fur: '#9b8471', dark: '#7d6857', belly: '#e3d2bd', pink: '#ffb3c1' };

const rat: Recipe = ({ bare }) => (
  <>
    {!bare && (
      <>
        <Ground x={100} y={188} w={90} />
        <Bolt x={28} y={40} s={0.8} rot={-16} />
        <Sparkle x={170} y={30} s={0.45} />
      </>
    )}
    {/* tail with a plug on the end */}
    <Line pts={[[66, 156], [40, 166], [24, 150], [32, 130], [22, 112]]} sw={8} />
    <Line pts={[[66, 156], [40, 166], [24, 150], [32, 130], [22, 112]]} sw={4} color={RT.pink} jitter={0} />
    <g transform="rotate(-20 22 104)">
      <Ink d="M14,96 L30,96 L30,110 L14,110Z" fill="#f4f1ea" sw={3} />
      <Line pts={[[18, 96], [18, 88]]} sw={3} jitter={0} />
      <Line pts={[[26, 96], [26, 88]]} sw={3} jitter={0} />
    </g>
    <Stub x={84} y={164} w={13} h={13} fill={RT.dark} foot={RT.pink} />
    <Stub x={114} y={164} w={13} h={13} fill={RT.dark} foot={RT.pink} />
    {/* the battery strapped on its back */}
    <g transform="rotate(-18 70 116)">
      <Ink d="M62,86 L76,86 L76,94 L62,94Z" fill="#c9ced9" sw={3} />
      <Ink d="M52,94 L86,94 L86,142 L52,142Z" fill="#fff04d" sw={3.6} />
      <Ink d="M52,122 L86,122 L86,142 L52,142Z" fill="#3b3848" sw={3} offset={false} />
      <Line pts={[[63, 108], [75, 108]]} sw={3} jitter={0} />
      <Line pts={[[69, 102], [69, 114]]} sw={3} jitter={0} />
    </g>
    <Blob cx={100} cy={134} rx={36} ry={32} fill={RT.fur} sketch pinch={0.2} />
    <Blob cx={108} cy={144} rx={20} ry={18} fill={RT.belly} />
    <Scribble x={78} y={124} w={16} h={7} n={4} color="#5d4a3a" opacity={0.5} />
    {/* static frizz */}
    <Poly pts={[[98, 64], [100, 42], [108, 58], [114, 36], [120, 56], [130, 40], [130, 62]]} fill={RT.fur} sw={3.6} />
    {/* ears */}
    <Blob cx={92} cy={62} rx={14} ry={15} fill={RT.fur} />
    <Blob cx={92} cy={63} rx={7} ry={8} fill={RT.pink} sw={2.4} />
    <Blob cx={138} cy={58} rx={12} ry={13} fill={RT.fur} />
    <Blob cx={138} cy={59} rx={6} ry={7} fill={RT.pink} sw={2.4} />
    {/* head and pointy snout */}
    <Blob cx={114} cy={86} rx={30} ry={25} fill={RT.fur} sketch />
    <Shape pts={[[134, 78], [160, 90], [162, 98], [136, 104]]} fill={RT.fur} tension={0.6} />
    <Blob cx={162} cy={94} rx={5} ry={4.5} fill={RT.pink} sw={2.6} />
    {/* whiskers, standing on end */}
    <Line pts={[[150, 90], [170, 74]]} sw={1.6} jitter={0.3} />
    <Line pts={[[152, 94], [176, 86]]} sw={1.6} jitter={0.3} />
    <Line pts={[[150, 100], [174, 104]]} sw={1.6} jitter={0.3} />
    <Eye x={110} y={80} r={10} kind="swirl" />
    <Eye x={132} y={78} r={7.5} kind="swirl" />
    <Blush x={106} y={98} r={5.5} />
    {/* chomping the cable */}
    <Line pts={[[134, 110], [164, 118], [190, 112], [198, 128]]} sw={7} />
    <Line pts={[[134, 110], [164, 118], [190, 112], [198, 128]]} sw={3.4} color="#ff6b6b" jitter={0} />
    <Mouth x={138} y={106} w={12} kind="teeth" />
    <Bolt x={170} y={106} s={0.55} rot={20} />
    <Ticks x={196} y={128} r={6} n={3} from={-150} to={-30} len={6} />
  </>
);

// ───────────────────────────── 053 Soggy Moggy · Canal-boat Cat · splash

const CC = { fur: '#f2a65a', stripe: '#c46a2a', pink: '#ff9fb5' };

const canalcat: Recipe = ({ bare }) => (
  <>
    {!bare && (
      <>
        <Ink d={blob(100, 184, 76, 8, { wob: 0.03 })} fill="#bfe4ff" sw={3} />
        {[[20, 24], [44, 60], [18, 110], [186, 70], [196, 120], [176, 150]].map(([x, y], i) => (
          <Line key={i} pts={[[x, y], [x - 4, y + 12]]} sw={2.4} jitter={0} />
        ))}
      </>
    )}
    {/* droopy soggy tail */}
    <Line pts={[[70, 160], [46, 170], [30, 180], [16, 182]]} sw={14} />
    <Line pts={[[70, 160], [46, 170], [30, 180], [16, 182]]} sw={8} color={CC.fur} jitter={0} />
    <Drop x={14} y={192} s={0.35} />
    <Stub x={84} y={166} w={14} h={12} fill={CC.fur} foot={CC.fur} />
    <Stub x={114} y={166} w={14} h={12} fill={CC.fur} foot={CC.fur} />
    <Blob cx={100} cy={136} rx={34} ry={32} fill={CC.fur} sketch />
    <Line pts={[[74, 128], [84, 132]]} sw={3} color={CC.stripe} jitter={0} />
    <Line pts={[[72, 144], [82, 146]]} sw={3} color={CC.stripe} jitter={0} />
    {/* life ring, just in case */}
    <Ink d={blob(100, 152, 48, 15, { wob: 0.02 })} fill="#fffaf0" sw={4} />
    <Ink d={blob(100, 148, 30, 6, { wob: 0.02 })} fill={CC.fur} sw={3} offset={false} />
    {[[58, 146, 62, 160], [92, 160, 92, 167], [124, 159, 128, 166], [142, 146, 146, 152]].map(([a, b, c, d], i) => (
      <Line key={i} pts={[[a, b], [c, d]]} sw={7} color="#ff5a5a" jitter={0} cap="butt" />
    ))}
    {/* the brolly */}
    <Line pts={[[146, 34], [146, 132], [144, 140], [138, 140], [136, 134]]} sw={3.4} />
    <Ink d="M100,40 Q144,-6 190,40 Q182,34 174,40 Q167,34 160,40 Q152,34 145,40 Q137,34 130,40 Q122,34 115,40 Q107,34 100,40Z" fill="#c58cff" />
    <Line pts={[[145, 10], [145, 4]]} sw={3} jitter={0} />
    <Stub x={124} y={134} w={11} h={18} rot={-116} fill={CC.fur} />
    <Blob cx={142} cy={124} rx={7} ry={6.5} fill={CC.fur} sw={3.4} />
    {/* the one drop that still found it */}
    <Drop x={82} y={30} s={0.55} />
    <Ticks x={84} y={46} r={8} n={3} from={-200} to={-120} len={5} />
    {/* furious wet head: ears flat, fur in drippy points */}
    <Poly pts={[[70, 70], [46, 58], [62, 84]]} fill={CC.fur} sw={3.8} />
    <Poly pts={[[126, 70], [150, 58], [134, 84]]} fill={CC.fur} sw={3.8} />
    <Poly pts={[[66, 74], [56, 68], [64, 80]]} fill={CC.pink} sw={2} />
    <Poly pts={[[130, 74], [140, 68], [132, 80]]} fill={CC.pink} sw={2} />
    <Ink d="M66,80 Q66,54 98,54 Q130,54 130,80 Q132,100 122,110 L116,118 L110,110 L102,120 L96,110 L88,118 L82,108 Q66,100 66,80Z" fill={CC.fur} sketch />
    <Line pts={[[92, 58], [94, 66]]} sw={3} color={CC.stripe} jitter={0} />
    <Line pts={[[100, 56], [100, 65]]} sw={3} color={CC.stripe} jitter={0} />
    <Line pts={[[108, 58], [106, 66]]} sw={3} color={CC.stripe} jitter={0} />
    <Drop x={88} y={128} s={0.32} />
    <Drop x={116} y={126} s={0.28} />
    <Eye x={86} y={80} r={9.5} kind="angry" look={[0.2, 0.3]} brow={-4} />
    <Eye x={110} y={80} r={9.5} kind="angry" look={[-0.2, 0.3]} brow={4} />
    <Poly pts={[[94, 90], [102, 90], [98, 95]]} fill={CC.pink} sw={2.2} />
    <Mouth x={98} y={101} w={14} kind="fangs" />
    <Line pts={[[78, 94], [60, 100]]} sw={1.6} jitter={0.3} />
    <Line pts={[[78, 98], [62, 106]]} sw={1.6} jitter={0.3} />
    <Line pts={[[118, 94], [136, 100]]} sw={1.6} jitter={0.3} />
    <Line pts={[[118, 98], [134, 106]]} sw={1.6} jitter={0.3} />
    <Blush x={76} y={92} r={4.5} />
    <Blush x={120} y={92} r={4.5} />
  </>
);

// ───────────────────────────── 054 Pip Squeak · Pipistrelle Bat · zap

const BT = { fur: '#9b7660', wing: '#7d5f52', web: '#b48f7c', pink: '#ffb3c1' };

function batWing(s: 1 | -1) {
  const x = (v: number) => 100 + s * (v - 100);
  const pts: P[] = [[84, 104], [52, 66], [16, 80], [24, 96], [12, 108], [30, 116], [24, 132], [46, 128], [54, 140], [84, 128]];
  return (
    <g>
      <Poly pts={pts.map(([a, b]) => [x(a), b] as P)} fill={BT.web} sw={3.8} />
      <Line pts={[[x(84), 106], [x(52), 68], [x(16), 82]]} sw={3.2} />
      <Line pts={[[x(70), 88], [x(24), 108]]} sw={2.2} jitter={0.3} />
      <Line pts={[[x(70), 92], [x(26), 130]]} sw={2.2} jitter={0.3} />
      <Line pts={[[x(76), 104], [x(52), 138]]} sw={2.2} jitter={0.3} />
      {/* sparks off the wing tips */}
      <Bolt x={x(14)} y={70} s={0.42} rot={s * -20} />
    </g>
  );
}

const bat: Recipe = ({ bare }) => (
  <>
    {!bare && (
      <>
        <Ground x={100} y={188} w={50} />
        <Ink d="M160,28 Q146,38 154,52 Q164,62 178,52 Q162,52 160,40 Q158,34 160,28Z" fill="#fff6a8" sw={2.8} />
        <Sparkle x={30} y={30} s={0.4} />
        <Sparkle x={182} y={110} s={0.35} />
      </>
    )}
    {batWing(1)}
    {batWing(-1)}
    {/* tiny toes */}
    <Line pts={[[92, 146], [88, 160]]} sw={3} />
    <Line pts={[[108, 146], [112, 160]]} sw={3} />
    <Blob cx={100} cy={122} rx={24} ry={28} fill={BT.fur} sketch />
    <Blob cx={100} cy={128} rx={14} ry={16} fill="#c9a48c" />
    <Scribble x={90} y={110} w={20} h={6} n={5} color="#5d4a3a" opacity={0.5} />
    {/* massive ears */}
    <Poly pts={[[76, 78], [62, 26], [96, 66]]} fill={BT.fur} sw={4} />
    <Poly pts={[[124, 78], [138, 26], [104, 66]]} fill={BT.fur} sw={4} />
    <Poly pts={[[78, 70], [70, 40], [88, 64]]} fill={BT.pink} sw={2.2} />
    <Poly pts={[[122, 70], [130, 40], [112, 64]]} fill={BT.pink} sw={2.2} />
    <Blob cx={100} cy={84} rx={27} ry={22} fill={BT.fur} sketch />
    {/* static tuft */}
    <Poly pts={[[92, 64], [94, 54], [99, 62], [102, 50], [106, 62], [111, 54], [110, 66]]} fill={BT.fur} sw={3} />
    <Eye x={89} y={82} r={10.5} kind="wide" look={[0, -0.3]} />
    <Eye x={111} y={82} r={10.5} kind="wide" look={[0, -0.3]} />
    <ellipse cx={100} cy={94} rx={3.5} ry={2.5} fill={INK} />
    <Mouth x={100} y={100} w={14} kind="fangs" />
    <Blush x={80} y={96} r={4.5} />
    <Blush x={120} y={96} r={4.5} />
    {/* the squeak: very high, very fizzy */}
    {[0, 1, 2].map((i) => (
      <g key={i}>
        <Line pts={[[124 + i * 14, 96 - i * 4], [128 + i * 14, 88 - i * 6], [132 + i * 14, 100 - i * 2], [136 + i * 14, 90 - i * 6]]} sw={4.6} smoothIt={false} jitter={0} />
        <Line pts={[[124 + i * 14, 96 - i * 4], [128 + i * 14, 88 - i * 6], [132 + i * 14, 100 - i * 2], [136 + i * 14, 90 - i * 6]]} sw={2} smoothIt={false} jitter={0} color="#fff04d" />
      </g>
    ))}
  </>
);

// ───────────────────────────── 055 Lightheaded · Moth · blaze

const MO = { fur: '#e8d8c0', wing: '#ffc9a8', wing2: '#ffb07a', post: '#3f4a6b' };

const moth: Recipe = ({ bare }) => (
  <>
    {!bare && (
      <>
        <Ground x={80} y={188} w={90} />
        <Heart x={92} y={30} s={0.6} />
        <Heart x={110} y={46} s={0.45} />
      </>
    )}
    {/* the street lamp: the love of its life */}
    <Glow cx={56} cy={30} r={30} fill="#fff36b" opacity={0.45} />
    {/* far wing, peeking out behind the post */}
    <Shape pts={[[80, 98], [34, 66], [18, 92], [36, 118], [80, 120]]} fill={MO.wing} />
    <Shape pts={[[80, 124], [44, 128], [40, 152], [66, 156], [84, 140]]} fill={MO.wing2} />
    <Ink d="M50,186 L52,44 L60,44 L62,186Z" fill={MO.post} sw={3.6} />
    <Ink d="M40,186 L72,186 L66,170 L46,170Z" fill={MO.post} sw={3.4} />
    <Line pts={[[46, 160], [66, 160]]} sw={2} color="#7d8597" jitter={0} />
    <Ink d="M44,44 L68,44 L64,40 L48,40Z" fill={MO.post} sw={3} />
    <Poly pts={[[42, 40], [70, 40], [66, 14], [46, 14]]} fill="#fff3b0" sw={3.4} />
    <Line pts={[[56, 14], [56, 40]]} sw={2} jitter={0} />
    <Flame x={56} y={32} s={0.48} />
    <Poly pts={[[40, 15], [72, 15], [56, 3]]} fill={MO.post} sw={3.2} />
    {/* near wings, fanned out in delight */}
    <Shape pts={[[96, 96], [148, 58], [180, 80], [168, 118], [104, 120]]} fill={MO.wing} sketch />
    <Shape pts={[[100, 122], [150, 124], [160, 156], [124, 166], [98, 142]]} fill={MO.wing2} />
    <Blob cx={148} cy={90} rx={14} ry={13} fill="#fff3b0" sw={3} />
    <Flame x={148} y={96} s={0.42} />
    <Scribble x={118} y={132} w={24} h={8} n={5} color="#c4602a" opacity={0.5} />
    {/* fuzzy body, hugging the post */}
    <Blob cx={90} cy={122} rx={19} ry={32} rot={-8} fill={MO.fur} sketch />
    {[0, 1, 2].map((i) => (
      <Line key={i} pts={[[76, 118 + i * 12], [90, 122 + i * 12], [104, 116 + i * 12]]} sw={2} color="#b8a07e" jitter={0.3} />
    ))}
    <Line pts={[[80, 108], [64, 104]]} sw={4.6} />
    <Line pts={[[78, 126], [64, 124]]} sw={4.6} />
    <Line pts={[[80, 144], [64, 146]]} sw={4.6} />
    <Blob cx={92} cy={96} rx={20} ry={8} fill="#fff7ee" />
    <Blob cx={88} cy={80} rx={19} ry={16} fill={MO.fur} sketch />
    {/* feathery antennae, slightly singed */}
    {([[[84, 66], [74, 50], [70, 34]], [[94, 66], [102, 50], [108, 36]]] as P[][]).map((pts, i) => (
      <g key={i}>
        <Line pts={pts} sw={2.8} />
        {[0.35, 0.6, 0.85].map((t) => {
          const [a, b] = pts[0];
          const [c, d] = pts[2];
          const px = a + (c - a) * t;
          const py = b + (d - b) * t;
          return <Line key={t} pts={[[px - 5, py + 1], [px, py - 3], [px + 5, py + 1]]} sw={1.8} jitter={0} />;
        })}
      </g>
    ))}
    <Line pts={[[70, 30], [66, 22], [70, 16]]} sw={1.8} opacity={0.5} jitter={0.4} />
    {/* heart eyes, gazing up at the lamp */}
    <Heart x={80} y={78} s={0.9} />
    <Heart x={97} y={76} s={0.75} />
    <Mouth x={89} y={88} w={9} kind="grin" />
    <Blush x={76} y={90} r={4.5} />
    <Blush x={102} y={88} r={4} />
  </>
);

// ───────────────────────────── 056 Spot On · Ladybird · sprout

const ladybird: Recipe = ({ bare }) => (
  <>
    {!bare && (
      <>
        <Ground x={108} y={186} w={130} />
        <Leaf x={170} y={182} s={1} rot={-10} />
        <Drop x={30} y={40} s={0.5} />
      </>
    )}
    {/* six little legs */}
    {[66, 80, 112, 128, 148, 162].map((x, i) => (
      <Line key={i} pts={[[x, 158], [x + (i % 2 ? 4 : -4), 172], [x + (i % 2 ? 2 : -8), 182]]} sw={4} />
    ))}
    {/* the shell, with an allotment on top */}
    <Ink d="M52,158 Q52,86 112,84 Q172,86 174,158 Q112,168 52,158Z" fill="#ff5a4f" sketch />
    <Line pts={[[112, 86], [114, 162]]} sw={3} jitter={0.4} />
    {[[78, 120, 9], [86, 146, 7], [140, 116, 9], [146, 144, 8], [100, 104, 6], [126, 138, 6]].map(([x, y, r], i) => (
      <Blob key={i} cx={x} cy={y} rx={r} ry={r * 0.9} fill="#2f2c3a" sw={2.6} />
    ))}
    <Scribble x={130} y={96} w={18} h={6} n={4} color="#fff" opacity={0.7} rot={20} />
    {/* soil strip and seedlings */}
    <Ink d="M80,92 Q112,78 146,92 Q112,86 80,92Z" fill="#8a6a45" sw={3} />
    {[90, 106, 122].map((x, i) => (
      <g key={i}>
        <Line pts={[[x, 89], [x + 1, 74]]} sw={2.6} jitter={0} />
        <Leaf x={x + 1} y={78} s={0.55} rot={-20} />
        <Leaf x={x + 1} y={80} s={0.55} rot={200} />
      </g>
    ))}
    {/* the prize marrow (actual size) */}
    <Blob cx={140} cy={86} rx={6} ry={3.6} rot={-10} fill="#86d46b" sw={2.2} />
    <circle cx={150} cy={74} r={5} fill="#5ab0ff" stroke={INK} strokeWidth={2} />
    <Line pts={[[148, 78], [146, 86]]} sw={2} color="#5ab0ff" jitter={0} />
    <Line pts={[[152, 78], [154, 86]]} sw={2} color="#5ab0ff" jitter={0} />
    {/* head */}
    <Line pts={[[44, 120], [34, 98], [26, 92]]} sw={2.8} />
    <Line pts={[[54, 118], [58, 96], [66, 90]]} sw={2.8} />
    <circle cx={26} cy={91} r={3.4} fill={INK} />
    <circle cx={67} cy={89} r={3.4} fill={INK} />
    <Blob cx={48} cy={142} rx={27} ry={24} fill="#2f2c3a" sketch />
    <Blob cx={34} cy={130} rx={7} ry={5} fill="#fffaf0" sw={2.4} />
    <Blob cx={62} cy={128} rx={7} ry={5} fill="#fffaf0" sw={2.4} />
    <Eye x={38} y={142} r={10} kind="googly" look={[-0.3, -0.2]} />
    <Eye x={60} y={140} r={8} kind="googly" look={[-0.3, -0.2]} />
    <Mouth x={46} y={156} w={14} kind="tongue" />
  </>
);

// ───────────────────────────── 057 Pebbledash · Hedgehog · rock

function spinePts(): P[] {
  const pts: P[] = [[40, 166]];
  const n = 15;
  for (let i = 0; i <= n * 2; i++) {
    const a = Math.PI * (1.02 + (i / (n * 2)) * 0.78);
    const r = i % 2 ? 1 : 0.8;
    pts.push([98 + Math.cos(a) * 64 * r, 160 + Math.sin(a) * 70 * r]);
  }
  pts.push([150, 150], [130, 168]);
  return pts;
}
const SPINES = spinePts();

const hedgehog: Recipe = ({ bare }) => (
  <>
    {!bare && (
      <>
        <Ground x={100} y={188} w={130} />
        <Leaf x={30} y={184} s={0.9} rot={-20} fill="#f2b45a" />
        <Leaf x={178} y={184} s={0.8} rot={-160} fill="#e08a5a" />
        <Scrawl x={170} y={70} size={14} text="z" rot={-10} />
        <Scrawl x={182} y={54} size={18} text="Z" rot={-10} />
      </>
    )}
    <Stub x={84} y={164} w={13} h={12} fill="#b48a66" foot="#b48a66" />
    <Stub x={128} y={164} w={13} h={12} fill="#b48a66" foot="#b48a66" />
    {/* pebbledash spines */}
    <Poly pts={SPINES} fill="#c2ad8c" sw={4.2} />
    {[[60, 132], [74, 110], [96, 100], [80, 140], [100, 124], [120, 108], [58, 156], [108, 146]].map(([x, y], i) => (
      <Pebble key={i} x={x} y={y} r={5 + (i % 3)} fill={['#e6dccb', '#d9cdb5', '#c8bfa8'][i % 3]} />
    ))}
    {[[68, 120], [88, 116], [110, 134], [92, 140], [70, 146], [124, 128], [84, 100], [64, 104], [116, 96], [100, 112]].map(([x, y], i) => (
      <circle key={i} cx={x} cy={y} r={1.6} fill={INK} opacity={0.5} />
    ))}
    {/* face */}
    <Blob cx={140} cy={140} rx={28} ry={26} fill="#e9c9a0" sketch />
    <Blob cx={130} cy={116} rx={7} ry={6} fill="#e9c9a0" sw={3} />
    <Shape pts={[[156, 130], [182, 142], [184, 150], [158, 156]]} fill="#e9c9a0" tension={0.6} />
    <Blob cx={185} cy={146} rx={5.5} ry={5} fill="#2f2c3a" sw={2.6} />
    <Eye x={146} y={134} r={8.5} kind="sleepy" look={[0.2, 0.3]} lid="#e9c9a0" />
    <Eye x={164} y={132} r={6.5} kind="sleepy" look={[0.2, 0.3]} lid="#e9c9a0" />
    <Mouth x={162} y={158} w={12} kind="smirk" />
    <Blush x={142} y={152} r={5.5} />
  </>
);

// ───────────────────────────── 058 Cold Shoulder · Mute Swan · frost

const swan: Recipe = ({ bare }) => (
  <>
    {!bare && (
      <>
        <Ink d={blob(100, 176, 88, 12, { wob: 0.03 })} fill="#dcf6fb" sw={3.2} />
        <Line pts={[[30, 178], [44, 174], [52, 180]]} sw={1.6} jitter={0} opacity={0.6} />
        <Line pts={[[150, 180], [164, 176], [176, 180]]} sw={1.6} jitter={0} opacity={0.6} />
        <Snowflake x={30} y={36} s={0.9} />
        <Snowflake x={92} y={22} s={0.6} />
      </>
    )}
    {/* tail point */}
    <Poly pts={[[34, 150], [14, 134], [40, 140]]} fill="#fbfbff" sw={3.8} />
    <Ink d="M30,150 Q40,128 80,126 Q130,124 160,140 Q176,152 160,166 Q100,180 50,170 Q26,164 30,150Z" fill="#fbfbff" sketch />
    {/* wings hunched up: the cold shoulder */}
    <Shape pts={[[52, 142], [44, 118], [54, 102], [44, 88], [66, 94], [66, 78], [86, 90], [94, 76], [108, 92], [124, 88], [138, 114], [140, 138]]} fill="#eef3fb" sketch />
    {[[70, 110], [90, 106], [110, 110], [82, 124], [102, 124]].map(([x, y], i) => (
      <Line key={i} pts={[[x - 7, y], [x, y + 7], [x + 7, y]]} sw={2.2} jitter={0.3} />
    ))}
    <Scribble x={60} y={92} w={40} h={8} n={8} color="#93dbea" opacity={0.9} sw={2.6} rot={-10} />
    <Icicle x={60} y={136} len={12} w={6} />
    <Icicle x={84} y={138} len={16} w={6} />
    <Icicle x={110} y={138} len={10} w={5} />
    {/* an icy breeze off the shoulder */}
    <Line pts={[[40, 86], [24, 78], [10, 82]]} sw={2.4} opacity={0.7} />
    <Line pts={[[44, 100], [26, 98], [12, 104]]} sw={2.2} opacity={0.7} />
    <Snowflake x={18} y={66} s={0.5} />
    {/* neck, held VERY high */}
    <Ink d="M134,146 Q164,120 148,96 Q136,74 146,54 L168,56 Q160,74 170,96 Q186,128 162,152Z" fill="#fbfbff" />
    <Blob cx={158} cy={48} rx={21} ry={16} rot={-10} fill="#fbfbff" sketch />
    {/* nose in the air */}
    <Shape pts={[[168, 40], [190, 26], [194, 34], [174, 52]]} fill="#ff8a3d" tension={0.5} />
    <Blob cx={170} cy={41} rx={5} ry={6} fill="#2f2c3a" sw={2.4} />
    {/* beak zipped shut: it's a MUTE swan */}
    {[0, 1, 2].map((i) => (
      <Line key={i} pts={[[176 + i * 5, 36 - i * 3.5], [180 + i * 5, 42 - i * 3.5]]} sw={1.6} jitter={0} />
    ))}
    <Eye x={153} y={47} r={9} kind="shifty" look={[-0.8, 0.2]} lid="#eef3fb" />
    <Blush x={150} y={60} r={4.5} />
  </>
);

// ───────────────────────────── 059 Robin Hot · Robin · blaze

const robin: Recipe = ({ bare }) => (
  <>
    {!bare && (
      <>
        <Ground x={100} y={188} w={70} />
        <Flame x={30} y={60} s={0.6} rot={-10} />
        <Snowflake x={170} y={30} s={0.7} />
        <Drop x={176} y={50} s={0.35} />
      </>
    )}
    <BirdLeg x={90} y={158} len={22} fill="#8a6a5a" toe={7} />
    <BirdLeg x={110} y={158} len={22} fill="#8a6a5a" toe={7} />
    {/* cocky tail */}
    <Shape pts={[[62, 124], [30, 96], [42, 88], [72, 114]]} fill="#8a6a5a" />
    <Blob cx={100} cy={116} rx={44} ry={44} fill="#a88466" sketch />
    <Blob cx={104} cy={150} rx={22} ry={10} fill="#fffaf0" sw={3} />
    {/* the glowing breast, two-bar fire style */}
    <Glow cx={116} cy={116} r={36} fill="#ffb347" opacity={0.3} />
    <Blob cx={116} cy={112} rx={28} ry={32} fill="#ff7a3d" sketch />
    <Ink d="M98,106 Q116,102 134,106 L134,112 Q116,108 98,112Z" fill="#ffe066" sw={2.8} offset={false} />
    <Ink d="M98,122 Q116,118 134,122 L134,128 Q116,124 98,128Z" fill="#ffe066" sw={2.8} offset={false} />
    <Wing cx={70} cy={120} rx={14} ry={26} rot={14} fill="#8a6a5a" feathers={2} />
    <Eye x={104} y={78} r={9.5} kind="googly" look={[0.6, 0.4]} />
    <Eye x={124} y={76} r={7} kind="googly" look={[0.6, 0.4]} />
    <Poly pts={[[136, 82], [152, 86], [136, 91]]} fill="#4a3f3a" sw={3.2} />
    <Blush x={100} y={94} r={5} />
    {/* a crumpet on a toasting fork, held up to the glow */}
    <Line pts={[[166, 120], [196, 156]]} sw={6} />
    <Line pts={[[166, 120], [196, 156]]} sw={2.4} color="#c9ced9" jitter={0} />
    <Line pts={[[156, 118], [150, 112]]} sw={2.4} jitter={0} />
    <Line pts={[[158, 112], [152, 106]]} sw={2.4} jitter={0} />
    <Blob cx={166} cy={116} rx={13} ry={10} fill="#f2cf86" sw={3.4} />
    {[[161, 113], [167, 111], [171, 116], [164, 119]].map(([x, y], i) => (
      <circle key={i} cx={x} cy={y} r={1.3} fill={INK} />
    ))}
    <Stub x={136} y={136} w={11} h={36} rot={-100} fill="#8a6a5a" />
    {/* heat wiggles */}
    <Line pts={[[160, 100], [164, 92], [160, 84], [164, 76]]} sw={2} opacity={0.6} />
    <Line pts={[[172, 100], [176, 92], [172, 84]]} sw={2} opacity={0.6} />
  </>
);

// ───────────────────────────── 060 Puffed Up · House Sparrow · gust

const sparrow: Recipe = ({ bare }) => (
  <>
    {!bare && (
      <>
        <Ground x={100} y={190} w={46} />
        <Swirl x={22} y={42} s={0.8} rot={20} />
        <Swirl x={168} y={160} s={0.7} rot={200} />
        <Line pts={[[150, 30], [176, 26], [194, 30]]} sw={2.4} opacity={0.6} />
      </>
    )}
    {/* letting a bit of air out the back */}
    <Line pts={[[40, 156], [26, 164], [16, 160], [8, 168]]} sw={2.4} opacity={0.7} />
    <Line pts={[[44, 166], [32, 176], [20, 176]]} sw={2.2} opacity={0.7} />
    <Shape pts={[[64, 138], [40, 150], [46, 164], [68, 152]]} fill="#8a6a4a" />
    {/* dangly feet */}
    <BirdLeg x={92} y={154} len={14} fill="#e0a07a" toe={6} />
    <BirdLeg x={112} y={154} len={14} fill="#e0a07a" toe={6} lean={3} />
    {/* tiny wings flapping like mad */}
    <Wing cx={42} cy={112} rx={15} ry={8} rot={-24} fill="#8a6a4a" feathers={2} />
    <Wing cx={164} cy={112} rx={15} ry={8} rot={24} fill="#8a6a4a" feathers={2} />
    <Ticks x={38} y={110} r={16} n={3} from={-200} to={-130} len={6} />
    <Ticks x={168} y={110} r={16} n={3} from={-50} to={20} len={6} />
    {/* round as a balloon */}
    <Blob cx={102} cy={104} rx={56} ry={54} fill="#c9a27e" sketch />
    <Blob cx={108} cy={122} rx={36} ry={30} fill="#efe6d8" />
    <Scribble x={60} y={96} w={18} h={8} n={4} color="#5d4030" opacity={0.6} rot={50} />
    <Scribble x={64} y={124} w={16} h={7} n={4} color="#5d4030" opacity={0.6} rot={40} />
    {/* grey cap and chestnut stripe */}
    <Shape pts={[[70, 64], [100, 50], [138, 58], [124, 68], [86, 70]]} fill="#a9adb8" sw={3.6} />
    <Line pts={[[134, 68], [144, 74], [150, 86]]} sw={6} jitter={0.3} />
    <Line pts={[[134, 68], [144, 74], [150, 86]]} sw={3} color="#a0603a" jitter={0} />
    {/* black bib */}
    <Shape pts={[[110, 98], [134, 98], [128, 118], [116, 120]]} fill="#2f2c3a" sw={3} />
    <Eye x={106} y={80} r={9.5} kind="wide" look={[0.1, 0.7]} />
    <Eye x={128} y={80} r={7} kind="wide" look={[0.1, 0.7]} />
    <Poly pts={[[138, 88], [152, 92], [138, 96]]} fill="#5a4a3a" sw={3} />
    <Blush x={98} y={98} r={7} />
    <Blush x={140} y={102} r={5} />
  </>
);

export const MANCHESTER_RECIPES: Record<string, Recipe> = {
  heron, magpie, mallard, crow, rat, canalcat, bat, moth, ladybird, hedgehog, swan, robin, sparrow,
};

// ───────────────────────────── 049 One for Sorrow · Rare · "Chippy Tea for One"

const magpieRare: Scene = {
  w: 220,
  h: 200,
  title: 'Chippy Tea for One',
  draw: () => (
    <>
      <Sky w={220} h={200} top="#6a6aa0" bottom="#c9b9e6" />
      <Ink d="M188,14 Q172,24 180,40 Q192,52 206,40 Q190,40 186,28 Q184,20 188,14Z" fill="#fff6a8" sw={2.8} />
      <Cloud x={150} y={30} s={0.75} fill="#a9a6c9" />
      {/* red-brick terrace with the chippy at the bottom */}
      <Ink d="M-6,44 L226,44 L226,206 L-6,206Z" fill="#c9765a" sw={3.4} />
      <Poly pts={[[-6, 44], [226, 44], [220, 34], [0, 34]]} fill="#6f7891" sw={2.8} />
      <Ink d="M30,34 L30,20 L46,20 L46,34Z" fill="#a85a42" sw={2.6} />
      <Ink d="M150,34 L150,22 L164,22 L164,34Z" fill="#a85a42" sw={2.6} />
      <Bricks x={-6} y={44} w={232} h={40} />
      <Windows x={14} y={52} cols={2} rows={1} dx={44} dy={0} w={16} h={20} fill="#ffe9a8" />
      <Windows x={140} y={52} cols={2} rows={1} dx={44} dy={0} w={16} h={20} fill="#3f4470" />
      {/* the fascia */}
      <Ink d="M-6,84 L226,84 L226,104 L-6,104Z" fill="#3f8ac4" sw={3.2} />
      <text x={60} y={100} fontSize={15} fontFamily="Permanent Marker, cursive" textAnchor="middle" fill="#fff3b0" stroke={INK} strokeWidth={0.8}>
        THE CHIPPY
      </text>
      {/* glowing window with the fryers inside */}
      <Ink d="M-6,108 L226,108 L226,172 L-6,172Z" fill="#ffe9a8" sw={3.2} />
      <Ink d="M20,140 L200,140 L200,172 L20,172Z" fill="#c9ced9" sw={2.8} />
      <Line pts={[[20, 150], [200, 150]]} sw={1.6} jitter={0} />
      {[[44, 128], [70, 126], [150, 128], [176, 126]].map(([x, y], i) => (
        <Line key={i} pts={[[x, y + 10], [x - 3, y], [x + 2, y - 8]]} sw={1.8} opacity={0.45} />
      ))}
      <Line pts={[[110, 108], [110, 172]]} sw={3} jitter={0} />
      <Note x={10} y={112} w={40} h={22} rot={-6} lines={['TABLE FOR', 'ONE?']} size={7} />
      {/* wet pavement */}
      <Ink d="M-6,172 L226,172 L226,206 L-6,206Z" fill="#9aa1b5" sw={3} />
      <Ink d={blob(50, 188, 34, 5, { wob: 0.03 })} fill="#c9d6f0" sw={2.2} />
      <Ink d={blob(176, 192, 30, 4, { wob: 0.03 })} fill="#c9d6f0" sw={2.2} />
      <Rain x0={0} x1={220} y0={0} y1={190} n={40} seed={11} />
      {/* the hoard: chippy forks, a coin and a ring-pull */}
      {[[128, 186, -30], [136, 188, 10], [144, 185, 40]].map(([x, y, r], i) => (
        <g key={i} transform={`rotate(${r} ${x} ${y})`}>
          <Ink d={`M${x - 1.5},${y - 8} h3 v14 h-3Z`} fill="#e9e4ef" sw={1.8} offset={false} />
          <Line pts={[[x - 1.5, y - 8], [x - 1.5, y - 12]]} sw={1.4} jitter={0} />
          <Line pts={[[x + 1.5, y - 8], [x + 1.5, y - 12]]} sw={1.4} jitter={0} />
        </g>
      ))}
      <Blob cx={156} cy={190} rx={5} ry={4} fill="#ffd34d" sw={2} />
      <Sparkle x={160} y={180} s={0.35} fill="#fff" />
      <Mon id="magpie" x={54} y={50} s={0.72} />
      {/* its tray of chips, for one */}
      <g transform="rotate(-6 196 180)">
        {[186, 192, 198, 204].map((x, i) => (
          <Ink key={i} d={`M${x},${176 - (i % 2) * 3} h4 v14 h-4Z`} fill="#ffd66b" sw={2} offset={false} />
        ))}
        <Shape pts={[[182, 182], [212, 182], [208, 196], [186, 196]]} fill="#fffaf0" tension={0.3} sw={2.6} />
      </g>
      <Wisp x={200} y={130} s={0.5} rot={10} />
    </>
  ),
};

// ───────────────────────────── 053 Soggy Moggy · Rare · "Lovely Weather for It"

const canalcatRare: Scene = {
  w: 220,
  h: 200,
  title: 'Lovely Weather for It',
  draw: () => (
    <>
      <Sky w={220} h={200} top="#8e9bb3" bottom="#d6dde8" />
      <Cloud x={30} y={18} s={1} fill="#b5bccb" />
      <Cloud x={120} y={12} s={0.8} fill="#b5bccb" />
      <Cloud x={196} y={22} s={0.9} fill="#b5bccb" />
      {/* red-brick warehouse and an iron railway bridge over the canal */}
      <Ink d="M-6,40 L70,40 L70,140 L-6,140Z" fill="#c9765a" sw={3.2} />
      <Bricks x={-6} y={40} w={76} h={100} />
      {[8, 36].map((x) => (
        <Ink key={x} d={`M${x},96 L${x},76 Q${x + 9},64 ${x + 18},76 L${x + 18},96Z`} fill="#3f4470" sw={2.4} />
      ))}
      <Ink d="M60,62 L226,56 L226,72 L60,78Z" fill="#6f7f99" sw={3} />
      {Array.from({ length: 8 }, (_, i) => 66 + i * 20).map((x, i) => (
        <Line key={i} pts={[[x, 77 - i * 0.7], [x + 10, 63 - i * 0.7], [x + 20, 76 - i * 0.7]]} sw={1.8} smoothIt={false} jitter={0} opacity={0.8} />
      ))}
      <Ink d="M196,72 L196,140 L212,140 L212,70Z" fill="#c9765a" sw={2.8} />
      {/* towpath and the canal */}
      <Ink d="M-6,128 L226,128 L226,142 L-6,142Z" fill="#b9ad98" sw={2.6} />
      <Water y={140} w={220} h={200} fill="#6f9fa0" amp={1.6} period={18} />
      <Rain x0={0} x1={220} y0={0} y1={196} n={50} seed={5} />
      {/* the narrowboat */}
      <Ink d="M44,136 L214,136 Q226,138 226,148 L222,168 L52,168 Q40,154 44,136Z" fill="#2f5a9a" sw={3.4} />
      <Line pts={[[46, 146], [224, 146]]} sw={4.4} color="#ffd34d" jitter={0} />
      <Ink d="M70,136 L70,110 L222,110 L222,136Z" fill="#c6463a" sw={3.2} />
      <Windows x={78} y={116} cols={4} rows={1} dx={18} dy={0} w={10} h={10} fill="#ffe9a8" />
      <text x={136} y={162} fontSize={10} fontFamily="Permanent Marker, cursive" textAnchor="middle" fill="#ffe680" stroke={INK} strokeWidth={0.6}>
        NARROW ESCAPE
      </text>
      {/* stove chimney with a sad wisp of smoke */}
      <Ink d="M82,110 L82,94 L90,94 L90,110Z" fill="#3b3848" sw={2.6} />
      <Line pts={[[86, 90], [82, 80], [88, 72], [84, 62]]} sw={2.2} opacity={0.5} />
      <Mon id="canalcat" x={96} y={-2} s={0.6} />
      {/* meanwhile, the mallard is having the time of its life */}
      <Mon id="mallard" x={-4} y={108} s={0.3} />
      <Water y={160} w={40} h={200} fill="#6f9fa0" amp={1.4} period={14} />
      <Ripples pts={[[6, 176], [34, 182], [150, 186], [190, 180]]} />
      <g>
        <Ink d="M4,96 Q4,84 32,84 Q60,84 60,96 Q60,106 36,106 L26,114 L28,106 Q4,106 4,96Z" fill="#fffaf0" sw={2.6} />
        <text x={32} y={99} fontSize={8} fontFamily="Patrick Hand, cursive" textAnchor="middle" fill={INK}>
          LOVELY DAY!
        </text>
      </g>
      <Drop x={196} y={190} s={0.4} />
    </>
  ),
};

export const MANCHESTER_SCENES: Record<string, Scene> = {
  'magpie-49': magpieRare,
  'canalcat-53': canalcatRare,
};
