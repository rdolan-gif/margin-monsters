// Doodle recipes and scene art for Set 1 completion (milestone 5): manchester, part b.
import type { Recipe } from './monsters';
import type { Scene } from './scenekit';
import { Blob, Blush, Bolt, Drop, Eye, Flame, Ground, Ink, Leaf, Line, Mouth, Pebble, Poly, Scribble, Shape, Snowflake, Sparkle, Stub, Ticks, Wisp, blob, usePen } from './parts';
import { Bricks, Cloud, Flower, Mon, Note, Rain, Ripples, Sky, Tone, Water, Windows } from './scenekit';

type P = [number, number];

/** A plain un-outlined tone patch (goes through the pen, so the red pen pales it). */
function Patch({ d, fill, opacity }: { d: string; fill: string; opacity?: number }) {
  const pen = usePen();
  return <path d={d} fill={pen.fill(fill)} opacity={opacity} />;
}

/** A thin jointed insect leg: ink with a coloured core. */
function Leg({ pts, fill = '#6d6a7c', sw = 5 }: { pts: P[]; fill?: string; sw?: number }) {
  return (
    <g>
      <Line pts={pts} sw={sw} jitter={0.4} smoothIt={false} />
      <Line pts={pts} sw={sw * 0.42} color={fill} jitter={0} smoothIt={false} />
    </g>
  );
}

/** A see-through insect wing with a couple of vein lines. */
function GlassWing({ cx, cy, rx, ry, rot = 0, fill = '#eaf6ff' }: { cx: number; cy: number; rx: number; ry: number; rot?: number; fill?: string }) {
  return (
    <g transform={`rotate(${rot} ${cx} ${cy})`} opacity={0.92}>
      <Blob cx={cx} cy={cy} rx={rx} ry={ry} fill={fill} sw={3.2} wob={0.04} />
      <Line pts={[[cx - rx * 0.85, cy], [cx, cy - ry * 0.2], [cx + rx * 0.8, cy]]} sw={1.4} jitter={0} opacity={0.5} />
      <Line pts={[[cx - rx * 0.4, cy - ry * 0.1], [cx + rx * 0.1, cy + ry * 0.5]]} sw={1.2} jitter={0} opacity={0.4} />
      <Line pts={[[cx + rx * 0.2, cy - ry * 0.15], [cx + rx * 0.6, cy + ry * 0.45]]} sw={1.2} jitter={0} opacity={0.4} />
    </g>
  );
}

// ───────────────────────────── 071 MOLE · rock · "Hole-y Moley"

const mole: Recipe = ({ bare }) => (
  <>
    {!bare && <Ground x={100} y={190} w={140} />}
    {/* bursting out of a rubbly molehill */}
    <Shape pts={[[22, 190], [40, 160], [70, 146], [130, 146], [160, 160], [178, 190]]} fill="#a47c5b" tension={0.8} />
    <Scribble x={40} y={170} w={26} h={8} color="#6e4f37" opacity={0.6} rot={-10} />
    <Scribble x={136} y={172} w={24} h={8} color="#6e4f37" opacity={0.6} rot={10} />
    {/* velvet body */}
    <Blob cx={100} cy={112} rx={46} ry={50} fill="#5a5268" sketch />
    <Patch d={blob(100, 136, 26, 22)} fill="#7a7290" />
    <Scribble x={64} y={92} w={16} h={10} n={4} color="#2f2a3a" opacity={0.5} rot={70} />
    {/* mining helmet with a lamp */}
    <Ink d="M64,78 Q64,42 100,40 Q136,42 136,78 Z" fill="#ffd34d" sketch />
    <Line pts={[[58, 78], [142, 78]]} sw={6} jitter={0.4} />
    <Line pts={[[60, 78], [140, 78]]} sw={2.6} color="#ffd34d" jitter={0} />
    <Line pts={[[100, 42], [100, 76]]} sw={2} jitter={0} opacity={0.5} />
    <Blob cx={100} cy={58} rx={10} ry={9} fill="#fffbe0" sw={3} />
    <circle cx={100} cy={58} r={4} fill="#fff36b" />
    {/* specs on a nearly-blind face */}
    <circle cx={84} cy={96} r={11} fill="#eef6ff" stroke="#1d1a2b" strokeWidth={3.4} />
    <circle cx={116} cy={96} r={11} fill="#eef6ff" stroke="#1d1a2b" strokeWidth={3.4} />
    <Line pts={[[95, 95], [105, 95]]} sw={3} jitter={0} />
    <Eye x={84} y={97} r={6} kind="dot" look={[0.4, 0.2]} />
    <Eye x={116} y={97} r={6} kind="dot" look={[0.4, 0.2]} />
    {/* big pink star snout and whiskers */}
    <Blob cx={100} cy={118} rx={15} ry={11} fill="#ff9fb8" sw={3.6} />
    <ellipse cx={95} cy={118} rx={2.2} ry={3} fill="#1d1a2b" />
    <ellipse cx={105} cy={118} rx={2.2} ry={3} fill="#1d1a2b" />
    <Line pts={[[82, 116], [64, 112]]} sw={1.8} jitter={0} />
    <Line pts={[[82, 121], [64, 124]]} sw={1.8} jitter={0} />
    <Line pts={[[118, 116], [136, 112]]} sw={1.8} jitter={0} />
    <Line pts={[[118, 121], [136, 124]]} sw={1.8} jitter={0} />
    <Mouth x={100} y={134} w={14} kind="teeth" />
    <Blush x={74} y={118} r={5} />
    <Blush x={126} y={118} r={5} />
    {/* sandstone shovel paws */}
    {[-1, 1].map((s) => {
      const X = (x: number) => 100 + s * (x - 100);
      return (
        <g key={s}>
          <Shape pts={[[X(62), 128], [X(36), 112], [X(18), 122], [X(16), 140], [X(24), 156], [X(46), 160], [X(66), 148]]} fill="#e3c89a" tension={0.6} />
          {[[20, 126], [16, 136], [18, 146], [24, 154]].map(([x, y], i) => (
            <Poly key={i} pts={[[X(x + 2), y - 3], [X(x - 8), y], [X(x + 2), y + 3]]} fill="#fffaf0" sw={2.2} />
          ))}
          <Line pts={[[X(36), 124], [X(42), 134], [X(36), 142]]} sw={1.8} jitter={0} opacity={0.6} smoothIt={false} />
        </g>
      );
    })}
    <Pebble x={68} y={176} r={8} fill="#d8c39d" />
    <Pebble x={130} y={180} r={6} />
    {!bare && (
      <>
        <Pebble x={30} y={70} r={6} fill="#e3c89a" />
        <Pebble x={172} y={60} r={5} />
        <Ticks x={100} y={150} r={84} n={3} from={-170} to={-140} len={8} />
        <Ticks x={100} y={150} r={84} n={3} from={-40} to={-10} len={8} />
      </>
    )}
  </>
);

// ───────────────────────────── 072 COMMON FROG · splash · "Leap Forecast"

const commonfrog: Recipe = ({ bare }) => (
  <>
    {!bare && <Ground x={100} y={190} w={130} />}
    {/* its very own rain cloud */}
    <Cloud x={100} y={26} s={0.85} fill="#c7d4e6" />
    <Line pts={[[78, 42], [74, 54]]} sw={2.4} jitter={0} />
    <Line pts={[[124, 42], [120, 54]]} sw={2.4} jitter={0} />
    <Drop x={98} y={52} s={0.6} />
    {/* the puddle it lives in */}
    <Ink d={blob(100, 180, 80, 12, { wob: 0.08 })} fill="#8fd3ff" sw={3.2} />
    <Ripples pts={[[34, 182], [150, 178]]} />
    {/* folded back legs */}
    {[-1, 1].map((s) => {
      const X = (x: number) => 100 + s * (x - 100);
      return (
        <g key={s}>
          <Shape pts={[[X(70), 134], [X(36), 140], [X(30), 164], [X(52), 176], [X(78), 170]]} fill="#86c96f" />
          <Shape pts={[[X(52), 174], [X(26), 178], [X(18), 186], [X(34), 184], [X(40), 190], [X(54), 184]]} fill="#86c96f" sw={3.4} />
          <Scribble x={X(52) - 9} y={150} w={18} h={8} n={4} color="#3f7d3a" opacity={0.5} />
        </g>
      );
    })}
    {/* body */}
    <Blob cx={100} cy={138} rx={42} ry={38} fill="#8fd17a" sketch />
    <Patch d={blob(100, 152, 26, 20)} fill="#f4f0c8" />
    {[[70, 124], [128, 120], [118, 146]].map(([x, y], i) => (
      <Blob key={i} cx={x} cy={y} rx={5} ry={4} fill="#5d9a52" sw={2.2} />
    ))}
    {/* webbed front feet */}
    {[86, 114].map((x, i) => (
      <g key={i}>
        <Line pts={[[x, 158], [x + (i ? 4 : -4), 176]]} sw={7} jitter={0.4} />
        <Line pts={[[x, 158], [x + (i ? 4 : -4), 176]]} sw={3.6} color="#86c96f" jitter={0} />
        <Shape pts={[[x - 12 + (i ? 4 : -4), 182], [x + (i ? 4 : -4), 172], [x + 12 + (i ? 4 : -4), 182], [x + (i ? 4 : -4), 186]]} fill="#86c96f" sw={3} />
      </g>
    ))}
    {/* wide head with bulgy eyes */}
    <Blob cx={100} cy={100} rx={50} ry={28} fill="#8fd17a" sketch />
    <Blob cx={76} cy={78} rx={16} ry={14} fill="#8fd17a" />
    <Blob cx={124} cy={78} rx={16} ry={14} fill="#8fd17a" />
    {/* brown common-frog mask */}
    <Patch d="M58,92 Q70,98 76,108 Q64,108 54,100Z" fill="#8a5e3c" />
    <Patch d="M142,92 Q130,98 124,108 Q136,108 146,100Z" fill="#8a5e3c" />
    <Eye x={76} y={78} r={10} kind="googly" look={[0.2, -0.8]} />
    <Eye x={124} y={78} r={10} kind="googly" look={[-0.2, -0.8]} />
    {/* tongue out, catching the rain */}
    <Ink d="M64,106 Q100,128 136,106 Q100,116 64,106Z" fill="#5b2236" sw={3.4} offset={false} />
    <Ink d="M96,112 Q94,90 98,72 Q102,64 106,72 Q106,90 104,112Z" fill="#ff8aa8" sw={3} />
    <Blush x={60} y={114} r={6} />
    <Blush x={140} y={114} r={6} />
    {!bare && (
      <>
        <Drop x={30} y={90} s={0.55} />
        <Drop x={176} y={100} s={0.5} />
        <Ticks x={100} y={100} r={60} n={3} from={-20} to={20} len={8} />
      </>
    )}
  </>
);

// ───────────────────────────── 073 SMOOTH NEWT · blaze · "Brew Newt"

const newt: Recipe = ({ bare }) => (
  <>
    {!bare && <Ground x={100} y={188} w={150} />}
    {/* long curly tail */}
    <Ink d="M64,150 Q36,148 24,162 Q14,176 30,182 Q42,184 40,172 Q36,166 46,164 Q60,164 72,170Z" fill="#b59a74" sketch />
    <Patch d="M70,168 Q56,166 46,168 Q40,172 42,176 Q48,172 72,174Z" fill="#ff9f5a" />
    {/* legs */}
    <Stub x={78} y={160} w={11} h={18} rot={20} fill="#b59a74" />
    <Stub x={136} y={158} w={11} h={18} rot={-18} fill="#b59a74" />
    {/* body */}
    <Blob cx={102} cy={150} rx={44} ry={20} fill="#c2a780" sketch />
    <Patch d="M64,158 Q102,176 140,158 Q140,168 102,172 Q64,170 64,158Z" fill="#ff9f5a" />
    {[[76, 144], [94, 140], [112, 144], [128, 140], [86, 154], [120, 154]].map(([x, y], i) => (
      <circle key={i} cx={x} cy={y} r={2.6} fill="#3b3848" />
    ))}
    {[[84, 166], [100, 168], [116, 166]].map(([x, y], i) => (
      <circle key={i} cx={x} cy={y} r={2} fill="#3b3848" />
    ))}
    <Stub x={92} y={162} w={11} h={18} rot={8} fill="#b59a74" />
    <Stub x={124} y={162} w={11} h={18} rot={-8} fill="#b59a74" />
    {/* the wavy crest is on fire, which makes a lovely hob */}
    {[66, 82, 98, 114, 130].map((x, i) => (
      <Flame key={x} x={x} y={130 - (i % 2) * 2} s={0.42 + (i % 2) * 0.08} rot={-6 + i * 3} />
    ))}
    {/* the kettle */}
    <g>
      <Shape pts={[[118, 88], [138, 74], [146, 62], [140, 60], [128, 70], [116, 78]]} fill="#c9d3e0" sw={3.2} />
      <Ink d="M70,120 Q66,88 82,80 L114,80 Q130,88 126,120 Z" fill="#dfe6f0" sketch />
      <Patch d="M76,104 Q78,88 86,84 L90,84 Q82,92 82,108Z" fill="#ffffff" />
      <Ink d="M84,80 Q86,70 98,70 Q110,70 112,80Z" fill="#c9d3e0" sw={3.2} />
      <Blob cx={98} cy={68} rx={5} ry={3.4} fill="#3b3848" sw={2.4} />
      <Ink d="M74,90 Q56,90 58,104 Q60,114 72,112" fill="none" sw={4.2} offset={false} />
      {/* steam */}
      <Line pts={[[146, 56], [152, 46], [146, 38], [152, 28]]} sw={2.6} opacity={0.55} />
      <Line pts={[[154, 58], [162, 50], [158, 42]]} sw={2.2} opacity={0.45} />
    </g>
    {/* head, looking hopeful about a brew */}
    <Blob cx={160} cy={136} rx={26} ry={20} fill="#c2a780" sketch />
    <Patch d="M140,146 Q160,158 182,146 Q180,154 160,156 Q142,154 140,146Z" fill="#ff9f5a" />
    <Eye x={154} y={126} r={9} kind="googly" look={[-0.5, -0.7]} />
    <Eye x={172} y={128} r={7.5} kind="googly" look={[-0.5, -0.7]} />
    <Mouth x={168} y={144} w={16} kind="smirk" />
    <Blush x={148} y={142} r={4.5} />
    <Blush x={182} y={140} r={4} />
    {!bare && (
      <>
        <Sparkle x={30} y={60} s={0.5} fill="#ffcf8a" />
        <Flame x={180} y={86} s={0.45} rot={14} />
      </>
    )}
  </>
);

// ───────────────────────────── 074 EARTHWORM · sprout · "Worm Welcome"

const earthworm: Recipe = ({ bare }) => {
  const segs: [number, number, number][] = [
    [62, 170, 15], [74, 158, 16], [90, 150, 16], [106, 144, 16], [120, 134, 16], [128, 120, 16], [128, 106, 16], [122, 92, 17], [112, 82, 17],
  ];
  return (
    <>
      {!bare && <Ground x={100} y={190} w={130} />}
      {/* allotment soil */}
      <Shape pts={[[24, 190], [34, 172], [60, 164], [90, 170], [104, 190]]} fill="#8a6447" tension={0.8} />
      <Scribble x={44} y={176} w={26} h={7} color="#4f3826" opacity={0.6} rot={-6} />
      {/* wiggly segments */}
      {segs.map(([x, y, r], i) => (
        <Blob key={i} cx={x} cy={y} rx={r} ry={r} fill={i === 4 ? '#e87890' : '#ffa3b4'} sw={4} wob={0.04} />
      ))}
      <Ink d="M52,168 Q62,180 74,174 L78,182 Q60,190 46,178Z" fill="#8a6447" sw={3.4} />
      {/* head with a flat cap and a seedling */}
      <Blob cx={104} cy={72} rx={28} ry={26} fill="#ffa3b4" sketch />
      <Ink d="M76,62 Q78,38 104,36 Q132,38 134,58 L148,62 Q136,68 104,64 Q86,64 76,62Z" fill="#8f9a6a" sketch />
      <Line pts={[[84, 52], [124, 48]]} sw={1.6} jitter={0} opacity={0.5} />
      <Line pts={[[104, 38], [102, 20]]} sw={3.4} jitter={0.4} />
      <Leaf x={102} y={22} s={1} rot={-20} />
      <Leaf x={102} y={24} s={1} rot={200} fill="#b6ef9e" />
      <Eye x={96} y={76} r={8} kind="happy" />
      <Eye x={116} y={76} r={8} kind="happy" />
      <Mouth x={106} y={90} w={14} kind="grin" />
      <Blush x={86} y={88} r={5} />
      <Blush x={126} y={88} r={5} />
      {/* a little wave hello with a leaf */}
      <Leaf x={140} y={124} s={1.1} rot={-30} />
      <Leaf x={150} y={100} s={0.8} rot={-70} fill="#b6ef9e" />
      {!bare && (
        <>
          <Drop x={160} y={40} s={0.5} />
          <Drop x={44} y={84} s={0.45} />
          <Ticks x={146} y={110} r={18} n={3} from={-80} to={0} />
        </>
      )}
    </>
  );
};

// ───────────────────────────── 075 WOODLOUSE · rock · "Rock 'n' Roll"

const woodlouse: Recipe = ({ bare }) => (
  <>
    {!bare && <Ground x={100} y={188} w={150} />}
    {/* lots of little legs */}
    {[40, 54, 68, 82, 96, 110, 124].map((x) => (
      <Leg key={x} pts={[[x, 166], [x - 4, 178], [x - 8, 184]]} fill="#8d8579" sw={5} />
    ))}
    {/* tail prongs */}
    <Line pts={[[30, 164], [16, 174]]} sw={4} />
    <Line pts={[[32, 168], [20, 182]]} sw={4} />
    {/* stone-plated shell */}
    <Ink d="M26,168 Q22,98 92,90 Q148,88 156,140 L156,168Z" fill="#b8b0a6" sketch />
    {[[44, 168, 46, 104], [62, 168, 66, 96], [80, 168, 86, 92], [98, 168, 104, 92], [116, 168, 122, 96], [134, 168, 140, 106]].map(([x0, y0, x1, y1], i) => (
      <g key={i}>
        <Patch d={`M${x0},${y0} Q${x1 - 6},${(y0 + y1) / 2} ${x1},${y1} L${x1 + 12},${y1 + 1} Q${x1 + 8},${(y0 + y1) / 2} ${x0 + 18},${y0}Z`} fill={i % 2 ? '#d9cdb8' : '#c4baa9'} />
        <Line pts={[[x0, y0], [x1 - 5, (y0 + y1) / 2], [x1, y1]]} sw={2.8} jitter={0.3} />
      </g>
    ))}
    {/* cracks and a bit of moss: properly rock hard */}
    <Line pts={[[56, 124], [62, 132], [58, 140]]} sw={1.8} jitter={0} smoothIt={false} opacity={0.6} />
    <Line pts={[[120, 120], [126, 128], [122, 134]]} sw={1.8} jitter={0} smoothIt={false} opacity={0.6} />
    <Blob cx={92} cy={92} rx={12} ry={5} fill="#9bd27a" sw={2.4} />
    <Line pts={[[22, 168], [158, 168]]} sw={4} jitter={0.6} />
    {/* head peeking out */}
    <Blob cx={162} cy={150} rx={24} ry={20} fill="#a79e92" sketch />
    <Line pts={[[164, 134], [170, 108], [186, 96]]} sw={3.6} />
    <Line pts={[[174, 138], [188, 118], [194, 120]]} sw={3.6} />
    <Eye x={160} y={146} r={8} kind="wide" look={[0.6, -0.2]} />
    <Eye x={176} y={146} r={6.5} kind="wide" look={[0.6, -0.2]} />
    <Mouth x={170} y={160} w={10} kind="wobble" />
    <Blush x={150} y={158} r={4} />
    <Ticks x={166} y={146} r={30} n={3} from={-130} to={-60} len={7} />
    {/* the kid, already rolled up into a pebble */}
    <Blob cx={186} cy={176} rx={11} ry={10} fill="#c4baa9" sw={3.2} />
    <Line pts={[[178, 172], [186, 168], [194, 172]]} sw={1.6} jitter={0} />
    <Line pts={[[177, 179], [186, 175], [195, 179]]} sw={1.6} jitter={0} />
    {!bare && (
      <>
        <Pebble x={40} y={70} r={6} fill="#e3c89a" />
        <Line pts={[[164, 186], [176, 186]]} sw={2} opacity={0.5} />
      </>
    )}
  </>
);

// ───────────────────────────── 076 WASP · zap · "Proper Mither"

const wasp: Recipe = ({ bare }) => (
  <>
    {!bare && <Ground x={100} y={190} w={70} />}
    {/* buzzing wings */}
    <GlassWing cx={52} cy={70} rx={30} ry={14} rot={-30} />
    <GlassWing cx={148} cy={70} rx={30} ry={14} rot={30} />
    <Ticks x={52} y={70} r={30} n={3} from={-200} to={-150} len={6} />
    <Ticks x={148} y={70} r={30} n={3} from={-30} to={20} len={6} />
    {/* legs */}
    <Leg pts={[[86, 116], [64, 132], [70, 152]]} fill="#ffd23d" sw={5} />
    <Leg pts={[[114, 116], [136, 132], [132, 152]]} fill="#ffd23d" sw={5} />
    {/* striped abdomen: the stripes are lightning */}
    <Ink d={blob(102, 146, 28, 34, { wob: 0.03 })} fill="#ffe14d" sketch />
    <Patch d="M76,132 L88,126 L96,134 L108,126 L118,134 L128,128 L130,138 L118,144 L108,136 L96,144 L88,136 L76,142Z" fill="#2f2c3a" />
    <Patch d="M76,154 L88,148 L96,156 L108,148 L118,156 L128,150 L128,160 L118,166 L108,158 L96,166 L88,158 L78,164Z" fill="#2f2c3a" />
    {/* crackly stinger */}
    <Bolt x={104} y={188} s={0.55} rot={180} />
    {/* thorax and head */}
    <Blob cx={100} cy={108} rx={22} ry={16} fill="#2f2c3a" />
    <Blob cx={100} cy={72} rx={34} ry={30} fill="#ffe14d" sketch />
    <Patch d="M76,90 Q100,108 124,90 Q122,100 100,104 Q78,100 76,90Z" fill="#2f2c3a" opacity={0.85} />
    <Line pts={[[86, 46], [74, 24], [64, 22]]} sw={3.4} />
    <Line pts={[[114, 46], [126, 24], [136, 22]]} sw={3.4} />
    <Eye x={86} y={68} r={12} kind="angry" look={[0.5, 0.4]} brow={-4} />
    <Eye x={114} y={68} r={12} kind="angry" look={[-0.5, 0.4]} brow={4} />
    <Mouth x={100} y={88} w={12} kind="fangs" />
    {/* the stolen ice lolly */}
    <Line pts={[[146, 132], [146, 150]]} sw={5} />
    <Line pts={[[146, 132], [146, 150]]} sw={2.4} color="#e8c48c" jitter={0} />
    <Ink d="M134,132 L134,104 Q134,94 146,94 Q158,94 158,104 L158,132Z" fill="#ff9ccb" />
    <Patch d="M136,112 L156,112 L156,122 L136,122Z" fill="#fff36b" />
    <Line pts={[[136, 112], [156, 112]]} sw={1.6} jitter={0} />
    <Line pts={[[136, 122], [156, 122]]} sw={1.6} jitter={0} />
    <Stub x={124} y={112} w={9} h={18} rot={-70} fill="#ffe14d" />
    {!bare && (
      <>
        <Bolt x={30} y={130} s={0.7} rot={-16} />
        <Bolt x={176} y={160} s={0.55} rot={18} />
        <Sparkle x={170} y={110} s={0.4} />
      </>
    )}
  </>
);

// ───────────────────────────── 077 DRAGONFLY · blaze · "Dragon Fry"

const DF = { body: '#ff7a45', tip: '#ffcf5a', wing: '#fff0e0', eye: '#4fc3b0' };

export const Dragonfly = ({ bare, flame = true }: { bare?: boolean; flame?: boolean }) => (
  <>
    {!bare && <Ground x={110} y={190} w={70} />}
    {/* four big wings */}
    <GlassWing cx={146} cy={54} rx={44} ry={13} rot={-28} fill={DF.wing} />
    <GlassWing cx={150} cy={86} rx={40} ry={12} rot={8} fill={DF.wing} />
    <GlassWing cx={60} cy={40} rx={30} ry={11} rot={36} fill={DF.wing} />
    {/* long segmented tail, curling down */}
    <Ink d="M106,104 Q128,134 136,160 Q140,178 150,184 Q160,186 158,176 Q148,168 146,152 Q140,126 116,98Z" fill={DF.body} sketch />
    {[[120, 120], [130, 138], [136, 156], [144, 172]].map(([x, y], i) => (
      <Line key={i} pts={[[x - 6, y + 3], [x + 6, y - 3]]} sw={2.6} jitter={0} />
    ))}
    <Blob cx={155} cy={180} rx={6} ry={5} fill={DF.tip} sw={2.8} />
    {/* legs dangling a chip fork with a chip */}
    <Leg pts={[[92, 108], [84, 124], [90, 134]]} fill="#3b3848" sw={4.4} />
    <Leg pts={[[104, 110], [104, 128], [112, 136]]} fill="#3b3848" sw={4.4} />
    <g transform="rotate(-14 96 150)">
      <Line pts={[[96, 128], [96, 168]]} sw={5} jitter={0} />
      <Line pts={[[96, 130], [96, 166]]} sw={2.4} color="#e8c48c" jitter={0} />
      <Ink d="M90,166 L102,166 L102,184 Q96,188 90,184Z" fill="#ffd66b" sw={2.6} />
      <Line pts={[[92, 172], [100, 172]]} sw={1.4} opacity={0.5} jitter={0} />
    </g>
    {/* thorax */}
    <Blob cx={98} cy={96} rx={20} ry={18} fill={DF.body} sketch />
    <Scribble x={90} y={98} w={14} h={6} n={4} color="#b8462a" opacity={0.6} />
    <GlassWing cx={54} cy={84} rx={32} ry={11} rot={-14} fill={DF.wing} />
    {/* head with whopping goggle eyes */}
    <Blob cx={74} cy={70} rx={24} ry={20} fill={DF.body} sketch />
    <Blob cx={62} cy={56} rx={15} ry={15} fill={DF.eye} sw={3.6} />
    <Blob cx={88} cy={54} rx={15} ry={15} fill={DF.eye} sw={3.6} />
    <circle cx={60} cy={58} r={6} fill="#1d1a2b" />
    <circle cx={86} cy={56} r={6} fill="#1d1a2b" />
    <circle cx={58} cy={55} r={2} fill="#fff" />
    <circle cx={84} cy={53} r={2} fill="#fff" />
    <Line pts={[[50, 40], [62, 36]]} sw={3} />
    <Line pts={[[82, 36], [96, 40]]} sw={3} />
    {/* puffed-out cheeks, breathing fire */}
    <Ink d="M52,80 Q60,92 74,90 Q64,86 52,80Z" fill="#5b2236" sw={3} offset={false} />
    <Blush x={84} y={80} r={5} />
    {flame && (
      <>
        <Flame x={34} y={98} s={0.8} rot={-118} />
        <Flame x={22} y={112} s={0.5} rot={-130} />
      </>
    )}
    {!bare && (
      <>
        <Sparkle x={170} y={128} s={0.45} fill="#ffcf8a" />
        <Ticks x={146} y={70} r={50} n={3} from={-60} to={10} len={7} />
      </>
    )}
  </>
);

const dragonfly: Recipe = ({ bare }) => <Dragonfly bare={bare} />;

// ───────────────────────────── 078 POND SKATER · frost · "Rink-a-Dink"

const pondskater: Recipe = ({ bare }) => {
  const feet: P[] = [[22, 170], [58, 178], [144, 178], [182, 170]];
  return (
    <>
      {!bare && <Ground x={100} y={186} w={180} />}
      {/* little ice rinks under each foot */}
      {feet.map(([x, y], i) => (
        <g key={i}>
          <Ink d={blob(x, y + 6, 18, 5, { wob: 0.1 })} fill="#d3f1ff" sw={2.6} />
          <Line pts={[[x - 8, y + 6], [x - 2, y + 4]]} sw={1.4} jitter={0} opacity={0.6} />
        </g>
      ))}
      {/* long skating legs with blades */}
      <Leg pts={[[86, 122], [50, 96], [22, 164]]} fill="#6d6a7c" sw={5.5} />
      <Leg pts={[[96, 128], [74, 140], [58, 172]]} fill="#6d6a7c" sw={5.5} />
      <Leg pts={[[112, 128], [130, 140], [144, 172]]} fill="#6d6a7c" sw={5.5} />
      <Leg pts={[[118, 122], [150, 96], [182, 164]]} fill="#6d6a7c" sw={5.5} />
      {feet.map(([x, y], i) => (
        <g key={i}>
          <Ink d={`M${x - 8},${y - 6} L${x + 4},${y - 6} L${x + 6},${y} L${x - 8},${y}Z`} fill="#fffaf0" sw={2.6} />
          <Line pts={[[x - 11, y + 2], [x + 10, y + 2], [x + 12, y - 1]]} sw={2.4} jitter={0} smoothIt={false} />
        </g>
      ))}
      {/* skinny body */}
      <Blob cx={100} cy={118} rx={44} ry={15} fill="#7f7b8f" sketch rot={-6} />
      <Scribble x={66} y={114} w={30} h={6} n={6} color="#3b3848" opacity={0.45} rot={-6} />
      {/* stripy scarf flying behind */}
      <Ink d="M120,96 Q90,84 60,92 Q46,98 36,90 L34,102 Q48,108 62,104 Q90,96 120,108Z" fill="#8fe3f0" />
      {[52, 66, 82, 98].map((x) => (
        <Line key={x} pts={[[x, 94], [x + 2, 104]]} sw={2.6} color="#fffaf0" jitter={0} />
      ))}
      {/* head with bobble hat */}
      <Blob cx={138} cy={96} rx={24} ry={22} fill="#8f8ba0" sketch />
      <Ink d="M116,86 Q118,60 140,58 Q162,60 162,84 Q140,78 116,86Z" fill="#d3f1ff" />
      <Line pts={[[116, 86], [162, 84]]} sw={5} jitter={0.3} />
      <Line pts={[[118, 86], [160, 84]]} sw={2.2} color="#8fe3f0" jitter={0} />
      <Blob cx={142} cy={54} rx={8} ry={8} fill="#fffaf0" sw={3} />
      <Eye x={132} y={98} r={8.5} kind="happy" />
      <Eye x={150} y={98} r={7} kind="happy" />
      <Mouth x={144} y={110} w={12} kind="grin" />
      <Blush x={126} y={108} r={4.5} />
      <Blush x={158} y={106} r={4} />
      {/* frosty skate trails */}
      <Line pts={[[4, 186], [20, 180], [36, 184]]} sw={2} opacity={0.5} />
      <Line pts={[[164, 184], [180, 180], [196, 186]]} sw={2} opacity={0.5} />
      {!bare && (
        <>
          <Snowflake x={40} y={50} s={0.8} />
          <Snowflake x={176} y={40} s={0.6} />
          <Sparkle x={90} y={60} s={0.4} fill="#e6fbff" />
        </>
      )}
    </>
  );
};

// ───────────────────────────── 079 GARDEN SNAIL · sprout · "Shell Suit"

const gardensnail: Recipe = ({ bare }) => {
  const spiral: P[] = [];
  for (let i = 0; i < 28; i++) {
    const a = 2.4 + i * 0.42;
    const r = 42 - i * 1.42;
    spiral.push([86 + Math.cos(a) * r, 120 + Math.sin(a) * r * 0.95]);
  }
  return (
    <>
      {!bare && <Ground x={100} y={188} w={160} />}
      {/* slimy foot and slime trail */}
      <Line pts={[[6, 184], [30, 182], [44, 184]]} sw={3} color="#bfe9ff" jitter={0} opacity={0.8} />
      <Ink d="M30,176 Q40,166 100,166 Q150,164 160,140 Q164,120 178,112 Q194,108 192,126 Q190,150 170,172 Q156,186 110,186 Q50,188 30,176Z" fill="#d8ccb8" sketch />
      <Scribble x={70} y={176} w={40} h={6} n={8} color="#a3967f" opacity={0.6} rot={0} />
      {/* eye stalks */}
      <Line pts={[[176, 114], [170, 92], [166, 78]]} sw={4} />
      <Line pts={[[186, 114], [192, 92], [196, 82]]} sw={4} />
      <Eye x={166} y={74} r={8.5} kind="googly" look={[0.4, 0.4]} />
      <Eye x={194} y={78} r={7.5} kind="googly" look={[-0.3, 0.4]} />
      <Mouth x={184} y={136} w={12} kind="grin" />
      <Blush x={172} y={130} r={4} />
      {/* the 90s shell suit, in a proper spiral */}
      <Blob cx={86} cy={122} rx={46} ry={44} fill="#a98ef0" sketch />
      <Patch d="M50,104 Q66,80 96,80 Q122,84 128,108 Q110,96 90,98 Q66,98 50,104Z" fill="#5fd3c6" />
      <Patch d="M44,138 Q52,160 84,164 Q114,162 128,140 Q110,152 86,152 Q60,150 44,138Z" fill="#ff8ac0" />
      <Line pts={spiral} sw={3.2} jitter={0} />
      <Line pts={[[48, 118], [126, 120]]} sw={1.6} jitter={0} opacity={0.35} />
      {/* ...with a whole garden growing on top */}
      <Ink d="M48,90 Q60,72 86,72 Q114,72 124,90 Q100,82 86,82 Q64,82 48,90Z" fill="#7fbf6a" sw={3} />
      <Line pts={[[62, 80], [58, 62]]} sw={2.4} jitter={0.3} />
      <Flower x={58} y={58} fill="#fff36b" s={1} />
      <Line pts={[[110, 80], [114, 58]]} sw={2.4} jitter={0.3} />
      <Flower x={114} y={54} fill="#ffffff" s={1.1} />
      <Leaf x={84} y={74} s={1} rot={-60} />
      <Leaf x={86} y={74} s={0.9} rot={-130} fill="#b6ef9e" />
      {/* a tiny carrot top and a tiny watering can */}
      <Shape pts={[[96, 70], [94, 60], [100, 66], [104, 58], [104, 70]]} fill="#7fbf6a" sw={2} />
      <Ink d="M128,82 L140,82 L140,92 L128,92Z" fill="#9fd7ff" sw={2.4} />
      <Line pts={[[140, 86], [148, 80]]} sw={2.4} jitter={0} />
      {!bare && (
        <>
          <Drop x={156} y={40} s={0.5} />
          <Drop x={30} y={50} s={0.45} />
        </>
      )}
    </>
  );
};

// ───────────────────────────── 080 CRANE FLY · spook · "Daddy Wrong Legs"

const cranefly: Recipe = ({ bare }) => (
  <>
    {!bare && <Ground x={100} y={190} w={110} />}
    {/* ghostly glow */}
    <Patch d={blob(100, 96, 70, 64, { wob: 0.08 })} fill="#efe6ff" opacity={0.7} />
    {/* long, long, wobbly legs */}
    <Leg pts={[[88, 104], [48, 70], [22, 120], [10, 176]]} fill="#b9a6e6" sw={4.6} />
    <Leg pts={[[92, 112], [56, 120], [42, 184]]} fill="#b9a6e6" sw={4.6} />
    <Leg pts={[[108, 112], [146, 120], [160, 184]]} fill="#b9a6e6" sw={4.6} />
    <Leg pts={[[112, 104], [152, 70], [180, 116]]} fill="#b9a6e6" sw={4.6} />
    {/* the missing leg: a sticking plaster on the stump */}
    <Leg pts={[[96, 118], [86, 138]]} fill="#b9a6e6" sw={4.6} />
    <Shape pts={[[80, 134], [92, 136], [91, 142], [79, 140]]} fill="#ffd0b0" sw={2.2} />
    {/* thin wings */}
    <g opacity={0.85}>
      <Blob cx={64} cy={78} rx={34} ry={8} rot={-22} fill="#f6f2ff" sw={3} />
      <Blob cx={136} cy={78} rx={34} ry={8} rot={22} fill="#f6f2ff" sw={3} />
    </g>
    {/* long dangly ghost-tail body */}
    <Ink d="M90,102 Q86,140 94,164 Q98,176 100,180 Q104,176 106,164 Q114,140 110,102Z" fill="#d9c8f5" sketch />
    {[124, 138, 152].map((y) => (
      <Line key={y} pts={[[92, y], [108, y]]} sw={1.8} jitter={0} opacity={0.5} />
    ))}
    <Blob cx={100} cy={96} rx={16} ry={14} fill="#d9c8f5" sketch />
    {/* little halteres */}
    <Line pts={[[86, 92], [78, 98]]} sw={2.4} jitter={0} />
    <circle cx={77} cy={99} r={3} fill="#d9c8f5" stroke="#1d1a2b" strokeWidth={2} />
    {/* head: more scared of you than you are of it */}
    <Blob cx={100} cy={62} rx={22} ry={20} fill="#e4d8fb" sketch />
    <Eye x={90} y={58} r={10} kind="wide" look={[0, 0.3]} />
    <Eye x={110} y={58} r={10} kind="wide" look={[0, 0.3]} />
    <Mouth x={100} y={76} w={10} kind="o" />
    <Line pts={[[94, 44], [84, 26], [76, 24]]} sw={2.6} />
    <Line pts={[[106, 44], [116, 26], [124, 24]]} sw={2.6} />
    <Blush x={84} y={70} r={4} />
    <Blush x={116} y={70} r={4} />
    {/* hugging its spare leg */}
    <g transform="rotate(30 140 150)">
      <Leg pts={[[124, 150], [140, 142], [158, 150]]} fill="#b9a6e6" sw={4.6} />
      <Line pts={[[130, 140], [136, 152]]} sw={2.6} jitter={0} />
    </g>
    <Ticks x={100} y={62} r={30} n={3} from={-150} to={-30} len={7} />
    {!bare && (
      <>
        <Wisp x={30} y={40} s={0.6} rot={-10} />
        <Wisp x={174} y={36} s={0.5} rot={12} />
      </>
    )}
  </>
);

export const MANCHESTER_B_RECIPES: Record<string, Recipe> = {
  mole, commonfrog, newt, earthworm, woodlouse, wasp, dragonfly, pondskater, gardensnail, cranefly,
};

// ───────────────────────────── 077 Dragon Fry · Rare · "Chippy Tea Dry-Out"

const dragonflyRare: Scene = {
  w: 220,
  h: 200,
  title: 'Chippy Tea Dry-Out',
  draw: () => (
    <>
      <Sky w={220} h={200} top="#9fb0c8" bottom="#dfe6f0" />
      <Cloud x={36} y={20} s={0.9} fill="#c5cdd9" />
      <Cloud x={176} y={16} s={1} fill="#c5cdd9" />
      {/* park trees and the boathouse across the lake */}
      <Blob cx={14} cy={78} rx={24} ry={22} fill="#7fbf6a" sw={3} />
      <Blob cx={208} cy={74} rx={22} ry={26} fill="#7fbf6a" sw={3} />
      <Ink d="M130,82 L182,82 L182,100 L130,100Z" fill="#d98a6a" sw={3} />
      <Poly pts={[[124, 84], [156, 66], [188, 84]]} fill="#7d8597" sw={2.8} />
      <Bricks x={130} y={82} w={52} h={18} row={6} opacity={0.3} />
      <Ink d="M40,96 L206,96 L206,100 L40,100Z" fill="#9bd27a" sw={2} />
      {/* the boating lake */}
      <Water y={98} w={220} h={200} fill="#7cc4e6" />
      <Ripples pts={[[150, 116], [196, 126], [20, 140]]} />
      {/* a swan pedalo, abandoned in the rain */}
      <g transform="translate(176 118)">
        <Ink d="M-20,0 L20,0 L16,10 L-16,10Z" fill="#fffaf0" sw={2.6} />
        <Ink d="M12,0 Q10,-18 18,-22 Q24,-22 22,-16 Q16,-14 18,0Z" fill="#fffaf0" sw={2.4} />
        <Poly pts={[[22, -20], [28, -18], [22, -16]]} fill="#ff9f5a" sw={1.6} />
        <circle cx={18} cy={-19} r={1.4} fill="#1d1a2b" />
      </g>
      {/* the bench by the water */}
      <Ink d="M-6,160 L226,156 L226,206 L-6,206Z" fill="#9bd27a" sw={3} />
      <Tone d="M-6,180 L226,176 L226,206 L-6,206Z" fill="#86c066" />
      <Ink d="M8,150 L104,150 L104,158 L8,158Z" fill="#c98a5a" sw={2.6} />
      <Ink d="M8,128 L104,128 L104,136 L8,136Z" fill="#c98a5a" sw={2.6} />
      <Ink d="M8,139 L104,139 L104,146 L8,146Z" fill="#c98a5a" sw={2.6} />
      {[16, 96].map((x) => (
        <Line key={x} pts={[[x, 158], [x, 178]]} sw={4} jitter={0} />
      ))}
      {/* the chippy tea, steaming nicely now */}
      <Ink d="M28,150 L72,150 L68,140 L32,140Z" fill="#fffaf0" sw={2.6} />
      {[[36, 128], [44, 124], [52, 127], [60, 125], [40, 132], [56, 131]].map(([x, y], i) => (
        <g key={i} transform={`rotate(${(i % 3) * 8 - 8} ${x} ${y})`}>
          <Ink d={`M${x},${y} h5 v14 h-5Z`} fill="#ffd66b" sw={1.8} offset={false} />
        </g>
      ))}
      <Line pts={[[42, 118], [38, 106], [44, 96]]} sw={2} opacity={0.5} />
      <Line pts={[[56, 116], [60, 104], [56, 94]]} sw={2} opacity={0.5} />
      <Note x={70} y={110} w={34} h={20} rot={6} lines={['NOW', 'DRY!']} size={7} />
      {/* rain everywhere except the chips */}
      <Rain x0={0} x1={220} y0={0} y1={190} n={30} seed={7} />
      <Mon id="dragonfly" x={86} y={8} s={0.72} />
      {/* a mallard who would like a chip please */}
      <g transform="translate(150 178)">
        <Blob cx={0} cy={0} rx={16} ry={10} fill="#c9a77a" sw={2.6} />
        <Blob cx={12} cy={-12} rx={8} ry={7} fill="#4fa86a" sw={2.4} />
        <Poly pts={[[18, -12], [27, -10], [18, -7]]} fill="#ffd34d" sw={1.6} />
        <circle cx={13} cy={-14} r={2.6} fill="#fff" stroke="#1d1a2b" strokeWidth={1.2} />
        <circle cx={12.4} cy={-14} r={1.1} fill="#1d1a2b" />
        <Line pts={[[6, -6], [18, -6]]} sw={2} color="#fffaf0" jitter={0} />
      </g>
    </>
  ),
};

// ───────────────────────────── 126 Bin Raider · Full Art · "Last Tram Takeaway"

const foxFull: Scene = {
  w: 200,
  h: 282,
  title: 'Last Tram Takeaway',
  draw: () => (
    <>
      <Sky w={200} h={282} top="#22284f" bottom="#4b3f78" />
      {/* red-brick terrace with a takeaway */}
      <Ink d="M-6,86 L206,86 L206,240 L-6,240Z" fill="#a8604c" sw={3.2} />
      <Poly pts={[[-6, 86], [206, 86], [200, 76], [0, 76]]} fill="#4a4d63" sw={2.8} />
      <Bricks x={-6} y={86} w={212} h={70} />
      <Windows x={12} y={94} cols={2} rows={1} dx={26} dy={0} w={14} h={18} fill="#ffe9a0" />
      <Windows x={148} y={94} cols={2} rows={1} dx={26} dy={0} w={14} h={18} fill="#4a5276" />
      {/* the takeaway's glowing front */}
      <Ink d="M60,118 L146,118 L146,240 L60,240Z" fill="#fff2c2" sw={3} />
      <Ink d="M56,104 L150,104 L150,124 L56,124Z" fill="#ff5a6a" sw={3} />
      <text x={103} y={119} fontSize={12} fontFamily="Permanent Marker, cursive" textAnchor="middle" fill="#fff36b" stroke="#1d1a2b" strokeWidth={0.7}>
        OPEN LATE
      </text>
      {[0, 1, 2, 3, 4].map((i) => (
        <Ink key={i} d={`M${56 + i * 19},126 L${75 + i * 19},126 L${75 + i * 19},132 Q${65.5 + i * 19},138 ${56 + i * 19},132Z`} fill={i % 2 ? '#fffaf0' : '#3fae6a'} sw={1.8} />
      ))}
      <Tone d="M66,140 L140,140 L140,200 L66,200Z" fill="#ffe680" opacity={0.6} />
      {/* the bins (one already raided) */}
      <Ink d="M152,178 L186,178 L182,232 L156,232Z" fill="#4a7d5a" sw={3} />
      <Ink d="M150,170 L188,174 L188,180 L150,178Z" fill="#3a6448" sw={2.6} />
      <Ink d="M8,186 L40,186 L37,232 L11,232Z" fill="#4a6fa8" sw={3} />
      <Ink d="M2,174 Q20,160 42,180 L40,186 L6,186Z" fill="#3a588a" sw={2.6} />
      <Shape pts={[[12, 182], [20, 172], [28, 180]]} fill="#fffaf0" sw={2} />
      {/* wet pavement and road */}
      <Ink d="M-6,226 L206,226 L206,288 L-6,288Z" fill="#5d6585" sw={3} />
      <Tone d="M70,236 L136,236 L130,270 L76,270Z" fill="#ffe680" opacity={0.25} />
      <Line pts={[[-6, 240], [206, 240]]} sw={2.4} jitter={0} />
      {/* tram wires and a pole */}
      <Ink d="M186,40 L192,40 L194,226 L184,226Z" fill="#6b7390" sw={2.6} />
      <Line pts={[[-6, 52], [206, 46]]} sw={2} jitter={0} />
      <Line pts={[[-6, 60], [206, 56]]} sw={2} jitter={0} />
      <Line pts={[[140, 48], [190, 46]]} sw={2.6} jitter={0} />
      {[20, 120].map((x, i) => (
        <Line key={i} pts={[[x, 50 + i], [x, 62]]} sw={1.6} jitter={0} />
      ))}
      <Sparkle x={70} y={56} s={0.4} fill="#c6f4ff" />
      {/* the last tram going home without anyone */}
      <g transform="translate(8 40)">
        <Line pts={[[30, 12], [38, 0]]} sw={1.8} jitter={0} />
        <Ink d="M0,12 L60,12 L60,30 L0,30Z" fill="#ffe14d" sw={2.4} />
        <Windows x={4} y={15} cols={5} rows={1} dx={11} dy={0} w={8} h={7} fill="#fff8d0" />
      </g>
      <Rain x0={0} x1={200} y0={30} y1={250} n={40} seed={11} />
      <Mon id="fox" x={12} y={52} s={0.86} />
      {/* puddle reflections */}
      <Ripples pts={[[20, 236], [150, 234]]} />
    </>
  ),
};

export const MANCHESTER_B_SCENES: Record<string, Scene> = {
  'dragonfly-77': dragonflyRare,
  'fox-126': foxFull,
};
