// Set 2 Cornwall evolution art: eight stage 2s.
// 236 Count Drenchula (cormorant2), 237 Sea Stallion (seahorse2), 238 Floodlight (glowworm2),
// 239 Dreckly Dragon (slowworm2), 240 Cream Tea Rex (rabbit2), 241 Razor Sharp (razorbill2),
// 242 Kelp Diva (wrasse2), 243 Kitti-Shriek (kittiwake2).
// Each keeps its base's colours and signature bits, just bigger, bolder and sillier.
import type { Recipe } from './monsters';
import type { Scene } from './scenekit';
import {
  Blob, BirdLeg, Blush, Bolt, Drop, Eye, Flame, Ground, Ink, Leaf, Line, Mouth, Poly, Scribble, Shape, Sparkle, Swirl, Ticks, Wisp, blob, smooth, usePen,
} from './parts';

type P = [number, number];

/** A plain un-outlined tone patch (goes through the pen, so the red pen pales it). */
function Patch({ d, fill, opacity }: { d: string; fill: string; opacity?: number }) {
  const pen = usePen();
  return <path d={d} fill={pen.fill(fill)} opacity={opacity} />;
}

/** A tapering tube (tails, bodies, seaweed locks) as a closed path around a centreline. */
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

/** Hand-lettered marker text. */
function Txt({ x, y, s = 14, rot = 0, children, anchor = 'middle', fill }: { x: number; y: number; s?: number; rot?: number; children: string; anchor?: 'start' | 'middle' | 'end'; fill?: string }) {
  const pen = usePen();
  return (
    <text x={x} y={y} fontSize={s} fontFamily="Permanent Marker, cursive" textAnchor={anchor} fill={fill ? pen.fill(fill) : pen.ink} transform={rot ? `rotate(${rot} ${x} ${y})` : undefined}>
      {children}
    </text>
  );
}

const mirrorX = (pts: P[], s: number): P[] => pts.map(([x, y]) => [100 + s * (x - 100), y]);

// ───────────────────────────── 236 COUNT DRENCHULA · spook

const CM = { body: '#3d4254', wing: '#33384a', collar: '#7e63c9', lining: '#c9b3f0', bone: '#b39cf2', throat: '#ffcf5a', beak: '#58566a', drip: '#c9b3f0' };

const cormorant2: Recipe = ({ bare }) => {
  // bat-cape wing: shoulder, up to the "finger" tips, then a scalloped hem
  const wing: P[] = [[98, 96], [76, 60], [42, 30], [8, 30], [18, 48], [2, 62], [14, 76], [4, 98], [20, 104], [14, 130], [34, 124], [38, 150], [56, 136], [68, 158], [80, 132], [90, 140]];
  const hems: P[] = [[8, 30], [2, 62], [4, 98], [14, 130], [38, 150], [68, 158]];
  return (
    <>
      {!bare && <Ground x={100} y={190} w={110} />}
      {/* the puddle it is standing in, on purpose */}
      <Blob cx={100} cy={186} rx={58} ry={9} fill="#a9b9e6" sw={3} wob={0.1} />
      <Line pts={[[62, 186], [76, 184]]} sw={2} color="#e6f0ff" jitter={0} />
      {[-1, 1].map((s) => (
        <g key={s}>
          <Poly pts={mirrorX(wing, s)} fill={CM.wing} sw={4.2} />
          {/* lilac lining peeking along the hem */}
          <Shape pts={mirrorX([[86, 128], [60, 140], [40, 132], [30, 112], [50, 118], [70, 120]], s)} fill={CM.lining} sw={0} />
          {/* wing bones */}
          {hems.slice(0, 5).map(([x, y], i) => (
            <Line key={i} pts={mirrorX([[x + (100 - x) * 0.62, y + (98 - y) * 0.62], [x + (100 - x) * 0.3, y + (98 - y) * 0.27], [x + (100 - x) * 0.12, y + (98 - y) * 0.1]], s)} sw={2.4} color={CM.bone} jitter={0.4} />
          ))}
          {/* drips off every hem point, dripping deliberately */}
          {hems.map(([x, y], i) => (
            <Drop key={i} x={100 + s * (x - 100)} y={y + 10 + (i % 2) * 6} s={0.42 + (i % 3) * 0.06} fill={CM.drip} />
          ))}
        </g>
      ))}
      {/* webbed feet */}
      <Line pts={[[88, 166], [86, 180]]} sw={5} />
      <Line pts={[[112, 166], [114, 180]]} sw={5} />
      <Poly pts={[[72, 186], [86, 176], [98, 186]]} fill="#2f2c3a" sw={3.2} />
      <Poly pts={[[102, 186], [114, 176], [128, 186]]} fill="#2f2c3a" sw={3.2} />
      {/* body in a waistcoat of damp */}
      <Blob cx={100} cy={132} rx={32} ry={42} fill={CM.body} sketch />
      <Poly pts={[[84, 104], [100, 150], [116, 104], [108, 100], [100, 120], [92, 100]]} fill="#e9e4f7" sw={3} />
      <Scribble x={86} y={148} w={18} h={8} color="#9d9ab4" opacity={0.6} />
      {/* the big vampire collar, sharper and taller */}
      <Poly pts={[[76, 102], [40, 16], [64, 34], [70, 12], [88, 36], [100, 22], [112, 36], [130, 12], [136, 34], [160, 16], [124, 102]]} fill={CM.collar} sw={4} />
      <Poly pts={[[82, 94], [54, 32], [68, 42], [74, 26], [100, 44], [126, 26], [132, 42], [146, 32], [118, 94]]} fill={CM.lining} sw={0} />
      {/* a medallion on a chain */}
      <Line pts={[[84, 100], [100, 112], [116, 100]]} sw={2.2} color="#ffcf5a" jitter={0} />
      <Blob cx={100} cy={116} rx={8} ry={8} fill="#ffcf5a" sw={3} />
      <Line pts={[[96, 116], [100, 112], [104, 116], [100, 120]]} sw={2} jitter={0} smoothIt={false} />
      {/* neck and head */}
      <Ink d="M88,108 Q82,86 90,70 L114,70 Q120,88 112,108Z" fill={CM.body} />
      <Blob cx={102} cy={58} rx={27} ry={22} fill={CM.body} sketch />
      <Blob cx={114} cy={72} rx={11} ry={6} fill={CM.throat} />
      {/* widow's peak */}
      <Poly pts={[[82, 44], [100, 34], [118, 44], [100, 54]]} fill="#262a38" sw={0} />
      {/* hooked beak, now with fangs and one drip hanging off the tip */}
      <Shape pts={[[120, 58], [156, 58], [166, 66], [158, 72], [154, 66], [120, 70]]} fill={CM.beak} tension={0.5} />
      <Poly pts={[[126, 70], [130, 80], [134, 70]]} fill="#fff" sw={2.4} />
      <Poly pts={[[140, 69], [143, 77], [146, 69]]} fill="#fff" sw={2.2} />
      <Drop x={164} y={82} s={0.5} fill={CM.drip} />
      <Eye x={96} y={56} r={10} kind="shifty" look={[0.7, 0.1]} lid={CM.body} />
      <Eye x={116} y={54} r={7.5} kind="shifty" look={[0.7, 0.1]} lid={CM.body} />
      <Line pts={[[84, 40], [100, 46]]} sw={3.4} color={CM.bone} jitter={0} />
      <Line pts={[[110, 44], [124, 38]]} sw={3.4} color={CM.bone} jitter={0} />
      <Blush x={86} y={68} r={5} />
      {!bare && (
        <>
          <Wisp x={176} y={168} s={0.55} rot={10} />
          <Sparkle x={186} y={22} s={0.45} fill="#e3d6ff" />
          <Sparkle x={14} y={180} s={0.4} fill="#e3d6ff" />
        </>
      )}
    </>
  );
};

// ───────────────────────────── 237 SEA STALLION · splash

const SH = { body: '#9fd8ff', mane: '#5fb8e8', pale: '#d6f0ff', crown: '#ffe38a', kelp: '#7fcf7a' };

/** A baby seahorse head poking out of somewhere. */
function Baby({ x, y, rot = 0, s = 1 }: { x: number; y: number; rot?: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <Line pts={[[4, -1], [11, -2]]} sw={4.4} jitter={0} />
      <Line pts={[[4, -1], [10, -2]]} sw={1.8} color={SH.crown} jitter={0} />
      <Blob cx={0} cy={0} rx={6} ry={6.5} fill={SH.crown} sw={2.4} />
      <circle cx={1.5} cy={-2} r={1.7} fill="#1d1a2b" />
    </g>
  );
}

const seahorse2: Recipe = ({ bare }) => (
  <>
    {!bare && <Ground x={100} y={190} w={110} />}
    {/* kelp it is galloping through */}
    {!bare && (
      <>
        <Line pts={[[178, 192], [170, 150], [182, 112], [174, 80]]} sw={9} />
        <Line pts={[[178, 192], [170, 150], [182, 112], [174, 80]]} sw={4.5} color={SH.kelp} jitter={0} />
        <Leaf x={174} y={128} s={0.8} rot={30} fill={SH.kelp} />
      </>
    )}
    {/* speed lines */}
    {[[4, 70, 30], [0, 104, 24], [6, 138, 30]].map(([x, y, w], i) => (
      <Line key={i} pts={[[x, y], [x + w, y + 2]]} sw={3} jitter={0.6} opacity={0.7} />
    ))}
    <g transform="rotate(-8 100 100)">
      {/* powerful curled tail, kicking back */}
      <Ink d={tube([[110, 150], [104, 172], [84, 186], [58, 182], [48, 162], [62, 150], [74, 160]], 30, 7)} fill={SH.body} sw={4} />
      {[[100, 174], [84, 180], [64, 174]].map(([x, y], i) => (
        <Line key={i} pts={[[x - 3, y - 6], [x + 3, y + 6]]} sw={2} jitter={0} opacity={0.5} />
      ))}
      {/* big swept-back dorsal fin like a flag in the wind */}
      <Shape pts={[[84, 92], [46, 76], [36, 100], [50, 106], [38, 124], [80, 132]]} fill={SH.pale} sw={3.6} />
      {[[50, 88, 80, 104], [46, 108, 80, 116], [52, 122, 80, 126]].map(([a, b, c, d], i) => (
        <Line key={i} pts={[[a, b], [c, d]]} sw={1.8} jitter={0} opacity={0.6} />
      ))}
      {/* body: noble head, long snout, barrel chest */}
      <Shape
        pts={[[92, 20], [108, 30], [132, 36], [168, 36], [172, 52], [134, 58], [118, 70], [136, 96], [150, 126], [138, 158], [110, 168], [86, 150], [78, 116], [84, 84], [72, 54], [78, 30]]}
        fill={SH.body}
        tension={0.8}
        sketch
      />
      {[[84, 92, 100, 86], [80, 108, 98, 104], [82, 124, 100, 122], [88, 140, 106, 138]].map(([a, b, c, d], i) => (
        <Line key={i} pts={[[a, b], [c, d]]} sw={2.2} jitter={0.3} opacity={0.6} />
      ))}
      {/* the pouch: 400 babies, several escaping */}
      <Patch d="M108,104 Q140,98 146,122 Q142,152 114,160 Q100,134 108,104Z" fill={SH.pale} />
      <Line pts={[[104, 106], [126, 100], [148, 112]]} sw={3.4} />
      <Baby x={112} y={98} rot={-20} />
      <Baby x={124} y={92} rot={-4} />
      <Baby x={137} y={96} rot={12} />
      <Baby x={146} y={106} rot={30} s={0.85} />
      {[[116, 120], [128, 116], [134, 132], [120, 138], [128, 148]].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={2.6} fill={SH.crown} stroke="#1d1a2b" strokeWidth={1.2} />
      ))}
      {/* the wave mane, now a whole breaking sea */}
      {[
        [[84, 30], [60, 22], [36, 30], [20, 22]],
        [[80, 46], [56, 46], [34, 56], [14, 50]],
        [[80, 64], [58, 70], [40, 82], [18, 80]],
        [[82, 82], [64, 92], [52, 106], [32, 108]],
      ].map((pts, i) => (
        <g key={i}>
          <Ink d={tube(pts as P[], 18, 5)} fill={i % 2 ? '#7cc8f0' : SH.mane} sw={3.4} />
          <Line pts={(pts as P[]).slice(1).map(([x, y]) => [x, y - 2] as P)} sw={2} color="#ffffff" jitter={0} opacity={0.8} />
        </g>
      ))}
      {/* crown, grander */}
      <Poly pts={[[80, 28], [80, 12], [88, 22], [94, 8], [100, 22], [108, 14], [106, 30]]} fill={SH.crown} sw={3.2} />
      <circle cx={94} cy={16} r={2.4} fill="#ff9fb4" stroke="#1d1a2b" strokeWidth={1.2} />
      {/* front fin raised like a galloping hoof */}
      <Shape pts={[[96, 96], [74, 108], [66, 126], [80, 122], [100, 110]]} fill={SH.pale} sw={3.4} />
      {/* still no nap */}
      <Eye x={108} y={40} r={11} kind="sleepy" look={[0.4, 0.3]} lid={SH.body} brow={-2} />
      <Line pts={[[98, 54], [108, 58], [118, 54]]} sw={2.2} opacity={0.6} />
      <Line pts={[[100, 59], [108, 63], [116, 59]]} sw={1.8} opacity={0.4} />
      <Blob cx={169} cy={44} rx={3} ry={4.5} fill="#5b2236" sw={2} />
      <Blush x={124} y={60} r={4.5} />
      <Baby x={150} y={26} rot={-10} s={0.8} />
    </g>
    {/* bubbles */}
    <circle cx={184} cy={30} r={4} fill="#e6f7ff" stroke="#1d1a2b" strokeWidth={1.6} />
    <circle cx={192} cy={14} r={2.8} fill="#e6f7ff" stroke="#1d1a2b" strokeWidth={1.4} />
    {!bare && (
      <>
        <Drop x={22} y={36} s={0.6} rot={-20} />
        <Sparkle x={30} y={176} s={0.45} />
      </>
    )}
  </>
);

// ───────────────────────────── 238 FLOODLIGHT · zap

const GW = { body: '#b49880', head: '#c4a890', glow: '#f4ff7d', spot: '#f6c99a', lamp: '#fffbe0', rig: '#6f7896' };

/** A little moth fan, waving a heart. */
function Moth({ x, y, rot = 0, s = 1 }: { x: number; y: number; rot?: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <Blob cx={-6} cy={-2} rx={7} ry={5} fill="#e7dccb" sw={2.2} rot={-20} />
      <Blob cx={6} cy={-2} rx={7} ry={5} fill="#e7dccb" sw={2.2} rot={20} />
      <Blob cx={0} cy={1} rx={2.6} ry={6} fill="#9c8a72" sw={2} />
      <Line pts={[[-1, -4], [-4, -10]]} sw={1.4} jitter={0} />
      <Line pts={[[1, -4], [4, -10]]} sw={1.4} jitter={0} />
      <path d="M0,-17 C-5,-22 -9,-15 0,-10 C9,-15 5,-22 0,-17Z" fill="#ff8aa8" stroke="#1d1a2b" strokeWidth={1.4} />
    </g>
  );
}

const glowworm2: Recipe = ({ bare }) => {
  // brown body segments from the rear forward (the lamp sits on the last one)
  const segs: [number, number, number][] = [
    [148, 104, 20],
    [130, 130, 22],
    [108, 150, 23],
    [84, 162, 23],
    [60, 166, 22],
  ];
  return (
    <>
      {!bare && <Ground x={96} y={190} w={160} />}
      {/* the beam: the whole cliff path lit up */}
      <Patch d="M150,64 L4,4 L200,4 Z" fill="#fff7a0" opacity={0.5} />
      <Patch d={blob(150, 62, 56, 54, { wob: 0.08, seed: 31 })} fill="#fff7a0" opacity={0.55} />
      <Patch d={blob(150, 62, 38, 38, { wob: 0.08, seed: 32 })} fill="#fff27a" opacity={0.55} />
      {/* stubby legs */}
      {[42, 58, 74, 90].map((x) => (
        <Line key={x} pts={[[x, 176], [x - 4, 186], [x - 9, 188]]} sw={4.4} />
      ))}
      {segs.map(([x, y, r], i) => (
        <g key={i}>
          <Blob cx={x} cy={y} rx={r} ry={r * 0.9} fill={GW.body} sw={4.2} />
          <circle cx={x - r * 0.45} cy={y + r * 0.45} r={3.4} fill={GW.spot} stroke="#1d1a2b" strokeWidth={1.4} />
          <circle cx={x + r * 0.45} cy={y + r * 0.45} r={3.4} fill={GW.spot} stroke="#1d1a2b" strokeWidth={1.4} />
        </g>
      ))}
      {/* the bum: a stadium floodlight rig */}
      <g transform="rotate(-24 152 64)">
        <Line pts={[[152, 96], [152, 112]]} sw={8} />
        <Blob cx={152} cy={64} rx={42} ry={36} fill={GW.glow} sw={4.4} sketch />
        <Ink d="M122,40 L182,40 L182,88 L122,88Z" fill={GW.rig} sw={3.6} />
        {[0, 1, 2].map((r) =>
          [0, 1, 2].map((c) => (
            <g key={`${r}${c}`}>
              <circle cx={132 + c * 20} cy={50 + r * 14} r={7} fill={GW.lamp} stroke="#1d1a2b" strokeWidth={2.6} />
              <circle cx={130 + c * 20} cy={48 + r * 14} r={2.2} fill="#fff" />
            </g>
          )),
        )}
      </g>
      <Ticks x={152} y={62} r={50} n={7} from={-170} to={30} len={10} />
      {/* head: proud, in shades, because it is very bright back there */}
      <Line pts={[[30, 130], [20, 112], [12, 110], [18, 100]]} sw={3.2} smoothIt={false} />
      <Line pts={[[50, 128], [56, 110], [64, 108], [62, 98]]} sw={3.2} smoothIt={false} />
      <Blob cx={38} cy={152} rx={30} ry={26} fill={GW.head} sketch />
      <Ink d="M12,142 L64,140 L62,152 Q52,160 42,152 L36,148 Q30,160 18,154Z" fill="#2f2c3a" sw={3} />
      <Line pts={[[18, 146], [26, 144]]} sw={2} color="#8fd3ff" jitter={0} />
      <Line pts={[[46, 145], [54, 144]]} sw={2} color="#8fd3ff" jitter={0} />
      <Mouth x={40} y={168} w={18} kind="grin" />
      <Blush x={18} y={166} r={5} />
      <Blush x={62} y={164} r={5} />
      {/* the fan club */}
      <Moth x={88} y={56} rot={-14} />
      <Moth x={110} y={20} rot={8} s={0.85} />
      <Moth x={190} y={124} rot={16} s={0.85} />
      <Moth x={66} y={92} rot={-6} s={0.75} />
      <Bolt x={22} y={52} s={0.7} rot={-14} />
      <Bolt x={190} y={170} s={0.55} rot={18} />
      {!bare && (
        <>
          <Sparkle x={44} y={24} s={0.5} />
          <Sparkle x={124} y={176} s={0.45} />
        </>
      )}
    </>
  );
};

// ───────────────────────────── 239 DRECKLY DRAGON · blaze

const SW = { body: '#d99a5b', belly: '#a8683a', shine: '#ffe0b8', wing: '#e8794a', wing2: '#ffb27a', horn: '#fff1d6', rock: '#e6c9a0' };

const slowworm2: Recipe = ({ bare }) => {
  const body: P[] = [[20, 166], [44, 150], [72, 164], [102, 158], [126, 140], [134, 116], [136, 96]];
  return (
    <>
      {!bare && <Ground x={100} y={190} w={180} />}
      {/* the same toasty stone, now scorched */}
      <Ink d={blob(98, 178, 88, 14, { n: 8, wob: 0.08, seed: 17 })} fill={SW.rock} sketch />
      <Scribble x={150} y={180} w={30} h={5} color="#6b4a33" opacity={0.6} rot={0} />
      {/* the to-do list */}
      <g transform="rotate(-8 34 40)">
        <Ink d="M8,16 L62,16 L62,72 L8,72Z" fill="#fffaf0" sw={3} />
        <Txt x={35} y={28} s={8.5}>TO DO</Txt>
        <Line pts={[[14, 38], [18, 42], [24, 34]]} sw={2.2} smoothIt={false} jitter={0} />
        <Txt x={28} y={42} s={7} anchor="start">fire</Txt>
        <Ink d="M14,48 L22,48 L22,56 L14,56Z" fill="none" sw={1.8} offset={false} />
        <Txt x={28} y={55} s={7} anchor="start">fly</Txt>
        <Ink d="M14,60 L22,60 L22,68 L14,68Z" fill="none" sw={1.8} offset={false} />
        <Txt x={28} y={67} s={7} anchor="start">rest</Txt>
      </g>
      {/* little dragon wings, half unfolded (can't be bothered) */}
      <Poly pts={[[96, 150], [70, 92], [58, 108], [50, 96], [46, 118], [36, 116], [56, 150]]} fill={SW.wing} sw={3.8} />
      <Line pts={[[92, 148], [70, 94]]} sw={2.4} jitter={0} />
      <Poly pts={[[112, 138], [110, 80], [96, 96], [92, 82], [84, 104], [76, 100], [88, 140]]} fill={SW.wing2} sw={3.8} />
      <Line pts={[[110, 136], [110, 82]]} sw={2.4} jitter={0} />
      {/* long glossy body with a spiky ridge */}
      {[[34, 154], [56, 152], [84, 160], [110, 152], [128, 132]].map(([x, y], i) => (
        <Poly key={i} pts={[[x - 9, y - 8], [x - 2, y - 32], [x + 7, y - 8]]} fill={SW.horn} sw={3} />
      ))}
      <Line pts={body} sw={38} jitter={0} />
      <Line pts={body} sw={30} color={SW.body} jitter={0} />
      <Line pts={body.map(([x, y]) => [x + 1, y + 7] as P)} sw={8} color={SW.belly} jitter={0} />
      <Line pts={body.slice(0, 5).map(([x, y]) => [x, y - 7] as P)} sw={3} color={SW.shine} jitter={0} />
      {/* the tail flame, now a proper torch */}
      <Flame x={14} y={160} s={0.95} rot={-60} />
      {/* head: horns, nostril smoke, and finally some fire */}
      <Poly pts={[[128, 64], [112, 40], [138, 56]]} fill={SW.horn} sw={3.4} />
      <Poly pts={[[150, 58], [150, 30], [162, 56]]} fill={SW.horn} sw={3.4} />
      <Blob cx={146} cy={80} rx={32} ry={23} fill={SW.body} sketch />
      <Patch d="M120,86 Q146,100 178,88 Q170,98 146,100 Q126,98 120,86Z" fill={SW.belly} />
      <Eye x={138} y={74} r={9.5} kind="sleepy" look={[0.4, 0.3]} lid={SW.body} />
      <Eye x={158} y={72} r={8} kind="sleepy" look={[0.4, 0.3]} lid={SW.body} />
      <circle cx={172} cy={80} r={1.8} fill="#1d1a2b" />
      <Blush x={130} y={92} r={5} />
      {/* the fire, blown lazily sideways */}
      <Ink d="M170,94 Q180,74 196,72 Q186,84 198,88 Q186,96 198,104 Q186,108 196,122 Q178,118 172,104Z" fill="#ff7a3d" sw={3.4} />
      <Ink d="M174,96 Q182,86 190,86 Q184,92 192,98 Q184,102 190,110 Q180,108 176,102Z" fill="#ffd66b" sw={0} offset={false} />
      <Mouth x={166} y={96} w={10} kind="smirk" />
      <Txt x={176} y={30} s={14} rot={-10}>z</Txt>
      {!bare && (
        <>
          <Flame x={90} y={30} s={0.6} rot={-10} />
          <Sparkle x={188} y={140} s={0.45} fill="#ffd66b" />
        </>
      )}
    </>
  );
};

// ───────────────────────────── 240 CREAM TEA REX · sprout

const RB = { fur: '#c9a07a', tum: '#fff3e2', ear: '#ffc2c9', foot: '#e6c8a8', pink: '#ff9ccb', scone: '#f3cf8e', jam: '#e0445a', cream: '#fffaf0', leaf: '#9be38f', leaf2: '#b6ec8a' };

/** A leafy dino spike: a pointed leaf standing up from the ridge, tilted by `rot`. */
function LeafSpike({ x, y, rot = 0, s = 1, fill = RB.leaf }: { x: number; y: number; rot?: number; s?: number; fill?: string }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <Shape pts={[[-8, 4], [-7, -8], [0, -20], [7, -8], [8, 4]]} fill={fill} sw={3} tension={0.7} />
      <Line pts={[[0, 2], [0, -14]]} sw={1.6} jitter={0} opacity={0.6} />
    </g>
  );
}

const rabbit2: Recipe = ({ bare }) => (
  <>
    {!bare && <Ground x={100} y={190} w={160} />}
    {/* stomp marks */}
    {!bare && (
      <>
        <Line pts={[[22, 186], [10, 178]]} sw={2.6} jitter={0.3} />
        <Line pts={[[184, 186], [194, 176]]} sw={2.6} jitter={0.3} />
      </>
    )}
    {/* great dino tail with a cotton-tail tip, leaf spikes down the ridge */}
    {[[58, 122, -50], [40, 128, -40], [24, 116, -30], [14, 98, -14]].map(([x, y, r], i) => (
      <LeafSpike key={i} x={x} y={y} rot={r} s={0.9} fill={i % 2 ? RB.leaf2 : RB.leaf} />
    ))}
    <Ink d={tube([[76, 150], [48, 144], [26, 130], [12, 108]], 36, 12)} fill={RB.fur} sw={4} />
    <Blob cx={11} cy={100} rx={11} ry={10} fill="#fffaf0" sw={3.4} wob={0.2} n={9} />
    {[[70, 98, -60], [66, 74, -40]].map(([x, y, r], i) => (
      <LeafSpike key={i} x={x} y={y} rot={r} s={1.05} fill={i % 2 ? RB.leaf : RB.leaf2} />
    ))}
    {/* huge stompy thighs and feet */}
    <Blob cx={72} cy={156} rx={28} ry={26} fill={RB.fur} sketch />
    <Blob cx={140} cy={158} rx={28} ry={26} fill={RB.fur} sketch />
    <Blob cx={62} cy={182} rx={28} ry={9} fill={RB.foot} sw={4} />
    <Blob cx={150} cy={182} rx={28} ry={9} fill={RB.foot} sw={4} />
    {[[40, 180], [48, 186], [172, 180], [164, 186]].map(([x, y], i) => (
      <Line key={i} pts={[[x, y - 4], [x, y + 3]]} sw={2.2} jitter={0} />
    ))}
    {/* big pear body and cream tum */}
    <Blob cx={106} cy={124} rx={46} ry={48} fill={RB.fur} sketch pinch={0.15} />
    <Blob cx={110} cy={136} rx={30} ry={32} fill={RB.tum} />
    <Scribble x={106} y={150} w={22} h={8} color="#e6c8a8" opacity={0.7} />
    {/* ears: one up, one flopped, both sprouting more */}
    <Ink d="M92,44 Q72,10 80,4 Q100,4 108,40Z" fill={RB.fur} />
    <Ink d="M92,38 Q80,16 84,10 Q96,12 102,38Z" fill={RB.ear} sw={0} offset={false} />
    <Ink d="M132,44 Q160,18 194,22 Q196,34 140,58Z" fill={RB.fur} />
    <Ink d="M138,44 Q160,26 188,28 Q182,36 142,54Z" fill={RB.ear} sw={0} offset={false} />
    <Leaf x={80} y={8} s={0.9} rot={-130} />
    <Leaf x={196} y={26} s={0.9} rot={10} fill={RB.leaf2} />
    {/* big T-rex head */}
    <Blob cx={114} cy={70} rx={44} ry={34} fill={RB.fur} sketch />
    <Eye x={96} y={60} r={10} kind="angry" look={[0.3, 0.4]} />
    <Eye x={130} y={58} r={10} kind="googly" look={[0.1, 0.4]} brow={-4} />
    <Shape pts={[[108, 72], [120, 72], [114, 79]]} fill="#ff8aa8" sw={2.4} />
    {/* ROAR, with buck teeth */}
    <Ink d="M90,84 Q114,80 140,84 Q136,108 115,110 Q94,108 90,84Z" fill="#5b2236" sw={3.6} />
    <Blob cx={115} cy={103} rx={11} ry={5} fill="#ff8aa8" sw={0} />
    <Ink d="M105,83 L125,83 L125,96 L105,96Z" fill="#fff" sw={3} />
    <Line pts={[[115, 83], [115, 96]]} sw={2} jitter={0} />
    <Line pts={[[88, 80], [66, 76]]} sw={1.6} jitter={0.3} />
    <Line pts={[[142, 80], [164, 74]]} sw={1.6} jitter={0.3} />
    <Blush x={80} y={84} r={5.5} />
    <Blush x={150} y={82} r={5} />
    {/* sea pinks crowning it */}
    <Line pts={[[112, 38], [108, 26]]} sw={2.2} />
    <Line pts={[[116, 38], [122, 24]]} sw={2.2} />
    <Blob cx={107} cy={23} rx={5} ry={5} fill={RB.pink} sw={2.2} />
    <Blob cx={123} cy={21} rx={5} ry={5} fill="#ffc2de" sw={2.2} />
    {/* teeny T-rex arms holding a massive scone: JAM FIRST */}
    <Ink d="M150,140 Q150,120 172,120 Q194,120 194,140 Q172,148 150,140Z" fill={RB.scone} sw={3.8} />
    <Ink d="M150,130 Q172,120 194,130 Q186,114 172,114 Q158,114 150,130Z" fill={RB.jam} sw={3.2} />
    <Ink d="M154,118 Q156,96 172,96 Q190,96 190,118 Q172,110 154,118Z" fill={RB.cream} sw={3.6} />
    <Line pts={[[164, 104], [172, 100], [180, 104]]} sw={1.6} jitter={0} opacity={0.5} />
    <Blob cx={150} cy={122} rx={7} ry={6} fill={RB.fur} sw={3.2} />
    <Blob cx={150} cy={138} rx={7} ry={6} fill={RB.fur} sw={3.2} />
    {!bare && <Sparkle x={30} y={40} s={0.5} />}
    {!bare && <Sparkle x={176} y={80} s={0.45} />}
  </>
);

// ───────────────────────────── 241 RAZOR SHARP · gust

const RZ = { body: '#34313f', dark: '#2a2734', belly: '#fbf8f1', steel: '#dcd8e6', gust: '#4fae8a', comb: '#ff9ccb' };

const razorbill2: Recipe = ({ bare }) => (
  <>
    {/* gale streaks it is slicing through */}
    {[[4, 40, 40], [0, 150, 36], [10, 176, 30], [150, 190, 34]].map(([x, y, w], i) => (
      <Line key={i} pts={[[x, y], [x + w * 0.5, y - 4], [x + w, y]]} sw={2.8} color={RZ.gust} jitter={0.4} />
    ))}
    {!bare && <Swirl x={24} y={118} s={0.6} rot={180} />}
    {!bare && (
      <g>
        {/* the cliff-top barbershop */}
        <Ink d="M178,118 L192,118 L192,180 L178,180Z" fill="#fff" sw={3} />
        {[126, 142, 158, 174].map((y) => (
          <Line key={y} pts={[[178, y + 6], [192, y - 4]]} sw={4} color="#ff5a6b" jitter={0} />
        ))}
        <Blob cx={185} cy={114} rx={9} ry={6} fill={RZ.steel} sw={3} />
      </g>
    )}
    <g transform="translate(-10 0) rotate(-10 100 100)">
      {/* scissor-blade wings swept back */}
      <Poly pts={[[96, 96], [40, 60], [4, 52], [44, 84], [86, 116]]} fill={RZ.dark} sw={4} />
      <Line pts={[[8, 54], [44, 64], [84, 92]]} sw={3} color={RZ.steel} jitter={0} />
      <Poly pts={[[96, 126], [36, 126], [2, 140], [42, 144], [92, 144]]} fill={RZ.dark} sw={4} />
      <Line pts={[[6, 140], [44, 132], [90, 134]]} sw={3} color={RZ.steel} jitter={0} />
      <circle cx={92} cy={118} r={6} fill={RZ.steel} stroke="#1d1a2b" strokeWidth={2.6} />
      {/* sleek torpedo body */}
      <Shape pts={[[56, 110], [80, 82], [130, 74], [160, 92], [150, 132], [110, 152], [66, 140]]} fill={RZ.body} sketch />
      <Shape pts={[[80, 132], [104, 110], [146, 104], [144, 128], [112, 146]]} fill={RZ.belly} sw={0} />
      <Scribble x={116} y={130} w={18} h={8} color="#b9c2d3" opacity={0.6} />
      {/* feet tucked back like a diver */}
      <Line pts={[[78, 140], [62, 156]]} sw={4.2} />
      <Poly pts={[[54, 152], [62, 156], [56, 166]]} fill="#3b3848" sw={3} />
      {/* head with a razor-cut pompadour */}
      <Poly pts={[[130, 62], [104, 38], [74, 34], [100, 46], [68, 50], [100, 56], [82, 66], [122, 70]]} fill={RZ.body} sw={3.6} />
      <Blob cx={142} cy={74} rx={28} ry={24} fill={RZ.body} sketch />
      {/* the beak: deep and blunt as ever, with its white stripe and a gleaming razor edge */}
      <Shape pts={[[162, 62], [186, 58], [200, 66], [196, 76], [180, 86], [164, 88]]} fill={RZ.dark} tension={0.4} />
      <Line pts={[[166, 88], [182, 85], [197, 76]]} sw={3.4} color={RZ.steel} jitter={0} />
      <Line pts={[[184, 60], [186, 72], [180, 84]]} sw={3} color={RZ.belly} jitter={0} />
      <Line pts={[[164, 74], [196, 70]]} sw={2.2} jitter={0} />
      <Line pts={[[162, 64], [150, 60], [140, 62]]} sw={2.6} color={RZ.belly} jitter={0} />
      <Eye x={150} y={74} r={9} kind="angry" look={[0.6, 0]} brow={-1} />
      <Eye x={130} y={74} r={8} kind="googly" look={[0.7, 0]} brow={3} />
      <Blush x={134} y={92} r={5} />
      {/* scissors held in the front wing */}
      <g transform="rotate(-30 150 116) translate(150 116) scale(1.35) translate(-150 -116)">
        <Line pts={[[140, 116], [176, 110]]} sw={5} />
        <Line pts={[[140, 116], [176, 110]]} sw={2.2} color={RZ.steel} jitter={0} />
        <Line pts={[[140, 112], [176, 120]]} sw={5} />
        <Line pts={[[140, 112], [176, 120]]} sw={2.2} color={RZ.steel} jitter={0} />
        <Blob cx={134} cy={108} rx={6} ry={5} fill={RZ.comb} sw={2.6} />
        <Blob cx={134} cy={121} rx={6} ry={5} fill={RZ.comb} sw={2.6} />
      </g>
      <Shape pts={[[150, 104], [124, 100], [112, 116], [140, 118]]} fill={RZ.dark} sw={3.4} />
    </g>
    {/* comb tucked under, snipped feathers flying */}
    <g transform="rotate(16 90 168)">
      <Ink d="M68,162 L112,162 L112,172 L68,172Z" fill={RZ.comb} sw={2.8} />
      {[72, 77, 82, 87, 92, 97, 102, 107].map((x) => (
        <Line key={x} pts={[[x, 172], [x, 181]]} sw={2.4} jitter={0} />
      ))}
    </g>
    <Leaf x={40} y={22} s={0.5} rot={-30} fill="#dcd8e6" />
    <Leaf x={140} y={176} s={0.45} rot={40} fill="#dcd8e6" />
    <Leaf x={170} y={30} s={0.45} rot={10} fill="#dcd8e6" />
    <Sparkle x={194} y={98} s={0.55} fill="#ffffff" />
  </>
);

// ───────────────────────────── 242 KELP DIVA · sprout

const WR = { body: '#8cc79a', belly: '#ffb98a', spot: '#e9f8dc', fin: '#9fd8a8', fin2: '#b6e3be', kelp: '#6fc46a', kelp2: '#9be38f', ring: '#6cb8f0', lips: '#ff6f96', limpet: '#e6d7bc' };

/** A limpet (a little striped cone). */
function Limpet({ x, y, s = 1, rot = 0 }: { x: number; y: number; s?: number; rot?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <Poly pts={[[-9, 4], [0, -10], [9, 4]]} fill={WR.limpet} sw={2.8} />
      <Line pts={[[-3, 2], [0, -6]]} sw={1.4} jitter={0} opacity={0.6} />
      <Line pts={[[3, 2], [1, -6]]} sw={1.4} jitter={0} opacity={0.6} />
    </g>
  );
}

/** One bouncy seaweed curl of the wig. */
function Curl({ x, y, r, fill }: { x: number; y: number; r: number; fill: string }) {
  const pts: P[] = [];
  for (let i = 0; i < 14; i++) {
    const a = i * 0.62 + 1;
    const rr = (1 - i / 16) * r * 0.62;
    pts.push([x + Math.cos(a) * rr, y + Math.sin(a) * rr]);
  }
  return (
    <g>
      <Blob cx={x} cy={y} rx={r} ry={r * 0.94} fill={fill} sw={3.2} wob={0.1} />
      <Line pts={pts.reverse()} sw={1.8} jitter={0} opacity={0.6} />
    </g>
  );
}

const wrasse2: Recipe = ({ bare }) => (
  <>
    {!bare && <Ground x={98} y={190} w={150} />}
    {/* wig locks cascading down the back */}
    <Ink d={tube([[86, 60], [56, 68], [38, 92], [42, 120], [30, 146]], 24, 9)} fill={WR.kelp} sw={3.6} />
    <Ink d={tube([[98, 62], [74, 84], [66, 112], [74, 134], [62, 158]], 20, 8)} fill={WR.kelp2} sw={3.4} />
    {/* frilly glam tail */}
    <Shape pts={[[44, 118], [6, 76], [16, 98], [4, 118], [16, 136], [6, 162]]} fill="#78b585" sw={4} />
    <Line pts={[[18, 96], [38, 116], [18, 140]]} sw={2.2} opacity={0.5} />
    {/* bottom fins */}
    <Shape pts={[[70, 150], [72, 182], [98, 158]]} fill={WR.fin} sw={3.6} />
    <Shape pts={[[110, 158], [118, 186], [134, 154]]} fill={WR.fin} sw={3.6} />
    {/* chunky body */}
    <Ink d={blob(100, 118, 66, 46, { wob: 0.04, seed: 36 })} fill={WR.body} sketch />
    <Patch d="M46,132 Q80,158 120,160 Q150,158 164,136 Q132,146 100,144 Q68,142 46,132Z" fill={WR.belly} />
    {[[62, 104], [92, 108], [70, 122], [86, 124], [104, 100], [102, 124], [118, 112], [58, 136], [84, 138]].map(([x, y], i) => (
      <circle key={i} cx={x} cy={y} r={3.4} fill={WR.spot} stroke="#1d1a2b" strokeWidth={1.2} />
    ))}
    {/* a string of pearls */}
    {[0, 1, 2, 3, 4, 5, 6].map((i) => (
      <circle key={i} cx={124 + i * 5.5} cy={140 + Math.sin((i / 6) * Math.PI) * 6} r={3.2} fill="#fffaf0" stroke="#1d1a2b" strokeWidth={1.4} />
    ))}
    {/* the full seaweed bouffant: a cloud of curls */}
    {[
      [92, 64, 13], [80, 50, 12], [96, 40, 14], [118, 34, 15], [142, 34, 15], [162, 44, 13], [172, 60, 12],
      [112, 56, 14], [136, 54, 15], [156, 62, 11],
    ].map(([x, y, r], i) => (
      <Curl key={i} x={x} y={y} r={r} fill={i % 3 === 1 ? WR.kelp2 : WR.kelp} />
    ))}
    {/* a fringe flick with a curl at the end */}
    <Ink d={tube([[168, 68], [180, 80], [184, 94]], 12, 6)} fill={WR.kelp2} sw={3.2} />
    {/* crown of limpets */}
    <Limpet x={100} y={26} rot={-24} />
    <Limpet x={120} y={20} rot={-8} s={1.15} />
    <Limpet x={142} y={20} rot={8} s={1.15} />
    <Limpet x={162} y={30} rot={24} />
    {/* face: blue-ringed eye with lashes and shadow, fabulous lips */}
    <Eye x={146} y={100} r={12} kind="sleepy" look={[0.6, 0.2]} lid="#c4a2e6" />
    <circle cx={146} cy={100} r={14.5} fill="none" stroke={WR.ring} strokeWidth={2.4} />
    {[[134, 90, 128, 82], [142, 86, 140, 77], [151, 86, 153, 77]].map(([a, b, c, d], i) => (
      <Line key={i} pts={[[a, b], [c, d]]} sw={2.8} jitter={0} />
    ))}
    <Blob cx={178} cy={118} rx={13} ry={8} fill={WR.lips} sw={3.6} />
    <Blob cx={176} cy={131} rx={12} ry={7.5} fill={WR.lips} sw={3.6} />
    <Line pts={[[170, 115], [176, 113]]} sw={2} color="#fff" jitter={0} />
    <Blush x={152} y={124} r={5.5} />
    {/* pectoral fin, posed */}
    <Shape pts={[[126, 126], [104, 112], [98, 134], [120, 140]]} fill={WR.fin2} sw={3.2} />
    <Sparkle x={58} y={28} s={0.6} />
    <Sparkle x={190} y={46} s={0.5} />
    <Sparkle x={192} y={156} s={0.45} />
    {!bare && <Leaf x={24} y={40} s={1.1} rot={-20} />}
  </>
);

// ───────────────────────────── 243 KITTI-SHRIEK · gust

const KW = { white: '#fbfbf8', grey: '#b8c3d6', feather: '#7d8597', beak: '#ffe066', gape: '#ff5a6b', gust: '#4fae8a', plug: '#ffa24d' };

const kittiwake2: Recipe = ({ bare }) => (
  <>
    {!bare && <Ground x={80} y={190} w={110} />}
    {/* the shout: a gale of sound rings */}
    {[0, 1, 2].map((i) => (
      <Line key={i} pts={[[168 + i * 10, 46 - i * 6], [180 + i * 8, 78], [168 + i * 10, 112 + i * 6]]} sw={3.2} color={KW.gust} jitter={0.4} />
    ))}
    {/* earplugs blown clean out */}
    {[[186, 24, 30], [150, 140, -20], [196, 134, 60]].map(([x, y, r], i) => (
      <g key={i} transform={`rotate(${r} ${x} ${y})`}>
        <Blob cx={x} cy={y} rx={6.5} ry={4} fill={KW.plug} sw={2.4} />
      </g>
    ))}
    {/* legs braced */}
    <BirdLeg x={66} y={168} len={16} fill="#2f2c3a" lean={-4} />
    <BirdLeg x={94} y={168} len={16} fill="#2f2c3a" lean={4} />
    {/* wing flung up and back, tip dipped in ink */}
    <Shape pts={[[70, 120], [46, 88], [20, 56], [10, 70], [16, 96], [34, 124], [52, 136]]} fill={KW.grey} sw={4} />
    <Shape pts={[[20, 56], [4, 46], [2, 68], [12, 84], [16, 72]]} fill="#1d1a2b" sw={3} />
    <circle cx={8} cy={60} r={1.8} fill="#fff" />
    {[[28, 78, 50, 108], [24, 98, 44, 120]].map(([a, b, c, d], i) => (
      <Line key={i} pts={[[a, b], [c, d]]} sw={2} color={KW.feather} jitter={0.3} />
    ))}
    {/* tail and big puffed body */}
    <Shape pts={[[44, 148], [10, 164], [16, 176], [48, 164]]} fill={KW.white} />
    <Blob cx={80} cy={140} rx={42} ry={36} fill={KW.white} sketch />
    <Scribble x={74} y={156} w={22} h={7} color="#b9c2d3" opacity={0.6} />
    <Shape pts={[[98, 120], [64, 120], [44, 136], [66, 146], [90, 142]]} fill={KW.grey} sw={3.6} />
    {/* head thrown back, feathers standing on end */}
    {[[[86, 50], [72, 34], [58, 28]], [[94, 46], [86, 26], [72, 14]], [[104, 44], [104, 26], [94, 12]]].map((pts, i) => (
      <Ink key={i} d={tube(pts as P[], 14, 3)} fill={KW.white} sw={3.4} />
    ))}
    <Blob cx={100} cy={74} rx={34} ry={32} fill={KW.white} sketch />
    {/* a MASSIVE wide-open beak */}
    <Poly pts={[[124, 78], [174, 46], [170, 108]]} fill={KW.gape} sw={0} />
    <Shape pts={[[146, 98], [158, 84], [168, 104]]} fill="#ff9fb4" sw={2.4} />
    <Poly pts={[[120, 64], [182, 40], [176, 52], [128, 80]]} fill={KW.beak} sw={3.6} />
    <Poly pts={[[128, 84], [172, 106], [176, 116], [122, 98]]} fill={KW.beak} sw={3.4} />
    <Eye x={106} y={60} r={10} kind="wide" look={[0.5, -0.4]} />
    <Eye x={84} y={62} r={9} kind="wide" look={[0.6, -0.4]} />
    <Line pts={[[94, 44], [108, 46], [120, 40]]} sw={3} />
    <Blush x={96} y={92} r={5.5} />
    <Ticks x={140} y={78} r={56} n={4} from={-80} to={-20} len={7} />
    {/* WAKEY WAKEY */}
    <Txt x={138} y={30} s={15} rot={-10}>WAKEY</Txt>
    <Txt x={156} y={164} s={18} rot={-6}>WAKEY!!</Txt>
    {!bare && <Swirl x={34} y={26} s={0.5} rot={170} />}
  </>
);

export const CW_G_RECIPES: Record<string, Recipe> = { cormorant2, seahorse2, glowworm2, slowworm2, rabbit2, razorbill2, wrasse2, kittiwake2 };
export const CW_G_SCENES: Record<string, Scene> = {};
