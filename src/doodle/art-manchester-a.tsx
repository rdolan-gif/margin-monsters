// Doodle recipes and scene art for Set 1 completion (milestone 5): manchester, part a.
import type { ReactNode } from 'react';
import type { Recipe } from './monsters';
import type { Scene } from './scenekit';
import { Bricks, Mon, Note, Rain, Ripples, Tone, Water, Windows } from './scenekit';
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

/** A little electric zig-zag spark. */
function Spark({ pts, color = '#fff04d' }: { pts: P[]; color?: string }) {
  return (
    <>
      <Line pts={pts} sw={5} smoothIt={false} jitter={0.3} />
      <Line pts={pts} sw={2.2} color={color} smoothIt={false} jitter={0} />
    </>
  );
}

// ───────────────────────────── 061 Honkin' Gale · Canada Goose · gust

const canadagoose: Recipe = ({ bare }) => (
  <>
    {!bare && (
      <>
        <Ground x={92} y={190} w={86} />
        <Swirl x={20} y={70} s={0.8} rot={-20} />
        {/* somebody's brolly, inside out and leaving town */}
        <g transform="rotate(28 172 150)">
          <Ink d="M152,150 Q156,132 162,140 Q168,128 172,140 Q178,128 182,140 Q188,132 192,150Z" fill="#ff8aa8" sw={3} />
          <Line pts={[[172, 150], [172, 174], [166, 176]]} sw={3} jitter={0.3} />
        </g>
      </>
    )}
    {/* black tail */}
    <Shape pts={[[50, 128], [22, 118], [26, 136], [50, 148]]} fill="#2f2c3a" />
    <BirdLeg x={80} y={162} len={18} fill="#3a3746" toe={8} lean={-2} />
    <BirdLeg x={102} y={162} len={18} fill="#3a3746" toe={8} lean={3} />
    <Blob cx={86} cy={140} rx={46} ry={28} fill="#bba58c" sketch />
    <Blob cx={100} cy={156} rx={26} ry={9} fill="#f4eee2" sw={3} />
    <Wing cx={78} cy={134} rx={32} ry={14} rot={-6} fill="#8f7a64" feathers={3} featherColor="#5c4b3c" />
    <Scribble x={56} y={146} w={22} h={7} n={5} color="#6b5a48" opacity={0.5} />
    {/* long black neck, stretched out for maximum honk */}
    <Ink d="M106,134 Q126,108 116,82 L134,74 Q148,108 126,142Z" fill="#2f2c3a" />
    <Blob cx={130} cy={62} rx={22} ry={17} fill="#2f2c3a" sketch />
    {/* white chinstrap */}
    <Shape pts={[[118, 64], [132, 60], [140, 72], [124, 80]]} fill="#ffffff" sw={3} />
    {/* bill, wide open: HONK */}
    <Poly pts={[[146, 58], [168, 64], [166, 72], [146, 70]]} fill="#5b2236" sw={3} />
    <Poly pts={[[144, 54], [172, 48], [170, 60], [146, 62]]} fill="#3f3c4c" sw={3.4} />
    <Poly pts={[[146, 68], [170, 76], [146, 76]]} fill="#3f3c4c" sw={3.2} />
    <Eye x={128} y={54} r={9} kind="wide" look={[0.6, -0.3]} />
    <Blush x={134} y={74} r={4.5} />
    {/* the honk itself, a gale */}
    <Line pts={[[174, 54], [186, 46], [196, 44]]} sw={3} />
    <Line pts={[[176, 64], [188, 64], [198, 66]]} sw={3} />
    <Line pts={[[174, 76], [186, 84], [194, 92]]} sw={3} />
    <Scrawl x={168} y={30} size={15} text="HONK!" rot={-12} fill="#b8f5dc" />
  </>
);

// ───────────────────────────── 062 Bald Spot · Coot · splash

function lobedFoot(x: number, y: number, k: 1 | -1) {
  const toes: P[] = [[-14 * k, 8], [2 * k, 12], [16 * k, 6]];
  return (
    <g>
      {toes.map(([dx, dy], i) => (
        <g key={i}>
          <Blob cx={x + dx * 0.45} cy={y + dy * 0.45} rx={5} ry={4} fill="#a9cf6e" sw={2.8} />
          <Blob cx={x + dx} cy={y + dy} rx={6} ry={4.5} fill="#a9cf6e" sw={2.8} />
        </g>
      ))}
    </g>
  );
}

const coot: Recipe = ({ bare }) => (
  <>
    {!bare && (
      <>
        <Ink d={blob(100, 184, 74, 9, { wob: 0.03 })} fill="#8fd3ff" sw={3} />
        <Drop x={30} y={70} s={0.55} rot={-20} />
        <Drop x={172} y={64} s={0.6} rot={20} />
        <Drop x={84} y={14} s={0.5} rot={-10} />
        <Drop x={128} y={12} s={0.45} rot={14} />
        {[[24, 30], [176, 24], [190, 110], [14, 130]].map(([x, y], i) => (
          <Line key={i} pts={[[x, y], [x - 4, y + 12]]} sw={2.4} jitter={0} />
        ))}
      </>
    )}
    {/* green lobed feet, ridiculously big */}
    <Line pts={[[86, 158], [80, 174]]} sw={6} />
    <Line pts={[[114, 158], [120, 174]]} sw={6} />
    {lobedFoot(78, 174, -1)}
    {lobedFoot(122, 174, 1)}
    <Shape pts={[[56, 120], [36, 112], [40, 130], [58, 136]]} fill="#2e2c3a" />
    <Blob cx={100} cy={128} rx={46} ry={38} fill="#3c3a4a" sketch />
    <Scribble x={86} y={138} w={26} h={8} n={6} color="#9d9ab4" opacity={0.55} />
    <Wing cx={62} cy={128} rx={13} ry={24} rot={18} fill="#2e2c3a" feathers={2} featherColor="#8d8aa3" />
    {/* head */}
    <Blob cx={104} cy={76} rx={32} ry={28} fill="#3c3a4a" sketch />
    {/* the famous bald spot, freshly polished */}
    <Blob cx={104} cy={52} rx={11} ry={15} fill="#ffffff" sw={3.4} />
    <Line pts={[[100, 44], [100, 52]]} sw={2.6} color="#bfe8ff" jitter={0} />
    <Sparkle x={116} y={40} s={0.38} fill="#ffffff" />
    {/* rain going boing */}
    <Ticks x={104} y={50} r={18} n={5} from={-165} to={-15} len={7} />
    <Poly pts={[[94, 70], [114, 70], [104, 90]]} fill="#f4f1ea" sw={3.2} />
    <Eye x={86} y={70} r={9} kind="googly" look={[0.2, -0.6]} />
    <Eye x={122} y={70} r={9} kind="googly" look={[-0.2, -0.6]} />
    <circle cx={86} cy={70} r={9.6} fill="none" stroke="#ff5a5a" strokeWidth={1.6} opacity={0.8} />
    <circle cx={122} cy={70} r={9.6} fill="none" stroke="#ff5a5a" strokeWidth={1.6} opacity={0.8} />
    <Blush x={80} y={88} r={5} />
    <Blush x={128} y={88} r={5} />
    {/* polishing cloth */}
    <Wing cx={146} cy={100} rx={10} ry={22} rot={-34} fill="#2e2c3a" feathers={2} featherColor="#8d8aa3" />
    <Shape pts={[[138, 72], [158, 66], [162, 80], [144, 86]]} fill="#ffe066" sw={3} />
    <Line pts={[[144, 74], [156, 72]]} sw={1.4} jitter={0.3} opacity={0.6} />
  </>
);

// ───────────────────────────── 063 Moor or Less · Moorhen · sprout

const moorhen: Recipe = ({ bare }) => (
  <>
    {!bare && (
      <>
        <Ground x={98} y={190} w={80} />
        <Leaf x={20} y={70} s={0.8} rot={-30} />
        <Leaf x={176} y={150} s={0.7} rot={40} />
      </>
    )}
    <BirdLeg x={90} y={150} len={28} fill="#c4dd4a" toe={11} lean={-4} />
    <BirdLeg x={110} y={150} len={28} fill="#c4dd4a" toe={11} lean={4} />
    {/* flicky tail with its white underside */}
    <Shape pts={[[60, 118], [36, 94], [48, 88], [70, 108]]} fill="#3a3646" />
    <Blob cx={44} cy={96} rx={8} ry={5} rot={-40} fill="#ffffff" sw={2.6} />
    <Blob cx={96} cy={122} rx={44} ry={32} fill="#4a4558" sketch />
    <Wing cx={90} cy={114} rx={30} ry={13} rot={-8} fill="#6b5a44" feathers={3} featherColor="#3f3428" />
    {/* white flank stripe */}
    <Line pts={[[64, 132], [86, 128], [112, 130]]} sw={7} jitter={0.3} />
    <Line pts={[[64, 132], [86, 128], [112, 130]]} sw={3.2} color="#ffffff" jitter={0} />
    {/* gone a bit green: duckweed everywhere */}
    {[[78, 142], [96, 146], [114, 140], [128, 122], [70, 102], [104, 100], [58, 120]].map(([x, y], i) => (
      <Blob key={i} cx={x} cy={y} rx={4.2} ry={3.2} fill="#8fd66a" sw={2} />
    ))}
    <Leaf x={122} y={136} s={0.75} rot={10} />
    {/* head */}
    <Blob cx={134} cy={80} rx={22} ry={20} fill="#4a4558" sketch />
    <Blob cx={150} cy={70} rx={6} ry={8} fill="#e8453c" sw={2.8} />
    <Poly pts={[[150, 78], [172, 84], [150, 90]]} fill="#e8453c" sw={3.2} />
    <Poly pts={[[164, 82], [173, 84], [164, 88]]} fill="#ffd23f" sw={2.4} />
    {/* chewing a stalk, like a farmer */}
    <Line pts={[[166, 86], [178, 80], [186, 68]]} sw={2.6} />
    <Leaf x={184} y={70} s={0.7} rot={-70} />
    <Eye x={132} y={78} r={8.5} kind="sleepy" look={[0.5, 0]} lid="#4a4558" />
    <Eye x={146} y={80} r={6} kind="sleepy" look={[0.5, 0]} lid="#4a4558" />
    <Blush x={126} y={92} r={5} />
    {/* lily-pad hat with a flower */}
    <Ink d="M108,62 Q110,52 134,52 Q156,52 158,60 Q150,66 136,62 L132,58 L128,64 Q112,66 108,62Z" fill="#7fc66a" sw={3.2} />
    <Line pts={[[118, 58], [132, 56], [146, 57]]} sw={1.4} jitter={0} opacity={0.6} />
    {[0, 72, 144, 216, 288].map((a) => (
      <g key={a} transform={`translate(142 50) rotate(${a})`}>
        <Blob cx={0} cy={-5} rx={3.6} ry={5} fill="#ffc2dc" sw={2} />
      </g>
    ))}
    <circle cx={142} cy={50} r={2.8} fill="#ffd34d" stroke={INK} strokeWidth={1.6} />
  </>
);

// ───────────────────────────── 064 Fish & Sparks · Kingfisher · zap

const KF = { blue: '#2f8fd8', light: '#8fe7ff', orange: '#ff9a4d' };

const kingfisher: Recipe = ({ bare }) => (
  <>
    {!bare && (
      <>
        <Ground x={100} y={186} w={56} />
        <Bolt x={30} y={60} s={0.75} rot={-15} />
        <Bolt x={30} y={140} s={0.55} rot={20} />
        <Sparkle x={58} y={28} s={0.4} />
      </>
    )}
    <BirdLeg x={94} y={164} len={10} fill="#ff6b5a" toe={6} />
    <BirdLeg x={110} y={164} len={10} fill="#ff6b5a" toe={6} lean={2} />
    <Shape pts={[[72, 148], [48, 172], [60, 178], [82, 160]]} fill={KF.blue} />
    <Blob cx={100} cy={132} rx={34} ry={36} fill={KF.orange} sketch />
    <Scribble x={96} y={144} w={20} h={7} n={5} color="#c4602a" opacity={0.5} />
    <Wing cx={80} cy={126} rx={16} ry={32} rot={14} fill={KF.blue} feathers={0} />
    {/* the electric-blue stripe down its back is an actual bolt */}
    <g transform="rotate(14 80 124)">
      <Bolt x={80} y={124} s={0.85} />
    </g>
    {/* static-spiky crest */}
    <Poly pts={[[88, 58], [92, 40], [100, 54], [108, 36], [114, 52], [124, 40], [126, 56]]} fill={KF.blue} sw={3.2} />
    <Blob cx={110} cy={78} rx={32} ry={28} fill={KF.blue} sketch />
    {[[94, 64], [104, 58], [116, 60], [90, 76]].map(([x, y], i) => (
      <circle key={i} cx={x} cy={y} r={2.4} fill={KF.light} />
    ))}
    <Blob cx={120} cy={88} rx={13} ry={7} fill={KF.orange} sw={2.8} />
    <Blob cx={114} cy={102} rx={14} ry={7} fill="#ffffff" sw={2.8} />
    {/* dagger beak... with a fish in it, already battered and cooked */}
    <Poly pts={[[136, 72], [190, 80], [136, 88]]} fill="#2f2c3a" sw={3.6} />
    <g transform="rotate(-8 168 92)">
      <Ink d="M150,92 Q166,80 184,90 Q168,104 150,92Z" fill="#f4c56a" sw={3.2} />
      <Poly pts={[[184, 90], [194, 82], [194, 98]]} fill="#f4c56a" sw={2.8} />
      <Scribble x={156} y={88} w={18} h={5} n={5} color="#b57a2a" opacity={0.7} rot={0} />
      <Line pts={[[156, 92], [154, 94]]} sw={2.4} jitter={0} />
    </g>
    <Line pts={[[160, 76], [156, 66], [162, 58]]} sw={2} opacity={0.55} />
    <Line pts={[[172, 74], [168, 64], [174, 56]]} sw={2} opacity={0.55} />
    <Eye x={110} y={74} r={10} kind="wide" look={[0.6, 0.1]} />
    <Eye x={128} y={72} r={7} kind="wide" look={[0.6, 0.1]} />
    <Blush x={100} y={92} r={5} />
    <Spark pts={[[60, 96], [54, 90], [60, 86], [52, 78]]} />
    <Spark pts={[[134, 120], [142, 116], [138, 110], [148, 106]]} />
  </>
);

// ───────────────────────────── 065 Tailwind · Grey Wagtail · gust

function wagTail(rot: number, opacity?: number) {
  return (
    <g transform={`rotate(${rot} 112 132)`}>
      <Ink d="M108,126 L180,108 L186,118 L112,142Z" fill="#3a3848" sw={3.6} opacity={opacity} />
      {!opacity && <Line pts={[[116, 138], [182, 116]]} sw={2} color="#ffffff" jitter={0} />}
    </g>
  );
}

const greywagtail: Recipe = ({ bare }) => (
  <>
    {!bare && (
      <>
        <Ground x={86} y={188} w={64} />
        <Swirl x={150} y={168} s={0.8} rot={190} />
        <Leaf x={186} y={46} s={0.7} rot={60} />
        <Line pts={[[150, 30], [172, 26], [194, 30]]} sw={2.4} opacity={0.6} />
      </>
    )}
    {/* the tail: a blur of wag */}
    {wagTail(-34, 0.3)}
    {wagTail(30, 0.3)}
    <Line pts={[[186, 72], [196, 96], [194, 126], [184, 148]]} sw={2.4} opacity={0.6} />
    <Line pts={[[176, 64], [188, 96], [186, 128], [176, 156]]} sw={2} opacity={0.4} />
    {wagTail(0)}
    <BirdLeg x={80} y={140} len={30} fill="#d8b8a8" toe={7} lean={-3} />
    <BirdLeg x={96} y={140} len={30} fill="#d8b8a8" toe={7} lean={2} />
    <Blob cx={88} cy={122} rx={36} ry={26} rot={10} fill="#ffe14d" sketch />
    <Scribble x={70} y={130} w={18} h={6} n={4} color="#d4a812" opacity={0.6} />
    <Wing cx={100} cy={112} rx={30} ry={12} rot={12} fill="#9aa3b6" feathers={3} featherColor="#5f6a82" />
    <Blob cx={62} cy={80} rx={23} ry={21} fill="#9aa3b6" sketch />
    {/* black bib and white eyebrow */}
    <Shape pts={[[50, 96], [70, 96], [64, 112], [56, 110]]} fill="#2f2c3a" sw={3} />
    <Line pts={[[46, 66], [60, 62], [76, 66]]} sw={6} jitter={0.2} />
    <Line pts={[[46, 66], [60, 62], [76, 66]]} sw={2.6} color="#ffffff" jitter={0} />
    <Poly pts={[[42, 78], [24, 82], [42, 88]]} fill="#2f2c3a" sw={3.2} />
    <Eye x={56} y={78} r={8.5} kind="googly" look={[-0.4, 0.2]} />
    <Eye x={72} y={78} r={6.5} kind="googly" look={[-0.4, 0.2]} />
    <Blush x={70} y={92} r={4.5} />
    <Ticks x={180} y={118} r={20} n={3} from={-60} to={60} len={6} />
  </>
);

// ───────────────────────────── 066 Feeling Blue · Blue Tit · frost

const BLT = { blue: '#5aa8e6', yellow: '#ffe066', navy: '#2f4a7a' };

const bluetit: Recipe = ({ bare }) => (
  <>
    {!bare && (
      <>
        <Ground x={100} y={190} w={66} />
        <Snowflake x={28} y={40} s={0.9} />
        <Snowflake x={176} y={30} s={0.6} />
        <Snowflake x={20} y={150} s={0.5} />
      </>
    )}
    <BirdLeg x={90} y={160} len={16} fill="#8fa3c8" toe={6} lean={-2} />
    <BirdLeg x={110} y={160} len={16} fill="#8fa3c8" toe={6} lean={2} />
    <Shape pts={[[58, 136], [34, 148], [40, 160], [62, 150]]} fill={BLT.blue} />
    <Blob cx={100} cy={126} rx={44} ry={38} fill={BLT.yellow} sketch />
    <Line pts={[[100, 112], [100, 140]]} sw={3} opacity={0.5} />
    <Icicle x={84} y={160} len={12} w={6} />
    <Icicle x={116} y={160} len={9} w={5} />
    {/* shivering */}
    <Line pts={[[44, 104], [38, 110], [44, 116], [38, 122]]} sw={2.4} smoothIt={false} opacity={0.7} />
    <Line pts={[[156, 104], [162, 110], [156, 116], [162, 122]]} sw={2.4} smoothIt={false} opacity={0.7} />
    <Wing cx={62} cy={124} rx={12} ry={24} rot={20} fill={BLT.blue} feathers={2} featherColor={BLT.navy} />
    {/* head: white face, blue cap with snow on it */}
    <Blob cx={100} cy={78} rx={36} ry={30} fill="#ffffff" sketch />
    <Ink d="M66,72 Q70,44 100,44 Q130,44 134,72 Q118,60 100,62 Q82,60 66,72Z" fill={BLT.blue} sw={3.6} />
    <Blob cx={102} cy={46} rx={18} ry={5} fill="#ffffff" sw={2.8} />
    <Line pts={[[64, 84], [136, 84]]} sw={5} color={BLT.navy} jitter={0.3} />
    <Line pts={[[66, 100], [84, 108], [116, 108], [134, 100]]} sw={4} color={BLT.navy} jitter={0.3} />
    <Eye x={86} y={82} r={9.5} kind="wide" look={[0.2, 0.5]} />
    <Eye x={114} y={82} r={9.5} kind="wide" look={[-0.2, 0.5]} />
    <Poly pts={[[95, 92], [105, 92], [100, 100]]} fill="#3a3746" sw={2.8} />
    <Icicle x={100} y={99} len={8} w={3.5} />
    <ellipse cx={76} cy={96} rx={6} ry={3.6} fill="#9fd8ff" opacity={0.8} />
    <ellipse cx={124} cy={96} rx={6} ry={3.6} fill="#9fd8ff" opacity={0.8} />
    {/* a big stripy scarf */}
    <Ink d="M68,106 Q100,120 132,106 L134,116 Q100,130 66,116Z" fill="#ff6b6b" sw={3.2} />
    <Line pts={[[84, 113], [84, 123]]} sw={3.5} color="#ffffff" jitter={0} />
    <Line pts={[[100, 116], [100, 126]]} sw={3.5} color="#ffffff" jitter={0} />
    <Line pts={[[116, 113], [116, 123]]} sw={3.5} color="#ffffff" jitter={0} />
    <Ink d="M120,118 L132,150 L120,152 L112,122Z" fill="#ff6b6b" sw={3} />
    {/* clutching a tram ticket */}
    <g transform="rotate(-12 156 104)">
      <Ink d="M144,94 L170,94 L170,110 L144,110Z" fill="#fffaf0" sw={2.6} offset={false} />
      <Scrawl x={157} y={105} size={8} text="TRAM" font="Patrick Hand, cursive" />
    </g>
    <Wing cx={146} cy={118} rx={10} ry={20} rot={-26} fill={BLT.blue} feathers={2} featherColor={BLT.navy} />
  </>
);

// ───────────────────────────── 067 Coo-ble Stone · Wood Pigeon · rock

const WP = { stone: '#aab2c4', dark: '#8a92a6', breast: '#d9a6b8' };

const woodpigeon: Recipe = ({ bare }) => (
  <>
    {!bare && (
      <>
        <Ground x={100} y={190} w={110} />
        <Pebble x={30} y={182} r={10} />
        <Pebble x={174} y={184} r={9} fill="#bdb3a4" />
        <Pebble x={186} y={168} r={6} />
        {[[46, 160], [52, 166], [150, 172]].map(([x, y], i) => (
          <ellipse key={i} cx={x} cy={y} rx={2.6} ry={1.8} fill="#e2c37a" stroke={INK} strokeWidth={1.2} />
        ))}
      </>
    )}
    <BirdLeg x={88} y={168} len={8} fill="#ff8fa3" toe={6} />
    <BirdLeg x={114} y={168} len={8} fill="#ff8fa3" toe={6} />
    <Shape pts={[[52, 124], [24, 130], [28, 146], [54, 142]]} fill={WP.dark} />
    {/* round as a cobble, hard as one too */}
    <Blob cx={100} cy={126} rx={56} ry={46} n={7} wob={0.1} fill={WP.stone} sketch />
    <Blob cx={122} cy={130} rx={28} ry={30} n={7} wob={0.1} fill={WP.breast} sw={3.4} />
    <Wing cx={76} cy={120} rx={30} ry={16} rot={10} fill={WP.dark} feathers={2} />
    <Line pts={[[56, 112], [66, 118], [62, 126], [72, 132]]} sw={2.2} smoothIt={false} jitter={0} />
    <Line pts={[[110, 156], [118, 148], [126, 154], [132, 146]]} sw={2} smoothIt={false} jitter={0} />
    <Line pts={[[64, 148], [72, 156], [70, 164]]} sw={2} smoothIt={false} jitter={0} />
    <Scribble x={78} y={146} w={20} h={7} n={5} opacity={0.4} />
    {/* moss in the cracks */}
    <Blob cx={58} cy={104} rx={8} ry={4} fill="#9be38f" sw={2.4} />
    <Leaf x={92} y={84} s={0.55} rot={-40} />
    {/* tiny head, very pleased */}
    <Blob cx={132} cy={72} rx={20} ry={18} fill={WP.stone} sketch />
    <Scribble x={118} y={84} w={14} h={5} n={4} color="#3fae6a" opacity={0.8} sw={2.4} />
    <Blob cx={122} cy={92} rx={9} ry={5} fill="#ffffff" sw={2.6} />
    <Poly pts={[[150, 70], [162, 74], [150, 79]]} fill="#ffb3a0" sw={3} />
    <circle cx={160} cy={74} r={1.8} fill="#ffe066" />
    <Eye x={134} y={68} r={8} kind="sleepy" look={[0.4, 0]} lid={WP.stone} />
    <Blush x={128} y={82} r={4.5} />
    {/* still has a seed in its beak */}
    <ellipse cx={164} cy={78} rx={3} ry={2} fill="#e2c37a" stroke={INK} strokeWidth={1.4} />
  </>
);

// ───────────────────────────── 068 Jaywalker · Jay · spook

const JY = { buff: '#e9c3b5', wing: '#c9a89c', ghost: '#efe6ff' };

const jay: Recipe = ({ bare }) => (
  <>
    {!bare && (
      <>
        <Wisp x={30} y={50} s={0.7} rot={-10} />
        <Scrawl x={176} y={40} size={22} text="?" rot={10} />
        <Scrawl x={162} y={26} size={14} text="?" rot={-12} />
      </>
    )}
    {/* no legs: just a wobbly ghost hem */}
    <Shape pts={[[78, 116], [138, 116], [144, 148], [132, 178], [122, 162], [110, 182], [98, 164], [86, 178], [80, 154]]} fill={JY.ghost} sw={3.6} />
    <Line pts={[[96, 140], [100, 150]]} sw={1.8} opacity={0.4} />
    <Line pts={[[124, 142], [120, 154]]} sw={1.8} opacity={0.4} />
    {/* black tail with its white rump */}
    <Shape pts={[[72, 98], [30, 88], [26, 104], [70, 114]]} fill="#2f2c3a" />
    <Blob cx={74} cy={106} rx={9} ry={11} fill="#ffffff" sw={3} />
    {!bare && (
      <>
        {/* ...and it's coming straight through the wall */}
        <Ink d="M14,58 L44,58 L44,150 L14,150Z" fill="#c9765a" sw={3.2} />
        <Bricks x={14} y={58} w={30} h={92} />
        <Ticks x={44} y={100} r={6} n={3} from={-60} to={60} len={6} />
      </>
    )}
    <Blob cx={108} cy={106} rx={40} ry={32} fill={JY.buff} sketch />
    <Wing cx={96} cy={104} rx={28} ry={14} rot={-8} fill={JY.wing} feathers={2} featherColor="#7d6458" />
    {/* the blue barred wing patch */}
    <Ink d="M106,94 L126,92 L128,104 L108,106Z" fill="#5aa8ff" sw={2.8} offset={false} />
    {[111, 116, 121].map((x) => (
      <Line key={x} pts={[[x, 94], [x + 1, 105]]} sw={1.8} jitter={0} />
    ))}
    {/* streaky crest, up in surprise */}
    <Shape pts={[[124, 54], [128, 30], [138, 46], [146, 28], [152, 52]]} fill="#f3e6e0" sw={3.2} />
    <Line pts={[[132, 40], [134, 50]]} sw={1.8} jitter={0} />
    <Line pts={[[144, 38], [144, 50]]} sw={1.8} jitter={0} />
    <Blob cx={140} cy={70} rx={24} ry={22} fill={JY.buff} sketch />
    <Line pts={[[156, 80], [146, 90], [136, 92]]} sw={5} jitter={0.3} />
    <Poly pts={[[160, 64], [182, 70], [160, 78]]} fill="#3a3746" sw={3.4} />
    <Eye x={136} y={66} r={9} kind="pale" look={[0.3, -0.5]} />
    <Eye x={152} y={64} r={6.5} kind="pale" look={[0.3, -0.5]} />
    <Blush x={128} y={82} r={5} />
    {/* an acorn. but where did the others go? */}
    <Wing cx={142} cy={112} rx={9} ry={20} rot={-40} fill={JY.wing} feathers={2} featherColor="#7d6458" />
    <Blob cx={164} cy={104} rx={7} ry={9} fill="#c08a4a" sw={3} />
    <Ink d="M156,98 Q164,90 172,98Z" fill="#8a6a3a" sw={2.8} offset={false} />
  </>
);

// ───────────────────────────── 069 Red in the Face · Goldfinch · blaze

const goldfinch: Recipe = ({ bare }) => (
  <>
    {!bare && (
      <>
        <Ground x={100} y={190} w={62} />
        <Flame x={30} y={150} s={0.55} rot={-10} />
        <Sparkle x={170} y={150} s={0.4} fill="#ffd23f" />
      </>
    )}
    <BirdLeg x={90} y={158} len={18} fill="#e8b4a8" toe={6} />
    <BirdLeg x={108} y={158} len={18} fill="#e8b4a8" toe={6} lean={2} />
    <Shape pts={[[62, 138], [36, 156], [44, 166], [52, 158], [56, 168], [68, 150]]} fill="#2f2c3a" />
    <circle cx={46} cy={158} r={2} fill="#fff" />
    <Blob cx={100} cy={128} rx={40} ry={36} fill="#e8d2b4" sketch />
    <Blob cx={106} cy={140} rx={24} ry={20} fill="#fbf6ee" sw={3} />
    <Wing cx={72} cy={128} rx={14} ry={28} rot={16} fill="#2f2c3a" feathers={0} />
    <g transform="rotate(16 72 128)">
      <Line pts={[[64, 124], [82, 124]]} sw={7} jitter={0.2} />
      <Line pts={[[64, 124], [82, 124]]} sw={4} color="#ffd23f" jitter={0} />
    </g>
    {/* head: black and white with the famous red face, glowing hot */}
    <Blob cx={104} cy={78} rx={33} ry={29} fill="#fbfbff" sketch />
    <Ink d="M74,70 Q80,48 104,48 Q96,62 98,84 Q86,92 74,86Z" fill="#2f2c3a" sw={3.4} />
    <Glow cx={118} cy={80} r={30} fill="#ff7a3d" opacity={0.35} />
    <Blob cx={120} cy={80} rx={20} ry={17} fill="#ff4a3a" sw={3.4} />
    <Flame x={120} y={58} s={0.8} rot={6} />
    <Poly pts={[[136, 80], [154, 84], [136, 91]]} fill="#f5e3d0" sw={3.2} />
    <Eye x={114} y={78} r={8.5} kind="shifty" look={[-0.6, 0.5]} lid="#ff4a3a" />
    <Eye x={130} y={76} r={6.5} kind="shifty" look={[-0.6, 0.5]} lid="#ff4a3a" />
    <Blush x={112} y={92} r={6} />
    <Blush x={132} y={90} r={4.5} />
    {/* heat wiggles and a nervous sweat */}
    <Line pts={[[148, 60], [152, 52], [148, 44], [152, 36]]} sw={2} opacity={0.6} />
    <Line pts={[[160, 66], [164, 58], [160, 50]]} sw={2} opacity={0.6} />
    <Drop x={142} y={98} s={0.35} />
    {/* other wing hiding its face. it isn't working */}
    <Wing cx={150} cy={118} rx={10} ry={22} rot={-30} fill="#2f2c3a" feathers={0} />
    <g transform="rotate(-30 150 118)">
      <Line pts={[[142, 114], [158, 114]]} sw={6.5} jitter={0.2} />
      <Line pts={[[142, 114], [158, 114]]} sw={3.6} color="#ffd23f" jitter={0} />
    </g>
  </>
);

// ───────────────────────────── 070 Static Squeak · House Mouse · zap

const HM = { fur: '#b8ada1', belly: '#efe4d6', pink: '#ffb3c1' };

function staticFur(cx: number, cy: number, rx: number, ry: number, n: number): P[] {
  const pts: P[] = [];
  for (let i = 0; i < n * 2; i++) {
    const a = (i / (n * 2)) * Math.PI * 2;
    const k = i % 2 ? 1 : 1.18 + ((i * 7) % 5) * 0.02;
    pts.push([cx + Math.cos(a) * rx * k, cy + Math.sin(a) * ry * k]);
  }
  return pts;
}
const MOUSE_BODY = staticFur(100, 132, 44, 38, 16);
const MOUSE_HEAD = staticFur(100, 86, 34, 28, 14);

const housemouse: Recipe = ({ bare }) => (
  <>
    {!bare && (
      <>
        <Ground x={100} y={190} w={76} />
        <Bolt x={170} y={40} s={0.7} rot={15} />
        <Bolt x={26} y={60} s={0.6} rot={-20} />
      </>
    )}
    {/* tail, which ends in a plug. don't ask */}
    <Line pts={[[62, 160], [40, 170], [24, 160], [22, 140], [30, 126]]} sw={7} />
    <Line pts={[[62, 160], [40, 170], [24, 160], [22, 140], [30, 126]]} sw={3} color={HM.pink} jitter={0} />
    <Ink d="M22,126 L38,126 L36,112 L24,112Z" fill="#f4f1ea" sw={3} offset={false} />
    <Line pts={[[27, 112], [27, 102]]} sw={3.2} jitter={0} />
    <Line pts={[[33, 112], [33, 102]]} sw={3.2} jitter={0} />
    <Stub x={84} y={164} w={14} h={14} fill={HM.fur} foot={HM.pink} />
    <Stub x={116} y={164} w={14} h={14} fill={HM.fur} foot={HM.pink} />
    <Poly pts={MOUSE_BODY} fill={HM.fur} sw={3.8} />
    <Blob cx={102} cy={138} rx={26} ry={22} fill={HM.belly} sw={3} />
    {/* ears */}
    <Blob cx={58} cy={58} rx={20} ry={20} fill={HM.fur} sketch />
    <Blob cx={58} cy={58} rx={12} ry={12} fill={HM.pink} sw={2.6} />
    <Blob cx={142} cy={58} rx={20} ry={20} fill={HM.fur} sketch />
    <Blob cx={142} cy={58} rx={12} ry={12} fill={HM.pink} sw={2.6} />
    <Poly pts={MOUSE_HEAD} fill={HM.fur} sw={3.8} />
    <Eye x={88} y={82} r={10} kind="wide" look={[0, 0]} />
    <Eye x={112} y={82} r={10} kind="wide" look={[0, 0]} />
    <Blob cx={100} cy={96} rx={5} ry={4} fill="#ff7a9a" sw={2.6} />
    <Mouth x={100} y={104} w={16} kind="teeth" />
    <Blush x={78} y={100} r={5.5} />
    <Blush x={122} y={100} r={5.5} />
    {/* zigzag whiskers, fully charged */}
    <Line pts={[[84, 98], [74, 94], [68, 98], [58, 94]]} sw={2} smoothIt={false} jitter={0} />
    <Line pts={[[84, 102], [74, 104], [68, 100], [58, 104]]} sw={2} smoothIt={false} jitter={0} />
    <Line pts={[[116, 98], [126, 94], [132, 98], [142, 94]]} sw={2} smoothIt={false} jitter={0} />
    <Line pts={[[116, 102], [126, 104], [132, 100], [142, 104]]} sw={2} smoothIt={false} jitter={0} />
    {/* every sock in the house */}
    <g transform="rotate(-20 152 136)">
      <Ink d="M144,118 L158,118 L158,144 Q166,146 166,152 Q164,158 152,156 L144,152Z" fill="#8fd3ff" sw={3} />
      <Line pts={[[144, 126], [158, 126]]} sw={2.6} color="#ff6b8a" jitter={0} />
      <Line pts={[[144, 134], [158, 134]]} sw={2.6} color="#ff6b8a" jitter={0} />
    </g>
    <g transform="rotate(30 150 44)">
      <Ink d="M144,28 L156,28 L156,50 Q162,52 162,57 Q160,62 150,60 L144,56Z" fill="#c58cff" sw={2.8} />
      <circle cx={150} cy={38} r={2} fill="#fff" />
      <circle cx={150} cy={46} r={2} fill="#fff" />
    </g>
    <g transform="rotate(14 64 136)">
      <Ink d="M56,124 L68,124 L68,144 Q74,146 74,150 Q72,155 63,153 L56,150Z" fill="#fff36b" sw={2.8} />
    </g>
    <Spark pts={[[100, 46], [96, 38], [102, 34], [98, 24]]} />
    <Spark pts={[[150, 96], [160, 92], [158, 84], [168, 82]]} />
    <Spark pts={[[46, 92], [38, 88], [40, 80], [30, 78]]} />
  </>
);

export const MANCHESTER_A_RECIPES: Record<string, Recipe> = {
  canadagoose, coot, moorhen, kingfisher, greywagtail, bluetit, woodpigeon, jay, goldfinch, housemouse,
};

// ───────────────────────────── 064 Fish & Sparks · Holo · "Fresh Out the Lock"

const kingfisherHolo: Scene = {
  w: 220,
  h: 200,
  title: 'Fresh Out the Lock',
  draw: () => (
    <>
      {/* holo sky. a red-brick mill on the right with its tall chimney */}
      <Ink d="M194,44 L198,-10 L214,-10 L218,44Z" fill="#a85a42" sw={2.8} />
      <Bricks x={196} y={-10} w={20} h={54} />
      <Ink d="M146,44 L226,44 L226,150 L146,150Z" fill="#c9765a" sw={3.2} />
      <Poly pts={[[142, 46], [226, 46], [226, 38], [146, 38]]} fill="#6f7891" sw={2.6} />
      <Bricks x={146} y={44} w={80} h={106} />
      <Windows x={156} y={54} cols={3} rows={3} dx={22} dy={28} w={12} h={18} fill="#ffe9a8" />
      {/* lock-side coping stones */}
      <Ink d="M-6,148 L226,148 L226,160 L-6,160Z" fill="#c8bca6" sw={3} />
      {[20, 50, 80, 110, 140, 170, 200].map((x) => (
        <Line key={x} pts={[[x, 149], [x, 159]]} sw={1.6} jitter={0} />
      ))}
      <Water y={160} w={220} h={200} fill="#6f9fa0" amp={1.6} period={18} />
      <Ripples pts={[[150, 182], [184, 190], [10, 186]]} />
      {/* the lock gate on the left, with its black-and-white balance beam */}
      <Ink d="M10,104 L40,104 L40,196 L10,196Z" fill="#7a5638" sw={3.2} />
      <Line pts={[[12, 120], [38, 140]]} sw={2} jitter={0} />
      <Line pts={[[12, 150], [38, 170]]} sw={2} jitter={0} />
      <Line pts={[[38, 104], [-10, 96]]} sw={9} jitter={0} />
      <Line pts={[[38, 104], [-10, 96]]} sw={5} color="#ffffff" jitter={0} />
      {[[30, 103], [14, 100]].map(([x, y], i) => (
        <Line key={i} pts={[[x - 3, y - 0.5], [x + 3, y + 0.5]]} sw={5} jitter={0} />
      ))}
      {/* SPLOOSH: it bursts out of the water */}
      <Ink d="M64,166 Q66,140 74,150 Q78,124 88,146 Q96,122 102,146 Q112,130 114,152 Q124,144 120,166 Q92,174 64,166Z" fill="#bfe8ff" sw={3} />
      <Drop x={58} y={134} s={0.5} rot={-30} />
      <Drop x={128} y={128} s={0.55} rot={30} />
      <Drop x={118} y={110} s={0.35} rot={20} />
      <Spark pts={[[92, 152], [84, 138], [94, 130], [86, 118]]} />
      {/* an alarmed fish, pleased it wasn't him */}
      <g transform="translate(160 178) scale(0.6)">
        <Ink d="M-14,0 Q0,-9 14,0 Q0,9 -14,0Z" fill="#c9d6f0" sw={3} />
        <Poly pts={[[14, 0], [22, -6], [22, 6]]} fill="#c9d6f0" sw={2.6} />
        <circle cx={-7} cy={-1} r={2.4} fill={INK} />
      </g>
      <g transform="translate(94 76) rotate(-24) scale(0.6) translate(-110 -120)">
        <Mon id="kingfisher" x={0} y={0} s={1} />
      </g>
      {/* the moorhen saw the whole thing */}
      <Mon id="moorhen" x={150} y={102} s={0.26} />
      <Sparkle x={140} y={22} s={0.35} fill="#fff" />
      <Sparkle x={30} y={60} s={0.3} fill="#fff" />
    </>
  ),
};

// ───────────────────────────── 070 Static Squeak · Rare · "Brew at 3am"

const housemouseRare: Scene = {
  w: 220,
  h: 200,
  title: 'Brew at 3am',
  draw: () => (
    <>
      {/* a terraced-house kitchen in the middle of the night */}
      <Ink d="M-6,-6 L226,-6 L226,206 L-6,206Z" fill="#e9d6a8" sw={0} />
      {[10, 34, 58, 82, 106, 130, 154, 178, 202].map((x) => (
        <Tone key={x} d={`M${x},-6 L${x + 10},-6 L${x + 10},96 L${x},96Z`} fill="#dcc48e" opacity={0.6} />
      ))}
      {/* window: rain, obviously, and a moon */}
      <Ink d="M10,12 L80,12 L80,80 L10,80Z" fill="#3f4470" sw={3.4} />
      <Ink d="M64,22 Q54,28 58,40 Q66,48 74,40 Q64,40 62,32 Q62,26 64,22Z" fill="#fff6a8" sw={2.4} />
      <Rain x0={16} x1={78} y0={16} y1={70} n={14} len={7} seed={3} />
      <Line pts={[[45, 12], [45, 80]]} sw={3} jitter={0} />
      <Line pts={[[10, 46], [80, 46]]} sw={3} jitter={0} />
      <Ink d="M4,80 L86,80 L86,88 L4,88Z" fill="#fffaf0" sw={2.8} />
      {/* wall clock */}
      <Blob cx={112} cy={30} rx={15} ry={15} fill="#fffaf0" sw={3} />
      <Line pts={[[112, 30], [112, 20]]} sw={2.6} jitter={0} />
      <Line pts={[[112, 30], [119, 30]]} sw={2.6} jitter={0} />
      {/* cupboards with the note from upstairs */}
      <Ink d="M140,4 L226,4 L226,70 L140,70Z" fill="#8fc4b0" sw={3.2} />
      <Line pts={[[182, 4], [182, 70]]} sw={2.6} jitter={0} />
      <circle cx={176} cy={58} r={2.4} fill={INK} />
      <circle cx={188} cy={58} r={2.4} fill={INK} />
      <Note x={146} y={12} w={60} h={34} rot={4} lines={["WHO'S MAKING", 'BREWS AT 3AM?!', '- MUM'] } size={7.5} />
      {/* the socket */}
      <Ink d="M48,98 L66,98 L66,116 L48,116Z" fill="#fffaf0" sw={2.8} />
      <Line pts={[[54, 103], [54, 108]]} sw={2.4} jitter={0} />
      <Line pts={[[60, 103], [60, 108]]} sw={2.4} jitter={0} />
      {/* tiled splashback, worktop and cupboard doors */}
      {[100, 112].map((y) => (
        <Line key={y} pts={[[0, y], [46, y]]} sw={1.2} jitter={0} opacity={0.35} />
      ))}
      <Ink d="M-6,128 L226,128 L226,138 L-6,138Z" fill="#d9d4c7" sw={3} />
      <Ink d="M-6,138 L226,138 L226,206 L-6,206Z" fill="#8fc4b0" sw={3} />
      {[50, 110, 170].map((x) => (
        <Line key={x} pts={[[x, 140], [x, 206]]} sw={2.6} jitter={0} />
      ))}
      {[[44, 160], [56, 160], [164, 160], [176, 160]].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={2.4} fill={INK} />
      ))}
      {/* the kettle, boiling away with no plug anywhere near a socket */}
      <Ink d="M146,126 L150,96 Q166,86 182,96 L186,126Z" fill="#c9ced9" sw={3.2} />
      <Ink d="M184,104 Q198,104 196,116 Q194,122 186,122" fill="none" sw={3.2} />
      <Poly pts={[[148, 102], [134, 92], [138, 88], [150, 98]]} fill="#c9ced9" sw={2.8} />
      <Blob cx={166} cy={92} rx={6} ry={3} fill="#3b3848" sw={2.4} />
      <Line pts={[[132, 84], [128, 74], [134, 66], [130, 56]]} sw={2.4} opacity={0.6} />
      <Line pts={[[140, 82], [138, 72], [144, 64]]} sw={2.2} opacity={0.5} />
      <Line pts={[[186, 124], [198, 132], [206, 130]]} sw={2.6} />
      <Ink d="M204,124 L214,124 L214,136 L204,136Z" fill="#fffaf0" sw={2.4} offset={false} />
      {/* the brew, mid-pour */}
      <Ink d="M196,112 L212,112 L210,128 L198,128Z" fill="#fffaf0" sw={2.8} />
      <Line pts={[[198, 116], [210, 116]]} sw={4} color="#b5793a" jitter={0} />
      <Mon id="housemouse" x={34} y={34} s={0.5} />
      <Spark pts={[[132, 106], [138, 100], [134, 96], [142, 92]]} />
      <Spark pts={[[120, 116], [126, 118], [124, 124], [132, 124]]} />
      <Sparkle x={100} y={56} s={0.3} fill="#fff36b" />
      <Drop x={210} y={184} s={0.35} />
    </>
  ),
};

export const MANCHESTER_A_SCENES: Record<string, Scene> = {
  'kingfisher-64': kingfisherHolo,
  'housemouse-70': housemouseRare,
};

// keep unused-import lint quiet for parts we may reach for in tweaks
export const _MANCHESTER_A_PARTS: ReactNode[] = [];
void [Mouth, Pebble, Snowflake, Stub, Swirl, Wisp, Icicle, Flame, Leaf, Ground];
