// Doodle recipes and scene art for Set 1 completion (milestone 5): fylde, part b.
import type { ReactNode } from 'react';
import type { Recipe } from './monsters';
import type { Scene } from './scenekit';
import { Blob, Blush, Bolt, Eye, Flame, Ground, Ink, Leaf, Line, Mouth, Pebble, Poly, Scribble, Shape, Sparkle, Stub, Swirl, Ticks, Wisp, blob, usePen } from './parts';
import { LatticeTower, Mon, Note, Ripples, Sky, Tone, Water } from './scenekit';

type P = [number, number];

// ───────────────────────────── little local helpers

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

/** A thick coloured tube with an ink outline. */
function Tube({ pts, w, fill }: { pts: P[]; w: number; fill: string }) {
  return (
    <>
      <Line pts={pts} sw={w + 4.5} jitter={0} />
      <Line pts={pts} sw={w} color={fill} jitter={0} />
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

/** Points sampled along a polyline, with the unit normal at each. */
function along(pts: P[], n: number): { p: P; nrm: P }[] {
  const segs: number[] = [];
  let total = 0;
  for (let i = 0; i < pts.length - 1; i++) {
    const l = Math.hypot(pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1]);
    segs.push(l);
    total += l;
  }
  const out: { p: P; nrm: P }[] = [];
  for (let k = 0; k <= n; k++) {
    let d = (k / n) * total;
    let i = 0;
    while (i < segs.length - 1 && d > segs[i]) d -= segs[i++];
    const t = Math.min(1, d / segs[i]);
    const [x0, y0] = pts[i];
    const [x1, y1] = pts[i + 1];
    const dx = (x1 - x0) / segs[i];
    const dy = (y1 - y0) / segs[i];
    out.push({ p: [x0 + (x1 - x0) * t, y0 + (y1 - y0) * t], nrm: [-dy, dx] });
  }
  return out;
}

// ───────────────────────────── 111 SAND EEL · zap · Eel-luminations

const SE = { back: '#9fd8cf', belly: '#eef8f6', zap: '#fff04d' };
const EEL: P[] = [[98, 180], [92, 156], [70, 140], [62, 118], [76, 98], [104, 96], [124, 86], [132, 66]];

const sandeel: Recipe = ({ bare }) => {
  const zz = along(EEL.slice(0, -1), 14).map(({ p, nrm }, i) => [p[0] + nrm[0] * (i % 2 ? 5 : -5), p[1] + nrm[1] * (i % 2 ? 5 : -5)] as P);
  return (
    <>
      {!bare && <Ground x={100} y={190} w={110} />}
      {/* the long silver body corkscrewing up out of the sand */}
      <Tube pts={EEL} w={28} fill={SE.back} />
      <Line pts={EEL.map(([x, y]) => [x + 3, y + 3] as P)} sw={9} color={SE.belly} jitter={0} />
      {/* a lightning stripe all the way along: fully charged */}
      <Line pts={zz} sw={7.5} smoothIt={false} jitter={0} />
      <Line pts={zz} sw={3.6} color={SE.zap} smoothIt={false} jitter={0} />
      {/* back fin */}
      <Line pts={[[58, 126], [56, 112], [66, 98]]} sw={3} jitter={0.4} />
      {/* head with the sticky-out bottom jaw */}
      <Poly pts={[[136, 66], [172, 56], [170, 66], [138, 78]]} fill={SE.back} sw={3.8} />
      <Blob cx={130} cy={52} rx={26} ry={22} fill={SE.back} rot={-12} sketch />
      <Patch cx={136} cy={64} rx={16} ry={6} fill={SE.belly} rot={-14} />
      <Line pts={[[138, 66], [154, 61], [168, 58]]} sw={3} jitter={0.3} />
      {/* static: hair standing on end */}
      <Line pts={[[116, 32], [110, 18]]} sw={3} />
      <Line pts={[[128, 28], [128, 12]]} sw={3} />
      <Line pts={[[140, 31], [148, 17]]} sw={3} />
      <Eye x={122} y={48} r={10} kind="wide" look={[0.6, -0.2]} />
      <Eye x={143} y={45} r={8.5} kind="wide" look={[0.6, -0.2]} />
      <Blush x={118} y={66} r={5} />
      {/* the sand it shot out of */}
      <Ink d="M54,188 Q64,168 98,170 Q132,168 142,188 Z" fill="#f2dcaa" sw={3.6} />
      <Line pts={[[78, 176], [86, 172]]} sw={1.6} jitter={0} opacity={0.5} />
      <Line pts={[[110, 174], [120, 178]]} sw={1.6} jitter={0} opacity={0.5} />
      {[[48, 164], [150, 160], [40, 176], [160, 174]].map(([x, y], i) => (
        <Dot key={i} cx={x} cy={y} r={2.4} fill="#f2dcaa" ring={1.6} />
      ))}
      <Ticks x={98} y={170} r={46} n={4} from={-170} to={-10} len={7} />
      {!bare && (
        <>
          <Bolt x={30} y={60} s={0.8} rot={-16} />
          <Bolt x={176} y={110} s={0.7} rot={14} />
          <Sparkle x={178} y={30} s={0.5} />
        </>
      )}
    </>
  );
};

// ───────────────────────────── 112 LESSER WEEVER · blaze · Toe Roaster

const WV = { body: '#f4d3a4', back: '#d9a878', fin: '#2f2c3a' };

const weever: Recipe = ({ bare }) => (
  <>
    {!bare && <Ground x={100} y={188} w={160} />}
    {/* tail */}
    <Shape pts={[[40, 140], [14, 118], [10, 132], [18, 146], [10, 160], [16, 166], [40, 152]]} fill={WV.back} />
    {/* long soft second fin along the back */}
    <Shape pts={[[48, 124], [58, 108], [102, 104], [110, 120]]} fill="#ffd7a8" />
    {[64, 76, 88, 100].map((x) => (
      <Line key={x} pts={[[x, 120], [x + 2, 108]]} sw={1.8} jitter={0} opacity={0.6} />
    ))}
    {/* the sandy body, eyes on top, looking UP at your feet */}
    <Shape pts={[[36, 144], [56, 120], [110, 112], [152, 104], [180, 118], [186, 140], [172, 156], [110, 162], [50, 160]]} fill={WV.body} sketch />
    <Patch cx={122} cy={148} rx={46} ry={9} fill="#fff4e2" />
    {[[68, 134], [86, 140], [104, 132]].map(([x, y], i) => (
      <Scribble key={i} x={x} y={y} w={12} h={6} n={4} rot={-60} color="#b9895c" opacity={0.6} />
    ))}
    {/* THE spiky black fin, every spine red hot */}
    <Shape pts={[[110, 114], [104, 84], [116, 92], [120, 76], [130, 90], [138, 72], [144, 92], [154, 80], [152, 108]]} fill={WV.fin} />
    <Flame x={104} y={84} s={0.42} rot={-14} />
    <Flame x={120} y={76} s={0.45} rot={-6} />
    <Flame x={138} y={72} s={0.5} rot={4} />
    <Flame x={154} y={80} s={0.42} rot={14} />
    {/* gill spine */}
    <Poly pts={[[150, 132], [134, 140], [150, 138]]} fill={WV.fin} sw={2.4} />
    {/* eyes on top of the head, rolled right up */}
    <Eye x={160} y={106} r={10} kind="googly" look={[0.1, -0.85]} />
    <Eye x={178} y={112} r={8} kind="googly" look={[0.1, -0.85]} />
    {/* the up-turned grumpy mouth */}
    <Line pts={[[186, 126], [174, 134], [160, 132]]} sw={3.6} />
    <Blush x={168} y={142} r={5} />
    {/* buried in the shallows */}
    <Ink d="M4,170 Q40,150 70,158 Q100,166 130,158 Q170,150 196,166 L196,190 L4,190 Z" fill="#f2dcaa" sw={3.6} />
    <Line pts={[[30, 176], [44, 172]]} sw={1.6} jitter={0} opacity={0.5} />
    <Line pts={[[140, 178], [156, 174]]} sw={1.6} jitter={0} opacity={0.5} />
    {/* heat haze */}
    <Line pts={[[96, 56], [90, 48], [96, 40], [90, 32]]} sw={2.4} opacity={0.6} />
    <Line pts={[[164, 56], [170, 48], [164, 40], [170, 32]]} sw={2.4} opacity={0.6} />
    {!bare && (
      <>
        <Txt x={44} y={70} size={16} rot={-10} fill="#e0602a">OUCH!</Txt>
        <Flame x={30} y={100} s={0.5} rot={-20} />
      </>
    )}
  </>
);

// ───────────────────────────── 113 SEA POTATO · sprout · Couch Potato

const SP = { shell: '#ead4a2', petal: '#d9b97f', hair: '#c9a66e' };

const seapotato: Recipe = ({ bare }) => (
  <>
    {!bare && <Ground x={100} y={188} w={150} />}
    {/* a comfy cushion */}
    <Shape pts={[[24, 150], [40, 132], [164, 132], [180, 150], [172, 182], [30, 182]]} fill="#b9d8ff" />
    <Line pts={[[50, 164], [152, 164]]} sw={1.8} jitter={0.5} opacity={0.5} />
    {/* the furry little urchin spines around its edge */}
    {Array.from({ length: 20 }, (_, i) => {
      const a = Math.PI * (1.05 + (i / 19) * 0.9);
      return <Line key={i} pts={[[100 + Math.cos(a) * 60, 122 + Math.sin(a) * 50], [100 + Math.cos(a) * 70 + 4, 122 + Math.sin(a) * 58 + 3]]} sw={2.2} jitter={0.3} />;
    })}
    {/* the heart-shaped spud body */}
    <Shape pts={[[100, 78], [124, 64], [154, 78], [166, 110], [158, 144], [130, 162], [100, 166], [70, 162], [42, 144], [34, 110], [46, 78], [76, 64]]} fill={SP.shell} sketch />
    {/* the five-petal star on its back */}
    {[-150, -110, -70, -30].map((a, i) => (
      <g key={i} transform={`rotate(${a + 90} 100 104)`}>
        <Ink d={blob(100, 86, 6, 16, { wob: 0.03 })} fill={SP.petal} sw={2.4} />
        {[78, 86, 94].map((y) => (
          <Dot key={y} cx={100} cy={y} r={1.1} opacity={0.6} />
        ))}
      </g>
    ))}
    <Line pts={[[100, 80], [100, 100]]} sw={2.4} jitter={0} />
    <Dot cx={100} cy={104} r={3} fill={SP.petal} ring={2} />
    {/* spuddy little eyes sprouting */}
    <Line pts={[[72, 76], [66, 58]]} sw={3} />
    <Leaf x={66} y={58} s={0.9} rot={-130} />
    <Leaf x={66} y={58} s={0.7} rot={-60} />
    <Line pts={[[134, 74], [142, 52]]} sw={3} />
    <Leaf x={142} y={52} s={1} rot={-110} />
    <Leaf x={142} y={52} s={0.8} rot={-30} />
    {/* sleepy face */}
    <Eye x={80} y={128} r={10} kind="sleepy" lid={SP.petal} look={[0, 0.3]} />
    <Eye x={120} y={128} r={10} kind="sleepy" lid={SP.petal} look={[0, 0.3]} />
    <Mouth x={100} y={146} w={16} kind="smirk" />
    <Blush x={66} y={144} />
    <Blush x={134} y={144} />
    <Scribble x={136} y={152} w={16} h={6} n={4} color={SP.hair} opacity={0.6} />
    {!bare && (
      <>
        <Txt x={168} y={52} size={13} rot={8}>z</Txt>
        <Txt x={180} y={38} size={17} rot={8}>z</Txt>
        <Txt x={190} y={22} size={21} rot={8}>Z</Txt>
        <Leaf x={22} y={60} s={1} rot={-30} />
      </>
    )}
  </>
);

// ───────────────────────────── 114 RAZOR CLAM · rock · Sharp Dresser

const RC = { a: '#e6c99a', b: '#d1aa76', c: '#f0dcb6' };

const razorclam: Recipe = ({ bare }) => (
  <>
    {!bare && <Ground x={100} y={188} w={110} />}
    <g transform="rotate(-6 100 110)">
      {/* twin siphons poking out the top */}
      <Tube pts={[[92, 34], [88, 18]]} w={9} fill="#ffc7b8" />
      <Tube pts={[[108, 34], [112, 18]]} w={9} fill="#ffc7b8" />
      <Dot cx={88} cy={16} r={2.4} />
      <Dot cx={112} cy={16} r={2.4} />
      {/* the long sandstone shell, striped like rock strata */}
      <Ink d="M74,40 Q74,26 100,26 Q126,26 126,40 L128,170 Q100,180 72,170 Z" fill={RC.a} sketch />
      {[60, 92, 124, 150].map((y, i) => (
        <Ink key={y} d={`M74,${y} Q88,${y - 4} 100,${y} Q114,${y + 4} 127,${y} L127,${y + 10} Q114,${y + 14} 100,${y + 10} Q88,${y + 6} 74,${y + 10} Z`} fill={i % 2 ? RC.c : RC.b} sw={1.6} />
      ))}
      {/* the seam down the middle (it's a suit, obviously) */}
      <Line pts={[[100, 102], [100, 172]]} sw={2.4} jitter={0.4} />
      <Dot cx={96} cy={118} r={2} fill="#fffaf0" ring={1.4} />
      <Dot cx={96} cy={140} r={2} fill="#fffaf0" ring={1.4} />
      {/* bow tie */}
      <Poly pts={[[100, 96], [82, 86], [82, 106]]} fill="#ff6b8a" sw={3} />
      <Poly pts={[[100, 96], [118, 86], [118, 106]]} fill="#ff6b8a" sw={3} />
      <Blob cx={100} cy={96} rx={4.5} ry={5} fill="#ff6b8a" sw={2.6} />
      {/* posh face */}
      <Eye x={89} y={56} r={8.5} kind="shifty" lid={RC.b} look={[0.4, 0]} />
      <Eye x={111} y={56} r={8.5} kind="shifty" lid={RC.b} look={[0.4, 0]} />
      <Mouth x={100} y={74} w={12} kind="smirk" />
      <Blush x={80} y={70} r={4.5} />
      <Blush x={120} y={70} r={4.5} />
      {/* razor-sharp edge */}
      <Line pts={[[128, 44], [129, 160]]} sw={1.8} color="#fffaf0" jitter={0} />
    </g>
    <Sparkle x={140} y={40} s={0.55} fill="#fffaf0" />
    {/* the foot, already digging */}
    <Ink d="M54,188 Q62,170 100,170 Q138,170 146,188 Z" fill="#f2dcaa" sw={3.6} />
    <Pebble x={52} y={180} r={7} fill="#cfb48c" />
    <Pebble x={150} y={182} r={6} fill="#bfa27a" />
    {!bare && (
      <>
        <Pebble x={30} y={110} r={8} fill="#d8bb8c" />
        <Pebble x={172} y={128} r={6} fill="#cfb48c" />
        <Sparkle x={44} y={56} s={0.4} fill="#fffaf0" />
      </>
    )}
  </>
);

// ───────────────────────────── 115 WHELK · rock · Whelk Come

const WK = { shell: '#e3c18f', ridge: '#b88a5a', body: '#f6ead2', spot: '#cdb08a' };

const whelk: Recipe = ({ bare }) => (
  <>
    {!bare && <Ground x={100} y={190} w={170} />}
    {/* the doormat it takes everywhere */}
    <Poly pts={[[22, 168], [180, 168], [192, 192], [10, 192]]} fill="#c98f5a" sw={3.4} />
    <Txt x={101} y={186} size={11} fill="#fff4dc">WHELK COME</Txt>
    {/* the foot */}
    <Blob cx={96} cy={160} rx={60} ry={13} fill={WK.body} />
    {/* tall sandstone spire, little whorls first */}
    <Poly pts={[[164, 22], [170, 40], [156, 44]]} fill={WK.shell} sw={3.4} />
    <Blob cx={158} cy={46} rx={13} ry={10} fill={WK.shell} rot={-30} />
    <Blob cx={146} cy={66} rx={21} ry={15} fill={WK.shell} rot={-30} />
    <Blob cx={128} cy={94} rx={32} ry={23} fill={WK.shell} rot={-30} />
    <Blob cx={110} cy={128} rx={46} ry={34} fill={WK.shell} rot={-20} sketch />
    {[[134, 108, 30], [146, 76, 18]].map(([x, y, w], i) => (
      <Line key={i} pts={[[x - w, y + 4], [x - w / 3, y + 10], [x + w / 3, y + 4]]} sw={1.8} jitter={0.4} opacity={0.6} />
    ))}
    {[118, 128, 138].map((y, i) => (
      <Line key={y} pts={[[94 + i * 6, y], [124 + i * 6, y - 4], [146, y - 14 + i * 4]]} sw={1.8} jitter={0.4} opacity={0.5} color={WK.ridge} />
    ))}
    <Scribble x={120} y={140} w={22} h={8} n={5} color={WK.ridge} opacity={0.6} />
    {/* the opening, and the whelk leaning out of it */}
    <Ink d={blob(78, 136, 20, 18, { rot: -20 })} fill="#f7c8b4" sw={3.4} />
    {/* snorkel siphon */}
    <Tube pts={[[64, 120], [44, 106], [30, 84], [34, 70]]} w={10} fill={WK.body} />
    <Dot cx={34} cy={68} r={3} />
    {/* head with tentacles and eyes */}
    <Blob cx={56} cy={146} rx={24} ry={18} fill={WK.body} sketch />
    {[[48, 154], [62, 158], [40, 140]].map(([x, y], i) => (
      <Dot key={i} cx={x} cy={y} r={1.8} fill={WK.spot} />
    ))}
    <Tube pts={[[46, 134], [32, 116]]} w={5} fill={WK.body} />
    <Tube pts={[[64, 132], [76, 112]]} w={5} fill={WK.body} />
    <Eye x={46} y={142} r={8} kind="happy" />
    <Eye x={66} y={140} r={8} kind="happy" />
    <Mouth x={56} y={154} w={12} kind="grin" />
    <Blush x={38} y={154} r={4.5} />
    {/* waving hello with a tentacle */}
    <Ticks x={32} y={112} r={8} n={3} from={-170} to={-60} len={5} />
    {!bare && (
      <>
        <Pebble x={24} y={40} r={7} fill="#d8bb8c" />
        <Pebble x={186} y={96} r={6} fill="#cfb48c" />
      </>
    )}
  </>
);

// ───────────────────────────── 116 SAND HOPPER · gust · Hopscotch

const SH = { body: '#d8e6c8', dark: '#9fbf96', leg: '#b7cf9f' };

const sandhopper: Recipe = ({ bare }) => {
  // the arched back, tail (left) to head (right)
  const arc: P[] = [];
  for (let i = 0; i < 8; i++) {
    const t = i / 7;
    const a = Math.PI * (0.95 - t * 0.85);
    arc.push([100 + Math.cos(a) * 58, 120 - Math.sin(a) * 40]);
  }
  return (
    <>
      {!bare && (
        <>
          {/* hopscotch chalked in the sand */}
          {[0, 1, 2].map((i) => (
            <g key={i}>
              <Poly pts={[[40 + i * 40, 176], [80 + i * 40, 176], [80 + i * 40, 196], [40 + i * 40, 196]]} fill="none" sw={2} />
              <Txt x={60 + i * 40} y={192} size={12}>{i + 1}</Txt>
            </g>
          ))}
        </>
      )}
      {/* gust swooshes lifting it up */}
      <Swirl x={58} y={164} s={0.9} rot={10} />
      <Line pts={[[90, 170], [120, 166], [150, 170]]} sw={2.6} />
      {/* lots of little legs, all dangling */}
      {arc.slice(1, 7).map(([x, y], i) => (
        <g key={i}>
          <Line pts={[[x, y + 14], [x - 4 + i, y + 30], [x - 8 + i * 2, y + 40]]} sw={6} jitter={0.3} />
          <Line pts={[[x, y + 14], [x - 4 + i, y + 30], [x - 8 + i * 2, y + 40]]} sw={2.6} color={SH.leg} jitter={0} />
        </g>
      ))}
      {/* the spring-loaded tail */}
      <Shape pts={[[46, 128], [30, 140], [36, 146], [50, 136]]} fill={SH.body} sw={3} />
      <Shape pts={[[50, 132], [42, 150], [50, 152], [56, 138]]} fill={SH.body} sw={3} />
      {/* segmented body */}
      {arc.map(([x, y], i) => (
        <Blob key={i} cx={x} cy={y} rx={17 - Math.abs(i - 4) * 1.2} ry={18} fill={i % 2 ? SH.body : '#e4efd6'} sw={3.8} />
      ))}
      {arc.slice(1, 7).map(([x, y], i) => (
        <Line key={i} pts={[[x - 4, y - 12], [x, y - 16], [x + 4, y - 12]]} sw={1.8} color={SH.dark} jitter={0} />
      ))}
      {/* head with big black eye and long feelers */}
      <Line pts={[[164, 92], [182, 58], [194, 30]]} sw={3} />
      <Line pts={[[158, 88], [166, 62], [160, 44]]} sw={3} />
      <Blob cx={156} cy={104} rx={22} ry={20} fill={SH.body} sketch />
      <Eye x={154} y={98} r={12} kind="googly" look={[0.4, -0.3]} />
      <Mouth x={166} y={116} w={12} kind="tongue" />
      <Blush x={146} y={116} r={5} />
      {!bare && (
        <>
          <Swirl x={18} y={60} s={0.7} rot={-10} />
          <Line pts={[[22, 100], [8, 112]]} sw={2.6} />
          <Txt x={40} y={34} size={15} rot={-10}>BOING!</Txt>
        </>
      )}
    </>
  );
};

// ───────────────────────────── 117 BARNACLE · spook · Boo-nacle

const BN = { shell: '#ddd3ee', plate: '#c6b8e0', ghost: '#f3eefe' };

const smallBarnacle = (x: number, y: number, s: number, key: number) => (
  <g key={key} transform={`translate(${x} ${y}) scale(${s})`}>
    <Poly pts={[[-24, 0], [24, 0], [10, -36], [-10, -36]]} fill={BN.shell} sw={3.6} />
    <Line pts={[[-10, -34], [-14, -2]]} sw={1.6} jitter={0} opacity={0.6} />
    <Line pts={[[10, -34], [14, -2]]} sw={1.6} jitter={0} opacity={0.6} />
    <Ink d="M-10,-36 L10,-36 L0,-42 Z" fill={BN.plate} sw={2.6} />
    <Eye x={-7} y={-18} r={6} kind="sleepy" lid={BN.plate} />
    <Eye x={7} y={-18} r={6} kind="sleepy" lid={BN.plate} />
  </g>
);

const barnacle: Recipe = ({ bare }) => (
  <>
    {!bare && <Ground x={100} y={190} w={170} />}
    {/* the pier leg it's been stuck to since 1863 */}
    <Ink d="M8,186 L192,186 L192,174 Q100,166 8,174 Z" fill="#a98a6a" sw={3} />
    {/* feathery ghost-feet waving out the top: wooOOoo */}
    {[-62, -38, -14, 14, 38, 62].map((deg, i) => {
      const s = deg < 0 ? -1 : 1;
      const a = ((deg - 90) * Math.PI) / 180;
      const L = 46 - Math.abs(deg) * 0.12;
      const bx = 100 + Math.cos(a) * L, by = 76 + Math.sin(a) * L;
      const pts: P[] = [[100 + s * 4, 78], [100 + Math.cos(a) * L * 0.55, 76 + Math.sin(a) * L * 0.55], [bx, by], [bx + s * 9, by + 2], [bx + s * 8, by + 9], [bx + s * 2, by + 6]];
      return (
        <g key={i}>
          <Tube pts={pts} w={4.5} fill={BN.ghost} />
          {along(pts.slice(1, 3), 3).map(({ p, nrm }, j) => (
            <Line key={j} pts={[p, [p[0] - nrm[0] * 7 * s, p[1] - nrm[1] * 7 * s]]} sw={1.6} jitter={0} />
          ))}
        </g>
      );
    })}
    {/* the volcano shell */}
    <Poly pts={[[44, 180], [156, 180], [124, 80], [76, 80]]} fill={BN.shell} sw={4.5} />
    <Line pts={[[78, 84], [60, 176]]} sw={2.2} jitter={0} opacity={0.6} />
    <Line pts={[[122, 84], [140, 176]]} sw={2.2} jitter={0} opacity={0.6} />
    <Line pts={[[100, 84], [100, 104]]} sw={2} jitter={0} opacity={0.5} />
    {[150, 166].map((y) => (
      <Line key={y} pts={[[56 + (y - 150) / 4, y], [100, y + 3], [144 - (y - 150) / 4, y]]} sw={1.6} jitter={0.4} opacity={0.5} />
    ))}
    {/* doors open at the top */}
    <Ink d={blob(100, 80, 24, 7, { wob: 0.03 })} fill="#5b4a7a" sw={3.4} />
    <Poly pts={[[76, 80], [88, 66], [96, 78]]} fill={BN.plate} sw={2.6} />
    <Poly pts={[[124, 80], [112, 66], [104, 78]]} fill={BN.plate} sw={2.6} />
    {/* spooky face */}
    <Eye x={86} y={120} r={11} kind="wide" look={[0, -0.2]} />
    <Eye x={114} y={120} r={11} kind="wide" look={[0, -0.2]} />
    <Mouth x={100} y={146} w={14} kind="o" />
    <Blush x={72} y={138} r={5} />
    <Blush x={128} y={138} r={5} />
    {smallBarnacle(30, 178, 0.7, 0)}
    {smallBarnacle(172, 178, 0.6, 1)}
    {!bare && (
      <>
        <Wisp x={30} y={60} s={0.8} rot={-12} />
        <Wisp x={174} y={96} s={0.65} rot={12} />
        <Txt x={160} y={34} size={14} rot={8} fill="#7a5fb0">wooo</Txt>
      </>
    )}
  </>
);

// ───────────────────────────── 118 SEA GOOSEBERRY · spook · Ghooseberry

const SG = { body: '#ece6fb', inner: '#ddd2f7' };
const RAINBOW = ['#ff7a9c', '#ffb35a', '#fff06b', '#8ff08a', '#6fd3ff', '#b78cff'];

const seagooseberry: Recipe = ({ bare }) => {
  const combs: ReactNode[] = [];
  // comb rows: curved "longitude" lines from top to bottom, glittering with rainbow paddles
  [-30, -11, 11, 30].forEach((dx, j) => {
    const pts: P[] = [];
    for (let i = 0; i <= 8; i++) {
      const t = i / 8;
      const y = 50 + t * 100;
      pts.push([100 + dx * Math.sin(Math.PI * (0.12 + t * 0.76)), y]);
    }
    combs.push(<Line key={`l${j}`} pts={pts} sw={1.8} jitter={0} opacity={0.6} />);
    pts.slice(1, 8).forEach(([x, y], i) => {
      combs.push(<Line key={`c${j}-${i}`} pts={[[x - 4, y], [x + 4, y]]} sw={3.2} color={RAINBOW[(i + j * 2) % 6]} jitter={0} />);
    });
  });
  return (
    <>
      {!bare && <Ground x={100} y={190} w={90} />}
      {/* two long sticky tentacles, trailing like a ghost's tail */}
      {[-1, 1].map((s) => {
        const pts: P[] = [[100 + s * 38, 124], [100 + s * 58, 138], [100 + s * 68, 120], [100 + s * 80, 142], [100 + s * 92, 124], [100 + s * 94, 108]];
        return (
          <g key={s}>
            <Tube pts={pts} w={4} fill={SG.body} />
            {along(pts, 8).slice(1).map(({ p, nrm }, i) => (
              <Line key={i} pts={[p, [p[0] + nrm[0] * 9 * s, p[1] + nrm[1] * 9 * s]]} sw={1.6} jitter={0} />
            ))}
          </g>
        );
      })}
      {/* rainbow glow around it */}
      {!bare && <Patch cx={100} cy={100} rx={64} ry={70} fill="#fff6c8" opacity={0.6} />}
      {/* the see-through gooseberry body */}
      <Ink d={blob(100, 100, 46, 54, { wob: 0.03, seed: 118 })} fill={SG.body} sw={4.5} sketch />
      <Patch cx={100} cy={112} rx={18} ry={30} fill={SG.inner} />
      {combs}
      {/* a gooseberry stalk on top, naturally */}
      <Line pts={[[100, 48], [102, 36], [108, 28]]} sw={3.4} />
      <Leaf x={104} y={34} s={0.8} rot={-40} fill="#c7ecaa" />
      <Patch cx={84} cy={70} rx={6} ry={10} fill="#ffffff" rot={20} opacity={0.9} />
      {/* ghostly face */}
      <Eye x={88} y={96} r={11} kind="googly" look={[0, 0.2]} />
      <Eye x={112} y={96} r={11} kind="googly" look={[0, 0.2]} />
      <Mouth x={100} y={122} w={14} kind="o" />
      <Blush x={76} y={114} r={5} />
      <Blush x={124} y={114} r={5} />
      {!bare && (
        <>
          <Sparkle x={34} y={52} s={0.6} fill="#ff9cc9" />
          <Sparkle x={168} y={40} s={0.5} fill="#8fe8ff" />
          <Sparkle x={172} y={110} s={0.4} fill="#fff36b" />
          <Wisp x={30} y={120} s={0.6} rot={-12} />
        </>
      )}
    </>
  );
};

// ───────────────────────────── 119 SAND LIZARD · blaze · Lounge Lizard

const SL = { green: '#9be38f', back: '#c29a6a', spot: '#5a4632', belly: '#e9f7c8' };

const sandlizard: Recipe = ({ bare }) => (
  <>
    {!bare && <Ground x={100} y={190} w={170} />}
    {/* beach towel on the dune */}
    <Poly pts={[[16, 166], [188, 164], [194, 188], [8, 190]]} fill="#ffa64d" sw={3.4} />
    {[30, 64, 98, 132, 166].map((x) => (
      <Line key={x} pts={[[x, 166], [x + 2, 188]]} sw={6} color="#fffaf0" jitter={0} />
    ))}
    {/* the long tail, curled up, tip smouldering */}
    <Tube pts={[[60, 156], [36, 150], [20, 132], [26, 112], [42, 108]]} w={12} fill={SL.back} />
    <Flame x={46} y={104} s={0.6} rot={40} />
    {/* splayed legs */}
    <Stub x={64} y={150} w={11} h={16} rot={30} fill={SL.green} />
    <Stub x={120} y={150} w={11} h={16} rot={-20} fill={SL.green} />
    {/* body: green flanks, brown back with eyespots */}
    <Blob cx={96} cy={146} rx={46} ry={17} fill={SL.green} sketch />
    <Ink d="M54,140 Q96,118 140,138 Q96,134 54,140 Z" fill={SL.back} sw={3} />
    {[70, 88, 106, 124].map((x, i) => (
      <Dot key={x} cx={x} cy={134 - (i === 1 || i === 2 ? 3 : 0)} r={3.4} fill={SL.spot} ring={1.4} />
    ))}
    {[70, 88, 106, 124].map((x, i) => (
      <Dot key={`w${x}`} cx={x} cy={134 - (i === 1 || i === 2 ? 3 : 0)} r={1.2} fill="#fffaf0" />
    ))}
    <Patch cx={98} cy={156} rx={32} ry={5} fill={SL.belly} />
    <Stub x={82} y={152} w={11} h={14} rot={10} fill={SL.green} />
    {/* head propped up on an elbow */}
    <Stub x={142} y={140} w={11} h={22} rot={-8} fill={SL.green} />
    <Blob cx={160} cy={118} rx={28} ry={20} fill={SL.green} rot={-14} sketch />
    {/* sunglasses pushed up, eyes shut in bliss */}
    <Line pts={[[140, 96], [178, 88]]} sw={3} jitter={0} />
    <Ink d={blob(150, 96, 9, 6, { rot: -12 })} fill="#2f2c3a" sw={2.6} />
    <Ink d={blob(172, 91, 9, 6, { rot: -12 })} fill="#2f2c3a" sw={2.6} />
    <Eye x={152} y={114} r={8} kind="happy" />
    <Eye x={172} y={110} r={7} kind="happy" />
    <Line pts={[[150, 128], [166, 132], [184, 122]]} sw={3.4} />
    <Blush x={146} y={126} r={5} />
    <Scribble x={84} y={146} w={20} h={6} n={5} color="#6fb85a" opacity={0.6} />
    {!bare && (
      <>
        <Line pts={[[100, 92], [94, 84], [100, 76], [94, 68]]} sw={2.4} opacity={0.6} />
        <Line pts={[[120, 86], [126, 78], [120, 70], [126, 62]]} sw={2.4} opacity={0.6} />
        <Blob cx={40} cy={40} rx={16} ry={16} fill="#ffcf5a" sw={3.4} />
        {/* marram grass */}
        <Line pts={[[176, 158], [170, 120]]} sw={2.6} />
        <Line pts={[[182, 158], [188, 126]]} sw={2.6} />
      </>
    )}
  </>
);

// ───────────────────────────── 120 CINNABAR MOTH · sprout · Wasp Wannabe

const CM = { yel: '#ffd84d', blk: '#2f2c3a', wing: '#4a4558', red: '#ff4f5e', stem: '#7fbf6a' };

const ragwortHead = (x: number, y: number, s: number, key: number) => (
  <g key={key} transform={`translate(${x} ${y}) scale(${s})`}>
    {[0, 51, 103, 154, 206, 257, 309].map((a) => (
      <g key={a} transform={`rotate(${a})`}>
        <Blob cx={0} cy={-8} rx={3.8} ry={6} fill={CM.yel} sw={2} />
      </g>
    ))}
    <Blob cx={0} cy={0} rx={5} ry={5} fill="#ffa53d" sw={2.2} />
  </g>
);

const cinnabarmoth: Recipe = ({ bare }) => {
  const spine: P[] = [];
  for (let i = 0; i < 9; i++) {
    const t = i / 8;
    spine.push([30 + t * 96, 168 - Math.sin(t * Math.PI) * 44 - t * 40]);
  }
  return (
    <>
      {!bare && <Ground x={110} y={190} w={160} />}
      {/* the ragwort it is eating its way through */}
      <Tube pts={[[160, 188], [158, 120], [160, 60]]} w={6} fill={CM.stem} />
      <Tube pts={[[159, 96], [176, 70]]} w={4} fill={CM.stem} />
      <Leaf x={160} y={150} s={1.3} rot={-30} />
      <Leaf x={158} y={130} s={1.1} rot={200} />
      {ragwortHead(160, 52, 1, 0)}
      {ragwortHead(180, 64, 0.8, 1)}
      {/* one already bitten */}
      {ragwortHead(142, 70, 0.8, 2)}
      {/* stubby legs */}
      {spine.slice(0, 7).map(([x, y], i) => (
        <Blob key={`l${i}`} cx={x + 2} cy={y + 13} rx={4} ry={5} fill={CM.blk} sw={2.4} />
      ))}
      {/* stripy body: dressed as a wasp */}
      {spine.slice(0, 8).map(([x, y], i) => (
        <Blob key={i} cx={x} cy={y} rx={14} ry={14} fill={i % 2 ? CM.blk : CM.yel} sw={3.8} />
      ))}
      {/* a pair of moth wings, strapped on for later */}
      <g transform="translate(78 100) scale(0.72) translate(-74 -104)">
      <Shape pts={[[74, 108], [44, 76], [34, 86], [56, 112]]} fill={CM.wing} />
      <Line pts={[[42, 84], [64, 104]]} sw={3} color={CM.red} jitter={0} />
      <Shape pts={[[80, 108], [92, 70], [104, 74], [92, 110]]} fill={CM.wing} />
      <Line pts={[[96, 76], [90, 102]]} sw={3} color={CM.red} jitter={0} />
      <Dot cx={46} cy={82} r={2.8} fill={CM.red} />
      <Dot cx={98} cy={74} r={2.8} fill={CM.red} />
      </g>
      {/* head, mid-munch */}
      <Blob cx={130} cy={80} rx={17} ry={16} fill={CM.blk} sketch />
      <Eye x={126} y={76} r={7.5} kind="googly" look={[0.6, -0.2]} />
      <Eye x={140} y={74} r={6} kind="googly" look={[0.6, -0.2]} />
      <Mouth x={138} y={90} w={10} kind="grin" />
      {/* tiny wasp antennae on a headband */}
      <Line pts={[[124, 66], [118, 50]]} sw={2.4} />
      <Line pts={[[136, 66], [140, 50]]} sw={2.4} />
      <Dot cx={118} cy={49} r={3.4} fill={CM.yel} ring={2} />
      <Dot cx={140} cy={49} r={3.4} fill={CM.yel} ring={2} />
      <Ticks x={144} y={86} r={10} n={3} from={-40} to={40} len={4} />
      {!bare && (
        <>
          <Leaf x={24} y={60} s={1} rot={-30} />
          <Txt x={60} y={40} size={13} rot={-8}>bzz?</Txt>
        </>
      )}
    </>
  );
};

export const FYLDE_B_RECIPES: Record<string, Recipe> = {
  sandeel, weever, seapotato, razorclam, whelk, sandhopper, barnacle, seagooseberry, sandlizard, cinnabarmoth,
};

// ═════════════════════════════ SCENES

// ───────────────────────────── 118 Ghooseberry · Rare · "Switch-On Night"

const seaGooseberryRare: Scene = {
  w: 220,
  h: 200,
  title: 'Switch-On Night',
  draw: () => (
    <>
      <Sky w={220} h={200} top="#1d1d4a" bottom="#4a3a80" />
      {[[100, 14], [150, 30], [196, 12], [128, 44], [206, 50]].map(([x, y], i) => (
        <Sparkle key={i} x={x} y={y} s={0.22} fill="#fff6a8" />
      ))}
      {/* the Tower: lights OFF */}
      <LatticeTower x={40} base={104} top={22} w={36} fill="#5a4f7a" />
      {/* the prom and a string of dead bulbs */}
      <Ink d="M-6,96 L226,92 L226,108 L-6,108 Z" fill="#8a7fa8" sw={2.8} />
      <Line pts={[[66, 30], [120, 44], [176, 30], [226, 40]]} sw={1.6} jitter={0} />
      {[[78, 33], [92, 38], [106, 42], [134, 41], [148, 37], [162, 33], [192, 33], [208, 36]].map(([x, y], i) => (
        <Blob key={i} cx={x} cy={y + 4} rx={3} ry={3.8} fill="#9a95ad" sw={1.6} />
      ))}
      {/* the crowd on the prom rail, all going ooooh */}
      <Line pts={[[60, 92], [226, 88]]} sw={2.4} jitter={0} />
      {[[150, 82, '#ffb3c7'], [166, 80, '#b9d8ff'], [182, 80, '#ffd98a'], [198, 78, '#c7f0b0']].map(([x, y, c], i) => (
        <g key={i}>
          <Blob cx={x as number} cy={(y as number) + 2} rx={7} ry={9} fill={c as string} sw={2.2} />
          <Blob cx={x as number} cy={(y as number) - 10} rx={5.5} ry={5.5} fill="#ffe2c8" sw={2.2} />
          <Dot cx={(x as number) - 2} cy={(y as number) - 11} r={0.9} />
          <Dot cx={(x as number) + 2} cy={(y as number) - 11} r={0.9} />
          <Dot cx={x as number} cy={(y as number) - 7} r={1.3} />
        </g>
      ))}
      {/* a kiss-me-quick hat on one of them */}
      <Ink d="M175,67 Q182,60 189,67 Z" fill="#fff35c" sw={1.8} />
      <Txt x={184} y={60} size={10} fill="#fff6a8">oooh!</Txt>
      {/* the sea */}
      <Water y={108} w={220} h={200} fill="#2c3a78" />
      {/* the glow: rainbow light spilling up the Tower and across the waves */}
      <Tone d="M108,150 L30,40 L54,40 Z" fill="#ff9cc9" opacity={0.28} />
      <Tone d="M108,150 L46,44 L70,52 Z" fill="#8fe8ff" opacity={0.28} />
      <Tone d="M108,150 L180,72 L200,84 Z" fill="#fff36b" opacity={0.22} />
      <Tone d="M108,150 L210,108 L214,126 Z" fill="#8ff08a" opacity={0.22} />
      {[64, 50, 38].map((r, i) => (
        <Tone key={r} d={blob(108, 146, r, r * 0.9, { wob: 0.02, seed: 7 + i })} fill={['#b78cff', '#6fd3ff', '#fff6c8'][i]} opacity={0.22 + i * 0.08} />
      ))}
      <Ripples pts={[[14, 150], [30, 182], [180, 178], [196, 150], [150, 192]]} />
      <Mon id="seagooseberry" x={60} y={84} s={0.5} />
      {/* the sign on the rail */}
      <Note x={4} y={116} w={54} h={30} rot={-5} lines={['SWITCH-ON', 'CANCELLED:', 'FUSE BLOWN']} size={7} />
      {/* a sand eel happy to help */}
      <Mon id="sandeel" x={168} y={120} s={0.24} />
      {/* the gull on the post had to get its shades out */}
      <Line pts={[[198, 108], [198, 160]]} sw={5} jitter={0} />
      <g transform="translate(198 96)">
        <Blob cx={0} cy={0} rx={10} ry={8} fill="#fbfbff" sw={2.6} />
        <Blob cx={-6} cy={-9} rx={6} ry={5.5} fill="#fbfbff" sw={2.4} />
        <Poly pts={[[-10, -9], [-18, -7], [-10, -5]]} fill="#ffd34d" sw={1.8} />
        <Ink d="M-11,-12 L-3,-12 L-4,-8 L-10,-8 Z" fill="#2f2c3a" sw={1.6} offset={false} />
      </g>
    </>
  ),
};

export const FYLDE_B_SCENES: Record<string, Scene> = {
  'seagooseberry-118': seaGooseberryRare,
};
