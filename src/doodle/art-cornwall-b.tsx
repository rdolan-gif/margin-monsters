// Doodle recipes and scene art for Set 1 completion (milestone 5): cornwall, part b.
import type { Recipe } from './monsters';
import type { Scene } from './scenekit';
import {
  Blob, Blush, Bolt, Drop, Eye, Flame, Ground, Icicle, Ink, Leaf, Line, Mouth, Pebble, Poly, Scribble, Shape, Snowflake, Sparkle, Ticks, blob, smooth, usePen,
} from './parts';
import { Cloud, FarGull, Mon, Ripples, Sky, Sun, Tone, Water } from './scenekit';

type P = [number, number];

/** A plain un-outlined tone patch (goes through the pen, so the red pen pales it). */
function Patch({ d, fill, opacity }: { d: string; fill: string; opacity?: number }) {
  const pen = usePen();
  return <path d={d} fill={pen.fill(fill)} opacity={opacity} />;
}

/** A tapering tube (tentacles, eel bodies, curly tails) as a closed path around a centreline. */
function tube(pts: P[], w0: number, w1: number) {
  const n = pts.length;
  const L: P[] = [];
  const R: P[] = [];
  pts.forEach((p, i) => {
    const a = pts[Math.max(0, i - 1)];
    const b = pts[Math.min(n - 1, i + 1)];
    let tx = b[0] - a[0];
    let ty = b[1] - a[1];
    const len = Math.hypot(tx, ty) || 1;
    tx /= len;
    ty /= len;
    const w = (w0 + ((w1 - w0) * i) / (n - 1)) / 2;
    L.push([p[0] - ty * w, p[1] + tx * w]);
    R.push([p[0] + ty * w, p[1] - tx * w]);
  });
  return smooth([...L, ...R.reverse()], true);
}

/** Points along a polyline with alternating side-steps: a zig-zag that follows a curve. */
function zigzag(pts: P[], steps: number, amp: number): P[] {
  const out: P[] = [];
  for (let s = 0; s <= steps; s++) {
    const t = (s / steps) * (pts.length - 1);
    const i = Math.min(pts.length - 2, Math.floor(t));
    const k = t - i;
    const [ax, ay] = pts[i];
    const [bx, by] = pts[i + 1];
    const len = Math.hypot(bx - ax, by - ay) || 1;
    const nx = -(by - ay) / len;
    const ny = (bx - ax) / len;
    const side = s === 0 || s === steps ? 0 : s % 2 ? amp : -amp;
    out.push([ax + (bx - ax) * k + nx * side, ay + (by - ay) * k + ny * side]);
  }
  return out;
}

/** A doodled music note. */
function Note({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <Line pts={[[5, 6], [5, -14], [12, -10]]} sw={2.6} jitter={0} smoothIt={false} />
      <Blob cx={1} cy={7} rx={5} ry={4} fill="#1d1a2b" sw={2} rot={-20} />
    </g>
  );
}

// ───────────────────────────── 031 GLOW-WORM · zap · "Bum Torch"

const glowworm: Recipe = ({ bare }) => {
  // tail tip first (it sticks up in the air), head last (on top)
  const segs: [number, number, number, boolean][] = [
    [150, 58, 16, true],
    [146, 80, 17, true],
    [138, 102, 18, true],
    [124, 124, 19, false],
    [106, 142, 19, false],
    [86, 154, 19, false],
    [66, 160, 19, false],
  ];
  return (
    <>
      {!bare && <Ground x={96} y={188} w={130} />}
      {/* the glow */}
      <Patch d={blob(148, 78, 44, 46, { wob: 0.08, seed: 31 })} fill="#fff7a0" opacity={0.55} />
      <Patch d={blob(146, 80, 30, 36, { wob: 0.08, seed: 32 })} fill="#fff27a" opacity={0.5} />
      {/* six stubby legs at the front */}
      {[52, 66, 80].map((x) => (
        <Line key={x} pts={[[x, 170], [x - 4, 182], [x - 8, 184]]} sw={4} />
      ))}
      {segs.map(([x, y, r, glow], i) => (
        <g key={i}>
          <Blob cx={x} cy={y} rx={r} ry={r * 0.9} fill={glow ? '#f4ff7d' : '#b49880'} sw={4} />
          {!glow && (
            <>
              <circle cx={x - r * 0.45} cy={y + r * 0.45} r={3} fill="#f6c99a" stroke="#1d1a2b" strokeWidth={1.4} />
              <circle cx={x + r * 0.45} cy={y + r * 0.45} r={3} fill="#f6c99a" stroke="#1d1a2b" strokeWidth={1.4} />
            </>
          )}
          {glow && <Line pts={[[x - r * 0.5, y - r * 0.4], [x - r * 0.2, y - r * 0.6]]} sw={2.4} color="#ffffff" jitter={0} />}
        </g>
      ))}
      <Scribble x={92} y={146} w={24} h={7} color="#7d6552" opacity={0.5} />
      {/* head: proud, looking back at its own bum */}
      <Line pts={[[34, 140], [26, 124], [20, 120]]} sw={3} />
      <Line pts={[[50, 138], [54, 122], [60, 118]]} sw={3} />
      <Blob cx={42} cy={158} rx={25} ry={22} fill="#c4a890" sketch />
      <Eye x={32} y={152} r={10} kind="googly" look={[0.7, -0.7]} />
      <Eye x={54} y={150} r={9} kind="googly" look={[0.7, -0.7]} />
      <Mouth x={42} y={170} w={14} kind="grin" />
      <Blush x={24} y={168} r={5} />
      <Blush x={62} y={166} r={4.5} />
      {/* the spark */}
      <Ticks x={148} y={60} r={24} n={6} from={-170} to={10} len={8} />
      <Bolt x={180} y={34} s={0.6} rot={22} />
      <Bolt x={112} y={44} s={0.5} rot={-24} />
      {!bare && (
        <>
          <Sparkle x={34} y={40} s={0.55} />
          <Sparkle x={182} y={128} s={0.45} />
          <Bolt x={24} y={86} s={0.55} rot={-10} />
        </>
      )}
    </>
  );
};

// ───────────────────────────── 032 OIL BEETLE · blaze · "Oil Be Back"

const oilbeetle: Recipe = ({ bare }) => (
  <>
    {!bare && <Ground x={104} y={188} w={140} />}
    {/* far legs */}
    <Line pts={[[84, 140], [92, 162], [86, 184]]} sw={4} opacity={0.6} />
    <Line pts={[[112, 146], [126, 164], [124, 184]]} sw={4} opacity={0.6} />
    <Line pts={[[142, 146], [162, 162], [168, 184]]} sw={4} opacity={0.6} />
    {/* huge swollen abdomen, glowing like a fryer */}
    <Blob cx={124} cy={122} rx={56} ry={44} fill="#3d3b55" sketch />
    {[104, 126, 148].map((x) => (
      <Line key={x} pts={[[x, 82], [x + 8, 122], [x, 162]]} sw={3.6} color="#ff9f5a" jitter={0.4} />
    ))}
    <Scribble x={130} y={140} w={24} h={8} color="#b39cf2" opacity={0.5} />
    {/* stumpy wing cases */}
    <Shape pts={[[66, 96], [96, 80], [118, 88], [114, 114], [80, 120]]} fill="#4c4a68" />
    <Line pts={[[82, 96], [104, 90]]} sw={2.4} color="#b39cf2" jitter={0.3} />
    {/* near legs, oozing hot oil from the knees */}
    <Line pts={[[70, 130], [60, 156], [52, 184]]} sw={5} />
    <Line pts={[[98, 140], [104, 164], [98, 186]]} sw={5} />
    <Line pts={[[130, 150], [146, 166], [148, 186]]} sw={5} />
    <Drop x={58} y={162} s={0.42} fill="#ffb35a" />
    <Drop x={106} y={170} s={0.42} fill="#ffb35a" />
    <Drop x={150} y={172} s={0.42} fill="#ffb35a" />
    <Line pts={[[44, 160], [40, 154]]} sw={2} opacity={0.6} />
    <Line pts={[[160, 170], [166, 164]]} sw={2} opacity={0.6} />
    {/* thorax and head */}
    <Blob cx={62} cy={104} rx={20} ry={22} fill="#3d3b55" />
    {/* beady antennae */}
    {[
      [[34, 92], [24, 70], [30, 48], [22, 30]],
      [[48, 88], [52, 64], [66, 46], [64, 26]],
    ].map((pts, i) => (
      <g key={i}>
        <Line pts={pts as P[]} sw={3} />
        {(pts as P[]).slice(1).map(([x, y], j) => (
          <circle key={j} cx={x} cy={y} r={4} fill="#3d3b55" stroke="#1d1a2b" strokeWidth={2} />
        ))}
      </g>
    ))}
    <Blob cx={40} cy={112} rx={24} ry={21} fill="#4a4864" sketch />
    <Eye x={34} y={104} r={10} kind="googly" look={[-0.4, 0.2]} />
    <Eye x={54} y={100} r={8} kind="googly" look={[-0.4, 0.2]} />
    <Mouth x={32} y={122} w={14} kind="tongue" />
    <Blush x={52} y={122} r={5} />
    {/* front leg holding up a chip it fried itself */}
    <Line pts={[[50, 128], [34, 146], [20, 148]]} sw={5} />
    <g transform="rotate(-30 16 138)">
      <Poly pts={[[10, 122], [22, 122], [22, 156], [10, 156]]} fill="#ffd36b" sw={3} />
      <Line pts={[[13, 128], [13, 136]]} sw={1.6} jitter={0} opacity={0.5} />
    </g>
    <Line pts={[[8, 114], [4, 104], [10, 96]]} sw={2} opacity={0.5} />
    {/* sizzling */}
    <Flame x={150} y={74} s={0.55} rot={12} />
    <Flame x={124} y={70} s={0.4} rot={-8} />
    {!bare && (
      <>
        <Flame x={182} y={50} s={0.6} rot={14} />
        <Sparkle x={96} y={28} s={0.45} />
      </>
    )}
  </>
);

// ───────────────────────────── 033 LARGE BLUE · sprout · "Out of the Blue"

const largeblue: Recipe = ({ bare }) => {
  const fore: P[] = [[104, 98], [124, 62], [156, 38], [186, 44], [184, 78], [154, 104], [108, 108]];
  const hind: P[] = [[106, 110], [150, 112], [172, 130], [162, 156], [136, 162], [112, 136]];
  return (
    <>
      {!bare && <Ground x={100} y={190} w={130} />}
      {/* wild thyme sprig to perch on */}
      <Line pts={[[22, 182], [70, 176], [120, 174], [176, 178]]} sw={5} color="#8a6f55" />
      <Line pts={[[22, 182], [70, 176], [120, 174], [176, 178]]} sw={1.6} jitter={0} />
      {[[40, 178, -60], [64, 176, -120], [140, 175, -60], [160, 177, -120]].map(([x, y, r], i) => (
        <Leaf key={i} x={x} y={y} s={0.6} rot={r} fill="#8fd67a" />
      ))}
      {/* wings: the hind edges sprouting into leaves */}
      {[-1, 1].map((s) => {
        const X = (p: P) => [100 + s * (p[0] - 100), p[1]] as P;
        return (
          <g key={s}>
            <Leaf x={100 + s * 156} y={158} s={1.1} rot={s > 0 ? 50 : 130 - 180 + 180} fill="#9be38f" />
            <Leaf x={100 + s * 168} y={140} s={0.9} rot={s > 0 ? 10 : 170} fill="#b6ec8a" />
            <Shape pts={hind.map(X)} fill="#9cc6ff" />
            <Shape pts={fore.map(X)} fill="#9cc6ff" sketch />
            <Patch d={smooth([X([108, 100]), X([126, 70]), X([150, 56]), X([150, 84]), X([120, 104])], true)} fill="#c8e0ff" />
            <Line pts={[X([110, 102]), X([140, 76]), X([170, 56])]} sw={2.4} color="#4f9a5a" jitter={0.3} />
            <Line pts={[X([112, 120]), X([140, 132]), X([156, 150])]} sw={2.4} color="#4f9a5a" jitter={0.3} />
            {[[150, 70], [162, 80], [142, 86], [140, 136]].map((p, i) => {
              const [x, y] = X(p as P);
              return <circle key={i} cx={x} cy={y} r={3.6} fill="#1d1a2b" />;
            })}
          </g>
        );
      })}
      {/* little legs gripping the thyme */}
      <Line pts={[[94, 140], [88, 160], [86, 174]]} sw={3} />
      <Line pts={[[106, 140], [112, 160], [114, 174]]} sw={3} />
      {/* fuzzy body and head */}
      <Blob cx={100} cy={118} rx={10} ry={32} fill="#8d97b8" />
      <Scribble x={94} y={110} w={12} h={6} n={4} color="#e9eefb" opacity={0.7} rot={90} />
      <Line pts={[[94, 56], [84, 34], [76, 26]]} sw={2.8} />
      <Line pts={[[106, 56], [116, 34], [124, 26]]} sw={2.8} />
      <Blob cx={76} cy={24} rx={5} ry={4} fill="#1d1a2b" sw={2} />
      <Blob cx={124} cy={24} rx={5} ry={4} fill="#1d1a2b" sw={2} />
      <Blob cx={100} cy={72} rx={18} ry={17} fill="#a7b0cc" sketch />
      <Eye x={92} y={70} r={7.5} kind="shifty" look={[0.5, 0.4]} lid="#a7b0cc" />
      <Eye x={108} y={70} r={7.5} kind="shifty" look={[0.5, 0.4]} lid="#a7b0cc" />
      <Mouth x={100} y={83} w={10} kind="smirk" />
      <Blush x={86} y={82} r={4} />
      <Blush x={114} y={82} r={4} />
      {/* thyme flowers */}
      {[[44, 170], [52, 166], [48, 172], [150, 168], [158, 170], [154, 164]].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={3.4} fill="#f1a7dd" stroke="#1d1a2b" strokeWidth={1.6} />
      ))}
      {/* a confused ant who raised it */}
      <g>
        <Blob cx={172} cy={168} rx={5} ry={4} fill="#5a4a46" sw={2} />
        <Blob cx={180} cy={166} rx={4} ry={4} fill="#5a4a46" sw={2} />
        <Blob cx={187} cy={163} rx={4} ry={3.6} fill="#5a4a46" sw={2} />
        <Line pts={[[188, 160], [192, 152]]} sw={1.6} jitter={0} />
        <Line pts={[[186, 160], [184, 152]]} sw={1.6} jitter={0} />
        <circle cx={189} cy={162} r={1.6} fill="#fff" />
        <text x={186} y={148} fontSize={12} fontFamily="Permanent Marker, cursive" textAnchor="middle" fill="#1d1a2b">?</text>
      </g>
      {!bare && (
        <>
          <Leaf x={20} y={40} s={1} rot={-30} />
          <Sparkle x={176} y={18} s={0.45} />
        </>
      )}
    </>
  );
};

// ───────────────────────────── 034 COMMON OCTOPUS · spook · "Eight Frights"

const octopus: Recipe = ({ bare }) => {
  const back: P[][] = [
    [[86, 116], [72, 140], [50, 156], [42, 178]],
    [[112, 116], [130, 146], [148, 170], [164, 180]],
  ];
  const front: P[][] = [
    [[70, 110], [48, 124], [28, 146], [20, 168], [32, 178], [40, 168]],
    [[82, 118], [70, 146], [62, 170], [74, 184], [84, 176]],
    [[96, 122], [92, 152], [94, 176], [108, 184]],
    [[108, 122], [116, 150], [124, 172], [140, 180]],
    [[122, 116], [144, 132], [164, 152], [180, 164], [186, 152]],
  ];
  const suckers = (pts: P[]) =>
    pts.slice(1, -1).map(([x, y], i) => <circle key={i} cx={x} cy={y + 4} r={2.6} fill="#f6ecff" stroke="#1d1a2b" strokeWidth={1.4} />);
  return (
    <>
      {!bare && <Ground x={100} y={188} w={160} />}
      {/* the ghost-shaped ink cloud alibi */}
      <Shape pts={[[30, 20], [50, 26], [56, 48], [58, 74], [46, 68], [38, 80], [28, 68], [16, 78], [14, 56], [12, 34]]} fill="#7a6a9c" />
      <Blob cx={28} cy={44} rx={4} ry={5} fill="#fff" sw={1.6} />
      <Blob cx={42} cy={44} rx={4} ry={5} fill="#fff" sw={1.6} />
      <Blob cx={35} cy={58} rx={3} ry={4} fill="#3a2d52" sw={1.6} />
      <Ink d="M58,70 Q66,84 72,90" fill="none" sw={2.4} />
      {back.map((pts, i) => (
        <Ink key={i} d={tube(pts, 18, 5)} fill="#b89ad8" sw={3.6} />
      ))}
      {/* the arm with the pasty in it */}
      <Ink d={tube([[124, 104], [148, 94], [162, 78], [166, 60]], 17, 9)} fill="#cdb0ec" sw={3.6} />
      <g transform="rotate(-12 170 50)">
        <Ink d="M146,58 Q148,30 172,28 Q196,30 196,58Z" fill="#f5c26b" sw={3.6} />
        {[152, 160, 168, 176, 184, 190].map((x, i) => (
          <Line key={x} pts={[[x - 2, 38 - (i === 0 || i === 5 ? -6 : 0) + Math.abs(i - 2.5) * 2 - 4], [x + 2, 34 - (i === 0 || i === 5 ? -6 : 0) + Math.abs(i - 2.5) * 2 - 4]]} sw={2} jitter={0} />
        ))}
        <Scribble x={156} y={46} w={22} h={5} color="#c98a3a" opacity={0.6} />
      </g>
      <Ink d={tube([[160, 70], [162, 60]], 10, 10)} fill="#cdb0ec" sw={0} />
      {front.map((pts, i) => (
        <g key={i}>
          <Ink d={tube(pts, 19, 5)} fill="#cdb0ec" sw={3.8} />
          {suckers(pts)}
        </g>
      ))}
      {/* the big brainy mantle */}
      <Ink d={blob(100, 64, 44, 50, { pinch: -0.25, wob: 0.04, seed: 34 })} fill="#d6bdf3" sketch />
      {[[80, 34], [118, 30], [128, 56], [74, 60], [102, 22]].map(([x, y], i) => (
        <Blob key={i} cx={x} cy={y} rx={5 + (i % 2) * 2} ry={4 + (i % 2)} fill="#b294de" sw={2} />
      ))}
      <Scribble x={110} y={70} w={20} h={7} color="#8d6cc4" opacity={0.5} />
      {/* face: guilty as anything */}
      <Eye x={82} y={98} r={12} kind="shifty" look={[0.8, 0]} lid="#d6bdf3" />
      <Eye x={118} y={98} r={12} kind="shifty" look={[0.8, 0]} lid="#d6bdf3" />
      <Mouth x={100} y={118} w={14} kind="smirk" />
      <Blush x={68} y={114} r={5} />
      <Blush x={132} y={114} r={5} />
      <Line pts={[[156, 84], [148, 92]]} sw={2.4} opacity={0.6} />
      {!bare && (
        <>
          <Sparkle x={182} y={104} s={0.45} fill="#e3d6ff" />
          <Drop x={190} y={128} s={0.45} fill="#c9b3f0" />
        </>
      )}
    </>
  );
};

// ───────────────────────────── 035 CONGER EEL · zap · "Conga Eel"

const conger: Recipe = ({ bare }) => {
  const spine: P[] = [[12, 166], [36, 182], [72, 180], [100, 160], [104, 128], [92, 102], [100, 78], [122, 64]];
  return (
    <>
      {!bare && <Ground x={90} y={190} w={150} />}
      {/* the long dancing body, with a fin all down its back */}
      <Ink d={tube(spine.map(([x, y]) => [x + 3, y - 6] as P), 10, 44)} fill="#c7cfdc" sw={3} />
      <Ink d={tube(spine, 8, 36)} fill="#a6b2c6" sketch />
      <Line pts={zigzag(spine.slice(0, 7), 16, 4)} sw={7} smoothIt={false} jitter={0} />
      <Line pts={zigzag(spine.slice(0, 7), 16, 4)} sw={3.6} color="#fff04d" smoothIt={false} jitter={0} />
      <Scribble x={60} y={170} w={22} h={6} color="#6e7b93" opacity={0.5} rot={-10} />
      {/* big head, gob wide open mid-"la la la" */}
      <Blob cx={138} cy={66} rx={36} ry={26} fill="#a6b2c6" sketch />
      <Ink d="M146,74 Q166,66 182,70 Q178,92 154,90 Q144,86 146,74Z" fill="#5b2236" sw={3.6} />
      <Blob cx={162} cy={84} rx={8} ry={4.5} fill="#ff8aa8" sw={2.2} />
      <Ink d="M144,72 Q164,60 186,66 Q186,72 182,72 Q164,68 146,78Z" fill="#c3cad9" sw={3.2} />
      <Eye x={140} y={52} r={11} kind="happy" />
      <Eye x={160} y={52} r={9} kind="happy" />
      <Blush x={128} y={70} r={5} />
      <Line pts={[[116, 80], [118, 90]]} sw={2.4} opacity={0.6} />
      {/* party hat */}
      <Poly pts={[[122, 44], [146, 40], [128, 8]]} fill="#fff04d" sw={3.4} />
      <Line pts={[[128, 32], [136, 28], [130, 22]]} sw={2.2} smoothIt={false} jitter={0} />
      <Blob cx={128} cy={7} rx={5} ry={5} fill="#ff8aa8" sw={2.4} />
      {/* buzzing */}
      <Bolt x={64} y={142} s={0.5} rot={-30} />
      <Bolt x={126} y={124} s={0.5} rot={20} />
      <Ticks x={20} y={168} r={14} n={3} from={150} to={240} len={7} />
      <Ticks x={140} y={60} r={42} n={3} from={-40} to={20} len={7} />
      {!bare && (
        <>
          <Note x={36} y={66} s={1} />
          <Note x={176} y={120} s={0.85} />
          <Bolt x={180} y={28} s={0.6} rot={16} />
        </>
      )}
    </>
  );
};

// ───────────────────────────── 036 BALLAN WRASSE · sprout · "Kelp Yourself"

const wrasse: Recipe = ({ bare }) => (
  <>
    {!bare && <Ground x={98} y={188} w={120} />}
    {/* tail */}
    <Shape pts={[[42, 112], [12, 82], [20, 112], [12, 144]]} fill="#78b585" />
    <Line pts={[[22, 98], [36, 110], [22, 126]]} sw={2} opacity={0.5} />
    {/* spiny dorsal fin */}
    <Poly pts={[[50, 86], [56, 66], [66, 80], [74, 60], [84, 76], [94, 56], [104, 74], [114, 58], [122, 78], [126, 90]]} fill="#9fd8a8" sw={3.6} />
    {/* bottom fins */}
    <Shape pts={[[70, 146], [76, 170], [96, 152]]} fill="#9fd8a8" sw={3.4} />
    <Shape pts={[[104, 152], [110, 176], [124, 150]]} fill="#9fd8a8" sw={3.4} />
    {/* chunky body: green back, orange belly, pale spots */}
    <Ink d={blob(100, 114, 62, 42, { wob: 0.04, seed: 36 })} fill="#8cc79a" sketch />
    <Patch d="M50,128 Q80,150 120,152 Q146,150 158,132 Q130,140 100,138 Q70,136 50,128Z" fill="#ffb98a" />
    {[[64, 100], [80, 92], [96, 100], [74, 116], [90, 112], [110, 94], [106, 116], [126, 104], [62, 130]].map(([x, y], i) => (
      <circle key={i} cx={x} cy={y} r={3.2} fill="#e9f8dc" stroke="#1d1a2b" strokeWidth={1.2} />
    ))}
    <Scribble x={74} y={136} w={30} h={6} color="#c9784a" opacity={0.5} />
    {/* pectoral fin */}
    <Shape pts={[[116, 118], [96, 108], [94, 128], [112, 132]]} fill="#b6e3be" sw={3.2} />
    {/* the seaweed fringe */}
    <Ink d={tube([[124, 76], [118, 54], [102, 42], [86, 44]], 13, 6)} fill="#6fc46a" sw={3.4} />
    <Ink d={tube([[134, 78], [138, 52], [150, 34], [166, 30]], 13, 6)} fill="#9be38f" sw={3.4} />
    <Ink d={tube([[146, 84], [160, 70], [178, 72], [186, 86]], 12, 5)} fill="#6fc46a" sw={3.4} />
    <Line pts={[[120, 64], [110, 50]]} sw={1.8} jitter={0} opacity={0.6} />
    <Line pts={[[138, 62], [146, 44]]} sw={1.8} jitter={0} opacity={0.6} />
    {/* face: big blue-ringed eye and those kissable lips */}
    <Eye x={136} y={98} r={12} kind="googly" look={[0.6, 0.2]} />
    <circle cx={136} cy={98} r={14.5} fill="none" stroke="#6cb8f0" strokeWidth={2.4} />
    <Blob cx={168} cy={114} rx={11} ry={7} fill="#ff9fb4" sw={3.4} />
    <Blob cx={166} cy={126} rx={10} ry={6.5} fill="#ff9fb4" sw={3.4} />
    <Blush x={146} y={124} r={5} />
    {/* a limpet, firmly kissed */}
    <Poly pts={[[178, 128], [192, 104], [196, 132]]} fill="#e6d7bc" sw={3.2} />
    <Line pts={[[186, 126], [192, 110]]} sw={1.6} jitter={0} opacity={0.6} />
    <Ticks x={178} y={116} r={18} n={3} from={-80} to={20} len={6} />
    {!bare && (
      <>
        <Leaf x={24} y={40} s={1.1} rot={-20} />
        <Sparkle x={60} y={36} s={0.45} />
        <Drop x={186} y={164} s={0.45} />
      </>
    )}
  </>
);

// ───────────────────────────── 037 SEAHORSE · splash · "Hold Your Horses"

const seahorse: Recipe = ({ bare }) => (
  <>
    {!bare && <Ground x={96} y={190} w={90} />}
    {/* seagrass stalk it hangs on to */}
    <Line pts={[[74, 192], [70, 150], [76, 110], [70, 80]]} sw={9} />
    <Line pts={[[74, 192], [70, 150], [76, 110], [70, 80]]} sw={4.5} color="#7fcf7a" jitter={0} />
    {/* curly tail wrapped round it */}
    <Ink d={tube([[104, 146], [100, 166], [86, 180], [66, 176], [62, 160], [76, 154], [82, 164]], 24, 6)} fill="#9fd8ff" sw={3.8} />
    {/* back fin */}
    <Shape pts={[[82, 104], [62, 96], [60, 126], [82, 128]]} fill="#d6f0ff" sw={3.2} />
    <Line pts={[[66, 104], [80, 112]]} sw={1.6} jitter={0} opacity={0.6} />
    <Line pts={[[64, 118], [80, 120]]} sw={1.6} jitter={0} opacity={0.6} />
    {/* body: head, snout, neck and dad belly */}
    <Shape
      pts={[[90, 26], [104, 34], [126, 42], [152, 44], [154, 56], [124, 60], [112, 70], [126, 92], [138, 120], [126, 148], [104, 158], [84, 140], [80, 110], [86, 82], [76, 54], [80, 34]]}
      fill="#9fd8ff"
      tension={0.8}
      sketch
    />
    {[[84, 92, 98, 86], [82, 108, 98, 104], [84, 124, 100, 122], [90, 138, 106, 136]].map(([a, b, c, d], i) => (
      <Line key={i} pts={[[a, b], [c, d]]} sw={2} jitter={0.3} opacity={0.6} />
    ))}
    {/* the pouch, full of babies */}
    <Patch d="M108,108 Q132,104 138,120 Q134,144 112,150 Q102,130 108,108Z" fill="#d6f0ff" />
    {[[114, 102, -10], [126, 98, 4], [136, 106, 16]].map(([x, y, r], i) => (
      <g key={i} transform={`rotate(${r} ${x} ${y})`}>
        <Blob cx={x} cy={y} rx={5.5} ry={6} fill="#ffe38a" sw={2.4} />
        <Line pts={[[x + 4, y - 1], [x + 10, y - 1]]} sw={4} jitter={0} />
        <Line pts={[[x + 4, y - 1], [x + 9, y - 1]]} sw={1.6} color="#ffe38a" jitter={0} />
        <circle cx={x + 1} cy={y - 2} r={1.6} fill="#1d1a2b" />
      </g>
    ))}
    <Line pts={[[106, 110], [122, 108], [140, 114]]} sw={3} />
    {/* crown */}
    <Poly pts={[[82, 30], [84, 16], [90, 24], [94, 12], [98, 26], [104, 20], [102, 34]]} fill="#ffe38a" sw={3} />
    {/* the wave mane */}
    <Ink d="M80,36 Q60,40 58,58 Q56,74 70,80 Q60,66 70,56 Q78,50 86,60 Q84,46 80,36Z" fill="#5fb8e8" sw={3.4} />
    <Line pts={[[68, 50], [62, 62], [66, 72]]} sw={2.2} color="#ffffff" jitter={0} />
    {/* tired dad face */}
    <Eye x={104} y={44} r={10} kind="sleepy" look={[0.3, 0.3]} lid="#9fd8ff" />
    <Line pts={[[96, 56], [104, 59], [112, 56]]} sw={2} opacity={0.6} />
    <Blob cx={154} cy={50} rx={3} ry={4} fill="#5b2236" sw={2} />
    <Blush x={118} y={64} r={4.5} />
    <circle cx={164} cy={38} r={3.6} fill="#e6f7ff" stroke="#1d1a2b" strokeWidth={1.6} />
    <circle cx={172} cy={26} r={2.6} fill="#e6f7ff" stroke="#1d1a2b" strokeWidth={1.4} />
    <text x={130} y={22} fontSize={12} fontFamily="Permanent Marker, cursive" fill="#1d1a2b" opacity={0.7}>z</text>
    <text x={140} y={12} fontSize={9} fontFamily="Permanent Marker, cursive" fill="#1d1a2b" opacity={0.6}>z</text>
    {!bare && (
      <>
        <Drop x={28} y={44} s={0.8} rot={-14} />
        <Drop x={174} y={150} s={0.6} rot={16} />
        <Sparkle x={36} y={130} s={0.45} fill="#d3f1ff" />
      </>
    )}
  </>
);

// ───────────────────────────── 038 OCEAN SUNFISH · blaze · "Sunny Side Up"

const sunfish: Recipe = ({ bare }) => (
  <>
    {!bare && (
      <>
        <Ground x={108} y={190} w={110} />
        <Sun x={172} y={26} r={12} />
      </>
    )}
    {/* tall fins top and bottom, frilly clavus at the back */}
    <Shape pts={[[98, 60], [92, 22], [102, 10], [124, 18], [132, 58]]} fill="#c3c9d6" />
    <Shape pts={[[98, 150], [92, 182], [106, 190], [126, 182], [130, 148]]} fill="#c3c9d6" />
    <Shape pts={[[166, 66], [182, 72], [178, 86], [190, 98], [180, 110], [190, 122], [178, 132], [182, 146], [162, 144]]} fill="#c3c9d6" tension={0.7} />
    {/* the big round body, sunburnt on top */}
    <Ink d={blob(106, 104, 66, 56, { wob: 0.03, seed: 38 })} fill="#dfe4ec" sketch />
    <Patch d="M46,86 Q60,52 104,48 Q152,48 168,84 Q140,76 104,78 Q70,80 46,86Z" fill="#ff9f8a" />
    <Line pts={[[50, 88], [80, 80], [110, 79], [140, 80], [166, 86]]} sw={1.8} jitter={0.4} opacity={0.5} />
    <Scribble x={86} y={124} w={34} h={8} n={7} color="#9aa6b8" opacity={0.55} />
    {[[132, 112], [146, 124], [124, 132]].map(([x, y], i) => (
      <circle key={i} cx={x} cy={y} r={2.4} fill="#b5bfcd" />
    ))}
    {/* peeling sunburn bits */}
    <Line pts={[[120, 62], [126, 58]]} sw={2} opacity={0.6} />
    <Line pts={[[84, 62], [90, 66]]} sw={2} opacity={0.6} />
    {/* knotted hanky hat */}
    <Ink d="M44,66 Q52,40 82,38 Q104,40 108,58 Q78,52 44,66Z" fill="#fffaf0" sw={3.4} />
    {[[60, 52], [74, 46], [88, 46], [98, 52], [66, 60]].map(([x, y], i) => (
      <circle key={i} cx={x} cy={y} r={2.4} fill="#ff6b6b" />
    ))}
    <Poly pts={[[42, 66], [32, 58], [36, 70]]} fill="#fffaf0" sw={2.6} />
    <Poly pts={[[108, 58], [118, 50], [116, 62]]} fill="#fffaf0" sw={2.6} />
    {/* face: huge round eye, tiny round mouth */}
    <Eye x={66} y={94} r={13} kind="googly" look={[-0.4, -0.6]} />
    <Line pts={[[54, 76], [66, 74], [78, 78]]} sw={3} />
    <Mouth x={46} y={118} w={12} kind="o" />
    <Blush x={70} y={120} r={7} />
    <Shape pts={[[96, 108], [80, 116], [84, 128], [100, 120]]} fill="#c3c9d6" sw={3.2} />
    {/* toasty */}
    <Flame x={112} y={14} s={0.45} rot={10} />
    <Line pts={[[140, 44], [136, 34], [142, 24]]} sw={2.2} opacity={0.6} />
    <Line pts={[[70, 32], [66, 22], [72, 12]]} sw={2.2} opacity={0.6} />
    <Ticks x={106} y={70} r={46} n={3} from={-150} to={-110} len={7} />
    {!bare && (
      <>
        <Flame x={26} y={150} s={0.55} rot={-12} />
        <Sparkle x={24} y={30} s={0.45} />
      </>
    )}
  </>
);

// ───────────────────────────── 039 BLUE SHARK · frost · "Bit Nippy"

const blueshark: Recipe = ({ bare }) => (
  <>
    {!bare && <Ground x={100} y={188} w={130} />}
    {/* tail: long top lobe */}
    <Shape pts={[[44, 102], [10, 48], [18, 46], [50, 92]]} fill="#6aa2e6" tension={0.6} />
    <Shape pts={[[42, 104], [20, 132], [30, 134], [54, 108]]} fill="#6aa2e6" tension={0.6} />
    {/* dorsal fin, frosted */}
    <Shape pts={[[96, 72], [108, 38], [116, 40], [124, 70]]} fill="#6aa2e6" tension={0.6} />
    <Icicle x={108} y={42} len={0} w={0} />
    {/* sleek body */}
    <Ink d="M192,84 Q178,62 136,62 Q90,64 40,102 Q90,118 136,114 Q178,108 192,84Z" fill="#7fb4ee" sketch />
    <Patch d="M186,92 Q170,108 136,112 Q96,116 50,104 Q96,104 136,100 Q168,98 186,92Z" fill="#f4f8ff" />
    <Scribble x={70} y={84} w={30} h={7} color="#3f6fb0" opacity={0.45} />
    {/* long scythe pectoral fin */}
    <Shape pts={[[130, 106], [100, 158], [112, 160], [148, 108]]} fill="#6aa2e6" tension={0.6} />
    <Icicle x={104} y={158} len={12} w={5} />
    <Icicle x={112} y={156} len={8} w={4} />
    {/* gills */}
    {[136, 142, 148].map((x) => (
      <Line key={x} pts={[[x, 78], [x - 2, 88], [x, 96]]} sw={2} jitter={0.2} opacity={0.6} />
    ))}
    {/* woolly scarf */}
    <Ink d="M124,64 Q132,86 124,112 L138,112 Q146,86 138,62Z" fill="#c9f2ff" sw={3.4} />
    {[[126, 74, 138, 72], [128, 90, 142, 88], [126, 104, 140, 104]].map(([a, b, c, d], i) => (
      <Line key={i} pts={[[a, b], [c, d]]} sw={4} color="#ffffff" jitter={0} />
    ))}
    <Shape pts={[[126, 108], [108, 128], [102, 140], [114, 142], [136, 112]]} fill="#c9f2ff" sw={3.2} />
    <Line pts={[[104, 140], [102, 146]]} sw={2} />
    <Line pts={[[110, 142], [110, 148]]} sw={2} />
    {/* face: chattering teeth, frosty snout */}
    <Eye x={164} y={76} r={10} kind="wide" look={[0.4, 0.2]} />
    <Line pts={[[152, 66], [164, 62], [174, 66]]} sw={2.8} />
    <Line pts={[[156, 100], [168, 96], [182, 92]]} sw={3} />
    {[160, 166, 172].map((x, i) => (
      <Poly key={x} pts={[[x, 99 - i * 1.6], [x + 5, 97 - i * 1.6], [x + 2.5, 103 - i * 1.6]]} fill="#ffffff" sw={1.6} />
    ))}
    <Blush x={160} y={90} r={5} />
    <Icicle x={184} y={92} len={10} w={4} />
    <Line pts={[[194, 74], [200, 70]]} sw={2} opacity={0.6} />
    <Line pts={[[196, 82], [204, 82]]} sw={2} opacity={0.6} />
    <Ticks x={110} y={90} r={62} n={4} from={-130} to={-50} len={7} />
    {!bare && (
      <>
        <Snowflake x={40} y={30} s={0.9} />
        <Snowflake x={168} y={150} s={0.7} />
        <Sparkle x={182} y={24} s={0.45} fill="#d3f1ff" />
      </>
    )}
  </>
);

// ───────────────────────────── 040 VELVET SWIMMING CRAB · rock · "Crush Velvet"

/** A devil-red crab eye on a stalk. */
function RedEye({ x, y }: { x: number; y: number }) {
  const pen = usePen();
  return (
    <g>
      <Blob cx={x} cy={y} rx={10} ry={10} fill="#fff" sw={3.4} />
      <circle cx={x} cy={y + 1} r={6.4} fill={pen.fill('#ff4a5a')} />
      <circle cx={x} cy={y + 1} r={3} fill={pen.ink} />
      <circle cx={x - 1.4} cy={y - 0.6} r={1} fill="#fff" />
    </g>
  );
}

const velvetcrab: Recipe = ({ bare }) => (
  <>
    {!bare && <Ground x={100} y={188} w={160} />}
    {/* walking legs in velvet pyjamas (blue stripes) */}
    {[-1, 1].map((s) =>
      [0, 1, 2].map((i) => {
        const pts: P[] = [[100 + s * 40, 134 + i * 6], [100 + s * (62 + i * 6), 146 + i * 6], [100 + s * (66 + i * 8), 182]];
        return (
          <g key={`${s}${i}`}>
            <Line pts={pts} sw={9} />
            <Line pts={pts} sw={5} color="#8a7a9a" jitter={0} />
          </g>
        );
      }),
    )}
    {/* the swimming paddles */}
    {[-1, 1].map((s) => (
      <g key={s}>
        <Line pts={[[100 + s * 46, 122], [100 + s * 74, 112]]} sw={8} />
        <Line pts={[[100 + s * 46, 122], [100 + s * 74, 112]]} sw={4} color="#8a7a9a" jitter={0} />
        <Blob cx={100 + s * 84} cy={108} rx={12} ry={7} rot={s * -20} fill="#7fb0ff" sw={3.4} />
      </g>
    ))}
    {/* granite shell with a toothy front */}
    <Poly pts={[[64, 104], [72, 96], [78, 102], [86, 94], [92, 100], [100, 92], [108, 100], [114, 94], [122, 102], [128, 96], [136, 104]]} fill="#d8cdb6" sw={3.4} />
    <Ink d={blob(100, 124, 58, 30, { wob: 0.05, seed: 40 })} fill="#d8cdb6" sketch />
    {[[76, 118], [92, 132], [116, 128], [128, 116], [104, 116], [84, 140], [122, 142], [66, 130], [138, 132]].map(([x, y], i) => (
      <circle key={i} cx={x} cy={y} r={i % 3 ? 1.8 : 2.6} fill={i % 2 ? '#8c8273' : '#f6efe0'} stroke={i % 2 ? 'none' : '#8c8273'} strokeWidth={1} />
    ))}
    <Line pts={[[72, 146], [100, 152], [128, 146]]} sw={2} jitter={0.4} opacity={0.5} />
    {/* eye stalks and red eyes, very cross */}
    <Line pts={[[90, 100], [86, 82]]} sw={4} />
    <Line pts={[[110, 100], [114, 82]]} sw={4} />
    <RedEye x={84} y={76} />
    <RedEye x={116} y={76} />
    <Line pts={[[72, 62], [92, 70]]} sw={4} />
    <Line pts={[[128, 62], [108, 70]]} sw={4} />
    <Mouth x={100} y={118} w={18} kind="wobble" />
    <Blush x={76} y={124} r={5} />
    <Blush x={124} y={124} r={5} />
    {/* arms up, each pinching a granite pebble */}
    {[-1, 1].map((s) => {
      const X = (x: number) => 100 + s * (x - 100);
      return (
        <g key={s}>
          <Line pts={[[X(56), 118], [X(36), 100], [X(30), 74]]} sw={10} />
          <Line pts={[[X(56), 118], [X(36), 100], [X(30), 74]]} sw={5.5} color="#8a7a9a" jitter={0} />
          <Line pts={[[X(46), 110], [X(40), 104]]} sw={3} color="#7fb0ff" jitter={0} />
          <Pebble x={X(30)} y={44} r={15} fill="#cfc6b8" />
          <Shape pts={[[X(22), 76], [X(14), 58], [X(18), 46], [X(26), 60], [X(30), 72]]} fill="#b9a6c9" sw={3.4} />
          <Shape pts={[[X(36), 76], [X(46), 58], [X(42), 46], [X(34), 60], [X(30), 72]]} fill="#b9a6c9" sw={3.4} />
        </g>
      );
    })}
    <Ticks x={30} y={44} r={20} n={3} from={-170} to={-100} len={6} />
    <Ticks x={170} y={44} r={20} n={3} from={-80} to={-10} len={6} />
    <Drop x={140} y={70} s={0.4} rot={20} fill="#e9f7ff" />
    {!bare && (
      <>
        <Pebble x={22} y={180} r={6} />
        <Pebble x={182} y={182} r={5} />
        <Sparkle x={100} y={20} s={0.45} />
      </>
    )}
  </>
);

export const CORNWALL_B_RECIPES: Record<string, Recipe> = {
  glowworm, oilbeetle, largeblue, octopus, conger, wrasse, seahorse, sunfish, blueshark, velvetcrab,
};

// ───────────────────────────── 038 Sunny Side Up · Rare · "Factor Fifty"

/** A head-and-shoulders holidaymaker peering over the side of the boat. */
function Tourist({ x, y, skin, hat, top, mouth = 'o' }: { x: number; y: number; skin: string; hat: string; top: string; mouth?: 'o' | 'grin' }) {
  return (
    <g>
      <Blob cx={x} cy={y + 12} rx={9} ry={8} fill={top} sw={2.6} />
      <Blob cx={x} cy={y} rx={7.5} ry={7.5} fill={skin} sw={2.6} />
      <Ink d={`M${x - 11},${y - 3} Q${x},${y - 6} ${x + 11},${y - 3} L${x + 7},${y - 5} Q${x},${y - 16} ${x - 7},${y - 5}Z`} fill={hat} sw={2.2} />
      <circle cx={x - 2.4} cy={y - 0.5} r={1.4} fill="#1d1a2b" />
      <circle cx={x + 2.6} cy={y - 0.5} r={1.4} fill="#1d1a2b" />
      {mouth === 'o' ? <Blob cx={x + 0.4} cy={y + 4} rx={1.6} ry={2.2} fill="#5b2236" sw={1} /> : <Line pts={[[x - 3, y + 3], [x, y + 5], [x + 3, y + 3]]} sw={1.6} jitter={0} />}
    </g>
  );
}

const sunfishRare: Scene = {
  w: 220,
  h: 200,
  title: 'Factor Fifty',
  draw: () => (
    <>
      <Sky w={220} h={200} top="#9fd6ff" bottom="#fff1d6" />
      <Sun x={192} y={22} r={13} />
      <Cloud x={70} y={18} s={0.7} />
      <FarGull x={130} y={26} s={0.45} />
      <FarGull x={146} y={34} s={0.35} />
      {/* a castle-topped island in the bay */}
      <Ink d="M120,66 Q132,48 150,46 Q168,48 178,66Z" fill="#a9a59b" sw={2.6} />
      <Ink d="M128,58 Q140,50 152,50 Q164,52 172,60 Q150,56 128,58Z" fill="#9bd27a" sw={2} />
      <Poly pts={[[142, 48], [158, 48], [158, 36], [154, 36], [154, 32], [150, 32], [150, 36], [146, 36], [146, 32], [142, 32]]} fill="#cfc6b8" sw={2} />
      {/* the sea */}
      <Water y={66} w={220} h={200} fill="#6fc3e8" />
      <Ripples pts={[[184, 80], [200, 96], [118, 186], [60, 182], [160, 190]]} />
      {/* the seal trip, nobody looking at the seal */}
      <Ink d="M-6,112 L96,112 L86,140 L-6,140Z" fill="#fffaf0" sw={3.2} />
      <Line pts={[[-6, 128], [90, 128]]} sw={4} color="#ff6b6b" jitter={0} />
      <Line pts={[[-6, 120], [94, 120]]} sw={1.6} jitter={0} opacity={0.5} />
      <text x={42} y={137.5} fontSize={8} fontFamily="Permanent Marker, cursive" textAnchor="middle" fill="#1d1a2b">SEAL TRIPS</text>
      <Line pts={[[6, 112], [6, 70]]} sw={2.6} jitter={0} />
      <Poly pts={[[6, 70], [24, 75], [6, 80]]} fill="#ff6b6b" sw={2} />
      {/* holidaymakers: gasping, snapping, and one with the suncream */}
      <Tourist x={18} y={94} skin="#ffd9b8" hat="#ffe38a" top="#ff9fb4" />
      <Tourist x={38} y={92} skin="#e9b48c" hat="#8fd3ff" top="#9be38f" />
      <Tourist x={58} y={94} skin="#ffd9b8" hat="#ff9f5a" top="#c9b3f0" mouth="grin" />
      <Tourist x={78} y={92} skin="#c98d66" hat="#fffaf0" top="#ffe38a" />
      <Poly pts={[[30, 98], [36, 98], [36, 104], [30, 104]]} fill="#3b3848" sw={1.6} />
      <Sparkle x={28} y={84} s={0.5} fill="#ffffff" />
      <Blob cx={52} cy={92} rx={3} ry={3} fill="#3b3848" sw={1.4} />
      <Blob cx={58} cy={92} rx={3} ry={3} fill="#3b3848" sw={1.4} />
      {/* crab net, stretched all the way out with the suncream in it */}
      <Line pts={[[84, 100], [110, 92], [132, 86]]} sw={2.6} jitter={0} />
      <Ink d="M130,82 Q140,76 148,84 Q144,100 134,96Z" fill="#fffaf0" sw={2} />
      <Poly pts={[[134, 82], [142, 82], [142, 94], [134, 94]]} fill="#ff9f5a" sw={1.8} />
      <text x={138} y={91} fontSize={4.6} fontFamily="Permanent Marker, cursive" textAnchor="middle" fill="#1d1a2b">50</text>
      <Ticks x={50} y={92} r={30} n={3} from={-140} to={-40} len={7} />
      {/* the sunfish, flat out on the surface */}
      <g transform="rotate(84 150 140)">
        <Mon id="sunfish" x={98} y={86} s={0.58} />
      </g>
      <Tone d="M96,148 Q150,140 214,146 L226,206 L90,206Z" fill="#6fc3e8" opacity={0.75} />
      <Line pts={[[98, 150], [130, 145], [160, 147], [196, 144], [216, 148]]} sw={2.2} color="#ffffff" jitter={0.4} />
      {/* the seal, sulking */}
      <Blob cx={198} cy={124} rx={10} ry={9} fill="#9b9cae" sw={2.6} />
      <circle cx={195} cy={122} r={1.6} fill="#1d1a2b" />
      <circle cx={202} cy={122} r={1.6} fill="#1d1a2b" />
      <Line pts={[[193, 118], [197, 120]]} sw={1.6} jitter={0} />
      <Line pts={[[204, 118], [200, 120]]} sw={1.6} jitter={0} />
      <Line pts={[[195, 129], [198, 127], [201, 129]]} sw={1.6} jitter={0} />
      <Line pts={[[186, 132], [210, 132]]} sw={1.8} color="#ffffff" jitter={0.3} />
      <Pebble x={30} y={184} r={0} />
    </>
  ),
};

export const CORNWALL_B_SCENES: Record<string, Scene> = {
  'sunfish-38': sunfishRare,
};
