// Set 2 Fylde evolution art: twelve stage 2s (Natterblast … Curlew Wail).
import type { ReactNode } from 'react';
import type { Recipe } from './monsters';
import type { Scene } from './scenekit';
import {
  Blob, BirdLeg, Blush, Bolt, Drop, Eye, Flame, Ground, Icicle, Ink, Leaf, Line, Mouth, Pebble, Poly, Scribble, Shape, Snowflake, Sparkle, Swirl, Ticks, Wisp, blob, usePen,
} from './parts';

type P = [number, number];

function Dot({ cx, cy, r, fill, ring, glow, opacity }: { cx: number; cy: number; r: number; fill?: string; ring?: number; glow?: boolean; opacity?: number }) {
  const pen = usePen();
  if (glow && pen.redpen) return null;
  return <circle cx={cx} cy={cy} r={r} fill={fill ? pen.fill(fill) : pen.ink} stroke={ring ? pen.ink : undefined} strokeWidth={ring} opacity={opacity} />;
}

function Patch({ cx, cy, rx, ry, fill, rot = 0, opacity }: { cx: number; cy: number; rx: number; ry: number; fill: string; rot?: number; opacity?: number }) {
  const pen = usePen();
  return <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill={pen.fill(fill)} opacity={opacity} transform={rot ? `rotate(${rot} ${cx} ${cy})` : undefined} />;
}

function Tube({ pts, w, fill }: { pts: P[]; w: number; fill: string }) {
  return (
    <>
      <Line pts={pts} sw={w + 4.5} jitter={0} />
      <Line pts={pts} sw={w} color={fill} jitter={0} />
    </>
  );
}

function Txt({ x, y, size, children, rot = 0, fill }: { x: number; y: number; size: number; children: ReactNode; rot?: number; fill?: string }) {
  const pen = usePen();
  return (
    <text x={x} y={y} fontSize={size} fontFamily="Permanent Marker, cursive" textAnchor="middle" fill={pen.redpen ? pen.ink : fill ?? pen.ink} transform={rot ? `rotate(${rot} ${x} ${y})` : undefined}>
      {children}
    </text>
  );
}

/** A yellow zig-zag with an ink edge. */
function Crackle({ pts, sw = 3 }: { pts: P[]; sw?: number }) {
  return (
    <g>
      <Line pts={pts} sw={sw + 3} smoothIt={false} jitter={0.3} />
      <Line pts={pts} sw={sw} color="#fff04d" smoothIt={false} jitter={0} />
    </g>
  );
}

// ───────────────────────────── 293 NATTERBLAST · splash

const TD = { body: '#b6c27a', leg: '#a8b46e', wart: '#8f9a54', sac: '#f3e9b6', stripe: '#fff06b' };

const toad2: Recipe = ({ bare }) => (
  <>
    {/* shockwave rings: the dunes are leaving */}
    {[0, 1, 2].map((i) => (
      <g key={i}>
        <Line pts={[[30 - i * 11, 92 - i * 10], [18 - i * 12, 130], [30 - i * 11, 168 + i * 6]]} sw={3.6 - i * 0.8} jitter={0.4} opacity={0.85 - i * 0.2} />
        <Line pts={[[170 + i * 11, 92 - i * 10], [182 + i * 12, 130], [170 + i * 11, 168 + i * 6]]} sw={3.6 - i * 0.8} jitter={0.4} opacity={0.85 - i * 0.2} />
      </g>
    ))}
    {!bare && (
      <>
        {/* a whole dune blown off the page */}
        <Ink d="M150,40 Q168,18 196,26 L200,48 Q176,40 150,40Z" fill="#f2d98f" sw={3} />
        <Ink d="M0,30 Q16,20 40,34 Q24,40 0,44Z" fill="#f2d98f" sw={3} />
        <Txt x={100} y={34} size={20} rot={-4}>CROAK!!</Txt>
        <Drop x={20} y={70} s={0.6} rot={-30} />
        <Drop x={186} y={74} s={0.55} rot={30} />
      </>
    )}
    {/* the puddle, blasted flat */}
    <Ink d={blob(100, 182, 94, 14, { wob: 0.05 })} fill="#8fd3ff" sw={3.4} />
    {/* back legs: reared right up on them */}
    <Blob cx={52} cy={164} rx={30} ry={20} fill={TD.leg} rot={-24} />
    <Blob cx={148} cy={164} rx={30} ry={20} fill={TD.leg} rot={24} />
    {[[40, 184], [160, 184]].map(([x, y], i) => (
      <Blob key={i} cx={x} cy={y} rx={18} ry={6} fill={TD.leg} />
    ))}
    {/* arms flung wide, fingers splayed */}
    <Tube pts={[[64, 110], [36, 92], [24, 70]]} w={12} fill={TD.leg} />
    <Tube pts={[[136, 110], [164, 92], [176, 70]]} w={12} fill={TD.leg} />
    {[[-1, 24], [1, 176]].map(([s, x], i) => (
      <g key={i}>
        {[-30, 0, 30].map((a) => (
          <Line key={a} pts={[[x, 70], [x + Math.sin(((a + s * 10) * Math.PI) / 180) * 14, 70 - Math.cos(((a + s * 10) * Math.PI) / 180) * 14]]} sw={6} jitter={0} />
        ))}
        <Blob cx={x} cy={70} rx={8} ry={8} fill={TD.leg} sw={3} />
      </g>
    ))}
    {/* tall barrel body, standing upright */}
    <Blob cx={100} cy={122} rx={54} ry={62} fill={TD.body} sketch />
    {[[56, 120], [144, 118], [60, 152], [140, 152], [66, 92], [134, 90]].map(([x, y], i) => (
      <Blob key={i} cx={x} cy={y} rx={6} ry={5} fill={TD.wart} sw={2.4} />
    ))}
    {/* the throat sac, inflated bigger than its head */}
    <Blob cx={100} cy={140} rx={44} ry={40} fill={TD.sac} sketch />
    <path d="M72,128 Q78,114 92,110" stroke="#fff" strokeWidth={4} fill="none" strokeLinecap="round" />
    <Scribble x={112} y={160} w={28} h={8} n={6} color="#d8c77a" opacity={0.6} />
    {/* mouth flung wide open */}
    <Ink d="M58,92 Q100,80 142,92 Q134,114 100,114 Q66,114 58,92Z" fill="#5b2236" sw={4} />
    <Ink d="M82,104 Q100,96 118,104 Q110,112 100,112 Q90,112 82,104Z" fill="#ff8aa8" sw={2} offset={false} />
    {/* eye bumps, stripe glowing down the middle */}
    <Blob cx={72} cy={64} rx={21} ry={19} fill={TD.body} sketch />
    <Blob cx={128} cy={64} rx={21} ry={19} fill={TD.body} sketch />
    <Line pts={[[100, 60], [100, 86]]} sw={11} jitter={0.4} />
    <Line pts={[[100, 60], [100, 86]]} sw={6} color={TD.stripe} jitter={0} />
    <Eye x={72} y={62} r={13} kind="wide" look={[0, -0.4]} brow={-4} />
    <Eye x={128} y={62} r={13} kind="wide" look={[0, -0.4]} brow={4} />
    <Ticks x={100} y={100} r={50} n={3} from={-130} to={-50} len={9} />
  </>
);

// ───────────────────────────── 294 MEGA SHRIMP · frost

const SH = { body: '#e9b48f', dark: '#c98d68', ice: '#d3f1ff', butter: '#ffe680', butter2: '#fff5c2' };

const shrimp2: Recipe = ({ bare }) => (
  <>
    {!bare && <Ground x={110} y={190} w={130} />}
    {/* long antennae sweeping back like a royal train */}
    <Line pts={[[84, 64], [40, 40], [12, 70], [8, 120]]} sw={2.6} />
    <Line pts={[[88, 60], [60, 22], [20, 18]]} sw={2.6} />
    <Line pts={[[110, 58], [150, 26], [190, 40], [194, 90]]} sw={2.6} />
    {/* tail fan, planted like a throne */}
    <Shape pts={[[132, 168], [170, 150], [194, 170], [178, 190], [140, 190]]} fill={SH.body} />
    <Line pts={[[150, 170], [176, 160]]} sw={2} jitter={0} />
    <Line pts={[[150, 178], [184, 176]]} sw={2} jitter={0} />
    {/* armoured segments, stacked upright */}
    {[[128, 166, 20, 12], [118, 150, 24, 13], [110, 132, 28, 14], [104, 112, 31, 15]].map(([x, y, rx, ry], i) => (
      <g key={i}>
        <Blob cx={x} cy={y} rx={rx} ry={ry} fill={SH.body} sketch />
        <Patch cx={x + rx * 0.3} cy={y - ry * 0.3} rx={rx * 0.4} ry={ry * 0.35} fill={SH.ice} />
      </g>
    ))}
    {/* swimmeret legs */}
    {[[84, 118], [90, 138], [100, 154], [112, 170]].map(([x, y], i) => (
      <Line key={i} pts={[[x, y], [x - 12, y + 8], [x - 10, y + 16]]} sw={2.6} />
    ))}
    {/* arm holding the butter-knife sceptre */}
    <Line pts={[[46, 170], [56, 46]]} sw={9} jitter={0} />
    <Line pts={[[46, 170], [56, 46]]} sw={4.5} color="#c9cdd8" jitter={0} />
    <Shape pts={[[52, 60], [48, 22], [60, 18], [62, 60]]} fill="#e8ebf2" sw={3.2} />
    <Tube pts={[[82, 104], [64, 112], [54, 104]]} w={6} fill={SH.body} />
    <Blob cx={53} cy={104} rx={7} ry={6} fill={SH.body} sw={3} />
    {/* carapace head with a forward spike */}
    <Shape pts={[[70, 82], [46, 72], [72, 70]]} fill={SH.body} tension={0.5} />
    <Blob cx={98} cy={80} rx={34} ry={28} fill={SH.body} sketch />
    {[0, 1, 2].map((i) => (
      <Line key={i} pts={[[112 + i * 6, 60], [118 + i * 6, 96]]} sw={2.2} color={SH.dark} jitter={0.3} />
    ))}
    {/* crown of frozen butter */}
    <Poly pts={[[70, 58], [66, 32], [80, 44], [90, 24], [100, 42], [112, 22], [118, 44], [132, 30], [128, 58]]} fill={SH.butter} sw={3.6} />
    <Line pts={[[72, 52], [126, 52]]} sw={3} color={SH.ice} jitter={0} />
    <Icicle x={74} y={58} len={10} w={5} />
    <Icicle x={124} y={58} len={12} w={5} />
    <Dot cx={90} cy={26} r={3} fill={SH.ice} ring={1.6} />
    <Dot cx={112} cy={24} r={3} fill={SH.ice} ring={1.6} />
    {/* very serious face */}
    <Eye x={84} y={78} r={9} kind="angry" look={[-0.3, 0]} brow={4} />
    <Eye x={104} y={78} r={9} kind="angry" look={[-0.3, 0]} brow={-4} />
    <Mouth x={92} y={96} w={14} kind="flat" />
    {!bare && (
      <>
        <Snowflake x={172} y={108} s={0.7} />
        <Snowflake x={26} y={150} s={0.6} />
        <Sparkle x={150} y={70} s={0.4} fill="#ffffff" />
      </>
    )}
  </>
);

// ───────────────────────────── 295 SHRILL STRIKER · zap

const OC = { black: '#2f2c3a', wing: '#3d3a4c', beak: '#ff7a3d', leg: '#ff9fb5' };

const oystercatcher2: Recipe = ({ bare }) => (
  <>
    {!bare && (
      <>
        <Txt x={60} y={176} size={17} rot={-8}>SKREEEE!</Txt>
        <Bolt x={30} y={120} s={0.6} rot={-20} />
      </>
    )}
    <g transform="rotate(16 100 100)">
      {/* tail and tucked pink legs streaming behind */}
      <Poly pts={[[56, 100], [10, 88], [22, 104], [8, 116], [56, 116]]} fill={OC.black} sw={3.6} />
      <Line pts={[[62, 114], [36, 126]]} sw={4} color={OC.leg} jitter={0} />
      <Line pts={[[68, 116], [42, 132]]} sw={4} color={OC.leg} jitter={0} />
      {/* back wing flung high */}
      <Poly pts={[[112, 90], [96, 50], [70, 18], [44, 14], [60, 34], [34, 36], [62, 58], [40, 66], [70, 84], [84, 98]]} fill={OC.black} sw={4} />
      <Crackle pts={[[64, 30], [78, 44], [70, 52], [92, 70], [86, 78], [104, 88]]} sw={3.6} />
      {/* sleek body */}
      <Blob cx={96} cy={106} rx={48} ry={24} fill="#fbfbff" sketch />
      <Shape pts={[[50, 104], [62, 88], [100, 82], [140, 86], [146, 100], [100, 104]]} fill={OC.black} />
      {/* near wing swept back like a blade */}
      <Poly pts={[[118, 104], [70, 108], [30, 136], [52, 134], [36, 150], [80, 126], [112, 118]]} fill={OC.wing} sw={4} />
      <Crackle pts={[[44, 140], [62, 128], [70, 132], [92, 116]]} sw={3} />
      {/* head, crest feathers bristling with static */}
      <Line pts={[[134, 64], [126, 44]]} sw={3.4} />
      <Line pts={[[146, 60], [150, 40]]} sw={3.4} />
      <Line pts={[[158, 66], [170, 52]]} sw={3.4} />
      <Blob cx={146} cy={86} rx={27} ry={24} fill={OC.black} sketch />
      {/* the lightning beak, wide open */}
      <Ink d="M166,86 L198,84 L196,96 L166,94 Z" fill="#5b2236" sw={3} offset={false} />
      <Poly pts={[[162, 76], [204, 72], [200, 82], [166, 88]]} fill={OC.beak} sw={3.6} />
      <Poly pts={[[166, 92], [200, 98], [196, 106], [162, 102]]} fill={OC.beak} sw={3.6} />
      <Crackle pts={[[172, 78], [180, 82], [186, 76], [194, 80]]} sw={2} />
      <Blob cx={136} cy={82} rx={8.5} ry={8.5} fill="#ff4f3a" sw={3} />
      <Eye x={136} y={82} r={6} kind="angry" look={[0.6, 0]} brow={4} />
      <Blob cx={154} cy={80} rx={11} ry={11} fill="#ff4f3a" sw={3} />
      <Eye x={154} y={80} r={8} kind="angry" look={[0.6, 0]} brow={4} />
    </g>
    {/* the mussel, cracked open by the strike */}
    <g transform="rotate(-20 172 160)">
      <Ink d="M156,160 Q172,140 192,152 Q180,162 156,160Z" fill="#3f4f8f" sw={3} />
      <Ink d="M156,164 Q176,184 194,166 Q176,166 156,164Z" fill="#3f4f8f" sw={3} />
    </g>
    <Bolt x={180} y={140} s={0.55} rot={10} />
    {/* shriek rings out in front */}
    <Ticks x={176} y={140} r={22} n={4} from={-20} to={110} len={8} />
  </>
);

// ───────────────────────────── 296 EIDER DUVET · frost

const ED = { quilt: '#bfeefa', quilt2: '#d9f6ff', cap: '#2f2c3a', mint: '#bfe8c4', bill: '#b5cfa0' };

const eider2: Recipe = ({ bare }) => (
  <>
    {!bare && (
      <>
        {/* blizzard */}
        {[[10, 40], [24, 96], [170, 30], [184, 84], [150, 10]].map(([x, y], i) => (
          <Line key={i} pts={[[x, y], [x + 16, y + 10]]} sw={2.2} opacity={0.5} />
        ))}
        <Snowflake x={30} y={56} s={0.9} />
        <Snowflake x={176} y={60} s={0.7} />
      </>
    )}
    {/* the sea it is sleeping on */}
    <Ink d="M0,178 Q20,168 40,178 Q60,188 80,178 Q100,168 120,178 Q140,188 160,178 Q180,168 200,178 L200,200 L0,200Z" fill="#8fd3ff" sw={3.4} />
    {/* a whole duvet of down: quilted puffs */}
    {([[38, 160, 28, 22], [82, 166, 30, 22], [126, 166, 30, 22], [168, 158, 28, 22], [26, 126, 24, 24], [64, 130, 28, 26], [106, 132, 30, 26], [148, 128, 28, 26], [178, 120, 22, 22], [50, 98, 26, 22], [150, 96, 26, 22]] as const).map(([x, y, rx, ry], i) => (
      <Blob key={i} cx={x} cy={y} rx={rx} ry={ry} fill={i % 2 ? ED.quilt : ED.quilt2} sketch seed={i + 3} />
    ))}
    {/* tufted buttons */}
    {[[60, 148], [104, 150], [146, 148], [44, 114], [86, 114], [128, 112], [166, 110]].map(([x, y], i) => (
      <g key={i}>
        <Dot cx={x} cy={y} r={3} fill="#6fb8d0" ring={1.6} />
        <Line pts={[[x - 6, y - 4], [x + 6, y + 4]]} sw={1.4} jitter={0} opacity={0.5} />
      </g>
    ))}
    {/* snow settled on the top */}
    <Blob cx={52} cy={84} rx={18} ry={6} fill="#ffffff" sw={2.6} />
    <Blob cx={152} cy={82} rx={18} ry={6} fill="#ffffff" sw={2.6} />
    <Leaf x={190} y={150} s={0.8} rot={-20} fill="#ffffff" />
    <Leaf x={10} y={150} s={0.7} rot={200} fill="#ffffff" />
    {/* head, white face, black cap now under a nightcap */}
    <Blob cx={100} cy={78} rx={34} ry={30} fill="#fbfbff" sketch />
    <Patch cx={74} cy={84} rx={7} ry={10} fill={ED.mint} />
    <Shape pts={[[68, 74], [74, 54], [98, 46], [122, 52], [132, 68], [112, 66], [96, 64], [82, 72]]} fill={ED.cap} />
    <Ink d="M74,58 Q96,38 126,54 Q150,40 168,58 Q176,70 170,80 Q158,62 140,66 Q120,60 74,58Z" fill="#ff8aa8" sw={3.4} />
    <Line pts={[[110, 50], [118, 60]]} sw={3} color="#ffffff" jitter={0} />
    <Line pts={[[138, 52], [142, 64]]} sw={3} color="#ffffff" jitter={0} />
    <Blob cx={170} cy={86} rx={8} ry={8} fill="#ffffff" sw={3} />
    {/* wedge bill with icicles */}
    <Shape pts={[[120, 74], [156, 88], [156, 96], [122, 98]]} fill={ED.bill} tension={0.6} />
    <Line pts={[[126, 88], [152, 92]]} sw={1.6} jitter={0} />
    <Icicle x={150} y={97} len={14} w={6} />
    <Icicle x={136} y={97} len={9} w={4} />
    <Eye x={90} y={80} r={9} kind="sleepy" look={[0, 0.3]} lid={ED.cap} />
    <Eye x={110} y={79} r={8} kind="sleepy" look={[0, 0.3]} lid={ED.cap} />
    <Blush x={86} y={98} r={5} />
    {/* wingtips snug under the covers */}
    <Blob cx={64} cy={110} rx={14} ry={9} fill="#fbfbff" rot={-20} />
    <Blob cx={136} cy={110} rx={14} ry={9} fill="#fbfbff" rot={20} />
    {!bare && (
      <>
        <Txt x={30} y={30} size={15} rot={-10}>Z</Txt>
        <Txt x={46} y={20} size={11} rot={-10}>z</Txt>
      </>
    )}
  </>
);

// ───────────────────────────── 297 PINCH ME HARDER · blaze

const SC = { shell: '#9fb86a', dark: '#7e9852', hot: '#ff5a3d', hot2: '#ffb347', glass: '#d8f6ff' };

const shorecrab2: Recipe = ({ bare }) => (
  <>
    {!bare && <Ground x={96} y={188} w={160} />}
    {/* walking legs */}
    {[0, 1, 2].map((i) => {
      const a: P[] = [[56 - i * 4, 140], [30 - i * 8, 150 + i * 4], [24 - i * 8, 184]];
      const b: P[] = [[104 + i * 6, 146], [124 + i * 8, 158], [126 + i * 10, 186]];
      return (
        <g key={i}>
          {[a, b].map((pts, j) => (
            <g key={j}>
              <Line pts={pts} sw={10} smoothIt={false} jitter={0.4} />
              <Line pts={pts} sw={5.5} color={SC.dark} smoothIt={false} jitter={0} />
            </g>
          ))}
        </g>
      );
    })}
    {/* small claw, pinching a lump of fresh glass */}
    <Tube pts={[[42, 120], [22, 108], [16, 90]]} w={8} fill={SC.shell} />
    <Shape pts={[[8, 92], [4, 70], [16, 62], [20, 76], [26, 66], [30, 84], [20, 96]]} fill={SC.hot} sw={3.6} />
    {/* broad spiky shell, flames licking off the rim */}
    <Flame x={26} y={100} s={0.7} rot={-50} />
    <Flame x={128} y={102} s={0.7} rot={50} />
    <Poly pts={[[28, 120], [32, 100], [24, 92], [42, 92], [50, 82], [62, 90], [76, 78], [88, 90], [104, 80], [112, 94], [128, 92], [124, 108], [132, 120], [114, 146], [46, 146]]} fill={SC.shell} sw={4.2} />
    <Scribble x={50} y={128} w={22} h={8} n={5} color="#5d7a3a" opacity={0.55} />
    <Scribble x={96} y={130} w={22} h={8} n={5} color="#5d7a3a" opacity={0.55} />
    {/* eye stalks, still in the kiss-me-quick hat */}
    <Line pts={[[66, 96], [60, 66]]} sw={4} />
    <Line pts={[[88, 96], [96, 68]]} sw={4} />
    <Eye x={58} y={62} r={10} kind="angry" look={[0.5, 0.3]} brow={4} lid={SC.shell} />
    <Eye x={97} y={64} r={10} kind="angry" look={[0.5, 0.3]} brow={-2} lid={SC.shell} />
    <g transform="rotate(-16 58 46)">
      <Ink d="M42,50 Q58,42 74,50 Q70,34 58,32 Q46,34 42,50Z" fill="#fff35c" sw={3} />
      <Line pts={[[45, 44], [71, 44]]} sw={3} color="#ff5a5a" jitter={0} />
    </g>
    <Mouth x={78} y={118} w={22} kind="teeth" />
    <Blush x={44} y={110} r={5} />
    <Blush x={112} y={112} r={5} />
    {/* THE claw: enormous, red hot, glowing */}
    <Dot cx={160} cy={96} r={46} fill="#ffd27a" glow opacity={0.35} />
    <Tube pts={[[122, 126], [138, 120], [146, 110]]} w={13} fill={SC.shell} />
    <Shape pts={[[140, 108], [146, 74], [170, 48], [184, 54], [172, 80], [168, 106]]} fill={SC.hot} />
    <Shape pts={[[162, 124], [184, 100], [198, 106], [186, 134]]} fill={SC.hot} />
    <Blob cx={152} cy={122} rx={26} ry={22} fill={SC.hot} sketch />
    <Line pts={[[148, 100], [156, 76], [170, 60]]} sw={3.4} color={SC.hot2} jitter={0} />
    <Line pts={[[140, 126], [160, 116]]} sw={3} color="#fff04d" jitter={0} />
    {/* the glass it has pinched out of the sand */}
    <Poly pts={[[176, 70], [190, 66], [194, 80], [184, 90], [174, 84]]} fill={SC.glass} sw={3} />
    <Line pts={[[180, 72], [184, 82]]} sw={2} color="#ffffff" jitter={0} />
    <Ticks x={186} y={82} r={16} n={3} from={-120} to={-30} len={5} />
    {!bare && (
      <>
        {/* sand going to glass underfoot */}
        <Poly pts={[[150, 186], [160, 176], [168, 188]]} fill={SC.glass} sw={2.6} />
        <Poly pts={[[86, 190], [94, 180], [100, 190]]} fill={SC.glass} sw={2.6} />
        <Line pts={[[150, 30], [146, 20], [152, 12]]} sw={2} opacity={0.55} />
        <Line pts={[[170, 26], [166, 16]]} sw={2} opacity={0.55} />
      </>
    )}
  </>
);

// ───────────────────────────── 298 HARBOUR HAUNT · spook

const HS = { body: '#c9c3d6', spot: '#7f7894', belly: '#ebe6f4', glow: '#c9ffb0' };

const harbourseal2: Recipe = ({ bare }) => (
  <>
    {!bare && (
      <>
        <Wisp x={180} y={160} s={0.8} rot={14} />
        <Sparkle x={176} y={30} s={0.45} fill="#e3d6ff" />
        <Txt x={164} y={186} size={18} rot={-8} fill="#7d5fb8">BOO-Y!</Txt>
      </>
    )}
    {/* a long ghost body swirling off into the fog */}
    <Shape pts={[[150, 96], [156, 130], [140, 156], [108, 168], [70, 172], [44, 180], [22, 190], [10, 178], [26, 172], [6, 160], [34, 158], [16, 144], [52, 146], [86, 136], [104, 112]]} fill={HS.body} sketch />
    <Patch cx={124} cy={140} rx={20} ry={16} fill={HS.belly} />
    {[[96, 156], [70, 160], [130, 120], [116, 150], [48, 168]].map(([x, y], i) => (
      <Blob key={i} cx={x} cy={y} rx={3.6} ry={3} fill={HS.spot} sw={1.6} />
    ))}
    {/* flipper holding up a ghostly harbour light */}
    <Shape pts={[[104, 104], [70, 86], [52, 66], [46, 76], [60, 94], [92, 120]]} fill={HS.body} />
    <Line pts={[[44, 46], [52, 64]]} sw={3} />
    <Dot cx={38} cy={36} r={26} fill={HS.glow} glow opacity={0.4} />
    <Poly pts={[[26, 22], [50, 22], [54, 46], [22, 46]]} fill="#3a3546" sw={3.4} />
    <Poly pts={[[29, 26], [47, 26], [50, 42], [26, 42]]} fill={HS.glow} sw={2} />
    <Ink d="M38,40 Q32,34 38,28 Q44,34 38,40Z" fill="#7ee08a" sw={1.8} offset={false} />
    <Line pts={[[22, 20], [38, 12], [54, 20]]} sw={3} jitter={0} />
    {/* other flipper raised: wooOOoo */}
    <Shape pts={[[160, 104], [188, 80], [196, 88], [178, 104], [164, 124]]} fill={HS.body} />
    {/* big round head looming forward */}
    <Blob cx={128} cy={74} rx={46} ry={42} fill={HS.body} sketch />
    {[[96, 52], [160, 56], [112, 38], [146, 38], [166, 84], [90, 82]].map(([x, y], i) => (
      <Blob key={i} cx={x} cy={y} rx={3.6} ry={3} fill={HS.spot} sw={1.6} />
    ))}
    {/* glowing harbour-light eyes */}
    <Dot cx={110} cy={68} r={18} fill={HS.glow} glow opacity={0.55} />
    <Dot cx={146} cy={68} r={18} fill={HS.glow} glow opacity={0.55} />
    <Eye x={110} y={68} r={13} kind="pale" look={[0, 0.2]} brow={-3} />
    <Eye x={146} y={68} r={13} kind="pale" look={[0, 0.2]} brow={3} />
    <Ink d="M121,84 Q128,80 135,84 L128,91 Z" fill="#1d1a2b" sw={2.4} offset={false} />
    {/* whiskers, BOO mouth */}
    {[[-1, 0], [-1, 6], [1, 0], [1, 6]].map(([s, dy], i) => (
      <Line key={i} pts={[[128 + s * 20, 96 + dy], [128 + s * 42, 92 + dy * 1.6]]} sw={1.6} jitter={0.3} />
    ))}
    <Ink d={blob(128, 104, 9, 11)} fill="#4a2a4f" sw={3} />
    <Blush x={98} y={94} />
    <Blush x={158} y={94} />
  </>
);

// ───────────────────────────── 299 BOULDER FLIPPER · gust

const TS = { chestnut: '#e8995a', black: '#2f2c3a', leg: '#ff8a3d', rock: '#a9a3ad', rock2: '#c6c0c8' };

const turnstone2: Recipe = ({ bare }) => (
  <>
    {!bare && (
      <>
        <Ground x={80} y={188} w={100} />
        <Swirl x={24} y={110} s={0.8} rot={10} />
        <Swirl x={176} y={150} s={0.7} rot={-30} />
        {/* still no 20p */}
        <Blob cx={168} cy={118} rx={16} ry={11} fill="#fffaf0" sw={2.6} />
        <Dot cx={152} cy={134} r={3} fill="#fffaf0" ring={2} />
        <Txt x={168} y={123} size={10}>20p?</Txt>
      </>
    )}
    {/* gale wings flung up */}
    <Poly pts={[[70, 118], [40, 70], [12, 40], [36, 48], [22, 24], [56, 50], [56, 26], [84, 96]]} fill={TS.chestnut} sw={4} />
    <Line pts={[[36, 54], [62, 92]]} sw={5} color={TS.black} jitter={0.3} />
    <Swirl x={40} y={80} s={0.6} rot={40} />
    {/* legs braced, one flip-flop flying off */}
    <BirdLeg x={66} y={154} len={26} fill={TS.leg} toe={6} lean={-8} />
    <BirdLeg x={92} y={150} len={30} fill={TS.leg} toe={6} lean={4} />
    <Blob cx={58} cy={184} rx={14} ry={4} fill="#5ae0ff" sw={3} />
    <Line pts={[[50, 183], [57, 176], [64, 183]]} sw={2.4} jitter={0} />
    <g transform="rotate(30 128 176)">
      <Blob cx={128} cy={176} rx={13} ry={4} fill="#ff8ad8" sw={3} />
    </g>
    <g transform="rotate(-24 82 130)">
      <Shape pts={[[44, 124], [12, 112], [16, 132], [44, 138]]} fill={TS.black} />
      <Blob cx={82} cy={132} rx={42} ry={30} fill="#fbfbff" sketch />
      <Shape pts={[[44, 126], [56, 104], [86, 96], [118, 102], [124, 118], [100, 128], [66, 132]]} fill={TS.chestnut} />
      {[[66, 112, 8], [90, 106, 7], [108, 114, 6]].map(([x, y, r], i) => (
        <Blob key={i} cx={x} cy={y} rx={r} ry={r * 0.7} fill={TS.black} sw={2.2} rot={-20} />
      ))}
      <Shape pts={[[92, 106], [132, 98], [130, 114], [110, 126], [94, 122]]} fill={TS.black} />
      {/* head down and shoving */}
      <Blob cx={118} cy={84} rx={26} ry={23} fill="#fbfbff" sketch />
      <Line pts={[[102, 92], [118, 96], [134, 88]]} sw={5} jitter={0.3} />
      <Poly pts={[[140, 82], [168, 78], [140, 92]]} fill={TS.black} sw={3} />
      <Eye x={112} y={78} r={9} kind="angry" look={[0.7, -0.3]} brow={5} />
      <Eye x={130} y={76} r={7} kind="angry" look={[0.7, -0.3]} brow={5} />
      <Blush x={106} y={96} r={5} />
    </g>
    {/* the whole rockpool, flipped over */}
    <g transform="rotate(-24 150 56)">
      <Ink d={blob(150, 60, 50, 26, { wob: 0.08, seed: 9 })} fill={TS.rock} sketch />
      <Ink d={blob(150, 46, 38, 10, { wob: 0.05, seed: 4 })} fill="#8fd3ff" sw={3} />
      <Scribble x={140} y={70} w={30} h={8} n={6} color="#7d7682" opacity={0.6} />
      <Dot cx={128} cy={64} r={4} fill={TS.rock2} ring={1.6} />
    </g>
    {/* contents tumbling out */}
    <Ink d="M112,40 Q100,48 106,62 Q96,56 94,44 Q100,34 112,40Z" fill="#8fd3ff" sw={2.6} />
    <Drop x={96} y={74} s={0.6} rot={20} />
    <Leaf x={186} y={30} s={0.8} rot={30} fill="#6fbf6a" />
    <Blob cx={184} cy={84} rx={7} ry={5} fill="#ff8a5a" sw={2.4} />
    <Line pts={[[178, 80], [174, 74]]} sw={2} jitter={0} />
    <Line pts={[[190, 80], [194, 74]]} sw={2} jitter={0} />
    <Ticks x={150} y={56} r={60} n={4} from={-170} to={-110} len={8} />
  </>
);

// ───────────────────────────── 300 PLAICE SETTER · splash

const PL = { body: '#d6c294', fin: '#c4ad84', spot: '#ff8a3d' };

const plaice2: Recipe = ({ bare }) => {
  const cx = 96, cy = 120;
  const frill: P[] = [];
  for (let i = 0; i < 36; i++) {
    const a = (i / 36) * Math.PI * 2;
    const k = i % 2 ? 1 : 1.08;
    frill.push([cx + Math.cos(a) * 86 * k, cy + Math.sin(a) * 46 * k]);
  }
  return (
    <>
      {!bare && (
        <>
          {/* a confused little boat */}
          <Ink d="M4,148 L30,148 L26,158 L8,158Z" fill="#ff5a5a" sw={2.6} />
          <Line pts={[[17, 148], [17, 128]]} sw={2} jitter={0} />
          <Poly pts={[[18, 130], [28, 144], [18, 144]]} fill="#ffffff" sw={2} />
          <Txt x={30} y={124} size={12}>?</Txt>
        </>
      )}
      {/* tail fan out to the right */}
      <Shape pts={[[172, 120], [196, 96], [190, 120], [198, 146]]} fill={PL.fin} />
      {/* the vast flat body, frilled all round */}
      <Shape pts={frill} fill={PL.fin} tension={0.6} />
      <Ink d={blob(cx, cy, 74, 38, { wob: 0.03 })} fill={PL.body} sketch />
      {[[48, 122], [80, 140], [114, 142], [146, 128], [62, 104], [132, 104], [100, 118], [160, 112], [36, 140]].map(([x, y], i) => (
        <Blob key={i} cx={x} cy={y} rx={6.5} ry={5} fill={PL.spot} sw={2.2} />
      ))}
      {/* picnic on its back */}
      <Poly pts={[[90, 100], [150, 94], [160, 108], [98, 114]]} fill="#fff4f4" sw={3} />
      {[[105, 97, 112, 112], [120, 96, 128, 110], [135, 95, 144, 109]].map(([x1, y1, x2, y2], i) => (
        <Line key={i} pts={[[x1, y1], [x2, y2]]} sw={4} color="#ff6b6b" jitter={0} />
      ))}
      <Line pts={[[94, 106], [155, 100]]} sw={4} color="#ff6b6b" jitter={0} />
      <Poly pts={[[110, 98], [122, 92], [120, 100]]} fill="#ffe08a" sw={2.2} />
      {/* parasol stuck in */}
      <Line pts={[[142, 102], [148, 44]]} sw={3.4} jitter={0} />
      <Ink d="M114,52 Q146,14 182,40 Q170,38 164,46 Q156,38 148,44 Q140,40 132,48 Q124,44 114,52Z" fill="#ffe14d" sw={3.4} />
      <Ink d="M140,30 Q146,22 152,22 L148,44 Q140,40 140,30Z" fill="#ff5a8a" sw={2} offset={false} />
      <Ink d="M162,28 Q172,32 176,38 Q170,38 164,46 Z" fill="#ff5a8a" sw={2} offset={false} />
      {/* both eyes on one side, on the hump */}
      <Line pts={[[40, 96], [50, 104], [46, 112], [56, 118]]} sw={2.4} jitter={0.3} />
      <Eye x={40} y={92} r={11} kind="googly" look={[-0.5, -0.4]} />
      <Eye x={62} y={100} r={11} kind="googly" look={[0.6, -0.5]} />
      <g transform="rotate(-20 26 118)">
        <Mouth x={26} y={118} w={14} kind="grin" />
      </g>
      <Blush x={70} y={118} />
      {/* the sea lapping over its edges: it IS the sandbank */}
      <Ink d="M0,150 Q20,140 40,150 Q60,160 80,150 Q100,140 120,150 Q140,160 160,150 Q180,140 200,150 L200,200 L0,200Z" fill="#8fd3ff" sw={3.4} opacity={0.92} />
      <Line pts={[[30, 170], [44, 166]]} sw={2.4} color="#ffffff" jitter={0} />
      <Line pts={[[130, 176], [150, 172]]} sw={2.4} color="#ffffff" jitter={0} />
      {!bare && (
        <>
          <Drop x={190} y={70} s={0.6} rot={14} />
          <Drop x={70} y={30} s={0.5} rot={-10} />
        </>
      )}
    </>
  );
};

// ───────────────────────────── 301 HOUND OF THE SEA · spook

const DF = { body: '#d8c39c', belly: '#f3ead6', spot: '#6e5440', fin: '#c4ad84', ear: '#b39a70', eye: '#cfe39a', ghost: '#e3d6ff', wood: '#a8743a', wood2: '#7a5230' };

const dogfish2: Recipe = ({ bare }) => (
  <>
    {!bare && (
      <>
        <Wisp x={180} y={22} s={0.7} rot={10} />
        <Sparkle x={24} y={40} s={0.45} fill="#e3d6ff" />
      </>
    )}
    {/* the ghost body, diving down-left and fraying into fog */}
    <Shape pts={[[110, 62], [76, 76], [50, 100], [30, 130], [16, 160], [4, 188], [20, 176], [22, 196], [36, 174], [46, 192], [52, 164], [70, 136], [100, 116]]} fill={DF.ghost} sketch />
    <Shape pts={[[110, 62], [80, 78], [58, 104], [44, 130], [62, 128], [76, 112], [104, 104]]} fill={DF.body} />
    {/* dorsal fins down the back */}
    <Shape pts={[[78, 78], [82, 52], [96, 70]]} fill={DF.fin} tension={0.5} />
    <Shape pts={[[52, 102], [48, 80], [62, 92]]} fill={DF.fin} tension={0.5} />
    {[[70, 96], [84, 92], [62, 112], [94, 84], [56, 122], [78, 104], [100, 98]].map(([x, y], i) => (
      <Dot key={i} cx={x} cy={y} r={2.4} fill={DF.spot} />
    ))}
    {/* woof from somewhere inside */}
    <Txt x={44} y={160} size={14} rot={-50} fill="#8b6fd6">WOOF</Txt>
    {/* big doggy-shark head */}
    <Blob cx={134} cy={76} rx={46} ry={34} fill={DF.body} sketch />
    <Patch cx={142} cy={98} rx={34} ry={8} fill={DF.belly} />
    {[[110, 60], [124, 52], [100, 78], [150, 50], [114, 72]].map(([x, y], i) => (
      <Dot key={i} cx={x} cy={y} r={2.6} fill={DF.spot} />
    ))}
    {[108, 115, 122].map((x) => (
      <Line key={x} pts={[[x, 82], [x - 2, 90], [x, 98]]} sw={2} opacity={0.7} jitter={0} />
    ))}
    {/* floppy ear-fin */}
    <Shape pts={[[132, 46], [146, 42], [140, 66], [128, 82], [120, 72], [124, 58]]} fill={DF.ear} />
    {/* glowing catshark eye */}
    <Dot cx={162} cy={68} r={16} fill="#c9b3ff" glow opacity={0.55} />
    <Blob cx={162} cy={68} rx={11} ry={9.5} fill="#fff" sw={3.2} wob={0.03} />
    <Dot cx={163} cy={69} r={7} fill={DF.eye} />
    <Blob cx={164} cy={69} rx={2} ry={6} fill="#1d1a2b" sw={1.4} />
    <Blob cx={182} cy={72} rx={6} ry={5} fill="#3b3848" sw={2.4} />
    {/* the shipwreck, carried like a stick */}
    <Line pts={[[98, 110], [84, 60]]} sw={4} jitter={0.3} />
    <Shape pts={[[86, 66], [72, 74], [80, 90], [70, 98], [90, 98]]} fill="#efe6d2" sw={2.8} />
    <Ink d="M80,104 L200,104 L192,132 Q140,140 92,130 Z" fill={DF.wood} sw={3.6} />
    <Line pts={[[86, 114], [194, 114]]} sw={2} color={DF.wood2} jitter={0} />
    <Line pts={[[90, 124], [190, 122]]} sw={2} color={DF.wood2} jitter={0} />
    <Poly pts={[[132, 118], [142, 116], [140, 128], [130, 128]]} fill="#3b3848" sw={2.2} />
    <Line pts={[[188, 104], [196, 92]]} sw={3} jitter={0.3} />
    <Line pts={[[110, 132], [106, 146], [112, 158]]} sw={2} color="#6fbf6a" jitter={0.3} />
    {/* jaws clamped over it */}
    <Ink d="M146,96 Q166,104 188,88 L190,102 Q168,108 150,104Z" fill={DF.body} sw={3} />
    {[154, 162, 170, 178].map((x) => (
      <Poly key={x} pts={[[x, 102], [x + 6, 102], [x + 3, 109]]} fill="#ffffff" sw={1.6} />
    ))}
    <Ink d="M146,134 Q166,128 188,136 L184,146 Q166,142 150,144Z" fill={DF.body} sw={3} />
    <Blush x={150} y={88} r={4.5} />
    <Ticks x={196} y={118} r={12} n={3} from={-60} to={60} len={5} />
  </>
);

// ───────────────────────────── 302 SUPERSTAR · zap

const SF = { body: '#ffa24d', bump: '#ffd08a', aura: '#fff36b' };

const starfish2: Recipe = ({ bare }) => {
  const c: P = [100, 106];
  const tips: P[] = [[100, 20], [186, 72], [152, 184], [52, 186], [22, 52]];
  const ang = (p: P) => Math.atan2(p[1] - c[1], p[0] - c[0]);
  const pts: P[] = [];
  tips.forEach((t, i) => {
    pts.push(t);
    const n = tips[(i + 1) % tips.length];
    let a1 = ang(t), a2 = ang(n);
    if (a2 < a1) a2 += Math.PI * 2;
    const m = (a1 + a2) / 2;
    pts.push([c[0] + Math.cos(m) * 34, c[1] + Math.sin(m) * 34]);
  });
  return (
    <>
      <Dot cx={100} cy={104} r={92} fill={SF.aura} glow opacity={0.28} />
      {!bare && (
        <>
          <Bolt x={170} y={28} s={0.7} rot={16} />
          <Sparkle x={30} y={150} s={0.6} />
          <Sparkle x={184} y={140} s={0.45} />
        </>
      )}
      <Shape pts={pts} fill={SF.body} tension={0.45} sketch />
      {/* every arm a lightning bolt */}
      {tips.map(([x, y], i) => {
        const dx = x - c[0], dy = y - c[1];
        const L = Math.hypot(dx, dy), nx = -dy / L, ny = dx / L;
        const at = (t: number, o: number): P => [c[0] + dx * t + nx * o, c[1] + dy * t + ny * o];
        return <Crackle key={i} pts={[at(0.42, 0), at(0.55, 5), at(0.62, -5), at(0.75, 4), at(0.86, 0)]} sw={3} />;
      })}
      {[[72, 82], [128, 86], [86, 138], [118, 140], [100, 64]].map(([x, y], i) => (
        <Dot key={i} cx={x} cy={y} r={3.2} fill={SF.bump} ring={1.4} />
      ))}
      {/* star shades */}
      <Line pts={[[66, 96], [134, 96]]} sw={4} jitter={0} />
      <Poly pts={[[70, 92], [96, 92], [94, 108], [74, 110]]} fill="#2f2c3a" sw={3} />
      <Poly pts={[[104, 92], [130, 92], [126, 110], [106, 108]]} fill="#2f2c3a" sw={3} />
      <Line pts={[[76, 96], [84, 96]]} sw={2} color="#ffffff" jitter={0} />
      <Line pts={[[110, 96], [118, 96]]} sw={2} color="#ffffff" jitter={0} />
      <Mouth x={100} y={122} w={22} kind="grin" />
      <Blush x={72} y={118} />
      <Blush x={128} y={118} />
      {/* marker pen in one arm... */}
      <g transform="rotate(-30 24 46)">
        <Poly pts={[[18, 26], [30, 26], [30, 58], [18, 58]]} fill="#2f2c3a" sw={3} />
        <Poly pts={[[19, 26], [29, 26], [24, 16]]} fill="#ff5a8a" sw={2.4} />
      </g>
      {/* ...and a signed autograph in another */}
      <g transform="rotate(12 184 74)">
        <Poly pts={[[166, 56], [198, 56], [198, 92], [166, 92]]} fill="#fffaf0" sw={3} />
        <Line pts={[[170, 76], [176, 66], [178, 78], [184, 68], [186, 80], [194, 72]]} sw={2} color="#d7263d" jitter={0.3} />
        <Line pts={[[170, 84], [192, 84]]} sw={1.4} jitter={0} />
      </g>
    </>
  );
};

// ───────────────────────────── 303 SHELL MANSION · rock

const HC = { sand: '#ecd2a4', shade: '#d9b57e', crab: '#ff8a5a', hutA: '#6fc3ff', hutB: '#ffffff' };

const hermitcrab2: Recipe = ({ bare }) => (
  <>
    {!bare && (
      <>
        <Ground x={100} y={190} w={170} />
        {/* the dream home, on the horizon */}
        <g opacity={0.8}>
          <Line pts={[[172, 74], [184, 20], [196, 74]]} sw={2.4} color="#d7263d" smoothIt={false} jitter={0} />
          <Line pts={[[176, 56], [192, 56]]} sw={2} color="#d7263d" jitter={0} />
          <Line pts={[[180, 38], [188, 38]]} sw={2} color="#d7263d" jitter={0} />
          <Line pts={[[184, 20], [184, 14]]} sw={2} color="#d7263d" jitter={0} />
        </g>
        <Pebble x={14} y={182} r={8} />
      </>
    )}
    {/* legs scuttling under the whole estate */}
    {[0, 1, 2, 3].map((i) => {
      const pts: P[] = [[34 + i * 30, 152], [26 + i * 30, 168], [30 + i * 30, 186]];
      return (
        <g key={i}>
          <Line pts={pts} sw={9} smoothIt={false} jitter={0.4} />
          <Line pts={pts} sw={5} color={HC.crab} smoothIt={false} jitter={0} />
        </g>
      );
    })}
    {/* the old whelk shell, kept as a garden feature */}
    <Shape pts={[[26, 118], [2, 92], [34, 100]]} fill={HC.shade} tension={0.5} />
    {/* sandcastle base */}
    <Poly pts={[[20, 100], [146, 100], [150, 158], [16, 158]]} fill={HC.sand} sw={4} />
    <Scribble x={60} y={140} w={50} h={10} n={8} color={HC.shade} opacity={0.7} />
    {/* bucket-shaped turret */}
    <Poly pts={[[20, 100], [24, 60], [56, 60], [60, 100]]} fill={HC.shade} sw={4} />
    <Poly pts={[[20, 62], [20, 50], [28, 50], [28, 56], [36, 56], [36, 50], [44, 50], [44, 56], [52, 56], [52, 50], [60, 50], [60, 62]]} fill={HC.shade} sw={3.2} />
    {/* tall keep with a flag */}
    <Poly pts={[[66, 100], [70, 34], [102, 34], [106, 100]]} fill={HC.sand} sw={4} />
    <Poly pts={[[66, 36], [66, 24], [74, 24], [74, 30], [82, 30], [82, 24], [90, 24], [90, 30], [98, 30], [98, 24], [106, 24], [106, 36]]} fill={HC.sand} sw={3.2} />
    <Line pts={[[86, 24], [86, 6]]} sw={2.4} jitter={0} />
    <Poly pts={[[86, 6], [104, 11], [86, 16]]} fill="#ff5a5a" sw={2.2} />
    {/* the window with pink curtains, now upstairs */}
    <Poly pts={[[76, 50], [96, 50], [96, 70], [76, 70]]} fill="#bfe4ff" sw={2.8} />
    <Line pts={[[86, 50], [86, 70]]} sw={1.8} jitter={0} />
    <Ink d="M76,50 Q82,58 78,70 L76,70 Z" fill="#ff9ccb" sw={1.6} offset={false} />
    <Ink d="M96,50 Q90,58 94,70 L96,70 Z" fill="#ff9ccb" sw={1.6} offset={false} />
    {/* beach hut annexe */}
    <Poly pts={[[112, 100], [112, 58], [146, 58], [146, 100]]} fill={HC.hutB} sw={4} />
    {[118, 130].map((x) => (
      <Poly key={x} pts={[[x, 60], [x + 6, 60], [x + 6, 98], [x, 98]]} fill={HC.hutA} sw={0.1} />
    ))}
    <Poly pts={[[112, 58], [112, 100], [146, 100], [146, 58]]} fill="none" sw={4} />
    <Poly pts={[[106, 60], [129, 38], [152, 60]]} fill="#ff5a5a" sw={3.6} />
    <Pebble x={40} y={132} r={6} />
    <Pebble x={100} y={140} r={5} fill="#b8956a" />
    {/* SOLD */}
    <Line pts={[[36, 100], [36, 78]]} sw={2.6} jitter={0} />
    <g transform="rotate(-8 36 76)">
      <Poly pts={[[18, 68], [54, 68], [54, 84], [18, 84]]} fill="#fffaf0" sw={2.8} />
      <Txt x={36} y={81} size={10} fill="#d7263d">SOLD</Txt>
    </g>
    {/* the crab, at the front door, eyeing up the Tower */}
    <Blob cx={156} cy={140} rx={28} ry={22} fill={HC.crab} sketch />
    <Line pts={[[148, 124], [144, 98]]} sw={4} />
    <Line pts={[[164, 122], [170, 96]]} sw={4} />
    <Eye x={143} y={92} r={11} kind="googly" look={[0.7, -0.7]} />
    <Eye x={171} y={90} r={11} kind="googly" look={[0.7, -0.7]} />
    <Mouth x={158} y={146} w={16} kind="grin" />
    <Blush x={142} y={140} r={4.5} />
    {/* one HUGE rock claw, one tiny one */}
    <Shape pts={[[170, 156], [186, 134], [200, 140], [194, 154], [200, 166], [184, 182], [164, 176]]} fill={HC.crab} />
    <Line pts={[[194, 154], [180, 158]]} sw={2.6} />
    <Scribble x={180} y={166} w={14} h={6} n={4} color="#c2552f" opacity={0.6} />
    <Shape pts={[[134, 156], [126, 166], [134, 172], [142, 162]]} fill={HC.crab} sw={3.2} />
  </>
);

// ───────────────────────────── 304 CURLEW WAIL · spook

const CU = { body: '#dcbf92', dark: '#9a7650', leg: '#8a9bb8', bill: '#5a4636', ghost: '#e9dcff' };

const GhostBubble = ({ x, y, r }: { x: number; y: number; r: number }) => (
  <g>
    <Blob cx={x} cy={y} rx={r} ry={r} fill={CU.ghost} sw={2.6} />
    <Dot cx={x - r * 0.3} cy={y - r * 0.1} r={r * 0.13} />
    <Dot cx={x + r * 0.3} cy={y - r * 0.1} r={r * 0.13} />
    <Dot cx={x} cy={y + r * 0.35} r={r * 0.16} />
  </g>
);

const curlew2: Recipe = ({ bare }) => (
  <>
    {!bare && (
      <>
        {/* midnight moon */}
        <Blob cx={36} cy={36} rx={18} ry={18} fill="#fff3b0" sw={3} />
        <Dot cx={42} cy={30} r={4} fill="#f0dc8a" />
        {/* marsh reeds */}
        {[[22, 188], [32, 190], [170, 188], [182, 190]].map(([x, y], i) => (
          <Line key={i} pts={[[x, y], [x + (i % 2 ? 4 : -4), y - 30]]} sw={2.6} />
        ))}
        <Txt x={60} y={78} size={13} rot={-24} fill="#7d5fb8">cur-LEEEEE</Txt>
      </>
    )}
    {/* tattered ghost wings, spread wide */}
    <Poly pts={[[84, 120], [50, 96], [14, 92], [28, 108], [6, 118], [30, 126], [12, 142], [44, 138], [40, 156], [80, 140]]} fill={CU.ghost} sw={4} />
    <Poly pts={[[110, 124], [150, 112], [192, 118], [176, 130], [198, 142], [170, 144], [186, 162], [150, 152], [116, 146]]} fill={CU.ghost} sw={4} />
    <Line pts={[[30, 112], [70, 120]]} sw={2} color={CU.dark} jitter={0.4} opacity={0.7} />
    <Line pts={[[160, 128], [124, 134]]} sw={2} color={CU.dark} jitter={0.4} opacity={0.7} />
    {/* legs fading out */}
    <BirdLeg x={88} y={160} len={22} fill={CU.leg} toe={7} lean={-3} />
    <BirdLeg x={106} y={160} len={22} fill={CU.leg} toe={7} lean={3} />
    {/* body, tail dissolving into wisps */}
    <Shape pts={[[70, 150], [60, 172], [72, 166], [74, 182], [86, 168], [96, 180]]} fill={CU.ghost} />
    <Blob cx={96} cy={136} rx={34} ry={30} fill={CU.body} sketch />
    {[[84, 144], [100, 150], [110, 136], [92, 130], [76, 136]].map(([x, y], i) => (
      <Line key={i} pts={[[x, y], [x + 2, y + 6]]} sw={2.4} color={CU.dark} jitter={0.3} />
    ))}
    {/* neck stretched up, head thrown back */}
    <Ink d="M82,118 Q84,86 96,70 L118,78 Q108,96 112,120Z" fill={CU.body} />
    <Blob cx={108} cy={68} rx={22} ry={20} fill={CU.body} sketch />
    <Line pts={[[92, 58], [104, 50], [118, 54]]} sw={2.2} color={CU.dark} jitter={0.4} />
    {/* the great curved bill aimed at the moon, wailing */}
    <Ink d="M124,60 Q160,34 186,44 Q192,50 186,54 Q160,48 128,72 Z" fill={CU.bill} sw={3.4} />
    <Ink d="M128,78 Q156,66 182,74 Q186,80 180,80 Q156,76 130,86 Z" fill={CU.bill} sw={3} />
    <Eye x={102} y={66} r={10} kind="pale" look={[0.4, -0.5]} />
    <Eye x={118} y={64} r={8} kind="pale" look={[0.4, -0.5]} />
    <Blush x={100} y={82} r={5} />
    {/* the call, bubbling up full of tiny ghosts */}
    <GhostBubble x={192} y={46} r={7} />
    <GhostBubble x={168} y={84} r={11} />
    <GhostBubble x={190} y={92} r={6} />
    <Ticks x={180} y={40} r={14} n={3} from={-60} to={60} len={6} />
  </>
);

export const FY_S_RECIPES: Record<string, Recipe> = {
  toad2, shrimp2, oystercatcher2, eider2, shorecrab2, harbourseal2, turnstone2, plaice2, dogfish2, starfish2, hermitcrab2, curlew2,
};
export const FY_S_SCENES: Record<string, Scene> = {};
