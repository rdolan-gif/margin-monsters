// Doodle recipes and scene art for Set 1 completion (milestone 5): fylde, part a.
import type { ReactNode } from 'react';
import type { Recipe } from './monsters';
import type { Scene } from './scenekit';
import {
  Blob, BirdLeg, Blush, Bolt, Drop, Eye, Icicle, Ink, Line, Mouth, Poly, Scribble, Shape, Snowflake, Sparkle, Swirl, Ticks, Wing, Wisp, blob, usePen,
} from './parts';
import { Bulbs, FarGull, Mon, Note, Ripples, Sky, Tone, Water, Windows } from './scenekit';

type P = [number, number];

/** A plain circle through the pen. `fill` omitted = ink. */
function Dot({ cx, cy, r, fill, ring, opacity }: { cx: number; cy: number; r: number; fill?: string; ring?: number; opacity?: number }) {
  const pen = usePen();
  return <circle cx={cx} cy={cy} r={r} fill={fill ? pen.fill(fill) : pen.ink} stroke={ring ? pen.ink : undefined} strokeWidth={ring} opacity={opacity} />;
}

/** A flat un-outlined tone patch that goes through the pen. */
function Patch({ cx, cy, rx, ry, fill, rot = 0, opacity }: { cx: number; cy: number; rx: number; ry: number; fill: string; rot?: number; opacity?: number }) {
  const pen = usePen();
  return <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill={pen.fill(fill)} opacity={opacity} transform={rot ? `rotate(${rot} ${cx} ${cy})` : undefined} />;
}

/** A thick coloured tube with an ink outline (necks, legs, ribbons, jets). */
function Tube({ pts, w, fill, smoothIt = true }: { pts: P[]; w: number; fill: string; smoothIt?: boolean }) {
  return (
    <>
      <Line pts={pts} sw={w + 4.5} jitter={0} smoothIt={smoothIt} />
      <Line pts={pts} sw={w} color={fill} jitter={0} smoothIt={smoothIt} />
    </>
  );
}

/** Lettering that follows the pen. */
function Txt({ x, y, size, children, rot = 0, font = 'Permanent Marker, cursive', fill }: { x: number; y: number; size: number; children: ReactNode; rot?: number; font?: string; fill?: string }) {
  const pen = usePen();
  return (
    <text x={x} y={y} fontSize={size} fontFamily={font} textAnchor="middle" fill={pen.redpen ? pen.ink : fill ?? pen.ink} transform={rot ? `rotate(${rot} ${x} ${y})` : undefined}>
      {children}
    </text>
  );
}

/** Three little toes at the end of a leg. */
function Toes({ x, y, fill, toe = 7 }: { x: number; y: number; fill: string; toe?: number }) {
  return (
    <>
      {[-1, 0, 1].map((k) => (
        <g key={k}>
          <Line pts={[[x, y], [x + k * toe + 2, y + 3]]} sw={6.5} jitter={0.3} />
          <Line pts={[[x, y], [x + k * toe + 2, y + 3]]} sw={2.8} color={fill} jitter={0} />
        </g>
      ))}
    </>
  );
}

/** A wind streak. */
const Gusty = ({ x, y, w = 30 }: { x: number; y: number; w?: number }) => (
  <Line pts={[[x, y], [x + w * 0.5, y - 3], [x + w, y]]} sw={2.4} opacity={0.6} />
);

// ───────────────────────────── 101 KNOT · gust · Tied in Knots

const KN = { body: '#c9cdd6', wing: '#b2b8c6', belly: '#f6f3ec', leg: '#a7b56a', wind: '#a6f0d2' };

const knot: Recipe = ({ bare }) => (
  <>
    {!bare && <Ground100 />}
    {/* legs twisted round each other into a proper knot */}
    <Tube pts={[[86, 148], [108, 164], [96, 180]]} w={3.4} fill={KN.leg} />
    <Tube pts={[[110, 148], [86, 166], [104, 180]]} w={3.4} fill={KN.leg} />
    <Blob cx={97} cy={164} rx={7} ry={5} fill="none" sw={3.6} />
    <Toes x={96} y={180} fill={KN.leg} toe={6} />
    <Toes x={104} y={181} fill={KN.leg} toe={6} />
    {/* tail */}
    <Shape pts={[[58, 110], [26, 98], [30, 122], [58, 130]]} fill={KN.wing} />
    {/* round grey body */}
    <Blob cx={98} cy={118} rx={46} ry={37} fill={KN.body} sketch />
    <Blob cx={108} cy={132} rx={30} ry={19} fill={KN.belly} />
    <Wing cx={80} cy={112} rx={26} ry={14} rot={-8} fill={KN.wing} feathers={3} />
    {/* a ribbon of wind wrapped round its middle, tied in a bow */}
    <Tube pts={[[54, 104], [76, 124], [106, 130], [146, 112]]} w={7} fill={KN.wind} />
    <Blob cx={92} cy={136} rx={11} ry={7} rot={25} fill={KN.wind} sw={3.4} />
    <Blob cx={116} cy={136} rx={11} ry={7} rot={-25} fill={KN.wind} sw={3.4} />
    <Tube pts={[[100, 136], [92, 150], [84, 152]]} w={4} fill={KN.wind} />
    <Tube pts={[[106, 136], [116, 150], [124, 148]]} w={4} fill={KN.wind} />
    <Blob cx={104} cy={135} rx={5} ry={5} fill={KN.wind} sw={3} />
    {/* head, crest blown flat */}
    <Line pts={[[116, 54], [98, 48], [86, 52]]} sw={3.2} />
    <Line pts={[[124, 52], [108, 40], [94, 40]]} sw={3.2} />
    <Blob cx={128} cy={74} rx={25} ry={23} fill={KN.body} sketch />
    <Line pts={[[110, 62], [124, 58], [140, 62]]} sw={2.6} color="#fbfbff" jitter={0.3} />
    {/* short straight bill */}
    <Poly pts={[[150, 70], [182, 78], [150, 84]]} fill="#3a3546" sw={3.6} />
    {/* dizzy from all the twirling */}
    <Eye x={121} y={76} r={8.5} kind="swirl" />
    <Eye x={140} y={74} r={7.5} kind="swirl" />
    <Blush x={120} y={92} r={5} />
    <Mouth x={146} y={92} w={10} kind="wobble" />
    {!bare && (
      <>
        <Swirl x={34} y={52} s={0.8} rot={-10} />
        <Gusty x={150} y={30} w={34} />
        <Gusty x={160} y={140} w={26} />
        <FarGull x={62} y={30} s={0.5} />
        <FarGull x={80} y={22} s={0.4} />
        <FarGull x={96} y={30} s={0.45} />
      </>
    )}
  </>
);

function Ground100({ x = 100, w = 80 }: { x?: number; w?: number }) {
  const pen = usePen();
  return <ellipse cx={x} cy={188} rx={w / 2} ry={5} fill={pen.redpen ? 'none' : 'rgba(29,26,43,0.13)'} stroke={pen.redpen ? pen.ink : 'none'} strokeDasharray="3 4" strokeWidth={1.5} />;
}

// ───────────────────────────── 102 DUNLIN · frost · Done & Dunlin

const DN = { back: '#c98a5a', body: '#ece7df', belly: '#2f2c3a', ice: '#d3f1ff' };

const dunlin: Recipe = ({ bare }) => (
  <>
    {!bare && <Ground100 x={96} w={90} />}
    <BirdLeg x={82} y={150} len={20} fill="#2f2c3a" toe={7} lean={-2} />
    <BirdLeg x={104} y={150} len={20} fill="#2f2c3a" toe={7} lean={2} />
    <Shape pts={[[56, 112], [24, 104], [30, 126], [58, 132]]} fill={DN.back} />
    <Blob cx={94} cy={124} rx={44} ry={34} fill={DN.body} sketch />
    {/* summer black belly patch, frosted over */}
    <Blob cx={96} cy={142} rx={26} ry={12} fill={DN.belly} sw={3.4} />
    <Line pts={[[78, 140], [84, 136], [90, 140]]} sw={2} color="#bfeefa" jitter={0} />
    <Line pts={[[100, 144], [106, 140], [112, 144]]} sw={2} color="#bfeefa" jitter={0} />
    {/* chestnut back with frost on it */}
    <Shape pts={[[54, 118], [62, 96], [90, 88], [122, 92], [134, 106], [116, 116], [84, 118]]} fill={DN.back} />
    <Snowflake x={84} y={104} s={0.6} />
    <Scribble x={96} y={98} w={18} h={7} n={5} color="#8a5a3a" opacity={0.55} />
    {/* head */}
    <Blob cx={130} cy={80} rx={24} ry={22} fill={DN.body} sketch />
    <Patch cx={130} cy={64} rx={14} ry={6} fill={DN.back} />
    {/* the long drooping bill is one big icicle */}
    <Ink d="M148,80 Q172,84 182,118 Q184,128 178,126 Q170,98 148,92 Z" fill={DN.ice} sw={3.6} />
    <Line pts={[[156, 84], [170, 92], [176, 106]]} sw={2} color="#ffffff" jitter={0} />
    <Drop x={180} y={140} s={0.55} fill={DN.ice} />
    {/* shivering */}
    <Eye x={124} y={78} r={9} kind="wide" look={[0.4, 0.4]} brow={-3} />
    <Eye x={142} y={77} r={7.5} kind="wide" look={[0.4, 0.4]} brow={3} />
    <Blush x={120} y={94} r={5} />
    <Mouth x={136} y={96} w={10} kind="wobble" />
    <Ticks x={70} y={110} r={40} n={3} from={-170} to={-120} len={7} />
    {!bare && (
      <>
        <Snowflake x={40} y={50} s={0.9} />
        <Snowflake x={170} y={40} s={0.7} />
        <Snowflake x={60} y={176} s={0.5} />
      </>
    )}
  </>
);

// ───────────────────────────── 103 CURLEW · spook · Curl-BOO

const CU = { body: '#dcbf92', dark: '#9a7650', leg: '#8a9bb8', bill: '#5a4636', ghost: '#e9dcff' };

/** A bubble from the curlew's call, with a tiny ghost face inside. */
const GhostBubble = ({ x, y, r }: { x: number; y: number; r: number }) => (
  <g>
    <Blob cx={x} cy={y} rx={r} ry={r} fill={CU.ghost} sw={2.6} />
    <Dot cx={x - r * 0.3} cy={y - r * 0.1} r={r * 0.13} />
    <Dot cx={x + r * 0.3} cy={y - r * 0.1} r={r * 0.13} />
    <Dot cx={x} cy={y + r * 0.35} r={r * 0.16} />
    <path d={`M${x - r * 0.55},${y - r * 0.4} q${r * 0.2},${-r * 0.3} ${r * 0.5},${-r * 0.35}`} stroke="#fff" strokeWidth={1.6} fill="none" strokeLinecap="round" />
  </g>
);

const curlew: Recipe = ({ bare }) => (
  <>
    {!bare && <Ground100 x={80} w={80} />}
    <BirdLeg x={70} y={146} len={26} fill={CU.leg} toe={7} lean={-3} />
    <BirdLeg x={92} y={146} len={26} fill={CU.leg} toe={7} lean={3} />
    {/* tail trails off into a ghostly wisp */}
    <Shape pts={[[44, 112], [20, 118], [8, 134], [18, 130], [16, 144], [28, 134], [34, 146], [50, 130]]} fill={CU.ghost} />
    <Blob cx={80} cy={118} rx={40} ry={32} fill={CU.body} sketch />
    <Wing cx={68} cy={112} rx={26} ry={14} rot={-8} fill="#c9a676" feathers={3} featherColor={CU.dark} />
    {[[96, 128], [104, 138], [86, 140], [110, 122], [76, 134]].map(([x, y], i) => (
      <Line key={i} pts={[[x, y], [x + 2, y + 6]]} sw={2.4} color={CU.dark} jitter={0.3} />
    ))}
    {/* head */}
    <Blob cx={110} cy={80} rx={24} ry={22} fill={CU.body} sketch />
    <Line pts={[[96, 66], [110, 60], [124, 66]]} sw={2.2} color={CU.dark} jitter={0.4} />
    {/* the very long curved bill, bubbling */}
    <Ink d="M128,78 Q170,74 186,122 Q188,130 182,128 Q166,90 130,90 Z" fill={CU.bill} sw={3.4} />
    <Eye x={104} y={80} r={9.5} kind="pale" look={[0.3, -0.2]} />
    <Eye x={121} y={78} r={8} kind="pale" look={[0.3, -0.2]} />
    <Blush x={100} y={96} r={5} />
    <Mouth x={116} y={96} w={10} kind="o" />
    <GhostBubble x={186} y={150} r={8} />
    <GhostBubble x={170} y={170} r={6} />
    {!bare && (
      <>
        <GhostBubble x={162} y={44} r={11} />
        <GhostBubble x={188} y={74} r={7} />
        <Txt x={136} y={34} size={12} rot={-8} fill="#7d5fb8">cur-leeee...</Txt>
        <Wisp x={34} y={60} s={0.7} rot={-12} />
      </>
    )}
  </>
);

// ───────────────────────────── 104 REDSHANK · zap · Red Alert

const RS = { body: '#ab9c8a', belly: '#f3efe7', red: '#ff4f3a', bill: '#3a3546' };

const redshank: Recipe = ({ bare }) => (
  <>
    {!bare && <Ground100 x={96} w={90} />}
    {/* bright red legs, flashing */}
    <BirdLeg x={84} y={140} len={30} fill={RS.red} toe={7} lean={-4} />
    <BirdLeg x={106} y={140} len={30} fill={RS.red} toe={7} lean={4} />
    <Line pts={[[70, 150], [64, 156], [70, 160], [64, 166]]} sw={2.6} color="#e0b400" smoothIt={false} jitter={0} />
    <Line pts={[[122, 150], [128, 156], [122, 160], [128, 166]]} sw={2.6} color="#e0b400" smoothIt={false} jitter={0} />
    <Shape pts={[[56, 108], [26, 100], [32, 122], [58, 126]]} fill={RS.body} />
    <Line pts={[[34, 108], [52, 114]]} sw={2} color="#fbfbff" jitter={0} />
    <Blob cx={94} cy={116} rx={42} ry={30} fill={RS.body} sketch />
    <Blob cx={102} cy={130} rx={28} ry={14} fill={RS.belly} />
    {[[112, 124], [100, 132], [88, 126], [116, 134]].map(([x, y], i) => (
      <Dot key={i} cx={x} cy={y} r={1.8} fill="#7d6e5e" />
    ))}
    <Wing cx={78} cy={110} rx={26} ry={13} rot={-6} fill="#968774" feathers={3} />
    {/* head with a flashing siren */}
    <Blob cx={130} cy={78} rx={23} ry={21} fill={RS.body} sketch />
    <Poly pts={[[118, 58], [140, 58], [138, 64], [120, 64]]} fill="#6f6a7a" sw={2.8} />
    <Ink d="M120,58 Q120,40 129,40 Q138,40 138,58 Z" fill={RS.red} sw={3} />
    <Line pts={[[125, 46], [127, 52]]} sw={2.4} color="#ffd0c8" jitter={0} />
    <Ticks x={129} y={48} r={14} n={5} from={-170} to={-10} len={6} />
    {/* bill wide open, shouting */}
    <Ink d="M148,76 L176,72 L176,92 L148,86 Z" fill="#5b2236" sw={3} offset={false} />
    <Poly pts={[[146, 70], [160, 70], [184, 70], [150, 80]]} fill={RS.bill} sw={3.4} />
    <Poly pts={[[146, 70], [160, 70], [160, 77], [148, 79]]} fill={RS.red} sw={2.6} />
    <Poly pts={[[148, 84], [182, 96], [148, 92]]} fill={RS.bill} sw={3.4} />
    <Eye x={124} y={78} r={9} kind="wide" look={[0.5, -0.2]} brow={4} />
    <Eye x={141} y={76} r={7.5} kind="wide" look={[0.5, -0.2]} brow={4} />
    <Blush x={122} y={94} r={5} />
    <Ticks x={180} y={82} r={12} n={3} from={-50} to={50} len={6} />
    {!bare && (
      <>
        <Bolt x={30} y={56} s={0.8} rot={-14} />
        <Bolt x={176} y={30} s={0.65} rot={16} />
        <Txt x={84} y={40} size={18} rot={-10} fill="#d7263d">!!</Txt>
      </>
    )}
  </>
);

// ───────────────────────────── 105 LITTLE EGRET · frost · No Egrets

const EG = { white: '#ffffff', ice: '#c9f0ff', slipper: '#ffe066', leg: '#2f2c3a' };

const Slipper = ({ x, y }: { x: number; y: number }) => (
  <g>
    <Blob cx={x} cy={y} rx={14} ry={7} fill={EG.slipper} sw={3.4} />
    <Blob cx={x + 8} cy={y - 5} rx={5} ry={5} fill="#fffaf0" sw={2.6} />
    <Scribble x={x - 10} y={y - 2} w={10} h={4} n={4} color="#d9a800" opacity={0.7} />
  </g>
);

const littleegret: Recipe = ({ bare }) => (
  <>
    {!bare && (
      <>
        <Ink d={blob(100, 184, 70, 9)} fill="#d3f1ff" sw={2.8} />
        <Poly pts={[[42, 182], [52, 178], [56, 184]]} fill="#ffffff" sw={2} />
        <Poly pts={[[146, 184], [158, 180], [160, 186]]} fill="#ffffff" sw={2} />
      </>
    )}
    {/* long black legs, knees knocking */}
    <Line pts={[[90, 138], [84, 160], [90, 178]]} sw={4.5} />
    <Line pts={[[106, 138], [114, 160], [108, 178]]} sw={4.5} />
    <Ticks x={99} y={160} r={7} n={2} from={-30} to={30} len={5} />
    <Slipper x={84} y={180} />
    <Slipper x={112} y={180} />
    {/* frosty back plumes trailing like icicles */}
    <Ink d="M68,116 Q40,124 22,150 Q40,136 52,140 Q40,150 36,166 Q60,140 76,132 Z" fill={EG.ice} sw={3.2} />
    <Icicle x={26} y={150} len={10} w={5} />
    <Icicle x={38} y={164} len={10} w={5} />
    <Blob cx={98} cy={120} rx={36} ry={24} rot={-14} fill={EG.white} sketch />
    <Wing cx={92} cy={118} rx={24} ry={12} rot={-14} fill="#f1f5fa" feathers={3} featherColor="#9fc6d8" />
    {/* S-shaped neck */}
    <Tube pts={[[120, 108], [132, 88], [114, 72], [120, 54]]} w={13} fill={EG.white} />
    <Blob cx={126} cy={46} rx={17} ry={14} fill={EG.white} sketch />
    {/* icy head plumes */}
    <Ink d="M112,40 Q92,44 82,68 Q94,52 112,48 Z" fill={EG.ice} sw={3} />
    <Icicle x={82} y={66} len={9} w={4} />
    {/* dagger bill */}
    <Poly pts={[[138, 40], [188, 50], [138, 52]]} fill="#2f2c3a" sw={3.4} />
    <Patch cx={138} cy={46} rx={4} ry={3} fill="#ffe680" />
    <Eye x={122} y={44} r={8.5} kind="sleepy" look={[0.4, 0]} lid="#d3f1ff" />
    <Blush x={122} y={58} r={4.5} />
    <Mouth x={138} y={58} w={8} kind="wobble" />
    {/* frosty breath */}
    {!bare && (
      <>
        <Line pts={[[192, 60], [184, 66], [192, 72], [186, 78]]} sw={2} opacity={0.5} />
        <Snowflake x={40} y={40} s={0.9} />
        <Snowflake x={176} y={110} s={0.7} />
        <Snowflake x={156} y={150} s={0.5} />
      </>
    )}
  </>
);

// ───────────────────────────── 106 SHELDUCK · splash · Shell-ebrity

const SD = { white: '#fbfbff', band: '#d0773f', head: '#2f6a52', bill: '#ff4f5e', dark: '#2f2c3a', water: '#8fd3ff' };

const shelduck: Recipe = ({ bare }) => (
  <>
    {!bare && <Ink d={blob(100, 184, 66, 8)} fill="#bfe4ff" sw={2.8} />}
    <BirdLeg x={84} y={156} len={18} fill="#ff9fb5" toe={7} lean={-2} />
    <BirdLeg x={110} y={156} len={18} fill="#ff9fb5" toe={7} lean={2} />
    {/* splashing a crown of water up round its feet */}
    <Shape pts={[[52, 186], [56, 166], [64, 178], [70, 160], [78, 180], [122, 180], [130, 160], [136, 178], [144, 164], [148, 186]]} fill={SD.water} />
    <Line pts={[[60, 180], [138, 180]]} sw={2} color="#ffffff" jitter={0} />
    {/* tail */}
    <Shape pts={[[54, 124], [24, 116], [30, 136], [56, 142]]} fill={SD.white} />
    <Patch cx={32} cy={126} rx={6} ry={6} fill={SD.dark} />
    <Blob cx={96} cy={132} rx={48} ry={32} fill={SD.white} sketch />
    {/* black wing stripe and the conker band */}
    <Shape pts={[[58, 126], [80, 116], [114, 120], [120, 132], [88, 138], [60, 138]]} fill={SD.dark} />
    <Line pts={[[70, 128], [104, 126]]} sw={3} color="#3f9c7a" jitter={0} />
    <Ink d="M118,104 Q146,112 142,138 L130,140 Q132,118 110,112 Z" fill={SD.band} sw={3.4} />
    {/* neck and dark green head */}
    <Tube pts={[[126, 112], [130, 96]]} w={18} fill={SD.head} />
    <Blob cx={130} cy={78} rx={25} ry={23} fill={SD.head} sketch />
    <Line pts={[[114, 66], [124, 60]]} sw={2.6} color="#7fd6b0" jitter={0} />
    {/* pop-star shades pushed up on its head */}
    <g transform="rotate(-8 130 58)">
      <Blob cx={120} cy={58} rx={10} ry={7} fill="#ff8ad8" sw={3} />
      <Blob cx={142} cy={58} rx={10} ry={7} fill="#ff8ad8" sw={3} />
      <Line pts={[[130, 57], [132, 57]]} sw={3} jitter={0} />
      <Line pts={[[115, 55], [119, 52]]} sw={1.8} color="#fff" jitter={0} />
    </g>
    {/* red bill with the knob, dripping */}
    <Shape pts={[[148, 80], [178, 84], [182, 94], [150, 96]]} fill={SD.bill} tension={0.6} />
    <Blob cx={152} cy={74} rx={7} ry={6} fill={SD.bill} sw={3} />
    <Line pts={[[154, 90], [178, 90]]} sw={1.8} jitter={0} />
    <Drop x={176} y={110} s={0.5} />
    <Eye x={124} y={80} r={9} kind="happy" />
    <Eye x={141} y={79} r={8} kind="happy" />
    <Blush x={120} y={94} r={5} />
    {!bare && (
      <>
        <Drop x={38} y={156} s={0.6} rot={-30} />
        <Drop x={164} y={150} s={0.6} rot={30} />
        <Sparkle x={168} y={44} s={0.6} />
        <Sparkle x={40} y={70} s={0.45} />
        <Drop x={48} y={100} s={0.45} rot={-20} />
      </>
    )}
  </>
);

// ───────────────────────────── 107 BRENT GOOSE · gust · Brent Force

const BG = { body: '#7d726b', belly: '#aa9e94', black: '#2f2c3a', scarf: '#a6f0d2' };

const brentgoose: Recipe = ({ bare }) => (
  <>
    {!bare && <Ground100 x={98} w={96} />}
    <BirdLeg x={84} y={154} len={20} fill={BG.black} toe={8} lean={-3} />
    <BirdLeg x={108} y={154} len={20} fill={BG.black} toe={8} lean={1} />
    {/* luggage tag on one leg */}
    <Line pts={[[108, 164], [118, 168]]} sw={1.6} jitter={0} />
    <Poly pts={[[116, 164], [132, 168], [130, 178], [114, 174]]} fill="#fff35c" sw={2.4} />
    <Line pts={[[119, 171], [127, 173]]} sw={1.4} jitter={0} />
    {/* white tail end */}
    <Shape pts={[[52, 124], [26, 112], [24, 138], [54, 146]]} fill="#fbfbff" />
    <Blob cx={92} cy={130} rx={46} ry={30} fill={BG.body} sketch />
    <Blob cx={98} cy={144} rx={32} ry={13} fill={BG.belly} />
    {/* windswept wing, feathers ruffled backwards */}
    <Wing cx={76} cy={122} rx={28} ry={14} rot={-4} fill="#655c56" feathers={3} featherColor="#d9d2cc" />
    <Line pts={[[48, 112], [38, 106]]} sw={2.6} />
    <Line pts={[[52, 104], [42, 96]]} sw={2.6} />
    {/* black neck and head with the white collar */}
    <Tube pts={[[122, 118], [128, 96], [132, 80]]} w={17} fill={BG.black} />
    <Blob cx={134} cy={66} rx={21} ry={19} fill={BG.black} sketch />
    <Line pts={[[124, 96], [130, 92], [136, 98]]} sw={3} color="#fbfbff" jitter={0} />
    <Line pts={[[116, 52], [104, 48]]} sw={3} />
    <Line pts={[[122, 48], [110, 40]]} sw={3} />
    {/* scarf streaming out behind in the gale */}
    <Ink d="M118,98 Q130,110 142,100 L140,90 Q130,98 120,88 Z" fill={BG.scarf} sw={3} />
    <Ink d="M120,94 Q96,90 76,82 Q60,84 46,74 L44,84 Q62,96 80,94 Q100,100 120,104 Z" fill={BG.scarf} sw={3} />
    <Line pts={[[46, 76], [40, 72]]} sw={2.4} />
    <Line pts={[[45, 82], [38, 82]]} sw={2.4} />
    <Line pts={[[62, 86], [64, 94]]} sw={2} color="#5cc79a" jitter={0} />
    <Line pts={[[82, 86], [84, 96]]} sw={2} color="#5cc79a" jitter={0} />
    {/* short stubby bill, squinting into the wind */}
    <Poly pts={[[152, 60], [172, 66], [152, 74]]} fill={BG.black} sw={3.6} />
    <Eye x={130} y={64} r={8.5} kind="angry" look={[0.5, 0]} brow={-3} />
    <Eye x={146} y={62} r={7} kind="angry" look={[0.5, 0]} brow={3} />
    <Patch cx={128} cy={78} rx={5} ry={3} fill="#ff8fb1" opacity={0.7} />
    <Mouth x={150} y={80} w={10} kind="flat" />
    {!bare && (
      <>
        <Swirl x={168} y={120} s={0.7} rot={180} />
        <Gusty x={160} y={30} w={30} />
        <Gusty x={150} y={150} w={34} />
        <Gusty x={8} y={60} w={26} />
      </>
    )}
  </>
);

// ───────────────────────────── 108 HARBOUR PORPOISE · splash · On Porpoise

const PP = { back: '#7f8ea8', belly: '#e9eef6', fin: '#6b7a94', water: '#8fd3ff' };

const porpoise: Recipe = ({ bare }) => (
  <>
    {!bare && <Ink d={blob(100, 184, 74, 9)} fill="#bfe4ff" sw={2.8} />}
    {/* small triangle dorsal fin */}
    <Shape pts={[[66, 118], [40, 120], [62, 98]]} fill={PP.fin} tension={0.5} />
    {/* chunky body bursting up out of the water */}
    <Blob cx={100} cy={120} rx={36} ry={54} rot={10} fill={PP.back} sketch />
    <Blob cx={110} cy={130} rx={22} ry={40} rot={10} fill={PP.belly} />
    {/* blunt, beakless face */}
    <Eye x={94} y={92} r={9} kind="googly" look={[0.4, -0.3]} />
    <Eye x={116} y={94} r={8} kind="googly" look={[0.4, -0.3]} />
    <Mouth x={110} y={112} w={20} kind="tongue" />
    <Blush x={90} y={108} r={5} />
    <Blush x={128} y={112} r={5} />
    {/* one flipper waving, one flipper doing the splashing */}
    <Shape pts={[[134, 128], [160, 114], [166, 124], [140, 142]]} fill={PP.fin} />
    <Shape pts={[[72, 146], [48, 156], [54, 166], [80, 158]]} fill={PP.fin} />
    {/* the splash it is making ON PORPOISE */}
    <Shape pts={[[38, 186], [42, 162], [54, 176], [62, 154], [72, 176], [128, 176], [138, 152], [146, 174], [158, 160], [162, 186]]} fill={PP.water} />
    <Line pts={[[48, 178], [150, 178]]} sw={2} color="#ffffff" jitter={0} />
    {/* blowhole fountain */}
    <Tube pts={[[94, 68], [92, 50], [90, 34]]} w={6} fill={PP.water} />
    <Ink d="M90,34 Q70,18 58,34 Q74,26 90,34 Q110,16 124,30 Q106,24 90,34 Z" fill={PP.water} sw={3} />
    <Drop x={56} y={46} s={0.5} rot={-20} />
    <Drop x={128} y={44} s={0.5} rot={20} />
    {!bare && (
      <>
        <Drop x={30} y={140} s={0.6} rot={-30} />
        <Drop x={176} y={142} s={0.6} rot={30} />
        <Sparkle x={160} y={70} s={0.5} fill="#fff" />
      </>
    )}
  </>
);

// ───────────────────────────── 109 COD · frost · Codsicle

const CD = { body: '#c4b77f', spot: '#8f8352', belly: '#f4f0dc', fin: '#a89a62', ice: '#d3f1ff' };

const IceCube = ({ x, y, s = 1, rot = 0 }: { x: number; y: number; s?: number; rot?: number }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <Poly pts={[[-10, -9], [10, -10], [11, 9], [-9, 10]]} fill={CD.ice} sw={2.8} />
    <Line pts={[[-5, -5], [0, -6]]} sw={1.8} color="#ffffff" jitter={0} />
  </g>
);

const cod: Recipe = ({ bare }) => (
  <>
    {/* a bed of ice at Fleetwood fish dock */}
    {!bare && (
      <>
        <IceCube x={44} y={176} rot={-8} />
        <IceCube x={68} y={178} s={1.1} rot={6} />
        <IceCube x={94} y={176} rot={-4} />
        <IceCube x={120} y={178} s={1.1} rot={10} />
        <IceCube x={146} y={176} rot={-6} />
        <IceCube x={170} y={178} s={0.9} rot={4} />
        <IceCube x={58} y={162} s={0.8} rot={14} />
        <IceCube x={156} y={162} s={0.8} rot={-12} />
      </>
    )}
    <g transform="rotate(-8 100 130)">
      {/* square tail */}
      <Shape pts={[[160, 128], [192, 104], [196, 154], [160, 136]]} fill={CD.fin} tension={0.6} />
      {/* three dorsal fins, two below */}
      <Shape pts={[[62, 104], [70, 82], [90, 98]]} fill={CD.fin} tension={0.6} />
      <Shape pts={[[94, 98], [104, 80], [124, 100]]} fill={CD.fin} tension={0.6} />
      <Shape pts={[[128, 104], [140, 88], [152, 114]]} fill={CD.fin} tension={0.6} />
      <Shape pts={[[96, 154], [108, 170], [124, 152]]} fill={CD.fin} tension={0.6} />
      <Shape pts={[[128, 150], [140, 164], [150, 142]]} fill={CD.fin} tension={0.6} />
      {/* body */}
      <Shape pts={[[24, 124], [40, 104], [80, 96], [130, 100], [164, 122], [164, 136], [130, 154], [80, 160], [40, 150]]} fill={CD.body} sketch />
      <Ink d="M40,150 Q80,164 130,154 L150,142 Q100,150 46,138 Z" fill={CD.belly} sw={0} />
      {[[88, 114], [104, 108], [118, 116], [136, 116], [96, 126], [150, 126], [74, 110], [126, 128]].map(([x, y], i) => (
        <Dot key={i} cx={x} cy={y} r={2.6} fill={CD.spot} />
      ))}
      <Line pts={[[54, 120], [100, 132], [160, 128]]} sw={2.6} color="#f8f6ea" jitter={0} />
      {/* frost on its shoulder */}
      <Snowflake x={118} y={140} s={0.55} />
      {/* fin folded like crossed arms */}
      <Shape pts={[[70, 128], [96, 126], [100, 136], [74, 140]]} fill={CD.fin} />
      {/* gill line */}
      <Line pts={[[58, 106], [64, 126], [58, 146]]} sw={2.8} />
      {/* snooty face: nose in the air, eyes shut, won't look */}
      <Eye x={44} y={114} r={10} kind="sleepy" look={[-0.4, -0.4]} lid={CD.body} />
      <Mouth x={30} y={132} w={12} kind="smirk" />
      <Blush x={48} y={132} r={4.5} />
      {/* chin barbel with an icicle on the end */}
      <Line pts={[[36, 146], [36, 156]]} sw={2.6} />
      <Icicle x={36} y={156} len={10} w={5} />
      <Icicle x={92} y={159} len={9} w={4} />
      <Icicle x={140} y={150} len={8} w={4} />
    </g>
    <Txt x={24} y={92} size={12} rot={-14} fill="#3f6fd8">hmph</Txt>
    {!bare && (
      <>
        <Snowflake x={40} y={40} s={0.9} />
        <Snowflake x={168} y={56} s={0.7} />
        {/* the price tag it's offended by */}
        <Line pts={[[178, 168], [178, 140]]} sw={2.4} jitter={0} />
        <g transform="rotate(8 178 132)">
          <Poly pts={[[160, 122], [196, 122], [196, 142], [160, 142]]} fill="#fffaf0" sw={2.6} />
          <Txt x={178} y={136} size={9} fill="#d7263d">FRESH</Txt>
        </g>
      </>
    )}
  </>
);

// ───────────────────────────── 110 THORNBACK RAY · spook · Ray of Fright

const TR = { body: '#d8c39a', spot: '#a88f62', ghost: '#ddd0fb', thorn: '#fffaf0' };

const Thorn = ({ x, y, s = 1, rot = 0 }: { x: number; y: number; s?: number; rot?: number }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <Poly pts={[[-4, 3], [0, -6], [4, 3]]} fill={TR.thorn} sw={2} />
  </g>
);

const thornbackray: Recipe = ({ bare }) => (
  <>
    {!bare && <Ground100 x={100} w={110} />}
    {/* the thorny tail */}
    <Line pts={[[100, 140], [104, 160], [96, 176], [104, 188]]} sw={8} />
    <Line pts={[[100, 140], [104, 160], [96, 176], [104, 188]]} sw={3.6} color={TR.body} jitter={0} />
    {[[102, 152], [101, 166], [99, 178]].map(([x, y], i) => (
      <Thorn key={i} x={x + 5} y={y} s={0.8} rot={90} />
    ))}
    {/* ghostly bedsheet edges flapping round the wings */}
    <Ink d="M22,100 Q14,116 26,126 Q34,118 40,132 Q50,124 58,140 Q66,130 76,146 L100,146 L124,146 Q134,130 142,140 Q150,124 160,132 Q166,118 174,126 Q186,116 178,100 Z" fill={TR.ghost} sw={3.4} />
    {/* the diamond body */}
    <Shape pts={[[100, 34], [130, 66], [180, 98], [140, 118], [100, 142], [60, 118], [20, 98], [70, 66]]} fill={TR.body} sketch tension={0.6} />
    {[[60, 98], [80, 82], [124, 84], [142, 100], [76, 116], [124, 118], [44, 100], [158, 96], [100, 126]].map(([x, y], i) => (
      <Blob key={i} cx={x} cy={y} rx={4.5} ry={3.5} fill={TR.spot} sw={0} />
    ))}
    <Scribble x={36} y={102} w={22} h={6} n={5} color="#8f7650" opacity={0.5} />
    <Scribble x={142} y={104} w={22} h={6} n={5} color="#8f7650" opacity={0.5} />
    {/* thorns down the middle of its back */}
    {[92, 104, 116, 128].map((y, i) => (
      <Thorn key={i} x={100} y={y} s={0.9} />
    ))}
    <Thorn x={82} y={100} s={0.7} rot={-20} />
    <Thorn x={118} y={100} s={0.7} rot={20} />
    {/* spooky stare */}
    <Eye x={86} y={64} r={11} kind="wide" look={[0, 0.3]} brow={-4} />
    <Eye x={114} y={64} r={11} kind="wide" look={[0, 0.3]} brow={4} />
    <Mouth x={100} y={84} w={14} kind="o" />
    <Blush x={74} y={80} r={5} />
    <Blush x={126} y={80} r={5} />
    {!bare && (
      <>
        <Wisp x={30} y={48} s={0.8} rot={-12} />
        <Wisp x={172} y={50} s={0.6} rot={12} />
        <Txt x={160} y={170} size={13} rot={-8} fill="#7d5fb8">ooOOoo</Txt>
      </>
    )}
  </>
);

export const FYLDE_A_RECIPES: Record<string, Recipe> = {
  knot, dunlin, curlew, redshank, littleegret, shelduck, brentgoose, porpoise, cod, thornbackray,
};

// ═════════════════════════════ SCENES

// ───────────────────────────── 108 On Porpoise · Holo · "Ferry Cross the Wyre"
// No sky: the holo mosaic shows through above the far shore.

const porpoiseHolo: Scene = {
  w: 220,
  h: 200,
  title: 'Ferry Cross the Wyre',
  draw: () => (
    <>
      {/* Knott End across the water */}
      <Ink d="M-6,96 Q40,86 90,92 L90,104 L-6,104 Z" fill="#a8d98f" sw={2.6} />
      <Poly pts={[[14, 92], [30, 92], [30, 80], [22, 72], [14, 80]]} fill="#fffaf0" sw={2.2} />
      <Poly pts={[[40, 90], [58, 90], [58, 80], [40, 80]]} fill="#ffd9a0" sw={2.2} />
      <Poly pts={[[38, 81], [49, 72], [60, 81]]} fill="#d0773f" sw={2} />
      {/* Fleetwood's lighthouse on the other side */}
      <Ink d="M160,104 L226,100 L226,108 L160,108 Z" fill="#e8dcc0" sw={2.4} />
      <Poly pts={[[190, 102], [204, 102], [201, 70], [193, 70]]} fill="#e6c99a" sw={2.6} />
      <Poly pts={[[191, 70], [203, 70], [197, 60]]} fill="#5e6b8a" sw={2.2} />
      <Water y={104} w={220} h={200} fill="#6fb3dc" />
      <Ripples pts={[[18, 130], [176, 124], [190, 176], [24, 182]]} />
      {/* the little ferry, mid-crossing */}
      <g>
        <Ink d="M72,118 L156,118 L148,134 L80,134 Z" fill="#fffaf0" sw={3} />
        <Poly pts={[[88, 118], [138, 118], [136, 102], [90, 102]]} fill="#ff8a6b" sw={2.6} />
        <Windows x={95} y={106} cols={4} rows={1} dx={10} dy={0} w={6} h={6} fill="#bfe4ff" />
        <Line pts={[[78, 126], [152, 126]]} sw={2.6} color="#3f6fd8" jitter={0} />
        <Line pts={[[124, 102], [124, 88]]} sw={2.4} jitter={0} />
        <Poly pts={[[124, 88], [136, 91], [124, 94]]} fill="#fff35c" sw={1.8} />
        {/* passengers getting a soaking */}
        <Blob cx={84} cy={112} rx={5} ry={5} fill="#ffd9b8" sw={2.2} />
        <Ink d="M74,104 Q84,90 94,104 Z" fill="#ff8ad8" sw={2.2} />
        <Line pts={[[84, 104], [84, 112]]} sw={1.6} jitter={0} />
        <Blob cx={146} cy={112} rx={5} ry={5} fill="#ffd9b8" sw={2.2} />
        <Line pts={[[141, 106], [146, 103], [151, 106]]} sw={1.6} jitter={0} />
        <Ticks x={146} y={110} r={8} n={3} from={-150} to={-30} len={4} />
      </g>
      {/* the soaking itself */}
      {[[80, 92], [96, 84], [112, 80], [128, 82], [142, 90]].map(([x, y], i) => (
        <Drop key={i} x={x} y={y} s={0.45} rot={i * 10 - 20} />
      ))}
      <Line pts={[[60, 140], [76, 104], [100, 78], [130, 76]]} sw={2.2} opacity={0.45} />
      <Mon id="porpoise" x={-6} y={60} s={0.72} />
      {/* foreground swell */}
      <Tone d="M-6,186 Q60,176 120,184 Q180,192 226,180 L226,206 L-6,206 Z" fill="#4f8fc8" />
      <Line pts={[[-6, 186], [40, 180], [90, 182], [140, 188], [190, 184], [226, 180]]} sw={2.6} jitter={0.3} />
      <Txt x={186} y={152} size={12} rot={8} fill="#fffaf0">OI!</Txt>
      <FarGull x={176} y={40} s={0.6} />
    </>
  ),
};

// ───────────────────────────── 110 Ray of Fright · Rare · "Pier Pressure"

const thornbackRare: Scene = {
  w: 220,
  h: 200,
  title: 'Pier Pressure',
  draw: () => (
    <>
      <Sky w={220} h={200} top="#2c2f66" bottom="#6a5aa8" />
      <Blob cx={196} cy={20} rx={11} ry={11} fill="#fff6c2" sw={2.6} />
      {[[30, 14], [70, 8], [160, 12]].map(([x, y], i) => (
        <Sparkle key={i} x={x} y={y} s={0.26} fill="#fff6a8" />
      ))}
      {/* the pier deck, with the ghost train on it */}
      <Ink d="M-6,46 L226,46 L226,56 L-6,56 Z" fill="#b98a5a" sw={2.8} />
      <Poly pts={[[96, 46], [150, 46], [150, 22], [96, 22]]} fill="#3d3a4c" sw={2.6} />
      <Poly pts={[[92, 22], [123, 8], [154, 22]]} fill="#7d5fb8" sw={2.4} />
      <Txt x={123} y={36} size={8} fill="#d9ff8a">GHOST TRAIN</Txt>
      <Bulbs x0={-6} x1={92} y={30} sag={8} n={7} />
      <Bulbs x0={154} x1={226} y={30} sag={6} n={5} />
      {/* the sea under the pier */}
      <Water y={70} w={220} h={200} fill="#3f5a9c" />
      <Tone d="M-6,86 L226,86 L226,206 L-6,206 Z" fill="#35508e" opacity={0.6} />
      {/* pier legs and cross-braces */}
      {[12, 60, 108, 156, 204].map((x) => (
        <g key={x}>
          <Poly pts={[[x - 4, 56], [x + 4, 56], [x + 4, 206], [x - 4, 206]]} fill="#6f6a7a" sw={2.6} />
          <Line pts={[[x, 140], [x, 152]]} sw={2} color="#2f6a52" jitter={0} />
        </g>
      ))}
      {[12, 108].map((x) => (
        <Line key={x} pts={[[x + 4, 60], [x + 44, 100], [x + 92, 60]]} sw={2} jitter={0} smoothIt={false} opacity={0.8} />
      ))}
      {/* a crab who came for the ghost train and got more than 50p's worth */}
      <g transform="translate(204 172)">
        <Blob cx={0} cy={0} rx={11} ry={8} fill="#ff8a6b" sw={2.6} />
        <Line pts={[[-4, -6], [-6, -14]]} sw={2} />
        <Line pts={[[4, -6], [6, -14]]} sw={2} />
        <Dot cx={-6} cy={-15} r={2.6} fill="#fff" ring={1.6} />
        <Dot cx={6} cy={-15} r={2.6} fill="#fff" ring={1.6} />
        <Line pts={[[-11, -2], [-17, -10]]} sw={2.4} />
        <Line pts={[[11, -2], [17, -10]]} sw={2.4} />
      </g>
      <Ticks x={204} y={160} r={14} n={3} from={-150} to={-30} len={5} />
      <Mon id="thornbackray" x={18} y={56} s={0.72} />
      <Wisp x={180} y={110} s={0.5} rot={10} />
      <Note x={148} y={62} w={56} h={32} rot={5} lines={['SCARIEST RIDE', 'IS DOWN', 'HERE ↓']} size={7} />
      <Ripples pts={[[30, 190], [150, 186], [80, 196]]} />
    </>
  ),
};

export const FYLDE_A_SCENES: Record<string, Scene> = {
  'porpoise-108': porpoiseHolo,
  'thornbackray-110': thornbackRare,
};
