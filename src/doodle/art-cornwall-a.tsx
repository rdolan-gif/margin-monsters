// Doodle recipes and scene art for Set 1 completion (milestone 5): cornwall, part a.
import type { Recipe } from './monsters';
import type { Scene } from './scenekit';
import {
  Blob, BirdLeg, Blush, Drop, Eye, Ground, Icicle, Ink, Leaf, Line, Mouth, Pebble, Poly, Scribble, Shape, Snowflake, Sparkle, Stub, Swirl, Ticks, Wing, Wisp, blob, usePen,
} from './parts';
import { Boat, Cottage, Mon, Ripples, Sky, Thrift, Tone, Water } from './scenekit';

/** A plain un-outlined tone patch (goes through the pen, so the red pen pales it). */
function Patch({ d, fill, opacity }: { d: string; fill: string; opacity?: number }) {
  const pen = usePen();
  return <path d={d} fill={pen.fill(fill)} opacity={opacity} />;
}

/** Webbed seabird foot. */
function WebFoot({ x, y, fill = '#3b3848', flip }: { x: number; y: number; fill?: string; flip?: boolean }) {
  const s = flip ? -1 : 1;
  return (
    <g>
      <Line pts={[[x, y - 14], [x, y]]} sw={4.2} />
      <Poly pts={[[x - 10 * s, y + 6], [x, y - 2], [x + 12 * s, y + 6]]} fill={fill} sw={3} />
    </g>
  );
}

/** A little hand-drawn music note. */
function Note({ x, y, s = 1, rot = 0 }: { x: number; y: number; s?: number; rot?: number }) {
  const pen = usePen();
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <ellipse cx={0} cy={0} rx={5} ry={3.8} transform="rotate(-20)" fill={pen.ink} />
      <Line pts={[[4.4, -1], [4.4, -18], [12, -14]]} sw={2.6} jitter={0} smoothIt={false} />
    </g>
  );
}

/** A Cornish pasty: golden half-moon with a crimped crust. */
function Pasty({ x, y, s = 1, rot = 0, bite }: { x: number; y: number; s?: number; rot?: number; bite?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <Ink d="M-22,6 Q-20,-16 0,-18 Q20,-16 22,6 Q0,12 -22,6Z" fill="#f2c46d" sw={3.2} />
      <Line pts={[[-18, -6], [-12, -13], [-4, -16], [4, -16], [12, -13], [18, -6]]} sw={2} jitter={0.4} />
      {[-14, -6, 2, 10].map((cx, i) => (
        <Line key={i} pts={[[cx, -15 + (i === 0 || i === 3 ? 3 : 0)], [cx + 3, -11 + (i === 0 || i === 3 ? 3 : 0)]]} sw={1.6} jitter={0} />
      ))}
      <Scribble x={-10} y={-2} w={14} h={4} n={4} color="#c98b2e" opacity={0.6} rot={0} />
      {bite && <Ink d="M14,-12 Q10,-8 14,-4 Q18,-2 22,0 L22,-12Z" fill="#fff3d6" sw={2} offset={false} />}
    </g>
  );
}

// ───────────────────────────── 021 FULMAR · frost · "Snotsicle"

const fulmar: Recipe = ({ bare }) => (
  <>
    {!bare && (
      <>
        <Ground x={100} y={189} w={96} />
        <Snowflake x={30} y={52} s={0.8} />
        <Snowflake x={176} y={150} s={0.55} />
      </>
    )}
    {/* stubby tail and webbed feet */}
    <Shape pts={[[58, 146], [30, 164], [40, 174], [66, 164]]} fill="#c9cfdb" />
    <WebFoot x={84} y={180} fill="#d9c7c3" />
    <WebFoot x={114} y={180} fill="#d9c7c3" />
    {/* plump body */}
    <Blob cx={98} cy={134} rx={44} ry={40} fill="#f7f7f3" sketch pinch={0.15} />
    <Scribble x={92} y={146} w={22} h={8} color="#b9c2d3" opacity={0.6} />
    {/* grey wing, frosted at the tips */}
    <Wing cx={70} cy={130} rx={16} ry={30} rot={20} fill="#b6bdcb" feathers={2} featherColor="#7d8597" />
    <Icicle x={56} y={154} len={14} w={6} />
    <Icicle x={64} y={158} len={10} w={5} />
    {/* bull neck and big round head */}
    <Blob cx={114} cy={78} rx={34} ry={30} fill="#fbfbf8" sketch />
    {/* the tube nose on a chunky hooked beak */}
    <Shape pts={[[138, 76], [166, 80], [176, 88], [170, 98], [164, 92], [140, 94]]} fill="#e8d68e" tension={0.6} />
    <Ink d="M140,74 Q154,66 166,72 L166,80 Q152,78 140,82Z" fill="#9aa6bb" sw={3} />
    <circle cx={165} cy={76} r={2.2} fill="#1d1a2b" />
    <Line pts={[[142, 88], [168, 92]]} sw={2} jitter={0} />
    {/* the snotsicle */}
    <Icicle x={166} y={80} len={30} w={7} />
    <Drop x={167} y={118} s={0.4} fill="#bfeaf5" />
    {/* grumpy dark smudge in front of the eye */}
    <Patch d="M120,66 Q134,62 140,72 Q132,74 122,74Z" fill="#7d8597" opacity={0.7} />
    <Eye x={124} y={70} r={10} kind="shifty" look={[0.5, 0.1]} lid="#d7dce6" />
    <Eye x={100} y={70} r={8} kind="shifty" look={[0.6, 0.1]} lid="#d7dce6" />
    <Line pts={[[90, 54], [104, 58]]} sw={3} />
    <Blush x={104} y={90} r={5} />
    {/* frosty breath and an incoming spit */}
    <Ticks x={166} y={80} r={18} n={3} from={-80} to={10} len={6} />
    <Blob cx={186} cy={62} rx={7} ry={6} fill="#d3f1ff" sw={2.6} />
    <Line pts={[[178, 70], [172, 74]]} sw={2} jitter={0} />
    <Line pts={[[182, 74], [178, 80]]} sw={2} jitter={0} />
  </>
);

// ───────────────────────────── 022 GUILLEMOT · splash · "Ledge End"

const guillemot: Recipe = ({ bare }) => (
  <>
    {!bare && (
      <>
        <Ground x={100} y={189} w={84} />
        <Drop x={36} y={70} s={0.7} rot={-20} />
        <Drop x={168} y={160} s={0.55} rot={14} />
      </>
    )}
    <WebFoot x={88} y={180} />
    <WebFoot x={114} y={180} />
    {/* tall, upright, penguin-ish body in a chocolate dinner suit */}
    <Blob cx={100} cy={128} rx={36} ry={50} fill="#6b5446" sketch />
    <Blob cx={106} cy={138} rx={23} ry={38} fill="#fbf8f1" />
    <Scribble x={98} y={150} w={18} h={8} color="#b9c2d3" opacity={0.6} />
    <Scribble x={70} y={110} w={12} h={7} n={4} color="#3f3129" opacity={0.5} rot={60} />
    {/* head */}
    <Blob cx={102} cy={64} rx={28} ry={25} fill="#6b5446" sketch />
    {/* dagger beak */}
    <Poly pts={[[124, 60], [168, 70], [124, 76]]} fill="#2f2c3a" sw={3.6} />
    <Line pts={[[126, 68], [160, 70]]} sw={1.8} color="#8d8aa3" jitter={0} />
    {/* swimming goggles pushed up on its forehead */}
    <Line pts={[[76, 50], [98, 44], [126, 46]]} sw={4} color="#ff8a6b" />
    <Blob cx={100} cy={44} rx={8} ry={7} fill="#8fd3ff" sw={3} />
    <Blob cx={116} cy={44} rx={8} ry={7} fill="#8fd3ff" sw={3} />
    <Line pts={[[97, 41], [100, 39]]} sw={1.6} color="#ffffff" jitter={0} />
    <Line pts={[[113, 41], [116, 39]]} sw={1.6} color="#ffffff" jitter={0} />
    {/* the "bridled" white spectacle */}
    <Line pts={[[110, 64], [96, 62], [84, 66]]} sw={2.4} color="#fbf8f1" jitter={0} />
    <Eye x={112} y={64} r={9} kind="googly" look={[0.4, 0.3]} />
    <Blush x={118} y={80} r={5} />
    {/* wing hugging its pointy speckled egg */}
    <g transform="rotate(-14 150 128)">
      <Ink d="M150,104 Q166,116 166,134 Q164,150 150,150 Q136,150 136,134 Q136,116 150,104Z" fill="#a8e4d4" sw={3.4} />
      {[[146, 120], [154, 128], [144, 138], [156, 142], [150, 114]].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={1.8} fill="#3f3129" />
      ))}
    </g>
    <Wing cx={126} cy={126} rx={11} ry={26} rot={-30} fill="#5d4a3d" feathers={2} featherColor="#bba89a" />
    {/* still dripping from the last dive */}
    <Drop x={70} y={150} s={0.5} />
    <Drop x={66} y={74} s={0.45} rot={-10} />
    <Ticks x={150} y={128} r={22} n={3} from={-60} to={20} len={6} />
  </>
);

// ───────────────────────────── 023 RAZORBILL · gust · "Close Shave"

const razorbill: Recipe = ({ bare }) => (
  <>
    {!bare && (
      <>
        <Ground x={100} y={189} w={84} />
        <Swirl x={28} y={150} s={0.6} rot={180} />
      </>
    )}
    <WebFoot x={86} y={180} />
    <WebFoot x={112} y={180} />
    {/* body */}
    <Shape pts={[[62, 142], [34, 158], [42, 168], [68, 160]]} fill="#2f2c3a" />
    <Blob cx={98} cy={130} rx={40} ry={46} fill="#34313f" sketch />
    <Blob cx={106} cy={142} rx={24} ry={32} fill="#fbf8f1" />
    <Scribble x={98} y={150} w={18} h={8} color="#b9c2d3" opacity={0.6} />
    {/* wing holding a comb */}
    <g transform="rotate(-24 150 128)">
      <Ink d="M134,120 L170,120 L170,130 L134,130Z" fill="#ff9ccb" sw={2.8} />
      {[138, 143, 148, 153, 158, 163, 168].map((x) => (
        <Line key={x} pts={[[x, 130], [x, 140]]} sw={2.4} jitter={0} />
      ))}
    </g>
    <Wing cx={128} cy={130} rx={11} ry={24} rot={-40} fill="#2a2734" feathers={2} featherColor="#8d8aa3" />
    {/* head with a windswept quiff */}
    <Shape pts={[[86, 48], [70, 30], [52, 28], [64, 38], [46, 42], [72, 50]]} fill="#34313f" sw={3.4} />
    <Blob cx={104} cy={68} rx={30} ry={26} fill="#34313f" sketch />
    {/* the razor beak: deep, blunt, with its white stripe */}
    <Shape pts={[[126, 58], [150, 54], [166, 64], [158, 80], [140, 88], [126, 82]]} fill="#2a2734" tension={0.5} />
    <Line pts={[[148, 58], [150, 70], [144, 84]]} sw={3} color="#fbf8f1" jitter={0} />
    <Line pts={[[128, 72], [160, 70]]} sw={2.4} jitter={0} />
    <Line pts={[[126, 62], [116, 60], [106, 62]]} sw={2.4} color="#fbf8f1" jitter={0} />
    <Eye x={112} y={70} r={9} kind="googly" look={[0.5, 0]} brow={-3} />
    <Eye x={92} y={70} r={8} kind="googly" look={[0.6, 0]} brow={3} />
    <Mouth x={136} y={86} w={10} kind="smirk" />
    <Blush x={96} y={88} r={5} />
    {/* the hairdryer breath, with snipped feathers flying */}
    <Line pts={[[168, 66], [188, 58], [198, 60]]} sw={2.6} color="#4fae8a" />
    <Line pts={[[168, 74], [190, 74]]} sw={2.6} color="#4fae8a" />
    <Line pts={[[164, 82], [184, 92], [194, 90]]} sw={2.6} color="#4fae8a" />
    <Leaf x={176} y={44} s={0.45} rot={-30} fill="#dcd8e6" />
    <Leaf x={186} y={104} s={0.4} rot={30} fill="#dcd8e6" />
    <Line pts={[[54, 32], [38, 28]]} sw={2.4} color="#4fae8a" />
    <Line pts={[[48, 46], [30, 48]]} sw={2.4} color="#4fae8a" />
  </>
);

// ───────────────────────────── 024 KITTIWAKE · gust · "Kitti-Wakey"

const kittiwake: Recipe = ({ bare }) => {
  return (
    <>
      {!bare && (
        <>
          <Ground x={96} y={189} w={80} />
          <Swirl x={30} y={60} s={0.55} rot={170} />
        </>
      )}
      {/* short black legs */}
      <BirdLeg x={84} y={166} len={14} fill="#2f2c3a" />
      <BirdLeg x={106} y={166} len={14} fill="#2f2c3a" />
      {/* tail and body */}
      <Shape pts={[[60, 140], [28, 152], [34, 162], [64, 158]]} fill="#fbfbf8" />
      <Blob cx={92} cy={136} rx={40} ry={34} fill="#fbfbf8" sketch />
      <Scribble x={86} y={150} w={20} h={7} color="#b9c2d3" opacity={0.6} />
      {/* soft grey wing, tips "dipped in ink" */}
      <Wing cx={74} cy={130} rx={30} ry={14} rot={8} fill="#b8c3d6" feathers={3} featherColor="#7d8597" />
      <Poly pts={[[44, 126], [30, 138], [52, 140]]} fill="#1d1a2b" sw={3} />
      <circle cx={40} cy={134} r={1.8} fill="#fff" />
      {/* round gentle head, yelling */}
      <Blob cx={112} cy={84} rx={32} ry={30} fill="#fbfbf8" sketch />
      <Patch d="M84,90 Q90,98 96,92" fill="#b8c3d6" opacity={0.6} />
      {/* wide-open beak with its red gape */}
      <Poly pts={[[136, 76], [166, 70], [140, 86]]} fill="#ffe066" sw={3.4} />
      <Poly pts={[[138, 90], [164, 100], [136, 98]]} fill="#ffe066" sw={3.2} />
      <Ink d="M136,82 L156,78 L156,96 L136,94Z" fill="#ff5a6b" sw={0} offset={false} />
      <Line pts={[[136, 86], [158, 84], [138, 92]]} sw={2.4} jitter={0} />
      <Eye x={118} y={74} r={9} kind="wide" look={[0.5, -0.3]} />
      <Eye x={98} y={74} r={8} kind="wide" look={[0.6, -0.3]} />
      <Line pts={[[110, 60], [120, 56], [128, 60]]} sw={2.8} />
      <Blush x={110} y={96} r={5} />
      {/* the shout comes out as a gale */}
      <Line pts={[[168, 72], [186, 62], [196, 66]]} sw={2.6} color="#4fae8a" />
      <Line pts={[[170, 86], [194, 86]]} sw={2.6} color="#4fae8a" />
      <Line pts={[[168, 98], [184, 110], [196, 106]]} sw={2.6} color="#4fae8a" />
      <Ticks x={150} y={86} r={42} n={3} from={-60} to={-20} len={6} />
      <g transform="rotate(-12 150 40)">
        <text x={150} y={44} fontSize={15} fontFamily="Permanent Marker, cursive" textAnchor="middle" fill="#1d1a2b">
          WAKEY!
        </text>
      </g>
    </>
  );
};

// ───────────────────────────── 025 RAVEN · spook · "Raven Mad"

const raven: Recipe = ({ bare }) => (
  <>
    {!bare && (
      <>
        <Ground x={100} y={189} w={96} />
        <Wisp x={30} y={46} s={0.7} rot={-12} />
        <Sparkle x={170} y={30} s={0.45} fill="#e3d6ff" />
      </>
    )}
    {/* wedge tail */}
    <Poly pts={[[64, 142], [26, 168], [38, 180], [52, 176], [74, 158]]} fill="#2f2c3a" sw={4} />
    <BirdLeg x={84} y={166} len={16} fill="#2f2c3a" lean={-2} />
    <BirdLeg x={110} y={166} len={16} fill="#2f2c3a" lean={2} />
    {/* big shaggy body with a lilac sheen */}
    <Blob cx={98} cy={128} rx={44} ry={44} fill="#3a3648" sketch pinch={0.2} />
    <Scribble x={74} y={124} w={20} h={8} n={5} color="#b39cf2" opacity={0.7} rot={40} />
    <Scribble x={100} y={150} w={20} h={7} n={5} color="#b39cf2" opacity={0.5} />
    <Wing cx={70} cy={126} rx={14} ry={30} rot={18} fill="#2f2c3a" feathers={3} featherColor="#b39cf2" />
    {/* the torch, held under its chin for maximum spookiness */}
    <Tone d="M138,118 L96,40 L170,40Z" fill="#fff6a8" opacity={0.35} />
    <Ink d="M128,124 L146,124 L144,150 L130,150Z" fill="#5b6b66" sw={3} />
    <Ink d="M124,116 L150,116 L146,126 L128,126Z" fill="#c9c1dd" sw={2.8} />
    <Blob cx={137} cy={116} rx={11} ry={4} fill="#fff6a8" sw={2.4} />
    <Wing cx={124} cy={136} rx={10} ry={20} rot={-50} fill="#2f2c3a" feathers={2} featherColor="#b39cf2" />
    {/* head with a shaggy throat beard */}
    <Blob cx={112} cy={72} rx={32} ry={28} fill="#3a3648" sketch />
    <Poly pts={[[102, 92], [108, 112], [114, 96], [120, 114], [126, 96], [134, 110], [136, 90]]} fill="#3a3648" sw={3.4} />
    {/* huge heavy beak */}
    <Shape pts={[[134, 60], [160, 62], [180, 74], [170, 80], [150, 84], [134, 82]]} fill="#2a2734" tension={0.5} />
    <Line pts={[[136, 72], [172, 76]]} sw={2.2} color="#8d8aa3" jitter={0} />
    {/* lit from below: wide-eyed and very pleased with itself */}
    <Patch d="M100,96 Q116,70 140,82 Q130,96 100,96Z" fill="#fff6a8" opacity={0.25} />
    <Eye x={122} y={66} r={10} kind="wide" look={[0.3, 0.1]} />
    <Eye x={100} y={66} r={8.5} kind="wide" look={[0.5, 0.1]} />
    <Line pts={[[90, 46], [102, 52]]} sw={3.2} />
    <Line pts={[[116, 50], [130, 44]]} sw={3.2} />
    <Blush x={98} y={84} r={5} />
    {/* a ghost listening in */}
    <Wisp x={170} y={140} s={0.8} rot={10} />
    <Ticks x={170} y={140} r={14} n={3} from={-140} to={-40} len={5} />
  </>
);

// ───────────────────────────── 026 BUZZARD · gust · "Buzz Off"

const buzzard: Recipe = ({ bare }) => (
  <>
    {!bare && (
      <>
        <Ground x={100} y={190} w={64} />
        <Swirl x={156} y={40} s={0.6} rot={-20} />
      </>
    )}
    {/* the fence post it lands on after all that circling */}
    <Ink d="M82,168 L118,168 L116,196 L84,196Z" fill="#b08a5a" sw={3.4} />
    <Line pts={[[92, 174], [94, 192]]} sw={1.6} jitter={0} opacity={0.5} />
    <Line pts={[[106, 176], [104, 190]]} sw={1.6} jitter={0} opacity={0.5} />
    {/* thermal swirl it's still riding */}
    <Line pts={[[18, 146], [8, 130], [18, 112], [36, 118], [30, 132], [20, 128]]} sw={3} color="#4fae8a" />
    <Line pts={[[182, 146], [192, 130], [182, 112], [164, 118], [170, 132], [180, 128]]} sw={3} color="#4fae8a" />
    {/* big broad wings, held out */}
    <Shape pts={[[66, 118], [40, 96], [14, 90], [8, 104], [18, 108], [10, 118], [24, 120], [20, 130], [40, 132], [62, 140]]} fill="#7a5236" tension={0.6} />
    <Shape pts={[[134, 118], [160, 96], [186, 90], [192, 104], [182, 108], [190, 118], [176, 120], [180, 130], [160, 132], [138, 140]]} fill="#7a5236" tension={0.6} />
    <Line pts={[[22, 106], [46, 112]]} sw={1.8} color="#e8cfa6" jitter={0.3} />
    <Line pts={[[178, 106], [154, 112]]} sw={1.8} color="#e8cfa6" jitter={0.3} />
    {/* yellow feet gripping the post */}
    <Line pts={[[90, 160], [88, 170]]} sw={6} />
    <Line pts={[[90, 160], [88, 170]]} sw={2.6} color="#ffd34d" jitter={0} />
    <Line pts={[[110, 160], [112, 170]]} sw={6} />
    <Line pts={[[110, 160], [112, 170]]} sw={2.6} color="#ffd34d" jitter={0} />
    <Blob cx={86} cy={170} rx={7} ry={3.5} fill="#ffd34d" sw={3} />
    <Blob cx={114} cy={170} rx={7} ry={3.5} fill="#ffd34d" sw={3} />
    {/* chunky body with a pale chest band */}
    <Blob cx={100} cy={126} rx={38} ry={38} fill="#8a5f3e" sketch />
    <Ink d={blob(100, 132, 24, 24, { seed: 261 })} fill="#f0dfc0" sw={0} offset={false} />
    {[[90, 124], [104, 120], [96, 138], [110, 136], [100, 148], [88, 146]].map(([x, y], i) => (
      <Line key={i} pts={[[x - 3, y], [x, y + 3], [x + 3, y]]} sw={2} jitter={0} />
    ))}
    {/* head */}
    <Blob cx={100} cy={72} rx={30} ry={27} fill="#8a5f3e" sketch />
    <Patch d="M84,78 Q100,98 116,78 Q110,90 100,92 Q90,90 84,78Z" fill="#e8cfa6" />
    {/* hooked beak with a yellow cere */}
    <Blob cx={100} cy={80} rx={9} ry={5} fill="#ffd34d" sw={2.8} />
    <Shape pts={[[92, 82], [108, 82], [106, 94], [100, 100], [98, 92]]} fill="#3b3848" tension={0.5} />
    {/* the one worm. A big day. */}
    <Line pts={[[102, 96], [114, 104], [108, 114], [118, 120]]} sw={7} />
    <Line pts={[[102, 96], [114, 104], [108, 114], [118, 120]]} sw={3.6} color="#ff9cab" jitter={0} />
    <Eye x={88} y={66} r={9} kind="googly" look={[0.3, 0.4]} brow={4} />
    <Eye x={112} y={66} r={9} kind="googly" look={[-0.3, 0.4]} brow={-4} />
    <Blush x={78} y={84} r={5} />
    <Blush x={122} y={84} r={5} />
  </>
);

// ───────────────────────────── 027 SKYLARK · sprout · "Lark About"

const skylark: Recipe = ({ bare }) => (
  <>
    {!bare && (
      <>
        <Ground x={100} y={190} w={70} />
        {/* its grassy nest far, far below */}
        {[78, 88, 98, 108, 118].map((x, i) => (
          <Line key={x} pts={[[x, 188], [x + (i - 2) * 3, 172 - (i % 2) * 6]]} sw={3} color="#4f9a5a" jitter={0.3} />
        ))}
        <Leaf x={150} y={150} s={0.6} rot={20} />
      </>
    )}
    {/* hovering: fluttering wings */}
    <Wing cx={64} cy={78} rx={30} ry={14} rot={-30} fill="#b28a5e" feathers={3} featherColor="#6b4a30" />
    <Wing cx={136} cy={78} rx={30} ry={14} rot={30} fill="#b28a5e" feathers={3} featherColor="#6b4a30" />
    <Line pts={[[32, 46], [26, 38]]} sw={2.4} jitter={0} />
    <Line pts={[[40, 40], [36, 30]]} sw={2.4} jitter={0} />
    <Line pts={[[168, 46], [174, 38]]} sw={2.4} jitter={0} />
    <Line pts={[[160, 40], [164, 30]]} sw={2.4} jitter={0} />
    {/* dangly legs and a little tail */}
    <BirdLeg x={92} y={144} len={18} fill="#e8b48a" lean={-3} toe={5} />
    <BirdLeg x={108} y={144} len={18} fill="#e8b48a" lean={3} toe={5} />
    <Shape pts={[[92, 140], [86, 164], [100, 158], [114, 164], [108, 140]]} fill="#8a6440" />
    {/* streaky body */}
    <Blob cx={100} cy={112} rx={34} ry={36} fill="#d9b98c" sketch />
    <Blob cx={102} cy={122} rx={20} ry={22} fill="#f6ead2" />
    {[[94, 112], [104, 110], [98, 124], [110, 122]].map(([x, y], i) => (
      <Line key={i} pts={[[x, y], [x - 1, y + 6]]} sw={2.4} color="#6b4a30" jitter={0} />
    ))}
    <Scribble x={70} y={98} w={14} h={7} n={4} color="#6b4a30" opacity={0.5} rot={60} />
    {/* head; its crest has sprouted */}
    <Line pts={[[100, 48], [98, 34], [102, 22]]} sw={3} color="#3f8a4a" />
    <Leaf x={100} y={34} s={0.8} rot={-150} />
    <Leaf x={100} y={30} s={0.85} rot={-40} />
    <Leaf x={101} y={22} s={0.6} rot={-95} fill="#c8f0a8" />
    <Blob cx={100} cy={66} rx={24} ry={22} fill="#d9b98c" sketch />
    <Line pts={[[84, 60], [116, 58]]} sw={1.8} color="#f6ead2" jitter={0} />
    {/* beak wide open: singing, always singing */}
    <Poly pts={[[96, 72], [104, 72], [114, 66], [100, 70]]} fill="#e8b48a" sw={2.8} />
    <Poly pts={[[96, 76], [104, 76], [110, 84], [100, 82]]} fill="#e8b48a" sw={2.8} />
    <Ink d="M98,72 L106,72 L106,78 L98,78Z" fill="#5b2236" sw={0} offset={false} />
    <Eye x={90} y={62} r={7} kind="happy" />
    <Eye x={110} y={62} r={7} kind="happy" />
    <Blush x={84} y={74} r={4.5} />
    <Blush x={116} y={74} r={4.5} />
    <Note x={130} y={40} s={0.9} rot={10} />
    <Note x={154} y={22} s={0.7} rot={-10} />
    <Note x={58} y={24} s={0.7} rot={-14} />
  </>
);

// ───────────────────────────── 028 STONECHAT · rock · "Stone Me!"

const stonechat: Recipe = ({ bare }) => (
  <>
    {!bare && <Ground x={100} y={190} w={110} />}
    {/* a spiky gorse bush with yellow flowers */}
    <Ink d={blob(100, 172, 60, 18, { n: 11, wob: 0.18, seed: 2801 })} fill="#5f9a52" sw={3.4} />
    {[[52, 164], [70, 158], [92, 156], [132, 158], [150, 166], [114, 178], [76, 180]].map(([x, y], i) => (
      <g key={i}>
        <Blob cx={x} cy={y} rx={4.4} ry={3.8} fill="#ffd84d" sw={2} />
      </g>
    ))}
    {[[60, 176], [100, 168], [140, 176], [126, 170]].map(([x, y], i) => (
      <Line key={i} pts={[[x, y], [x + 4, y - 6]]} sw={1.8} jitter={0} />
    ))}
    {/* little feet clutching the gorse */}
    <BirdLeg x={92} y={146} len={10} fill="#2f2c3a" toe={5} />
    <BirdLeg x={108} y={146} len={10} fill="#2f2c3a" toe={5} />
    {/* tail */}
    <Shape pts={[[66, 124], [42, 140], [50, 148], [72, 136]]} fill="#3b3848" />
    {/* round little body: orange breast, brown back */}
    <Blob cx={100} cy={118} rx={38} ry={34} fill="#8a6a50" sketch />
    <Blob cx={106} cy={126} rx={26} ry={24} fill="#ff9a5a" />
    <Scribble x={98} y={128} w={18} h={7} color="#d9662e" opacity={0.6} />
    <Wing cx={70} cy={116} rx={12} ry={22} rot={20} fill="#6b5446" feathers={2} featherColor="#e8d3b8" />
    <Line pts={[[64, 112], [76, 110]]} sw={3} color="#fffaf0" jitter={0} />
    {/* black head with a white collar */}
    <Blob cx={104} cy={70} rx={28} ry={26} fill="#2f2c3a" sketch />
    <Ink d="M80,84 Q86,98 100,98 Q90,92 88,82Z" fill="#fffaf0" sw={2.6} />
    <Ink d="M128,84 Q122,98 110,98 Q120,92 120,82Z" fill="#fffaf0" sw={2.6} />
    <Poly pts={[[100, 78], [108, 78], [104, 86]]} fill="#1d1a2b" sw={2.4} />
    <Eye x={94} y={68} r={8.5} kind="googly" look={[0.3, 0]} />
    <Eye x={114} y={68} r={8.5} kind="googly" look={[-0.2, 0]} />
    <Blush x={88} y={84} r={4.5} />
    <Blush x={122} y={84} r={4.5} />
    {/* the two pebbles, clacked together: CHAK! */}
    <Stub x={60} y={92} w={12} h={18} rot={60} fill="#6b5446" />
    <Stub x={146} y={92} w={12} h={18} rot={-60} fill="#6b5446" />
    <Pebble x={42} y={86} r={13} fill="#e0c79a" />
    <Pebble x={162} y={86} r={13} fill="#cfc6b8" />
    <Ticks x={42} y={86} r={18} n={3} from={-160} to={-80} len={6} />
    <Ticks x={162} y={86} r={18} n={3} from={-100} to={-20} len={6} />
    <g transform="rotate(-6 102 30)">
      <text x={102} y={34} fontSize={16} fontFamily="Permanent Marker, cursive" textAnchor="middle" fill="#1d1a2b">
        CHAK!
      </text>
    </g>
    {!bare && <Pebble x={170} y={186} r={6} fill="#e0c79a" />}
  </>
);

// ───────────────────────────── 029 OTTER · splash · "Otterly Stuffed"

const otter: Recipe = ({ bare }) => (
  <>
    {!bare && (
      <>
        <Ink d="M4,150 Q30,140 56,150 T108,150 T160,150 T200,148 L200,196 Q100,204 4,196Z" fill="#8fd3ff" sw={3.4} />
        <Ripples pts={[[20, 176], [150, 182], [176, 166]]} />
      </>
    )}
    {/* long tail, trailing in the water */}
    <Shape pts={[[42, 138], [14, 140], [4, 132], [18, 128], [46, 128]]} fill="#7a5638" />
    {/* back feet, sticking up: webbed toes */}
    <Shape pts={[[58, 118], [46, 98], [50, 92], [58, 96], [62, 90], [68, 96], [70, 120]]} fill="#6b4a30" tension={0.6} />
    <Shape pts={[[74, 116], [70, 94], [76, 90], [82, 96], [88, 92], [90, 100], [86, 120]]} fill="#6b4a30" tension={0.6} />
    {/* long floaty body, tummy up */}
    <Ink d={blob(100, 138, 64, 24, { rot: -6, seed: 2901 })} fill="#8b6347" sketch />
    <Ink d={blob(104, 128, 50, 13, { rot: -6, seed: 2902 })} fill="#efd9b8" sw={0} offset={false} />
    <Scribble x={70} y={146} w={30} h={6} n={7} color="#5b3e28" opacity={0.5} rot={-6} />
    {/* its pillow is a wave */}
    <Ink d="M146,136 Q156,112 182,112 Q198,114 196,130 Q192,140 180,136 Q186,126 176,124 Q164,126 164,140Z" fill="#8fd3ff" sw={3.4} />
    <Line pts={[[170, 118], [182, 116], [190, 122]]} sw={2} color="#ffffff" jitter={0} />
    {/* head */}
    <Ink d={blob(158, 108, 26, 22, { rot: -10, seed: 2903 })} fill="#8b6347" sketch />
    <Blob cx={138} cy={92} rx={7} ry={6} fill="#8b6347" sw={3.2} />
    <Blob cx={172} cy={88} rx={7} ry={6} fill="#8b6347" sw={3.2} />
    <Ink d={blob(158, 118, 16, 11, { seed: 2904 })} fill="#efd9b8" sw={3} />
    <Blob cx={158} cy={112} rx={5} ry={3.6} fill="#2f2c3a" sw={2.2} />
    <Mouth x={158} y={120} w={10} kind="cat" />
    <Line pts={[[146, 116], [130, 112]]} sw={1.6} jitter={0} />
    <Line pts={[[146, 120], [130, 122]]} sw={1.6} jitter={0} />
    <Line pts={[[170, 116], [186, 110]]} sw={1.6} jitter={0} />
    <Line pts={[[170, 120], [186, 122]]} sw={1.6} jitter={0} />
    <Eye x={148} y={102} r={7} kind="sleepy" look={[0, 0.3]} lid="#8b6347" />
    <Eye x={166} y={100} r={7} kind="sleepy" look={[0, 0.3]} lid="#8b6347" />
    <Blush x={142} y={116} r={4} />
    <Blush x={176} y={114} r={4} />
    {/* the pasty, on the plate (its tummy) */}
    <Pasty x={100} y={112} s={1.05} rot={-6} bite />
    <Stub x={84} y={114} w={11} h={16} rot={-150} fill="#6b4a30" />
    <Stub x={120} y={112} w={11} h={16} rot={150} fill="#6b4a30" />
    {/* crumbs, drips and a full-tummy bubble */}
    <circle cx={124} cy={90} r={1.8} fill="#c98b2e" />
    <circle cx={80} cy={92} r={1.6} fill="#c98b2e" />
    <Drop x={36} y={110} s={0.5} rot={-20} />
    <Blob cx={130} cy={64} rx={6} ry={6} fill="#e6f7ff" sw={2.2} />
    <Blob cx={140} cy={50} rx={4} ry={4} fill="#e6f7ff" sw={2} />
  </>
);

// ───────────────────────────── 030 DORMOUSE · frost · "Snooze Control"

const dormouse: Recipe = ({ bare }) => (
  <>
    {!bare && (
      <>
        <Ground x={100} y={190} w={120} />
        <Snowflake x={30} y={50} s={0.75} />
        <Snowflake x={176} y={110} s={0.55} />
      </>
    )}
    {/* curled-up golden body */}
    <Blob cx={96} cy={136} rx={52} ry={46} fill="#f2b25c" sketch />
    <Scribble x={58} y={124} w={18} h={8} n={4} color="#c98b2e" opacity={0.55} rot={60} />
    <Blob cx={112} cy={150} rx={28} ry={22} fill="#fbe3b8" />
    {/* paws hugging a hazelnut */}
    <Blob cx={118} cy={146} rx={11} ry={10} fill="#c98b5a" sw={3} />
    <Ink d="M108,140 Q118,130 128,140 Q118,136 108,140Z" fill="#7fbf6a" sw={2.4} />
    <Blob cx={106} cy={144} rx={5} ry={4} fill="#fbe3b8" sw={2.6} />
    <Blob cx={130} cy={144} rx={5} ry={4} fill="#fbe3b8" sw={2.6} />
    {/* big fluffy tail wrapped round like a duvet, frosted along the top */}
    <Ink d="M42,140 Q30,178 70,186 Q130,192 158,170 Q170,156 160,146 Q150,162 120,170 Q80,176 62,160 Q52,150 52,136Z" fill="#e89a48" sketch />
    <Ink d="M48,146 Q46,164 66,174 Q100,184 140,172 Q156,164 160,150 Q156,158 140,164 Q100,174 70,166 Q54,158 50,142Z" fill="#e6f7ff" sw={0} offset={false} />
    <Icicle x={74} y={182} len={10} w={5} />
    <Icicle x={110} y={184} len={12} w={5} />
    <Icicle x={140} y={178} len={9} w={4} />
    {/* head tucked on top, fast asleep */}
    <Blob cx={66} cy={74} rx={13} ry={14} fill="#f2b25c" sw={3.6} />
    <Blob cx={66} cy={74} rx={7} ry={8} fill="#ffc4cf" sw={0} />
    <Blob cx={130} cy={70} rx={13} ry={14} fill="#f2b25c" sw={3.6} />
    <Blob cx={130} cy={70} rx={7} ry={8} fill="#ffc4cf" sw={0} />
    <Blob cx={98} cy={96} rx={36} ry={30} fill="#f2b25c" sketch />
    <Icicle x={60} y={86} len={10} w={4} />
    <Icicle x={136} y={82} len={9} w={4} />
    {/* closed eyes (upside-down smiles) */}
    <Line pts={[[78, 92], [86, 98], [94, 92]]} sw={3.4} jitter={0.3} />
    <Line pts={[[104, 92], [112, 98], [120, 92]]} sw={3.4} jitter={0.3} />
    <Blob cx={100} cy={106} rx={5} ry={4} fill="#ff8aa8" sw={2.4} />
    <Icicle x={100} y={110} len={8} w={3} />
    <Mouth x={92} y={114} w={8} kind="o" />
    <Blush x={74} y={106} r={5} />
    <Blush x={124} y={104} r={5} />
    {/* nightcap with a snowball bobble */}
    <Ink d="M68,72 Q76,40 104,36 Q132,34 150,24 Q140,46 128,70 Q98,62 68,72Z" fill="#bfeaf5" sw={3.6} />
    <Line pts={[[84, 60], [96, 48]]} sw={1.6} jitter={0} opacity={0.5} />
    <Line pts={[[108, 56], [120, 44]]} sw={1.6} jitter={0} opacity={0.5} />
    <Ink d="M66,72 Q98,60 130,70 L130,78 Q98,68 66,80Z" fill="#fffaf0" sw={3} />
    <Blob cx={154} cy={24} rx={10} ry={10} fill="#ffffff" sw={3} />
    <Snowflake x={154} y={24} s={0.45} />
    {/* Zzz */}
    <text x={160} y={64} fontSize={16} fontFamily="Permanent Marker, cursive" fill="#1d1a2b">z</text>
    <text x={170} y={50} fontSize={12} fontFamily="Permanent Marker, cursive" fill="#1d1a2b">z</text>
    <text x={178} y={40} fontSize={9} fontFamily="Permanent Marker, cursive" fill="#1d1a2b">z</text>
  </>
);

export const CORNWALL_A_RECIPES: Record<string, Recipe> = {
  fulmar,
  guillemot,
  razorbill,
  kittiwake,
  raven,
  buzzard,
  skylark,
  stonechat,
  otter,
  dormouse,
};

// ───────────────────────────── 025 Raven Mad · Rare · "Behind You!"

const ravenRare: Scene = {
  w: 220,
  h: 200,
  title: 'Behind You!',
  draw: () => (
    <>
      <Sky w={220} h={200} top="#4b4a78" bottom="#a99ccf" />
      {/* a big moon and a few stars */}
      <Blob cx={186} cy={30} rx={16} ry={16} fill="#fff6c8" sw={3} />
      <circle cx={180} cy={26} r={3} fill="#e8dca0" />
      <circle cx={190} cy={36} r={2} fill="#e8dca0" />
      <Sparkle x={30} y={20} s={0.3} fill="#fff" />
      <Sparkle x={120} y={14} s={0.35} fill="#fff" />
      <Sparkle x={150} y={44} s={0.25} fill="#fff" />
      {/* the sea far below */}
      <Water y={112} w={220} h={200} fill="#5d6ea8" amp={2} />
      <Ripples pts={[[150, 124], [190, 120], [176, 136]]} />
      {/* ruined clifftop castle on its headland */}
      <Ink d="M-6,96 Q20,84 54,90 Q86,96 102,120 L104,206 L-6,206Z" fill="#6f8a6a" sw={3.2} />
      <Ink d="M6,96 L6,46 L14,46 L14,38 L22,38 L22,46 L30,46 L30,38 L38,38 L38,60 L48,60 L48,92 Z" fill="#a5a0b4" sw={3} />
      <Ink d="M58,94 L58,70 L66,62 L70,72 L76,66 L78,96Z" fill="#a5a0b4" sw={2.8} />
      <Ink d="M16,92 L16,74 Q22,66 28,74 L28,92Z" fill="#2f2c3a" sw={2.4} />
      <Ink d="M30,56 Q33,50 36,56 L36,64 L30,64Z" fill="#2f2c3a" sw={2} />
      {[60, 70, 80].map((y) => (
        <Line key={y} pts={[[8, y], [20, y]]} sw={1.2} jitter={0} opacity={0.4} />
      ))}
      {/* the campfire-less campfire: a circle of very scared listeners */}
      <Ink d="M-6,178 Q60,150 130,156 Q190,160 226,150 L226,206 L-6,206Z" fill="#7d9a6e" sw={3.2} />
      <Tone d="M-6,190 Q70,168 140,174 Q190,176 226,166 L226,206 L-6,206Z" fill="#6d8a60" />
      <Thrift x={12} y={176} s={0.7} />
      {/* the actual ghost, right behind the storyteller */}
      <g transform="translate(26 70)">
        <Ink d="M0,30 Q-4,-10 24,-12 Q52,-10 48,30 L48,70 L40,62 L32,72 L24,62 L16,72 L8,62 L0,70Z" fill="#f3eefe" sw={3.2} />
        <circle cx={16} cy={8} r={3.2} fill="#1d1a2b" />
        <circle cx={32} cy={8} r={3.2} fill="#1d1a2b" />
        <Blob cx={24} cy={20} rx={4} ry={5} fill="#5b2236" sw={2} />
        {/* it has brought its own pasty */}
        <g transform="rotate(10 52 34)">
          <Ink d="M40,40 Q42,28 52,27 Q62,28 64,40 Q52,43 40,40Z" fill="#f2c46d" sw={2.4} />
          <Line pts={[[43, 34], [52, 30], [61, 34]]} sw={1.4} jitter={0} />
        </g>
      </g>
      <Mon id="raven" x={62} y={56} s={0.66} />
      {/* the audience: a rabbit and a puffin, pointing and shaking */}
      <g transform="translate(176 150)">
        <Ink d="M-8,-30 Q-12,-50 -6,-54 Q0,-50 -2,-30Z" fill="#c9a98a" sw={2.4} />
        <Ink d="M4,-30 Q6,-52 12,-52 Q16,-48 10,-30Z" fill="#c9a98a" sw={2.4} />
        <Blob cx={0} cy={-18} rx={14} ry={14} fill="#c9a98a" sw={2.8} />
        <Blob cx={0} cy={6} rx={16} ry={14} fill="#c9a98a" sw={2.8} />
        <circle cx={-5} cy={-20} r={3.6} fill="#fff" stroke="#1d1a2b" strokeWidth={1.6} />
        <circle cx={5} cy={-20} r={3.6} fill="#fff" stroke="#1d1a2b" strokeWidth={1.6} />
        <circle cx={-6.5} cy={-20} r={1.4} fill="#1d1a2b" />
        <circle cx={3.5} cy={-20} r={1.4} fill="#1d1a2b" />
        <Blob cx={0} cy={-10} rx={3} ry={4} fill="#5b2236" sw={1.6} />
        <Line pts={[[-14, 0], [-34, -12]]} sw={3} />
        <Ticks x={0} y={-18} r={18} n={3} from={-150} to={-30} len={5} />
      </g>
      <g transform="translate(140 172)">
        <Blob cx={0} cy={0} rx={11} ry={13} fill="#3b3848" sw={2.6} />
        <Blob cx={0} cy={2} rx={7} ry={8} fill="#f4f1ea" sw={1.6} />
        <Blob cx={0} cy={-12} rx={9} ry={8} fill="#3b3848" sw={2.4} />
        <circle cx={-3} cy={-13} r={3} fill="#fff" stroke="#1d1a2b" strokeWidth={1.4} />
        <circle cx={-4} cy={-13} r={1.2} fill="#1d1a2b" />
        <Poly pts={[[-8, -10], [-18, -8], [-8, -5]]} fill="#ff8a3d" sw={1.6} />
        <Line pts={[[-10, 0], [-24, -10]]} sw={2.6} />
      </g>
      <text x={196} y={104} fontSize={13} fontFamily="Permanent Marker, cursive" textAnchor="middle" fill="#fff6c8" stroke="#1d1a2b" strokeWidth={0.8}>
        BEHIND
      </text>
      <text x={196} y={118} fontSize={13} fontFamily="Permanent Marker, cursive" textAnchor="middle" fill="#fff6c8" stroke="#1d1a2b" strokeWidth={0.8}>
        YOU!
      </text>
    </>
  ),
};

// ───────────────────────────── 029 Otterly Stuffed · Holo · "Harbour Picnic for One"

const otterHolo: Scene = {
  w: 220,
  h: 200,
  title: 'Harbour Picnic for One',
  draw: () => (
    <>
      {/* no sky: the holo mosaic is the moonlit sky */}
      <Ink d="M196,14 Q176,24 184,44 Q192,58 210,50 Q194,48 190,34 Q188,22 196,14Z" fill="#fff6a8" sw={2.8} />
      <Sparkle x={150} y={22} s={0.35} fill="#fff" />
      <Sparkle x={24} y={16} s={0.3} fill="#fff" />
      {/* fishing cottages round the harbour */}
      <Ink d="M-6,92 L-6,74 Q40,64 96,70 L96,92Z" fill="#8fae86" sw={3} />
      <Cottage x={6} y={64} w={22} h={18} wall="#fffaf0" roof="#7d8597" />
      <Cottage x={34} y={60} w={20} h={20} wall="#ffe7c2" roof="#5f6a80" />
      <Cottage x={60} y={66} w={22} h={16} wall="#d7ecff" roof="#7d8597" />
      {/* the harbour wall and its granite steps */}
      <Ink d="M120,206 L120,72 L226,72 L226,206Z" fill="#b8b2a6" sw={3.4} />
      {[84, 100, 116, 132].map((y) => (
        <Line key={y} pts={[[124, y], [222, y]]} sw={1.2} jitter={0.4} opacity={0.35} />
      ))}
      <Ink d="M120,206 L120,150 L132,150 L132,162 L144,162 L144,174 L156,174 L156,186 L168,186 L168,206Z" fill="#cfc8ba" sw={3} />
      <Line pts={[[120, 72], [226, 72]]} sw={4} />
      {/* a lamp on the wall */}
      <Line pts={[[200, 72], [200, 40]]} sw={3} jitter={0} />
      <Ink d="M192,40 L208,40 L204,28 L196,28Z" fill="#fff36b" sw={2.6} />
      <Tone d="M200,40 L170,100 L226,100 L226,60Z" fill="#fff6a8" opacity={0.25} />
      {/* bobbing boat */}
      <Boat x={86} y={98} s={0.9} hull="#ff8a6b" sail="#fffaf0" />
      {/* moonlit water */}
      <Water y={100} w={220} h={200} fill="#5d7fb8" amp={2.2} />
      <Tone d="M60,110 L104,110 L98,116 L66,116Z M70,124 L94,124 L90,128 L74,128Z" fill="#fff6a8" opacity={0.5} />
      <Ripples pts={[[20, 120], [150, 196], [40, 192]]} />
      {/* a queue of crabs on the steps, hoping for crumbs */}
      {[[138, 146], [150, 158], [162, 170]].map(([x, y], i) => (
        <g key={i}>
          <Blob cx={x} cy={y} rx={7} ry={5} fill="#f6a183" sw={2.4} />
          <circle cx={x - 3} cy={y - 6} r={2.2} fill="#fff" stroke="#1d1a2b" strokeWidth={1.2} />
          <circle cx={x + 3} cy={y - 6} r={2.2} fill="#fff" stroke="#1d1a2b" strokeWidth={1.2} />
          <Line pts={[[x - 8, y - 2], [x - 12, y - 6]]} sw={1.6} jitter={0} />
          <Line pts={[[x + 8, y - 2], [x + 12, y - 6]]} sw={1.6} jitter={0} />
        </g>
      ))}
      {/* the gull on the lamp, staring at the pasty */}
      <g transform="translate(200 20)">
        <Blob cx={0} cy={0} rx={9} ry={8} fill="#fffaf0" sw={2.4} />
        <Poly pts={[[-7, 0], [-16, 3], [-7, 4]]} fill="#ffd34d" sw={1.6} />
        <circle cx={-3} cy={-2} r={1.6} fill="#1d1a2b" />
        <Line pts={[[-6, -6], [1, -4]]} sw={1.8} jitter={0} />
      </g>
      <Mon id="otter" x={-4} y={56} s={0.74} />
      {/* water in front so it's properly floating */}
      <Ink d="M-6,168 Q20,160 46,168 T98,168 T150,170 L150,206 L-6,206Z" fill="#5d7fb8" sw={3} />
      <Ripples pts={[[24, 182], [70, 190], [112, 180]]} />
      <Drop x={130} y={120} s={0.4} />
      <Sparkle x={100} y={150} s={0.3} fill="#fff" />
    </>
  ),
};

export const CORNWALL_A_SCENES: Record<string, Scene> = {
  'raven-25': ravenRare,
  'otter-29': otterHolo,
};
