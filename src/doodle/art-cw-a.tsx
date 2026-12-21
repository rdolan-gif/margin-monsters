// Set 2 Cornwall evolution art: the Chough and Puffin lines.
// 002 Chough Drop → 214 Chough Blast (hot-coal beak and legs, cooks a pasty with one stare)
// → 215 Kernow Phoenix (Cornwall's fire bird: flame-feathered wings, St Piran's cross on the chest).
// 003 Huff 'n' Puffin → 216 Huff 'n' Stuff (cheeks full of gale, a moustache of sand eels)
// → 217 Gale Force Puff (wears a thunderstorm as a cape, blows the beach away).
// Family looks: the chough keeps its black body, long curved red beak and red legs; the puffin keeps
// its white face disc, stripy orange beak, orange feet and white belly.
import type { Recipe } from "./monsters";
import { Blob, BirdLeg, Blush, Bolt, Eye, Flame, Ground, Ink, Line, Poly, Scribble, Shape, Sparkle, Stub, Swirl, Ticks, Wing, usePen } from "./parts";
import { Cloud, FarGull, Mon, Rain, Sky, Tone, Water, type P, type Scene } from "./scenekit";

const CH = { body: "#3b3848", wing: "#2f2c3a", feather: "#8d8aa3", beak: "#ff5a3c", hot: "#ffd36b", ember: "#ff8a3d", leg: "#ff4f3a" };
const PF = { body: "#3b3848", wing: "#2f2c3a", feather: "#8d8aa3", face: "#f4f1ea", belly: "#fffaf0", beak: "#ff8a3d", stripe: "#5e6b8a", storm: "#8391c4", stormDark: "#62709f" };

/** Un-outlined tone patch that goes through the pen. */
function Patch(p: { cx: number; cy: number; rx: number; ry: number; fill: string; opacity?: number }) {
  const pen = usePen();
  return <ellipse cx={p.cx} cy={p.cy} rx={p.rx} ry={p.ry} fill={pen.fill(p.fill)} opacity={p.opacity} />;
}

/** A soft radial glow (dropped by the red pen). */
function Glow({ id, cx, cy, rx, ry, color, opacity = 0.6 }: { id: string; cx: number; cy: number; rx: number; ry: number; color: string; opacity?: number }) {
  const pen = usePen();
  if (pen.redpen) return null;
  return (
    <>
      <defs>
        <radialGradient id={id}>
          <stop offset="0" stopColor={color} stopOpacity={0.95} />
          <stop offset="0.55" stopColor={color} stopOpacity={0.45} />
          <stop offset="1" stopColor={color} stopOpacity={0} />
        </radialGradient>
      </defs>
      <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill={`url(#${id})`} opacity={opacity} />
    </>
  );
}

/** A drifting ember: a tiny outlined spark. */
function Ember({ x, y, r = 2.6 }: { x: number; y: number; r?: number }) {
  return <Blob cx={x} cy={y} rx={r} ry={r} fill={CH.hot} sw={1.8} />;
}

/** A Cornish pasty, crimp on top. */
function Pasty({ x, y, s = 1, rot = 0, cooked = false }: { x: number; y: number; s?: number; rot?: number; cooked?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <Ink d="M-22,8 Q-24,-12 0,-14 Q24,-12 22,8 Q0,12 -22,8Z" fill={cooked ? "#d9963f" : "#efc06a"} sw={3.2} />
      <Patch cx={-6} cy={0} rx={8} ry={4} fill={cooked ? "#b8742c" : "#dca24f"} opacity={0.7} />
      {/* the crimp along the top */}
      <Line pts={[[-18, -6], [-14, -11], [-9, -9], [-4, -14], [1, -11], [6, -15], [11, -11], [16, -12], [19, -5]]} sw={2.4} jitter={0.2} />
      <Line pts={[[-10, 3], [-6, 1]]} sw={1.6} jitter={0} opacity={0.6} />
      <Line pts={[[6, 4], [10, 2]]} sw={1.6} jitter={0} opacity={0.6} />
    </g>
  );
}

// ───────────────────────────── 214 Chough Blast

/** A fiery eye: white, a glowing orange iris, a pinprick pupil. */
function HotEye({ x, y, r, look = [0, 0] }: { x: number; y: number; r: number; look?: P }) {
  const pen = usePen();
  return (
    <>
      <Blob cx={x} cy={y} rx={r} ry={r * 0.92} fill="#fffaf0" sw={3.4} />
      <circle cx={x + look[0] * r * 0.35} cy={y + look[1] * r * 0.35} r={r * 0.6} fill={pen.fill("#ff7a2a")} />
      <circle cx={x + look[0] * r * 0.42} cy={y + look[1] * r * 0.42} r={r * 0.28} fill={pen.ink} />
      <circle cx={x - r * 0.3} cy={y - r * 0.35} r={r * 0.18} fill="#fff" />
    </>
  );
}

const chough2: Recipe = ({ bare }) => (
  <>
    <Glow id="ch2-glow" cx={150} cy={110} rx={70} ry={80} color="#ff9a4a" opacity={0.5} />
    {!bare && <Ground x={104} y={190} w={110} />}
    {/* long forked tail */}
    <Shape pts={[[70, 136], [32, 166], [24, 184], [40, 176], [44, 190], [56, 172], [82, 154]]} fill={CH.wing} sw={4} />
    <Line pts={[[40, 172], [66, 150]]} sw={1.8} color={CH.feather} jitter={0} />
    {/* glowing red-hot legs */}
    <Line pts={[[86, 158], [84, 182]]} sw={11} color="#ffb36b" jitter={0} opacity={0.45} />
    <Line pts={[[108, 158], [112, 182]]} sw={11} color="#ffb36b" jitter={0} opacity={0.45} />
    <BirdLeg x={86} y={158} len={22} fill={CH.leg} toe={8} lean={-2} />
    <BirdLeg x={108} y={158} len={22} fill={CH.leg} toe={8} lean={4} />
    {/* sleek, taller body leaning in */}
    <Blob cx={94} cy={120} rx={38} ry={44} fill={CH.body} sketch pinch={0.24} rot={-8} />
    <Scribble x={84} y={128} w={24} h={10} color={CH.feather} opacity={0.55} />
    {[[90, 108], [104, 118], [92, 140]].map(([x, y], i) => (
      <Line key={i} pts={[[x - 5, y], [x, y + 5], [x + 5, y]]} sw={2} color="#9d9ab4" jitter={0.3} />
    ))}
    {/* wing raised, its feather tips smouldering */}
    <Shape pts={[[86, 96], [62, 84], [42, 70], [34, 76], [40, 90], [30, 94], [40, 104], [32, 112], [48, 116], [44, 126], [62, 124], [80, 128]]} fill={CH.wing} sw={4} />
    <Line pts={[[48, 86], [76, 106]]} sw={1.8} color={CH.feather} jitter={0} />
    <Line pts={[[46, 108], [74, 116]]} sw={1.6} color={CH.feather} jitter={0} />
    <Flame x={34} y={70} s={0.48} rot={-60} />
    <Flame x={28} y={94} s={0.42} rot={-80} />
    <Flame x={32} y={114} s={0.38} rot={-100} />
    {/* swept-back crest of flame */}
    <Flame x={84} y={36} s={0.7} rot={-40} />
    <Flame x={96} y={28} s={0.85} rot={-20} />
    <Flame x={110} y={28} s={0.62} rot={-6} />
    {/* head */}
    <Blob cx={112} cy={64} rx={32} ry={29} fill={CH.body} sketch />
    <Scribble x={92} y={70} w={14} h={8} n={4} color={CH.feather} opacity={0.5} rot={60} />
    {/* the long curved beak, glowing like a coal */}
    {!bare && <Glow id="ch2-beak" cx={162} cy={88} rx={34} ry={30} color="#ffcf5a" opacity={0.7} />}
    <Shape pts={[[136, 58], [158, 62], [178, 76], [190, 98], [186, 110], [178, 96], [160, 80], [138, 76]]} fill={CH.beak} tension={0.7} sw={4.2} />
    <Line pts={[[146, 64], [164, 70], [180, 88]]} sw={2.6} color={CH.hot} jitter={0} />
    {/* cracks in the coal */}
    <Line pts={[[156, 72], [160, 76], [158, 80]]} sw={1.6} color="#ffe9a8" jitter={0} />
    <Line pts={[[172, 84], [176, 90]]} sw={1.6} color="#ffe9a8" jitter={0} />
    {/* heat shimmering off the coal */}
    <Shimmer x={150} y={52} h={18} />
    <Shimmer x={164} y={58} h={22} />
    <Shimmer x={196} y={98} h={20} op={0.7} />
    <Ember x={192} y={78} />
    <Ember x={194} y={120} r={2} />
    {/* furious hot stare under heavy brows */}
    <GlareRays />
    <HotEye x={118} y={60} r={11.5} look={[0.6, 0.6]} />
    <HotEye x={138} y={57} r={7.6} look={[0.6, 0.6]} />
    <Line pts={[[102, 44], [114, 46], [128, 52]]} sw={4} color="#c9c6d6" jitter={0.3} />
    <Line pts={[[132, 48], [140, 45], [148, 46]]} sw={3.2} color="#c9c6d6" jitter={0.3} />
    <Blush x={102} y={80} r={6} />
    {/* the pasty, cooking where it sits */}
    <Pasty x={150} y={174} s={1.05} rot={-4} cooked />
    <Flame x={140} y={160} s={0.34} rot={-10} />
    <Flame x={162} y={158} s={0.3} rot={12} />
    {/* ...and smoking hard */}
    <Smoke x={158} y={142} r={7} />
    <Smoke x={168} y={130} r={6} />
    <Smoke x={174} y={118} r={4.6} />
    <Shimmer x={134} y={150} h={18} op={0.6} />
    {!bare && (
      <>
        <Ember x={20} y={40} />
        <Ember x={176} y={30} r={2.2} />
        <Ember x={184} y={150} />
        <Sparkle x={60} y={30} s={0.45} />
        <Sparkle x={182} y={176} s={0.4} />
      </>
    )}
  </>
);

/** Heat shimmer: a wavy vertical line rising off something hot. */
function Shimmer({ x, y, h = 22, op = 0.8, color = "#ff7a2a" }: { x: number; y: number; h?: number; op?: number; color?: string }) {
  const pts: P[] = [];
  for (let i = 0; i <= 6; i++) pts.push([x + (i % 2 ? 3 : -3), y - (i * h) / 6]);
  return <Line pts={pts} sw={2.2} color={color} jitter={0} opacity={op} />;
}

/** The glare: a hot halo round each eye with short sharp rays bursting off the rims. */
function GlareRays() {
  const pen = usePen();
  const eyes: [number, number, number, number[]][] = [
    [118, 60, 11.5, [150, 185, 215]],
    [138, 57, 7.6, [-40, -10, 20]],
  ];
  return (
    <>
      {!pen.redpen && eyes.map(([x, y, r], i) => <circle key={"h" + i} cx={x} cy={y} r={r + 6} fill="#ffcf5a" opacity={0.55} />)}
      {eyes.map(([x, y, r, angs], i) =>
        angs.map((a) => {
          const c = Math.cos((a * Math.PI) / 180), s = Math.sin((a * Math.PI) / 180);
          return (
            <g key={i + "-" + a}>
              <Line pts={[[x + c * (r + 4), y + s * (r + 4)], [x + c * (r + 13), y + s * (r + 13)]]} sw={4.6} jitter={0} />
              <Line pts={[[x + c * (r + 4), y + s * (r + 4)], [x + c * (r + 13), y + s * (r + 13)]]} sw={2.2} color="#ffcf5a" jitter={0} />
            </g>
          );
        }),
      )}
    </>
  );
}

/** A puff of smoke. */
function Smoke({ x, y, r }: { x: number; y: number; r: number }) {
  return <Blob cx={x} cy={y} rx={r} ry={r * 0.8} fill="#cfc9d6" sw={2.4} />;
}

// ───────────────────────────── 215 Kernow Phoenix

/** A black feather that bursts into flame at its outer end. Drawn along +x from the root. */
function FireFeather({ x, y, a, L, w, k }: { x: number; y: number; a: number; L: number; w: number; k: string }) {
  return (
    <g key={k} transform={`translate(${x} ${y}) rotate(${a})`}>
      <Shape
        pts={[[0, -w / 2], [L * 0.5, -w * 0.62], [L * 0.86, -w * 0.4], [L * 1.08, -w * 0.72], [L * 1.02, -w * 0.14], [L * 1.3, 0], [L * 1.02, w * 0.2], [L * 1.1, w * 0.6], [L * 0.86, w * 0.36], [L * 0.5, w * 0.6], [0, w / 2]]}
        fill="#ff6a3a"
        sw={3.6}
        tension={0.8}
      />
      <Shape pts={[[L * 0.5, -w * 0.22], [L * 0.86, -w * 0.32], [L * 1.14, 0], [L * 0.86, w * 0.28], [L * 0.5, w * 0.2]]} fill={CH.hot} sw={2.2} tension={0.8} />
      <Shape pts={[[0, -w / 2], [L * 0.26, -w * 0.6], [L * 0.4, -w * 0.1], [L * 0.36, w * 0.3], [L * 0.26, w * 0.56], [0, w / 2]]} fill={CH.wing} sw={3.6} tension={0.8} />
      <Line pts={[[L * 0.06, 0], [L * 0.3, 0]]} sw={1.6} color={CH.feather} jitter={0} />
    </g>
  );
}

/** One great burning wing, raised for take-off. Drawn on the left; `flip` mirrors it. */
function PhoenixWing({ flip }: { flip?: boolean }) {
  const wx = 42, wy = 56;
  const primaries: [number, number][] = [[172, 32], [190, 40], [208, 44], [226, 44], [244, 38]];
  const secondaries: [number, number, number, number][] = [[50, 70, 150, 30], [62, 82, 136, 34], [74, 94, 122, 34]];
  return (
    <g transform={flip ? "translate(200 0) scale(-1 1)" : undefined}>
      {secondaries.map(([x, y, a, L], i) => (
        <FireFeather key={"s" + i} k={"s" + i} x={x} y={y} a={a} L={L} w={18} />
      ))}
      {primaries.map(([a, L], i) => (
        <FireFeather key={"p" + i} k={"p" + i} x={wx} y={wy} a={a} L={L} w={17} />
      ))}
      {/* the arm */}
      <Shape pts={[[94, 92], [72, 70], [50, 50], [34, 48], [32, 62], [48, 72], [68, 96], [86, 110]]} fill="#44414f" sw={4.2} tension={0.8} />
      {[[44, 62], [58, 76], [72, 90]].map(([x, y], i) => (
        <Line key={i} pts={[[x - 6, y - 4], [x - 2, y + 4], [x + 6, y + 2]]} sw={2} color={CH.feather} jitter={0.3} />
      ))}
    </g>
  );
}

const chough3: Recipe = ({ bare }) => (
  <>
    <Glow id="ch3-glow" cx={100} cy={100} rx={112} ry={108} color="#ff8a3d" opacity={0.75} />
    <Glow id="ch3-core" cx={100} cy={96} rx={70} ry={60} color="#ffd36b" opacity={0.7} />
    <g transform="translate(0 12)">
    <PhoenixWing />
    <PhoenixWing flip />
    {/* flaming tail streamers, trailing below */}
    <Shape pts={[[90, 146], [74, 166], [80, 176], [62, 196], [86, 184], [96, 164], [100, 150]]} fill="#ff5a3c" sw={3.6} />
    <Shape pts={[[110, 146], [126, 166], [120, 176], [138, 196], [114, 184], [104, 164], [100, 150]]} fill="#ff5a3c" sw={3.6} />
    <Shape pts={[[94, 150], [92, 170], [100, 184], [98, 198], [110, 182], [108, 164], [106, 150]]} fill="#ff9f5a" sw={3.6} />
    <Line pts={[[98, 158], [100, 176]]} sw={2.4} color={CH.hot} jitter={0} />
    <Line pts={[[84, 170], [76, 186]]} sw={2.2} color={CH.hot} jitter={0} />
    <Line pts={[[116, 170], [124, 186]]} sw={2.2} color={CH.hot} jitter={0} />
    {/* red legs tucked up for flight */}
    <BirdLeg x={90} y={140} len={14} fill={CH.leg} toe={6} lean={-6} />
    <BirdLeg x={110} y={140} len={14} fill={CH.leg} toe={6} lean={6} />
    {/* body: St Piran's white cross on the black breast */}
    <Blob cx={100} cy={112} rx={32} ry={38} fill={CH.body} sketch pinch={0.22} />
    <Line pts={[[100, 92], [100, 138]]} sw={6} color="#fffaf0" jitter={0.3} />
    <Line pts={[[80, 112], [120, 112]]} sw={6} color="#fffaf0" jitter={0.3} />
    <Scribble x={84} y={130} w={12} h={7} n={3} color={CH.feather} opacity={0.5} />
    {/* the crown of fire */}
    <Flame x={80} y={34} s={0.8} rot={-36} />
    <Flame x={120} y={34} s={0.8} rot={36} />
    <Flame x={92} y={30} s={1.0} rot={-14} />
    <Flame x={108} y={30} s={1.0} rot={14} />
    <Flame x={100} y={30} s={1.2} rot={0} />
    {/* head, turned to its beak */}
    <Blob cx={100} cy={60} rx={27} ry={25} fill={CH.body} sketch />
    <Scribble x={84} y={66} w={10} h={6} n={3} color={CH.feather} opacity={0.5} rot={60} />
    <Shape pts={[[118, 56], [138, 58], [156, 70], [166, 88], [162, 96], [154, 82], [138, 72], [120, 70]]} fill={CH.beak} tension={0.7} sw={4} />
    <Line pts={[[126, 60], [142, 64], [156, 78]]} sw={2.4} color={CH.hot} jitter={0} />
    <Flame x={168} y={92} s={0.45} rot={150} />
    {/* blazing eyes */}
    <Blob cx={104} cy={56} rx={9.5} ry={8} fill={CH.hot} sw={3.2} />
    <Blob cx={120} cy={54} rx={6.5} ry={6} fill={CH.hot} sw={2.8} />
    <PupilPair />
    <Line pts={[[90, 44], [102, 46], [112, 50]]} sw={3.8} color="#c9c6d6" jitter={0.3} />
    <Line pts={[[116, 48], [122, 44], [128, 44]]} sw={3} color="#c9c6d6" jitter={0.3} />
    <Blush x={90} y={72} r={5} />
    {/* embers flung off the wings */}
    {(
      [[16, 14], [184, 14], [8, 116], [192, 114], [44, 146], [156, 146], [30, 170], [170, 172], [62, 8], [138, 8]] as P[]
    ).map(([x, y], i) => (
      <Ember key={i} x={x} y={y} r={i % 2 ? 2.2 : 2.8} />
    ))}
    </g>
    {!bare && (
      <>
        <Sparkle x={26} y={150} s={0.45} />
        <Sparkle x={176} y={152} s={0.45} />
      </>
    )}
  </>
);

function PupilPair() {
  const pen = usePen();
  return (
    <>
      <circle cx={107} cy={57} r={3.2} fill={pen.ink} />
      <circle cx={122} cy={55} r={2.3} fill={pen.ink} />
      <circle cx={101} cy={53} r={2} fill="#fff" />
    </>
  );
}

// ───────────────────────────── 216 Huff 'n' Stuff

/** A silver sand eel held crosswise in the beak, both ends drooping. `dir` 1 = head on the right. */
function SandEel({ y, span, droop, dir, w = 7 }: { y: number; span: number; droop: number; dir: 1 | -1; w?: number }) {
  const pen = usePen();
  const N = 10;
  const c: P[] = [];
  for (let i = 0; i <= N; i++) {
    const t = i / N, u = 2 * t - 1;
    c.push([100 - span + 2 * span * t, y + droop * u * u]);
  }
  if (dir === -1) c.reverse(); // c[0] = tail end, c[N] = head end
  const unit = (a: P, b: P): P => {
    const dx = a[0] - b[0], dy = a[1] - b[1], l = Math.hypot(dx, dy) || 1;
    return [dx / l, dy / l];
  };
  const [tx, ty] = c[0], [ux, uy] = unit(c[0], c[1]);
  const [hx, hy] = c[N], [vx, vy] = unit(c[N], c[N - 1]);
  const back = c.slice(1, N).map(([x, yy]): P => [x, yy - w * 0.22]);
  return (
    <>
      {/* forked tail */}
      <Poly pts={[[tx - ux * 2, ty - uy * 2], [tx + ux * 11 - uy * 8, ty + uy * 11 + ux * 8], [tx + ux * 6, ty + uy * 6], [tx + ux * 11 + uy * 8, ty + uy * 11 - ux * 8]]} fill="#b8c6d8" sw={2.2} />
      {/* the slim silver body: an ink tube */}
      <Line pts={c} sw={w + 4} jitter={0} />
      <Line pts={c} sw={w} color="#e4ecf5" jitter={0} />
      <Line pts={back} sw={1.8} color="#8096b4" jitter={0} />
      {/* head: pointy snout, a beady eye */}
      <Poly pts={[[hx - vy * (w / 2 + 1), hy + vx * (w / 2 + 1)], [hx + vx * 7, hy + vy * 7], [hx + vy * (w / 2 + 1), hy - vx * (w / 2 + 1)]]} fill="#e4ecf5" sw={2} />
      {/* gill */}
      <Line pts={[[hx - vx * 5 - vy * 3, hy - vy * 5 + vx * 3], [hx - vx * 6.5, hy - vy * 6.5], [hx - vx * 5 + vy * 3, hy - vy * 5 - vx * 3]]} sw={1.4} jitter={0} />
      <circle cx={hx - vx * 1} cy={hy - vy * 1 - 0.5} r={2.3} fill="#fff" stroke={pen.ink} strokeWidth={1.2} />
      <circle cx={hx - vx * 0.4} cy={hy - vy * 0.4 - 0.5} r={1.1} fill={pen.ink} />
    </>
  );
}

/** The puffin's grey eye-triangle markings (above and behind the eye). */
function EyeMark({ x, y, flip }: { x: number; y: number; flip?: boolean }) {
  const k = flip ? -1 : 1;
  return <Poly pts={[[x - 6 * k, y - 6], [x + 8 * k, y - 10], [x + 2 * k, y - 2]]} fill="#8d93a8" sw={2} />;
}

const puffin2: Recipe = ({ bare }) => (
  <>
    {!bare && <Ground x={100} y={190} w={116} />}
    {/* bigger orange feet */}
    <Stub x={80} y={168} w={14} h={11} fill={PF.beak} foot={PF.beak} />
    <Stub x={120} y={168} w={14} h={11} fill={PF.beak} foot={PF.beak} />
    {/* round, stuffed body */}
    <Blob cx={100} cy={130} rx={54} ry={48} fill={PF.body} sketch pinch={0.1} />
    <Blob cx={102} cy={140} rx={38} ry={34} fill={PF.belly} />
    <Scribble x={112} y={152} w={20} h={8} color="#e8e1d0" opacity={0.7} />
    {/* wings flexed up like a strongman */}
    <Shape pts={[[56, 116], [34, 104], [22, 80], [30, 70], [40, 82], [48, 74], [50, 92], [66, 108]]} fill={PF.wing} sw={4} />
    <Line pts={[[32, 82], [48, 102]]} sw={1.8} color={PF.feather} jitter={0} />
    <Shape pts={[[144, 116], [166, 104], [178, 80], [170, 70], [160, 82], [152, 74], [150, 92], [134, 108]]} fill={PF.wing} sw={4} />
    <Line pts={[[168, 82], [152, 102]]} sw={1.8} color={PF.feather} jitter={0} />
    <Ticks x={28} y={74} r={14} n={3} from={-170} to={-100} len={6} />
    <Ticks x={172} y={74} r={14} n={3} from={-80} to={-10} len={6} />
    {/* head ballooned out sideways round two gale-stuffed cheeks */}
    <Blob cx={100} cy={70} rx={52} ry={38} fill={PF.body} sketch />
    {/* one white face disc, bulging into two tight round cheeks */}
    <Ink
      d="M80,52 Q100,44 120,52 Q130,58 136,64 Q156,64 158,84 Q158,106 134,106 Q118,112 100,112 Q82,112 66,106 Q42,106 42,84 Q44,64 64,64 Q70,58 80,52Z"
      fill={PF.face}
      sw={3.4}
    />
    {/* taut shine on each cheek */}
    <Line pts={[[50, 80], [54, 72], [62, 68]]} sw={2.6} color="#ffffff" jitter={0} />
    <Line pts={[[150, 80], [146, 72], [138, 68]]} sw={2.6} color="#ffffff" jitter={0} />
    {/* the cheeks' round undersides, pushed out with air */}
    <Line pts={[[50, 98], [60, 104], [72, 104]]} sw={1.8} jitter={0.3} opacity={0.5} />
    <Line pts={[[150, 98], [140, 104], [128, 104]]} sw={1.8} jitter={0.3} opacity={0.5} />
    {/* puff lines: about to burst */}
    {[-1, 1].map((k) => (
      <g key={k}>
        <Line pts={[[100 + k * 64, 70], [100 + k * 68, 78], [100 + k * 68, 90], [100 + k * 64, 98]]} sw={6} color="#ffffff" jitter={0} opacity={0.8} />
        <Line pts={[[100 + k * 64, 70], [100 + k * 68, 78], [100 + k * 68, 90], [100 + k * 64, 98]]} sw={2.6} jitter={0.2} />
      </g>
    ))}
    <Blush x={56} y={92} r={8} />
    <Blush x={144} y={92} r={8} />
    <EyeMark x={88} y={64} flip />
    <EyeMark x={112} y={64} />
    <Eye x={88} y={68} r={8} kind="googly" look={[0.3, 0]} />
    <Eye x={112} y={68} r={8} kind="googly" look={[-0.3, 0]} />
    <Line pts={[[78, 54], [88, 56], [96, 60]]} sw={3} />
    <Line pts={[[104, 60], [112, 56], [122, 54]]} sw={3} />
    {/* big stripy beak clamped shut on a bunch of sand eels, held crosswise */}
    <Shape pts={[[88, 78], [112, 78], [118, 92], [100, 104], [82, 92]]} fill={PF.beak} tension={0.6} sw={4} />
    <Line pts={[[90, 81], [110, 81]]} sw={2.6} color={PF.stripe} jitter={0} />
    <SandEel y={92} span={46} droop={12} dir={1} />
    <SandEel y={96} span={38} droop={28} dir={-1} />
    <SandEel y={99} span={26} droop={40} dir={1} w={6.4} />
    {/* the beak tip clamping them */}
    <Shape pts={[[88, 96], [112, 96], [100, 108]]} fill={PF.beak} tension={0.5} sw={3.4} />
    <Line pts={[[93, 100], [107, 100]]} sw={2} color="#fff3b0" jitter={0} />
    {/* a little gust escaping out the side of the beak */}
    <Line pts={[[120, 96], [140, 112], [160, 112], [176, 104]]} sw={2.4} opacity={0.8} />
    <Line pts={[[120, 102], [138, 122], [168, 128]]} sw={2.2} opacity={0.6} />
    {/* ...enough to flatten a sandcastle */}
    <g transform="rotate(8 166 176)">
      <Ink d="M140,184 L146,170 L186,170 L192,184 Z" fill="#f2deaa" sw={3} />
      <Line pts={[[148, 176], [182, 176]]} sw={1.4} jitter={0.4} opacity={0.5} />
    </g>
    <g transform="rotate(48 184 150)">
      <Line pts={[[184, 150], [184, 166]]} sw={2.2} jitter={0} />
      <Poly pts={[[184, 150], [194, 154], [184, 158]]} fill="#ff6b6b" sw={2} />
    </g>
    {!bare && (
      <>
        <Sparkle x={24} y={32} s={0.45} fill="#fff" />
        <Sparkle x={176} y={36} s={0.4} fill="#fff" />
        <Swirl x={20} y={140} s={0.45} rot={-20} />
      </>
    )}
  </>
);

// ───────────────────────────── 217 Gale Force Puff

const puffin3: Recipe = ({ bare }) => (
  <>
    {/* the storm cape: a thundercloud flung out behind, billowing hard to the left */}
    <Ink
      d="M72,92 Q40,70 14,80 Q-2,92 8,108 Q-6,122 8,136 Q-4,152 12,164 Q6,182 28,182 Q40,196 60,186 Q76,194 92,184 L120,184 Q138,194 154,184 Q176,188 178,170 Q194,160 184,144 Q196,128 182,116 Q186,98 166,96 Q150,84 128,92 Z"
      fill={PF.storm}
      sw={4.4}
      sketch
    />
    <Tone d="M10,138 Q-2,152 14,164 Q8,180 28,180 Q40,192 60,184 L64,166 Q36,168 24,150Z" fill={PF.stormDark} opacity={0.85} />
    <Tone d="M178,150 Q190,160 176,170 Q170,184 154,182 L150,166 Q166,164 172,150Z" fill={PF.stormDark} opacity={0.85} />
    <Rain x0={14} x1={52} y0={112} y1={178} n={6} len={7} seed={3} />
    <Rain x0={150} x1={180} y0={120} y1={176} n={4} len={7} seed={5} />
    <Bolt x={30} y={112} s={0.75} rot={-14} />
    <Bolt x={170} y={138} s={0.5} rot={12} />
    {/* fluffy cloud collar round the shoulders */}
    {([[56, 98, 11], [72, 92, 12], [128, 92, 12], [144, 98, 11]] as [number, number, number][]).map(([x, y, r], i) => (
      <Blob key={i} cx={x} cy={y} rx={r} ry={r * 0.85} fill="#e3e7f4" sw={3.4} />
    ))}
    {/* stout orange feet planted wide */}
    <Stub x={78} y={170} w={15} h={10} fill={PF.beak} foot={PF.beak} />
    <Stub x={122} y={170} w={15} h={10} fill={PF.beak} foot={PF.beak} />
    {/* barrel chest */}
    <Blob cx={100} cy={132} rx={50} ry={46} fill={PF.body} sketch pinch={0.12} />
    <Blob cx={100} cy={140} rx={36} ry={34} fill={PF.belly} />
    {/* a lightning-bolt emblem on the chest */}
    <Bolt x={100} y={140} s={0.9} />
    {/* wings planted on the hips */}
    <Wing cx={54} cy={136} rx={12} ry={26} rot={-24} fill={PF.wing} feathers={2} featherColor={PF.feather} />
    <Wing cx={146} cy={136} rx={12} ry={26} rot={24} fill={PF.wing} feathers={2} featherColor={PF.feather} />
    {/* cape clasp: a gold cord between two sky-blue brooches */}
    <Line pts={[[66, 100], [100, 108], [134, 100]]} sw={3} color="#ffcf3d" jitter={0.3} />
    <Blob cx={66} cy={102} rx={6} ry={6} fill="#9be3ff" sw={3} />
    <Blob cx={134} cy={102} rx={6} ry={6} fill="#9be3ff" sw={3} />
    {/* a storm-cloud quiff, crackling */}
    <Bolt x={122} y={26} s={0.42} rot={24} />
    <Blob cx={84} cy={40} rx={13} ry={10} fill="#7a84a0" sw={3.4} />
    <Blob cx={116} cy={40} rx={13} ry={10} fill="#7a84a0" sw={3.4} />
    <Blob cx={100} cy={32} rx={15} ry={12} fill="#8c96b2" sw={3.4} />
    {/* head with puffed cheeks */}
    <Blob cx={100} cy={66} rx={38} ry={32} fill={PF.body} sketch />
    <Blob cx={100} cy={72} rx={30} ry={23} fill={PF.face} />
    <Blob cx={70} cy={80} rx={17} ry={15} fill={PF.face} sw={4} />
    <Blob cx={130} cy={80} rx={17} ry={15} fill={PF.face} sw={4} />
    <Blush x={68} y={86} r={6} />
    <Blush x={132} y={86} r={6} />
    <EyeMark x={88} y={62} flip />
    <EyeMark x={112} y={62} />
    <Eye x={88} y={66} r={8} kind="googly" look={[0.6, 0.1]} />
    <Eye x={112} y={66} r={8} kind="googly" look={[0.6, 0.1]} />
    <Line pts={[[76, 50], [88, 56], [97, 60]]} sw={3.4} />
    <Line pts={[[103, 60], [112, 56], [124, 50]]} sw={3.4} />
    {/* the beak, pursed and BLOWING */}
    <Shape pts={[[88, 76], [112, 76], [124, 86], [116, 100], [100, 102], [86, 92]]} fill={PF.beak} tension={0.6} sw={4} />
    <Line pts={[[88, 86], [116, 86]]} sw={2.4} color="#fff3b0" jitter={0} />
    <Line pts={[[90, 79], [112, 79]]} sw={2.6} color={PF.stripe} jitter={0} />
    {/* the gale: a roaring gust rolling out to the right, a windbreak tumbling in it */}
    <Line pts={[[124, 88], [150, 80], [176, 66], [196, 50]]} sw={3.4} />
    <Line pts={[[126, 96], [160, 100], [184, 96], [198, 88]]} sw={3.2} />
    <Line pts={[[122, 104], [146, 122], [170, 126]]} sw={2.6} opacity={0.75} />
    <Swirl x={176} y={124} s={0.6} rot={-10} />
    <g transform="rotate(-28 178 64)">
      <Poly pts={[[164, 54], [192, 54], [192, 72], [164, 72]]} fill="#ff6b8a" sw={2.6} />
      <Poly pts={[[171, 54], [178, 54], [178, 72], [171, 72]]} fill="#fffaf0" sw={1.6} />
      <Poly pts={[[185, 54], [192, 54], [192, 72], [185, 72]]} fill="#fffaf0" sw={1.6} />
      <Line pts={[[164, 72], [164, 80]]} sw={2} jitter={0} />
      <Line pts={[[192, 72], [192, 80]]} sw={2} jitter={0} />
    </g>
    {!bare && (
      <>
        <Sparkle x={20} y={30} s={0.45} fill="#fff" />
        <Sparkle x={42} y={190} s={0.35} fill="#9be3ff" />
      </>
    )}
  </>
);

export const CW_A_RECIPES: Record<string, Recipe> = { chough2, chough3, puffin2, puffin3 };

// ───────────────────────────── 215 Kernow Phoenix · Rare · "Dawn at the Engine House"

/** A Cornish tin-mine engine house: a tall stone box with an arched window and a tapering chimney. */
function EngineHouse({ x, y, s = 1, flames }: { x: number; y: number; s?: number; flames?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {/* chimney stack, brick-topped */}
      <Poly pts={[[22, 0], [34, 0], [38, 84], [18, 84]]} fill="#9a9180" sw={3.4} />
      <Poly pts={[[21, 0], [35, 0], [35.5, 12], [20.5, 12]]} fill="#b0604a" sw={3} />
      {/* the gabled house, roof long gone */}
      <Poly pts={[[-30, 40], [-6, 20], [18, 40], [18, 100], [-30, 100]]} fill="#a89e8a" sw={3.6} />
      <Ink d="M-16,64 Q-16,52 -6,52 Q4,52 4,64 L4,80 L-16,80 Z" fill="#3a3443" sw={3} offset={false} />
      <Ink d="M-26,46 L-22,46 L-22,56 L-26,56Z" fill="#3a3443" sw={2} offset={false} />
      <Line pts={[[-28, 88], [16, 88]]} sw={1.4} jitter={0.4} opacity={0.4} />
      <Line pts={[[-24, 72], [-18, 72]]} sw={1.4} jitter={0.4} opacity={0.4} />
      <Line pts={[[8, 58], [14, 58]]} sw={1.4} jitter={0.4} opacity={0.4} />
      <Line pts={[[22, 30], [32, 30]]} sw={1.4} jitter={0.4} opacity={0.4} />
      <Line pts={[[24, 54], [34, 54]]} sw={1.4} jitter={0.4} opacity={0.4} />
      {flames && (
        <>
          <Flame x={28} y={-4} s={0.9} rot={0} />
          <Flame x={20} y={-2} s={0.6} rot={-30} />
          <Flame x={36} y={-2} s={0.6} rot={30} />
        </>
      )}
    </g>
  );
}

/** A clump of yellow gorse. */
function Gorse({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <Blob cx={0} cy={0} rx={14} ry={8} fill="#5e8a4a" sw={2.6} />
      {([[-8, -4], [-2, -6], [5, -5], [10, -1], [-4, 1], [3, 0]] as P[]).map(([dx, dy], i) => (
        <circle key={i} cx={dx} cy={dy} r={2.2} fill="#ffd84a" />
      ))}
    </g>
  );
}

const chough3Rare: Scene = {
  w: 220,
  h: 200,
  title: "Dawn at the Engine House",
  draw: () => (
    <>
      <Sky w={220} h={200} top="#3b2a5e" bottom="#ffb36b" />
      {/* the dawn sun breaking on the horizon */}
      <Tone d="M-6,116 Q60,104 120,110 Q180,114 226,106 L226,136 L-6,136Z" fill="#ffd27a" opacity={0.7} />
      <Blob cx={176} cy={128} rx={24} ry={20} fill="#ffe36b" sw={3} />
      <Cloud x={40} y={34} s={0.8} fill="#a07ab0" />
      <Cloud x={190} y={50} s={0.7} fill="#c08aa0" />
      {/* the sea */}
      <Water y={128} w={220} h={200} fill="#5d79b8" amp={2.5} period={20} />
      <Line pts={[[150, 142], [176, 140], [204, 142]]} sw={2} color="#ffd27a" jitter={0} opacity={0.8} />
      <Line pts={[[160, 152], [184, 150], [198, 152]]} sw={2} color="#ffd27a" jitter={0} opacity={0.7} />
      {/* a far-off engine house on the next headland */}
      <Ink d="M-6,128 Q20,112 50,118 L60,136 L-6,140Z" fill="#6e7a5a" sw={2.6} />
      <EngineHouse x={14} y={92} s={0.32} />
      <FarGull x={200} y={100} s={0.45} />
      {/* the phoenix, rising huge out of the chimney */}
      <Glow id="ch3s-glow" cx={110} cy={92} rx={120} ry={96} color="#ffb04a" opacity={0.7} />
      <Mon id="chough3" x={12} y={-6} s={0.98} />
      {/* the cliff top and its engine house, low in front */}
      <Ink d="M-6,184 Q50,174 110,178 Q160,180 190,186 L196,206 L-6,206Z" fill="#7d9a5c" sw={3.4} />
      <Tone d="M140,182 Q176,184 188,190 L192,206 L150,206Z" fill="#6a8a4e" opacity={0.8} />
      <Ink d="M188,184 Q202,192 200,206 L184,206 Q188,196 180,186Z" fill="#8f8a7a" sw={3} />
      <EngineHouse x={97} y={158} s={0.5} flames />
      <Gorse x={34} y={190} s={0.9} />
      <Gorse x={164} y={192} s={0.8} />
    </>
  ),
};

// ───────────────────────────── 217 Gale Force Puff · Rare · "Newquay Gets Huffed"

/** A striped beach windbreak, posts and all. */
function Windbreak({ x, y, s = 1, rot = 0, a, b }: { x: number; y: number; s?: number; rot?: number; a: string; b: string }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <Poly pts={[[-20, -9], [20, -9], [20, 9], [-20, 9]]} fill={a} sw={2.6} />
      {[-12, 4].map((dx) => (
        <Poly key={dx} pts={[[dx, -9], [dx + 8, -9], [dx + 8, 9], [dx, 9]]} fill={b} sw={1.6} />
      ))}
      {[-20, 0, 20].map((dx) => (
        <Line key={dx} pts={[[dx, -12], [dx, 16]]} sw={2.4} jitter={0} />
      ))}
    </g>
  );
}

/** A beach brolly cartwheeling off. */
function Brolly({ x, y, s = 1, rot = 0, a, b }: { x: number; y: number; s?: number; rot?: number; a: string; b: string }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <Line pts={[[0, 0], [0, 26]]} sw={2.4} jitter={0} />
      <Ink d="M-18,0 Q0,-20 18,0 Q12,-3 6,0 Q0,-3 -6,0 Q-12,-3 -18,0Z" fill={a} sw={2.6} />
      <Ink d="M-6,0 Q0,-18 6,0 Q0,-3 -6,0Z" fill={b} sw={2} offset={false} />
    </g>
  );
}

/** A surfboard. */
function Board({ x, y, rot = 0, fill }: { x: number; y: number; rot?: number; fill: string }) {
  return (
    <g transform={`rotate(${rot} ${x} ${y})`}>
      <Blob cx={x} cy={y} rx={20} ry={5} fill={fill} sw={2.6} />
      <Line pts={[[x - 16, y], [x + 16, y]]} sw={1.4} jitter={0} opacity={0.6} />
    </g>
  );
}

const puffin3Rare: Scene = {
  w: 220,
  h: 200,
  title: "Newquay Gets Huffed",
  draw: () => (
    <>
      <Sky w={220} h={200} top="#55607e" bottom="#b9d4e6" />
      <Cloud x={130} y={18} s={1} fill="#7a84a0" />
      <Cloud x={196} y={40} s={0.8} fill="#8a94ae" />
      <Rain x0={100} x1={220} y0={20} y1={110} n={12} len={8} seed={11} />
      {/* the island on Towan beach, with its little house and bridge */}
      <Ink d="M150,124 Q152,96 170,92 Q190,94 192,124Z" fill="#8f8a7a" sw={3} />
      <Poly pts={[[162, 92], [172, 80], [182, 92]]} fill="#7d8597" sw={2.4} />
      <Poly pts={[[164, 92], [180, 92], [180, 100], [164, 100]]} fill="#fffaf0" sw={2.2} />
      <Line pts={[[150, 106], [130, 112], [112, 108]]} sw={2} jitter={0} />
      <Line pts={[[150, 112], [130, 118], [112, 114]]} sw={1.4} jitter={0} opacity={0.6} />
      {/* the surf, whipped up */}
      <Water y={118} w={220} h={200} fill="#5a8fc0" amp={4} period={16} />
      <Line pts={[[100, 132], [112, 126], [124, 132]]} sw={2} jitter={0} opacity={0.8} />
      <Line pts={[[150, 136], [164, 130], [178, 136]]} sw={2} jitter={0} opacity={0.8} />
      <Line pts={[[196, 130], [206, 125], [216, 130]]} sw={2} jitter={0} opacity={0.8} />
      {/* the beach */}
      <Ink d="M-6,150 Q80,138 226,148 L226,206 L-6,206Z" fill="#f2deaa" sw={3.2} />
      <Tone d="M-6,170 Q80,160 226,170 L226,206 L-6,206Z" fill="#e6cd92" opacity={0.6} />
      {/* empty post-holes where the windbreaks were */}
      <Line pts={[[120, 172], [122, 180]]} sw={2.2} jitter={0} />
      <Line pts={[[140, 170], [142, 178]]} sw={2.2} jitter={0} />
      {/* ...and the windbreaks, all heading for the sky */}
      <Windbreak x={124} y={88} s={0.9} rot={-24} a="#ff6b8a" b="#fffaf0" />
      <Windbreak x={176} y={62} s={0.75} rot={-50} a="#6bc7ff" b="#fff35c" />
      <Windbreak x={204} y={110} s={0.65} rot={-14} a="#7ad0a0" b="#fffaf0" />
      <Windbreak x={92} y={40} s={0.55} rot={-64} a="#ff9f5a" b="#fffaf0" />
      <Brolly x={154} y={160} s={0.6} rot={-70} a="#fff35c" b="#ff6b6b" />
      <Board x={186} y={170} rot={-18} fill="#ff8a6b" />
      {/* a towel flapping off */}
      <Ink d="M200,24 Q210,18 218,26 L214,40 Q206,34 196,38Z" fill="#9be3ff" sw={2.4} />
      <Line pts={[[110, 150], [140, 146], [180, 150]]} sw={1.8} opacity={0.5} />
      <FarGull x={62} y={14} s={0.5} />
      {/* the storm puffin, on its rock */}
      <Ink d="M-6,206 L-6,170 Q20,156 50,162 Q74,170 80,206Z" fill="#8f8a7a" sw={3.2} />
      <Mon id="puffin3" x={-14} y={16} s={0.84} />
    </>
  ),
};

export const CW_A_SCENES: Record<string, Scene> = { "chough3-215": chough3Rare, "puffin3-217": puffin3Rare };
