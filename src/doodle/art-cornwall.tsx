// Doodle recipes and scene art for the new cornwall monsters (milestone 2).
import type { Recipe } from './monsters';
import type { Scene } from './scenekit';
import {
  Blob, BirdLeg, Blush, Bolt, Drop, Eye, Flame, Ground, Icicle, Ink, Leaf, Line, Mouth, Pebble, Poly, Scribble, Shape, Snowflake, Sparkle, Stub, Swirl, Ticks, Wing, Wisp, blob, usePen,
} from './parts';
import { Cloud, FarGull, Mon, Ripples, Sky, Sun, Thrift, Tone, Water } from './scenekit';

/** A plain un-outlined tone patch (goes through the pen, so the red pen pales it). */
function Patch({ d, fill, opacity }: { d: string; fill: string; opacity?: number }) {
  const pen = usePen();
  return <path d={d} fill={pen.fill(fill)} opacity={opacity} />;
}

/** A W-shaped cuttlefish pupil in a big eye. */
function CuttleEye({ x, y, r }: { x: number; y: number; r: number }) {
  return (
    <g>
      <Blob cx={x} cy={y} rx={r} ry={r * 0.9} fill="#fff" sw={3.4} wob={0.04} />
      <Line pts={[[x - r * 0.62, y - r * 0.25], [x - r * 0.3, y + r * 0.35], [x, y - r * 0.05], [x + r * 0.3, y + r * 0.35], [x + r * 0.62, y - r * 0.25]]} sw={4.2} smoothIt={false} jitter={0} />
    </g>
  );
}

/** A tiny mackerel (stripy back, silver belly) for beaks, pies and scenes. */
function Tiddler({ x, y, s = 1, rot = 0 }: { x: number; y: number; s?: number; rot?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <Poly pts={[[-14, 0], [-23, -7], [-21, 0], [-23, 7]]} fill="#7cc0b4" sw={2.4} />
      <Ink d="M-15,0 Q0,-10 15,0 Q0,9 -15,0Z" fill="#dfe9f0" sw={2.6} />
      <Ink d="M-14,-1 Q0,-10 14,-1 Q0,-4 -14,-1Z" fill="#7cc0b4" sw={0} offset={false} />
      <Line pts={[[-8, -4], [-6, -1], [-3, -5], [0, -1], [3, -5]]} sw={1.4} jitter={0} />
      <circle cx={9} cy={-1} r={1.8} fill="#1d1a2b" />
    </g>
  );
}

// ───────────────────────────── 008 GANNET · zap · "Gannet Wait"

const gannet: Recipe = ({ bare }) => (
  <>
    {!bare && <Ground x={100} y={188} w={76} />}
    {/* tail */}
    <Shape pts={[[66, 150], [40, 176], [54, 180], [78, 162]]} fill="#f4f2ea" />
    <BirdLeg x={86} y={166} len={15} fill="#5b6b66" />
    <BirdLeg x={110} y={166} len={15} fill="#5b6b66" />
    {/* plump, greedy body */}
    <Blob cx={98} cy={128} rx={42} ry={44} fill="#fbfaf4" sketch pinch={0.2} />
    <Scribble x={86} y={140} w={22} h={8} color="#b9c1d1" opacity={0.6} />
    {/* folded wing with lightning-bolt wingtips */}
    <Wing cx={72} cy={122} rx={14} ry={30} rot={18} fill="#f4f2ea" feathers={2} featherColor="#b9c1d1" />
    <Poly pts={[[58, 144], [78, 148], [70, 160], [82, 160], [60, 186], [65, 168], [54, 168]]} fill="#2f2c3a" sw={3.4} />
    <Line pts={[[66, 152], [72, 152], [64, 172]]} sw={2.2} color="#fff04d" smoothIt={false} jitter={0} />
    {/* buttery yellow head */}
    <Blob cx={110} cy={68} rx={32} ry={28} fill="#ffe38a" sketch />
    <Scribble x={86} y={62} w={14} h={8} n={4} color="#d9b24a" opacity={0.55} rot={60} />
    {/* the long dagger beak, with a mackerel tail sticking out */}
    <Tiddler x={176} y={92} s={0.9} rot={30} />
    <Poly pts={[[132, 62], [184, 86], [132, 80]]} fill="#b9c7d6" sw={4} />
    <Line pts={[[134, 72], [176, 84]]} sw={2.2} jitter={0} />
    {/* black face mask and pale-blue eye */}
    <Line pts={[[112, 72], [124, 70], [134, 70]]} sw={4} jitter={0.3} />
    <Eye x={116} y={60} r={11} kind="wide" pale look={[0.6, 0.1]} />
    <circle cx={116} cy={60} r={13} fill="none" stroke="#6cb8f0" strokeWidth={2.4} />
    <Line pts={[[102, 44], [112, 42], [124, 46]]} sw={3} />
    <Blush x={94} y={80} />
    {/* crackling with static */}
    <Bolt x={150} y={34} s={0.75} rot={20} />
    <Ticks x={112} y={64} r={36} n={4} from={-170} to={-60} len={8} />
    {!bare && (
      <>
        <Bolt x={30} y={60} s={0.8} rot={-14} />
        <Sparkle x={170} y={150} s={0.5} />
      </>
    )}
  </>
);

// ───────────────────────────── 009 CORMORANT · spook · "Count Dripula"

const cormorant: Recipe = ({ bare }) => (
  <>
    {!bare && <Ground x={100} y={188} w={80} />}
    {/* wings hung out to dry, like a big dripping cape */}
    {[-1, 1].map((s) => {
      const X = (x: number) => 100 + s * (x - 100);
      const pts: [number, number][] = [[96, 98], [70, 72], [34, 54], [12, 66], [14, 100], [26, 96], [30, 120], [44, 112], [52, 134], [64, 122], [78, 134]];
      return (
        <g key={s}>
          <Shape pts={pts.map(([x, y]) => [X(x), y] as [number, number])} fill="#33384a" tension={0.5} />
          {[[32, 72, 26, 96], [50, 76, 44, 110], [68, 86, 62, 120]].map(([a, b, c, d], i) => (
            <Line key={i} pts={[[X(a), b], [X(c), d]]} sw={2.2} color="#b39cf2" jitter={0.3} />
          ))}
        </g>
      );
    })}
    {/* drips (one of them is a tiny ghost) */}
    <Drop x={16} y={116} s={0.55} fill="#c9b3f0" />
    <Drop x={186} y={132} s={0.5} fill="#c9b3f0" />
    <Drop x={54} y={152} s={0.45} fill="#c9b3f0" />
    <Wisp x={150} y={152} s={0.5} rot={8} />
    {/* webbed feet */}
    <Line pts={[[90, 164], [88, 180]]} sw={4.4} />
    <Line pts={[[110, 164], [112, 180]]} sw={4.4} />
    <Poly pts={[[76, 186], [88, 178], [98, 186]]} fill="#2f2c3a" sw={3.2} />
    <Poly pts={[[102, 186], [112, 178], [124, 186]]} fill="#2f2c3a" sw={3.2} />
    {/* body */}
    <Blob cx={100} cy={132} rx={30} ry={40} fill="#3d4254" sketch />
    <Scribble x={88} y={130} w={22} h={9} color="#9d9ab4" opacity={0.6} />
    {/* the vampire collar */}
    <Poly pts={[[78, 100], [52, 22], [72, 38], [80, 18], [92, 40], [100, 30], [108, 40], [120, 18], [128, 38], [148, 22], [122, 100]]} fill="#7e63c9" sw={3.6} />
    <Poly pts={[[84, 94], [64, 36], [76, 46], [82, 30], [100, 46], [118, 30], [124, 46], [136, 36], [116, 94]]} fill="#c9b3f0" sw={0} />
    {/* neck and head */}
    <Ink d="M88,108 Q84,86 92,70 L112,70 Q118,88 112,108Z" fill="#3d4254" />
    <Blob cx={102} cy={56} rx={24} ry={20} fill="#3d4254" sketch />
    <Blob cx={112} cy={70} rx={10} ry={6} fill="#ffcf5a" />
    {/* hooked beak */}
    <Shape pts={[[118, 58], [152, 60], [160, 66], [154, 70], [150, 66], [118, 68]]} fill="#58566a" tension={0.5} />
    <Eye x={98} y={52} r={9.5} kind="shifty" look={[0.6, 0.2]} lid="#3d4254" />
    <Eye x={116} y={50} r={7} kind="shifty" look={[0.6, 0.2]} lid="#3d4254" />
    <Line pts={[[88, 38], [100, 42]]} sw={3} color="#b39cf2" />
    <Line pts={[[110, 40], [122, 36]]} sw={3} color="#b39cf2" />
    <Blush x={88} y={64} r={5} />
    {!bare && (
      <>
        <Wisp x={30} y={28} s={0.7} rot={-10} />
        <Sparkle x={176} y={30} s={0.45} fill="#e3d6ff" />
      </>
    )}
  </>
);

// ───────────────────────────── 010 COMMON DOLPHIN · splash · "Wave Show-Off"

const dolphin: Recipe = ({ bare }) => (
  <>
    {!bare && (
      <>
        <Ink d="M0,172 Q20,162 40,172 T80,172 T120,172 T160,172 T200,172 L200,200 L0,200Z" fill="#8fd3ff" sw={3.6} />
        <Drop x={36} y={150} s={0.6} rot={-30} />
        <Drop x={64} y={140} s={0.5} rot={20} />
      </>
    )}
    {/* tail flukes */}
    <Shape pts={[[44, 150], [22, 152], [14, 168], [34, 164], [46, 182], [54, 162]]} fill="#7d8aa6" tension={0.6} />
    {/* leaping arc */}
    <Ink d="M42,156 C50,104 96,58 146,54 C164,52 176,58 188,68 L190,74 C178,78 166,80 152,84 C118,90 82,118 60,164 Z" fill="#8f9bb6" sketch />
    <Patch d="M60,160 C84,116 118,92 152,86 C164,84 176,80 188,76 L184,72 C168,76 150,80 136,80 C104,84 76,112 58,150Z" fill="#fff8ec" />
    {/* the common dolphin's yellow hourglass */}
    <Patch d="M66,128 C78,108 98,94 120,90 C112,96 106,102 102,108 C92,112 80,118 66,128Z" fill="#ffd66b" />
    <Line pts={[[70, 130], [94, 110], [124, 96]]} sw={1.8} jitter={0.3} opacity={0.5} />
    {/* dorsal fin and flipper */}
    <Shape pts={[[92, 74], [98, 42], [120, 64]]} fill="#7d8aa6" tension={0.5} />
    <Shape pts={[[124, 90], [112, 116], [124, 112], [138, 92]]} fill="#7d8aa6" tension={0.6} />
    {/* blowhole fountain */}
    <Line pts={[[136, 56], [132, 36], [126, 22]]} sw={3} />
    <Line pts={[[136, 56], [142, 34], [150, 22]]} sw={3} />
    <Drop x={124} y={18} s={0.55} rot={-20} />
    <Drop x={152} y={16} s={0.55} rot={20} />
    <Drop x={138} y={10} s={0.5} />
    {/* face: huge grin all along the beak */}
    <Eye x={160} y={64} r={9.5} kind="googly" look={[0.5, -0.2]} />
    <Line pts={[[150, 52], [160, 48], [170, 52]]} sw={2.8} />
    <Line pts={[[188, 74], [176, 80], [160, 78]]} sw={3} jitter={0.4} />
    <Blush x={160} y={82} r={5} />
    <Ticks x={160} y={64} r={22} n={3} from={-80} to={0} />
  </>
);

// ───────────────────────────── 011 MACKEREL · frost · "Mack Frost"

const mackerel: Recipe = ({ bare }) => (
  <>
    {!bare && <Ground x={100} y={186} w={110} />}
    {/* forked tail made of ice */}
    <Poly pts={[[44, 112], [12, 80], [22, 112], [10, 146]]} fill="#bfeaf5" sw={4} />
    <Line pts={[[20, 96], [32, 110]]} sw={1.8} jitter={0} opacity={0.6} />
    {/* icicle fins */}
    <Poly pts={[[80, 76], [86, 48], [96, 72], [104, 44], [112, 74], [120, 56], [124, 78]]} fill="#d3f1ff" sw={3.4} />
    <Poly pts={[[88, 146], [94, 170], [104, 148], [112, 166], [118, 146]]} fill="#d3f1ff" sw={3.2} />
    {/* tubby body: silver belly, tiger-stripe back */}
    <Ink d={blob(104, 112, 68, 34, { wob: 0.03 })} fill="#e6edf3" sketch />
    <Patch d="M42,108 Q60,76 104,72 Q150,72 168,98 Q150,100 132,104 Q90,112 42,108Z" fill="#5fae9e" />
    {[[56, 98], [74, 88], [94, 82], [114, 82], [134, 88]].map(([x, y], i) => (
      <Line key={i} pts={[[x, y + 10], [x + 4, y + 2], [x - 2, y - 4], [x + 3, y - 10]]} sw={3} />
    ))}
    <Scribble x={70} y={128} w={36} h={8} n={7} color="#9fb4c8" opacity={0.6} />
    {/* frosty side fin */}
    <Line pts={[[124, 92], [118, 110], [124, 128]]} sw={2.6} jitter={0.3} />
    {/* face */}
    <Eye x={146} y={100} r={13} kind="wide" look={[0.3, 0.1]} />
    <Line pts={[[134, 84], [146, 80], [158, 86]]} sw={3} />
    <Mouth x={166} y={124} w={14} kind="wobble" />
    <Blush x={136} y={124} r={5} />
    {/* chattering teeth, icicles on the chin, frosty breath */}
    <Icicle x={160} y={132} len={12} w={5} />
    <Icicle x={170} y={131} len={9} w={4} />
    <Line pts={[[176, 112], [184, 108], [190, 112]]} sw={2} jitter={0.3} opacity={0.6} />
    <Line pts={[[178, 120], [188, 120]]} sw={2} jitter={0.3} opacity={0.6} />
    <Ticks x={104} y={112} r={70} n={4} from={-130} to={-50} len={8} />
    {!bare && (
      <>
        <Snowflake x={30} y={40} s={1} />
        <Snowflake x={172} y={34} s={0.75} />
        <Sparkle x={160} y={168} s={0.5} fill="#d3f1ff" />
      </>
    )}
  </>
);

// ───────────────────────────── 012 PILCHARD · blaze · "Stargazy Guy"

const pilchard: Recipe = ({ bare }) => (
  <>
    {!bare && <Ground x={100} y={188} w={130} />}
    {/* the pie dish */}
    <Ink d="M30,150 L170,150 L158,182 L42,182Z" fill="#9fd0ff" sw={4.2} />
    <Line pts={[[44, 168], [156, 168]]} sw={2} color="#fffaf0" jitter={0.4} opacity={0.8} />
    {/* the star: a big pilchard poking out of the middle */}
    <Ink d="M74,150 Q70,90 84,60 Q94,38 100,34 Q108,38 118,60 Q132,90 126,150Z" fill="#c7d5e3" sketch />
    <Patch d="M80,140 Q78,96 90,66 Q96,52 100,46 Q96,70 94,100 Q92,124 94,146Z" fill="#6fa3c9" />
    <Shape pts={[[78, 112], [56, 100], [62, 120]]} fill="#9fb7cf" sw={3.2} />
    <Shape pts={[[122, 112], [144, 100], [138, 120]]} fill="#9fb7cf" sw={3.2} />
    <Eye x={92} y={62} r={9.5} kind="wide" look={[0.1, -0.8]} />
    <Eye x={110} y={62} r={9.5} kind="wide" look={[-0.1, -0.8]} />
    <Mouth x={101} y={84} w={12} kind="o" />
    <Blush x={86} y={80} r={4.5} />
    <Blush x={116} y={80} r={4.5} />
    {/* golden crust with crimped edge and steam vents */}
    <Ink d="M28,152 Q30,128 70,124 Q78,138 100,140 Q122,138 130,124 Q170,128 172,152 Q100,162 28,152Z" fill="#f5c26b" sketch />
    {[38, 50, 62, 74, 86, 98, 110, 122, 134, 146, 158].map((x) => (
      <Line key={x} pts={[[x, 154], [x + 3, 150]]} sw={2.2} jitter={0} />
    ))}
    <Line pts={[[40, 140], [48, 136]]} sw={2.4} jitter={0} />
    <Line pts={[[152, 136], [160, 140]]} sw={2.4} jitter={0} />
    <Scribble x={44} y={142} w={20} h={6} color="#c98a3a" opacity={0.55} />
    {/* two shy little mates, also gazing */}
    <g transform="rotate(-28 56 140)">
      <Ink d="M47,142 Q45,112 56,96 Q67,112 65,142Z" fill="#b9c9d9" />
      <circle cx={56} cy={110} r={5} fill="#fff" stroke="#1d1a2b" strokeWidth={1.8} />
      <circle cx={56} cy={108.4} r={2.3} fill="#1d1a2b" />
    </g>
    <g transform="rotate(26 146 140)">
      <Ink d="M137,142 Q135,112 146,96 Q157,112 155,142Z" fill="#b9c9d9" />
      <circle cx={146} cy={110} r={5} fill="#fff" stroke="#1d1a2b" strokeWidth={1.8} />
      <circle cx={146} cy={108.4} r={2.3} fill="#1d1a2b" />
    </g>
    {/* piping hot */}
    <Flame x={36} y={126} s={0.6} rot={-14} />
    <Flame x={166} y={126} s={0.6} rot={14} />
    <Line pts={[[54, 118], [50, 108], [56, 98]]} sw={2} opacity={0.5} />
    <Line pts={[[148, 118], [152, 108], [146, 98]]} sw={2} opacity={0.5} />
    {/* what it's gazing at */}
    {!bare && (
      <>
        <Sparkle x={100} y={14} s={0.8} />
        <Sparkle x={150} y={30} s={0.45} />
        <Sparkle x={50} y={36} s={0.5} />
      </>
    )}
  </>
);

// ───────────────────────────── 013 CUTTLEFISH · zap · "Cuddlefish"

const cuttlefish: Recipe = ({ bare }) => (
  <>
    {!bare && <Ground x={100} y={190} w={90} />}
    {/* frilly fin skirt */}
    <Ink d="M100,26 Q122,26 134,38 Q146,40 146,54 Q156,62 150,74 Q158,84 150,96 Q156,108 144,118 L56,118 Q44,108 50,96 Q42,84 50,74 Q44,62 54,54 Q54,40 66,38 Q78,26 100,26Z" fill="#e3d6ff" sw={3.4} />
    {/* arms: eight short ones, and two flung wide for a hug */}
    {[78, 88, 96, 104, 112, 122].map((x, i) => (
      <Ink key={x} d={`M${x - 6},140 Q${x - 4 + (i % 2 ? 4 : -4)},${166 + (i % 3) * 3} ${x},${180 - (i % 2) * 4} Q${x + 6},${166} ${x + 6},140Z`} fill="#e9c6a2" sw={3.4} />
    ))}
    <Ink d="M70,138 Q46,140 28,122 Q20,112 30,108 Q36,118 50,126 Q62,130 72,128Z" fill="#e9c6a2" sw={3.6} />
    <Ink d="M130,138 Q154,140 172,122 Q180,112 170,108 Q164,118 150,126 Q138,130 128,128Z" fill="#e9c6a2" sw={3.6} />
    <Bolt x={24} y={100} s={0.55} rot={-20} />
    <Bolt x={176} y={100} s={0.55} rot={20} />
    {/* mantle, flashing zig-zag stripes */}
    <Blob cx={100} cy={84} rx={46} ry={54} fill="#f0d3b2" sketch />
    <Line pts={[[62, 52], [74, 44], [84, 54], [96, 42], [108, 54], [120, 42], [130, 52], [140, 46]]} sw={5} smoothIt={false} color="#ffd93b" jitter={0} />
    <Line pts={[[62, 52], [74, 44], [84, 54], [96, 42], [108, 54], [120, 42], [130, 52], [140, 46]]} sw={1.8} smoothIt={false} jitter={0} />
    <Line pts={[[58, 74], [70, 66], [80, 76], [92, 64]]} sw={4} smoothIt={false} color="#b08ad6" jitter={0} opacity={0.8} />
    <Line pts={[[110, 64], [122, 76], [132, 66], [144, 74]]} sw={4} smoothIt={false} color="#b08ad6" jitter={0} opacity={0.8} />
    {/* face: those famous W-shaped pupils */}
    <CuttleEye x={78} y={104} r={15} />
    <CuttleEye x={122} y={104} r={15} />
    <Mouth x={100} y={124} w={14} kind="grin" />
    <Blush x={62} y={124} r={5} />
    <Blush x={138} y={124} r={5} />
    <Ticks x={100} y={84} r={60} n={5} from={-160} to={-20} len={8} />
    {!bare && <Sparkle x={176} y={160} s={0.5} />}
  </>
);

// ───────────────────────────── 014 LOBSTER · rock · "Clawnwall"

const lobster: Recipe = ({ bare }) => (
  <>
    {!bare && <Ground x={100} y={188} w={170} />}
    {/* antennae */}
    <Line pts={[[90, 62], [70, 30], [40, 14], [16, 20]]} sw={2.6} />
    <Line pts={[[110, 62], [130, 30], [160, 14], [184, 20]]} sw={2.6} />
    {/* little legs */}
    {[-1, 1].map((s) => [0, 1, 2].map((i) => (
      <Line key={`${s}${i}`} pts={[[100 + s * 22, 118 + i * 8], [100 + s * 38, 124 + i * 10], [100 + s * 42, 142 + i * 8]]} sw={3} />
    )))}
    {/* curled tail with fan */}
    <Shape pts={[[78, 150], [70, 172], [100, 186], [130, 172], [122, 150]]} fill="#3f78bf" />
    <Line pts={[[80, 162], [120, 162]]} sw={2} jitter={0.3} opacity={0.6} />
    <Line pts={[[86, 174], [114, 174]]} sw={2} jitter={0.3} opacity={0.6} />
    {/* arms down to the boulders */}
    <Ink d="M78,100 Q54,104 46,130 L58,134 Q64,114 82,112Z" fill="#3f78bf" sw={3.8} />
    <Ink d="M122,100 Q146,104 154,130 L142,134 Q136,114 118,112Z" fill="#3f78bf" sw={3.8} />
    {/* body */}
    <Ink d={blob(100, 108, 30, 44, { wob: 0.04 })} fill="#4f8ad1" sketch />
    <Patch d="M86,110 Q100,104 114,110 L112,140 Q100,146 88,140Z" fill="#7fb0e8" />
    <Line pts={[[84, 128], [116, 128]]} sw={2} jitter={0.3} opacity={0.6} />
    {/* the granite claws: far too heavy */}
    {[-1, 1].map((s) => {
      const cx = 100 + s * 58;
      return (
        <g key={s}>
          <Shape pts={([[-30, 178], [-38, 152], [-30, 126], [-26, 104], [-12, 86], [-6, 92], [-16, 108], [-2, 134], [8, 110], [14, 90], [24, 94], [30, 116], [36, 146], [26, 178]] as [number, number][]).map(([x, y]) => [cx + s * x, y] as [number, number])} fill="#cfc6b8" sketch tension={0.7} />
          {[[-14, 150], [6, 166], [14, 148], [-6, 170]].map(([dx, y], i) => (
            <circle key={i} cx={cx + s * dx} cy={y} r={2.2} fill="#8c8273" opacity={0.7} />
          ))}
          <Scribble x={cx - 18} y={164} w={22} h={6} color="#8c8273" opacity={0.5} />
        </g>
      );
    })}
    {/* head and stalky eyes */}
    <Line pts={[[92, 66], [86, 48]]} sw={4} />
    <Line pts={[[108, 66], [114, 48]]} sw={4} />
    <Eye x={84} y={44} r={10} kind="googly" look={[0.2, 0.4]} brow={-3} />
    <Eye x={116} y={44} r={10} kind="googly" look={[-0.2, 0.4]} brow={3} />
    <Mouth x={100} y={92} w={18} kind="wobble" />
    <Blush x={82} y={88} r={5} />
    <Blush x={118} y={88} r={5} />
    {/* the strain */}
    <Drop x={66} y={70} s={0.45} rot={-20} fill="#e9f7ff" />
    <Drop x={136} y={66} s={0.4} rot={20} fill="#e9f7ff" />
    <Ticks x={58} y={130} r={34} n={3} from={-160} to={-110} />
    <Ticks x={142} y={130} r={34} n={3} from={-70} to={-20} />
    {!bare && <Pebble x={22} y={182} r={6} />}
  </>
);

// ───────────────────────────── 015 ROCKPOOL ANEMONE · sprout · "Sea Salad"

const anemone: Recipe = ({ bare }) => (
  <>
    {!bare && <Ground x={100} y={190} w={140} />}
    {/* its rock */}
    <Ink d={blob(100, 172, 66, 16, { n: 7, wob: 0.1, seed: 15 })} fill="#cfc6b8" sketch />
    {/* the salady crown: frilly green tentacles */}
    {[-70, -48, -26, -6, 14, 34, 56].map((a, i) => (
      <Leaf key={a} x={100 + Math.sin((a * Math.PI) / 180) * 14} y={104} s={2.1 - Math.abs(a) / 110} rot={-90 + a} fill={i % 2 ? '#8fdc7a' : '#b6ec8a'} />
    ))}
    {[-60, -20, 22, 62].map((a) => (
      <Line key={a} pts={[[100, 104], [100 + Math.sin((a * Math.PI) / 180) * 30, 104 - Math.cos((a * Math.PI) / 180) * 30], [100 + Math.sin(((a + 18) * Math.PI) / 180) * 44, 104 - Math.cos(((a + 18) * Math.PI) / 180) * 42]]} sw={3} />
    ))}
    {/* squidgy jelly-sweet body */}
    <Ink d="M58,168 Q50,130 64,110 Q100,96 136,110 Q150,130 142,168 Q100,176 58,168Z" fill="#ef6a6f" sketch />
    <Patch d="M70,120 Q80,112 92,112 Q78,124 76,150 Q70,140 70,120Z" fill="#ffffff" opacity={0.35} />
    {/* ring of blue beads */}
    {[66, 80, 94, 108, 122, 136].map((x, i) => (
      <Blob key={x} cx={x} cy={110 - (i === 0 || i === 5 ? -2 : 2)} rx={5} ry={4.4} fill="#7cc4ff" sw={2.4} />
    ))}
    {/* a little daisy growing out of the top */}
    <Line pts={[[100, 102], [102, 74], [100, 58]]} sw={3} />
    <Leaf x={102} y={80} s={0.7} rot={-20} />
    <g transform="translate(100 52)">
      {[0, 60, 120, 180, 240, 300].map((r) => (
        <g key={r} transform={`rotate(${r})`}>
          <Blob cx={0} cy={-7} rx={4} ry={6} fill="#fffaf0" sw={2} />
        </g>
      ))}
      <circle r={4} fill="#ffd34d" stroke="#1d1a2b" strokeWidth={2} />
    </g>
    <Eye x={86} y={136} r={9.5} kind="shifty" look={[-0.5, 0.1]} lid="#ef6a6f" />
    <Eye x={114} y={136} r={9.5} kind="shifty" look={[-0.5, 0.1]} lid="#ef6a6f" />
    <Mouth x={101} y={154} w={14} kind="smirk" />
    <Blush x={72} y={152} r={5} />
    <Blush x={130} y={152} r={5} />
    {!bare && (
      <>
        <Pebble x={170} y={178} r={6} />
        <Drop x={30} y={60} s={0.6} />
        <Sparkle x={168} y={60} s={0.45} fill="#cdf2b8" />
      </>
    )}
  </>
);

// ───────────────────────────── 016 COMPASS JELLYFISH · splash · "North-ish"

const compassjelly: Recipe = ({ bare }) => (
  <>
    {/* frilly mouth-arms and long stingy strings */}
    {[54, 70, 130, 146].map((x, i) => (
      <Line key={x} pts={[[x, 110], [x + (i % 2 ? 6 : -6), 140], [x, 166], [x + (i % 2 ? -4 : 4), 192]]} sw={2.4} />
    ))}
    <Ink d="M84,108 Q78,130 88,146 Q80,160 90,178 Q98,164 100,150 Q102,164 110,178 Q120,160 112,146 Q122,130 116,108Z" fill="#ffd9b8" sw={3.4} />
    <Line pts={[[94, 116], [92, 140], [96, 160]]} sw={1.6} jitter={0.4} opacity={0.6} />
    <Line pts={[[106, 116], [108, 140], [104, 160]]} sw={1.6} jitter={0.4} opacity={0.6} />
    {/* the bell, with a scalloped rim */}
    <Ink d="M28,108 Q28,40 100,38 Q172,40 172,108 Q163,118 154,108 Q145,118 136,108 Q127,118 118,108 Q109,118 100,108 Q91,118 82,108 Q73,118 64,108 Q55,118 46,108 Q37,118 28,108Z" fill="#fff3df" sketch />
    {/* the brown compass Vs */}
    {[-75, -45, -15, 15, 45, 75].map((a) => {
      const r = (a * Math.PI) / 180;
      const tx = 100 + Math.sin(r) * 68;
      const ty = 106 - Math.cos(r) * 64;
      const px = 100 + Math.sin(r) * 46;
      const py = 106 - Math.cos(r) * 42;
      const nx = Math.cos(r) * 8;
      const ny = Math.sin(r) * 8;
      return <Poly key={a} pts={[[px, py], [tx - nx, ty - ny], [tx + nx, ty + ny]]} fill="#c07a4a" sw={2.4} />;
    })}
    {/* a compass needle on top, pointing confidently the wrong way */}
    <g transform="rotate(-62 100 40)">
      <Poly pts={[[100, 2], [106, 40], [94, 40]]} fill="#ff5a5a" sw={3} />
      <Poly pts={[[94, 40], [106, 40], [100, 76]]} fill="#fffaf0" sw={3} />
      <text x={100} y={-6} fontSize={14} fontFamily="Permanent Marker, cursive" textAnchor="middle" fill="#1d1a2b">N</text>
    </g>
    <circle cx={100} cy={40} r={4} fill="#ffd34d" stroke="#1d1a2b" strokeWidth={2.4} />
    {/* dizzy, lost face */}
    <Eye x={86} y={80} r={11} kind="googly" look={[-0.7, -0.5]} />
    <Eye x={114} y={80} r={11} kind="googly" look={[0.7, 0.5]} />
    <Mouth x={100} y={98} w={14} kind="wobble" />
    <Blush x={66} y={98} r={5} />
    <Blush x={134} y={98} r={5} />
    {!bare && (
      <>
        <Drop x={30} y={40} s={0.8} rot={-10} />
        <Drop x={176} y={150} s={0.6} rot={14} />
        <Swirl x={156} y={36} s={0.5} rot={20} />
      </>
    )}
  </>
);

// ───────────────────────────── 017 SLOW WORM · blaze · "Mr Dreckly"

const slowworm: Recipe = ({ bare }) => {
  const body: [number, number][] = [[24, 172], [46, 160], [72, 170], [100, 160], [122, 142], [130, 118], [146, 102]];
  return (
    <>
      {!bare && <Ground x={100} y={190} w={160} />}
      {/* the toasty sunbathing stone */}
      <Ink d={blob(98, 176, 82, 14, { n: 8, wob: 0.08, seed: 17 })} fill="#e6c9a0" sketch />
      <Scribble x={40} y={178} w={30} h={5} color="#c98a4a" opacity={0.5} rot={0} />
      <Line pts={[[54, 150], [50, 142], [56, 134], [52, 126]]} sw={2} color="#ff8c5a" jitter={0.3} />
      <Line pts={[[84, 146], [80, 138], [86, 130]]} sw={2} color="#ff8c5a" jitter={0.3} />
      {/* long, glossy, copper body */}
      <Line pts={body} sw={30} jitter={0} />
      <Line pts={body} sw={22} color="#d99a5b" jitter={0} />
      <Line pts={body.map(([x, y]) => [x + 1, y + 5] as [number, number])} sw={6} color="#a8683a" jitter={0} />
      <Line pts={body.slice(0, 5).map(([x, y]) => [x, y - 5] as [number, number])} sw={2.4} color="#ffe0b8" jitter={0} />
      {/* a tiny flame on the tail tip */}
      <Flame x={16} y={170} s={0.55} rot={-70} />
      {/* head, propped up */}
      <Blob cx={152} cy={92} rx={26} ry={19} fill="#d99a5b" sketch />
      <Patch d="M134,96 Q152,108 174,98 Q168,104 152,106 Q138,104 134,96Z" fill="#a8683a" />
      <Eye x={146} y={86} r={8.5} kind="sleepy" look={[0.3, 0.3]} lid="#d99a5b" />
      <Eye x={164} y={84} r={7} kind="sleepy" look={[0.3, 0.3]} lid="#d99a5b" />
      <Mouth x={166} y={100} w={12} kind="smirk" />
      <Blush x={140} y={100} r={4.5} />
      {/* zzz */}
      <text x={172} y={62} fontSize={15} fontFamily="Permanent Marker, cursive" fill="#1d1a2b" transform="rotate(-10 172 62)">z</text>
      <text x={182} y={46} fontSize={11} fontFamily="Permanent Marker, cursive" fill="#1d1a2b" transform="rotate(-10 182 46)">z</text>
      {!bare && (
        <>
          <Flame x={40} y={66} s={0.75} rot={-10} />
          <Sparkle x={100} y={48} s={0.5} fill="#ffd66b" />
        </>
      )}
    </>
  );
};

// ───────────────────────────── 018 BADGER · rock · "Sett in Stone"

const badger: Recipe = ({ bare }) => {
  const BG = { back: '#a4a3b2', dark: '#2f2c3a', face: '#f6f3ec', claw: '#f2e6c8' };
  // a short black leg ending in a big digging paw with pale claws
  const leg = (x: number, front: boolean) => (
    <g key={x}>
      <Stub x={x} y={146} w={22} h={22} fill={BG.dark} foot={BG.dark} />
      {[-5, 0, 5].map((dx) => {
        const tx = x + 10 + (front ? 4 : 1);
        const pts: [number, number][] = [[tx - 2, 172 + dx * 0.6], [tx + 5, 173 + dx * 0.8], [tx + 8, 177 + dx * 0.9]];
        return (
          <g key={dx}>
            <Line pts={pts} sw={5.2} jitter={0} />
            <Line pts={pts} sw={2.4} color={BG.claw} jitter={0} />
          </g>
        );
      })}
    </g>
  );
  return (
    <>
      {!bare && <Ground x={100} y={186} w={170} />}
      <g transform="translate(0 -4)">
      {/* stubby grey tail */}
      <Shape pts={[[34, 126], [14, 118], [10, 128], [20, 136], [36, 138]]} fill={BG.back} />
      {/* far legs */}
      {leg(60, false)}
      {leg(150, true)}
      {/* low, broad, stocky body: grey back, black underside */}
      <Ink d={blob(90, 138, 64, 30, { wob: 0.04, seed: 180 })} fill={BG.back} sketch />
      <Ink d="M38,150 Q90,176 146,150 Q134,166 90,168 Q48,166 38,150Z" fill={BG.dark} sw={3} offset={false} />
      {[[50, 122], [62, 116], [76, 112], [90, 111], [104, 113], [70, 126], [86, 122]].map(([x, y], i) => (
        <Line key={i} pts={[[x, y], [x - 5, y + 5]]} sw={2} color="#6f6e80" jitter={0.3} />
      ))}
      {/* near legs */}
      {leg(40, false)}
      {leg(124, true)}
      {/* a pick and a lump of shiny tin ore */}
      <g transform="rotate(-30 22 160)">
        <Line pts={[[22, 186], [22, 140]]} sw={9.5} jitter={0} />
        <Line pts={[[22, 186], [22, 140]]} sw={5} color="#c98a4a" jitter={0} />
        <Ink d="M6,144 Q22,130 38,144 Q22,138 6,144Z" fill="#d6dae4" sw={3} offset={false} />
      </g>
      <Ink d={blob(26, 176, 16, 12, { n: 6, wob: 0.14, seed: 18 })} fill="#cfc6b8" sketch />
      <Poly pts={[[18, 172], [26, 166], [32, 175], [24, 180]]} fill="#e3e8f2" sw={2.2} />
      <Sparkle x={38} y={162} s={0.4} fill="#fff" />
      {/* little ears */}
      <Blob cx={118} cy={70} rx={9} ry={8} fill={BG.dark} sw={3.4} />
      <Blob cx={170} cy={70} rx={9} ry={8} fill={BG.dark} sw={3.4} />
      <Blob cx={118} cy={68} rx={5} ry={4} fill={BG.face} sw={2} />
      <Blob cx={170} cy={68} rx={5} ry={4} fill={BG.face} sw={2} />
      {/* the white wedge of a head, tapering to a long snout */}
      <Shape pts={[[112, 84], [124, 64], [144, 58], [164, 64], [176, 84], [170, 108], [158, 128], [148, 146], [140, 148], [130, 128], [118, 108]]} fill={BG.face} sketch tension={0.9} />
      {/* the two bold black stripes, nose to ears, over the eyes */}
      <Shape pts={[[119, 80], [130, 64], [136, 63], [136, 92], [141, 124], [137, 126], [126, 104]]} fill={BG.dark} sw={2.6} tension={0.8} />
      <Shape pts={[[169, 80], [158, 64], [152, 63], [152, 92], [147, 124], [151, 126], [162, 104]]} fill={BG.dark} sw={2.6} tension={0.8} />
      {/* tin miner's helmet with a candle */}
      <Ink d="M112,70 Q114,38 144,36 Q174,38 176,70 Q144,64 112,70Z" fill="#e9c46a" sw={4} />
      <Line pts={[[110, 70], [178, 70]]} sw={4.5} />
      <Line pts={[[144, 38], [144, 64]]} sw={1.8} opacity={0.5} />
      <Poly pts={[[139, 40], [149, 40], [149, 22], [139, 22]]} fill="#fffaf0" sw={2.6} />
      <Line pts={[[144, 22], [144, 18]]} sw={1.8} jitter={0} />
      <Flame x={144} y={17} s={0.36} />
      {/* face */}
      <Eye x={131} y={90} r={8.5} kind="googly" look={[0.15, 0.1]} />
      <Eye x={157} y={90} r={8.5} kind="googly" look={[0.15, 0.1]} />
      <Blush x={122} y={110} r={5} />
      <Blush x={166} y={110} r={5} />
      <Blob cx={144} cy={140} rx={8} ry={6} fill={BG.dark} sw={2.8} />
      <circle cx={141} cy={138} r={1.6} fill="#fff" />
      <Mouth x={144} y={152} w={11} kind="cat" />
      </g>
      {!bare && (
        <>
          <Sparkle x={60} y={50} s={0.45} fill="#e6dccb" />
          <Pebble x={186} y={182} r={6} />
        </>
      )}
    </>
  );
};

// ───────────────────────────── 019 MOOR PONY · gust · "Bad Hair Neigh"

const pony: Recipe = ({ bare }) => (
  <>
    {!bare && <Ground x={100} y={188} w={130} />}
    {/* windswept tail */}
    <Shape pts={[[48, 108], [26, 96], [8, 102], [18, 112], [6, 124], [26, 124], [16, 138], [44, 126]]} fill="#5e3f2c" />
    {/* legs */}
    <Stub x={60} y={136} w={14} h={36} fill="#8a5a3a" foot="#3b3848" />
    <Stub x={80} y={140} w={14} h={34} fill="#7a4e33" foot="#3b3848" />
    <Stub x={116} y={140} w={14} h={34} fill="#7a4e33" foot="#3b3848" />
    <Stub x={134} y={136} w={14} h={36} fill="#8a5a3a" foot="#3b3848" />
    {/* stocky barrel body */}
    <Blob cx={96} cy={120} rx={54} ry={32} fill="#a8714a" sketch />
    <Patch d="M60,136 Q96,150 136,136 Q120,146 96,148 Q72,146 60,136Z" fill="#e8c9a0" />
    <Scribble x={68} y={110} w={26} h={8} color="#6b4530" opacity={0.5} />
    {/* neck and head */}
    <Ink d="M124,112 Q130,80 146,62 L170,70 Q156,92 150,118Z" fill="#a8714a" />
    <Ink d={blob(162, 74, 24, 18, { rot: 30, seed: 19 })} fill="#a8714a" sketch />
    {/* the pale "mealy" muzzle */}
    <Ink d={blob(176, 90, 14, 12, { rot: 30, seed: 191 })} fill="#f2dcb4" />
    <circle cx={182} cy={92} r={2} fill="#1d1a2b" />
    <Mouth x={172} y={100} w={10} kind="flat" />
    <Poly pts={[[152, 56], [150, 40], [162, 52]]} fill="#8a5a3a" sw={3.2} />
    <Eye x={160} y={72} r={9} kind="googly" look={[0.4, 0.2]} brow={-4} />
    <Blush x={168} y={84} r={4} />
    {/* THE mane: blown sideways off the moor */}
    <Shape pts={[[152, 52], [128, 36], [96, 34], [70, 44], [90, 50], [62, 58], [96, 62], [78, 72], [116, 72], [132, 92], [142, 72], [160, 68]]} fill="#5e3f2c" tension={0.6} />
    <Line pts={[[80, 46], [110, 42], [136, 50]]} sw={2.2} color="#9bd9c4" jitter={0.3} />
    <Line pts={[[84, 62], [114, 60], [136, 66]]} sw={2.2} color="#9bd9c4" jitter={0.3} />
    {/* the forelock, flapping over one eye */}
    <Shape pts={[[150, 54], [158, 66], [168, 72], [160, 58]]} fill="#5e3f2c" sw={3} />
    {/* the gale */}
    <Swirl x={30} y={40} s={0.8} rot={180} />
    <Line pts={[[196, 32], [170, 30], [146, 22]]} sw={2.6} />
    <Line pts={[[198, 50], [184, 48]]} sw={2.4} />
    {!bare && (
      <>
        <Leaf x={22} y={70} s={0.8} rot={-160} fill="#9bd9c4" />
        <Leaf x={190} y={130} s={0.7} rot={190} />
      </>
    )}
  </>
);

// ───────────────────────────── 020 CLIFF RABBIT · sprout · "Jam First"

const rabbit: Recipe = ({ bare }) => (
  <>
    {!bare && (
      <>
        <Ground x={100} y={190} w={100} />
        <Thrift x={34} y={182} s={1} />
      </>
    )}
    {/* ears: one up, one flopped, both sprouting */}
    <Ink d="M82,60 Q66,20 76,6 Q92,8 94,52Z" fill="#c9a07a" />
    <Ink d="M80,52 Q72,24 78,14 Q86,18 88,50Z" fill="#ffc2c9" sw={0} offset={false} />
    <Ink d="M112,54 Q132,30 160,32 Q164,42 120,64Z" fill="#c9a07a" />
    <Ink d="M118,54 Q136,38 154,38 Q150,44 122,60Z" fill="#ffc2c9" sw={0} offset={false} />
    <Leaf x={78} y={10} s={0.8} rot={-120} />
    <Leaf x={158} y={34} s={0.8} rot={10} fill="#b6ec8a" />
    {/* feet */}
    <Blob cx={74} cy={180} rx={18} ry={8} fill="#e6c8a8" sw={3.8} />
    <Blob cx={126} cy={180} rx={18} ry={8} fill="#e6c8a8" sw={3.8} />
    {/* round body and cream tum */}
    <Blob cx={100} cy={140} rx={44} ry={40} fill="#c9a07a" sketch pinch={0.2} />
    <Blob cx={100} cy={148} rx={28} ry={26} fill="#fff3e2" />
    {/* head */}
    <Blob cx={100} cy={80} rx={36} ry={30} fill="#c9a07a" sketch />
    <Eye x={86} y={76} r={9.5} kind="googly" look={[0.3, 0.3]} />
    <Eye x={114} y={76} r={9.5} kind="googly" look={[-0.2, 0.3]} brow={3} />
    <Shape pts={[[96, 90], [104, 90], [100, 96]]} fill="#ff8aa8" sw={2.4} />
    <Mouth x={100} y={100} w={14} kind="teeth" />
    <Line pts={[[80, 94], [62, 90]]} sw={1.6} jitter={0.3} />
    <Line pts={[[120, 94], [138, 90]]} sw={1.6} jitter={0.3} />
    <Blush x={76} y={94} r={5} />
    <Blush x={124} y={94} r={5} />
    {/* sea pinks sprouting off its head */}
    <Line pts={[[100, 52], [96, 40]]} sw={2} />
    <Line pts={[[100, 52], [106, 38]]} sw={2} />
    <Blob cx={95} cy={36} rx={5} ry={5} fill="#ff9ccb" sw={2.2} />
    <Blob cx={107} cy={34} rx={5} ry={5} fill="#ff9ccb" sw={2.2} />
    {/* the scone: JAM FIRST, then cream */}
    <Stub x={136} y={124} w={12} h={18} rot={-70} fill="#c9a07a" />
    <Stub x={64} y={124} w={12} h={18} rot={70} fill="#c9a07a" />
    <Ink d="M126,132 Q126,118 146,118 Q166,118 166,132 Q146,138 126,132Z" fill="#f3cf8e" sw={3.6} />
    <Ink d="M126,124 Q146,116 166,124 Q160,112 146,112 Q132,112 126,124Z" fill="#e0445a" sw={3} />
    <Ink d="M130,116 Q132,98 146,98 Q162,98 162,116 Q146,110 130,116Z" fill="#fffaf0" sw={3.4} />
    <Line pts={[[140, 104], [146, 100], [152, 104]]} sw={1.6} jitter={0} opacity={0.5} />
    {!bare && <Leaf x={172} y={176} s={0.9} rot={-30} />}
  </>
);

export const CORNWALL_RECIPES: Record<string, Recipe> = {
  gannet, cormorant, dolphin, mackerel, pilchard, cuttlefish, lobster, anemone, compassjelly, slowworm, badger, pony, rabbit,
};

// ───────────────────────────── 010 Wave Show-Off · Rare · "Perfect Ten"

/** A scorecard on a stick. */
function Score({ x, y, n, rot = 0 }: { x: number; y: number; n: string; rot?: number }) {
  const pen = usePen();
  return (
    <g transform={`rotate(${rot} ${x} ${y})`}>
      <Line pts={[[x, y], [x, y + 16]]} sw={2.4} jitter={0} />
      <Poly pts={[[x - 10, y - 14], [x + 10, y - 14], [x + 10, y + 2], [x - 10, y + 2]]} fill="#fffaf0" sw={2.4} />
      <text x={x} y={y - 0.5} fontSize={13} fontFamily="Permanent Marker, cursive" textAnchor="middle" fill={pen.redpen ? pen.ink : '#d7263d'}>
        {n}
      </text>
    </g>
  );
}

const dolphinRare: Scene = {
  w: 220,
  h: 200,
  title: 'Perfect Ten',
  draw: () => (
    <>
      <Sky w={220} h={200} top="#9fd8ff" bottom="#eaf7ff" />
      <Sun x={196} y={26} r={12} />
      <Cloud x={120} y={22} s={0.6} />
      <FarGull x={160} y={50} s={0.6} />
      <FarGull x={98} y={44} s={0.45} />
      {/* the lighthouse on its little island, out in the bay */}
      <Ink d="M-6,98 Q-2,80 18,76 Q40,72 56,84 Q64,92 70,98Z" fill="#a9a59b" sw={3} />
      <Ink d="M2,84 Q14,74 32,74 Q48,74 56,84 Q30,80 2,84Z" fill="#9bd27a" sw={2.2} />
      <Poly pts={[[28, 78], [40, 78], [38, 40], [30, 40]]} fill="#fffaf0" sw={2.6} />
      <Line pts={[[29, 60], [39, 60]]} sw={2.4} color="#ff6b6b" jitter={0} />
      <Poly pts={[[28, 40], [40, 40], [38, 32], [30, 32]]} fill="#fff36b" sw={2.2} />
      <Poly pts={[[27, 32], [41, 32], [34, 24]]} fill="#ff6b6b" sw={2.2} />
      <Tone d="M41,34 L80,24 L80,46Z" fill="#fff36b" opacity={0.5} />
      {/* the sea */}
      <Water y={98} w={220} h={200} fill="#6fc3e8" />
      <Ripples pts={[[90, 108], [150, 112], [196, 106], [120, 150]]} />
      {/* a surfer, completely upstaged, on the wave behind */}
      <Ink d="M-6,164 Q20,126 58,132 Q42,140 46,164Z" fill="#9fdcf5" sw={3} />
      <Line pts={[[12, 142], [22, 134], [34, 132]]} sw={1.8} color="#fffaf0" jitter={0} />
      <g transform="rotate(-18 26 134)">
        <Shape pts={[[8, 136], [44, 132], [48, 136], [12, 140]]} fill="#ff9f5a" sw={2.6} tension={0.4} />
      </g>
      <Line pts={[[24, 132], [22, 116]]} sw={5} />
      <Line pts={[[22, 120], [12, 114]]} sw={3} />
      <Line pts={[[22, 120], [32, 112]]} sw={3} />
      <Blob cx={22} cy={110} rx={6} ry={6} fill="#ffd9b8" sw={2.6} />
      <Ink d="M16,108 Q22,100 28,108Z" fill="#ffd34d" sw={2} offset={false} />
      <circle cx={23} cy={109} r={1.2} fill="#1d1a2b" />
      <Blob cx={24} cy={114} rx={1.6} ry={2} fill="#5b2236" sw={1} />
      {/* golden sand in front */}
      <Ink d="M-6,176 Q60,166 120,172 Q180,178 226,168 L226,206 L-6,206Z" fill="#f6e2b0" sw={3.2} />
      <Patch d="M-6,180 Q60,172 120,178 Q180,182 226,174 L226,178 Q180,186 120,182 Q60,176 -6,186Z" fill="#e6c98e" />
      {/* the dolphin, mid-leap, with a big splash */}
      <Mon id="dolphin" x={46} y={20} s={0.72} />
      <Ink d="M64,140 L58,124 L70,134 L72,116 L80,134 L90,122 L88,140Z" fill="#d3f1ff" sw={2.6} />
      <Drop x={52} y={116} s={0.5} rot={-30} />
      <Drop x={96} y={118} s={0.45} rot={30} />
      {/* the judges' rock: crab, gull and puffin give their scores (the gull is jealous) */}
      <Ink d={blob(176, 170, 40, 12, { n: 7, wob: 0.1, seed: 1010 })} fill="#cfc6b8" sw={3} />
      <Score x={148} y={146} n="10" rot={-8} />
      <Score x={176} y={140} n="10" />
      <Score x={204} y={146} n="2" rot={10} />
      {/* crab */}
      <Blob cx={148} cy={164} rx={10} ry={7} fill="#f6a183" sw={2.6} />
      <circle cx={145} cy={157} r={2.6} fill="#fff" stroke="#1d1a2b" strokeWidth={1.4} />
      <circle cx={151} cy={157} r={2.6} fill="#fff" stroke="#1d1a2b" strokeWidth={1.4} />
      {/* puffin */}
      <Blob cx={176} cy={160} rx={9} ry={11} fill="#3b3848" sw={2.6} />
      <Blob cx={176} cy={158} rx={6} ry={5} fill="#f4f1ea" sw={1.6} />
      <Poly pts={[[174, 160], [184, 162], [176, 166]]} fill="#ff8a3d" sw={1.6} />
      <circle cx={174} cy={156} r={1.4} fill="#1d1a2b" />
      {/* the jealous gull */}
      <Blob cx={204} cy={162} rx={9} ry={9} fill="#fffaf0" sw={2.6} />
      <Poly pts={[[210, 162], [220, 164], [210, 167]]} fill="#ffd34d" sw={1.6} />
      <circle cx={206} cy={159} r={1.6} fill="#1d1a2b" />
      <Line pts={[[202, 154], [209, 157]]} sw={1.8} jitter={0} />
      <Sparkle x={120} y={60} s={0.4} fill="#fff" />
    </>
  ),
};

export const CORNWALL_SCENES: Record<string, Scene> = {
  'dolphin-10': dolphinRare,
};
