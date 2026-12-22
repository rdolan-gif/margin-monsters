// Set 2 Manchester evolution art: the peregrine and canal-cat lines.
// 046 Mill Diver → 247 Mill Striker (brick-armoured stoop, knocking bricks loose, shouting sorry)
// → 248 Chimney Comet (a meteor falcon: rock shell, magma cracks, flaming trail, still checking its watch).
// 053 Soggy Moggy → 249 Canal Captain (captain's cap, tiller, glaring the water flat)
// → 250 Tidal Tom (the Canal King: windlass sceptre, roses-and-castles cape, riding a terrified wave).
// Every stage keeps the family look: the falcon's slate wings, dark hood, barred white bib and yellow
// beak; the cat's orange tabby stripes, wet spiky fur, furious eyes, life ring and purple brolly.
import type { Recipe } from './monsters';
import { Blob, Blush, Drop, Eye, Ground, Ink, Line, Mouth, Pebble, Poly, Shape, Sparkle, Stub, blob, usePen } from './parts';
import { Bricks, Cloud, Mon, Rain, Ripples, Sky, Tone, Water, Windows, type P, type Scene } from './scenekit';

const PF = { wing: '#7b86a6', wing2: '#6c7697', tail: '#6c7697', hood: '#4a5470', bib: '#f4f1ea', beak: '#ffd34d', bar: '#4a5470', feather: '#a9b2cc' };
const RK = { brick: '#c9765a', brick2: '#a85a42', stone: '#9c948a', stone2: '#7f776f', magma: '#ff7a2e', hot: '#ffd34d', glow: '#ffb347' };
const CC = { fur: '#f2a65a', stripe: '#c46a2a', pink: '#ff9fb5', navy: '#2f3d6b', gold: '#ffcf3d', brolly: '#c58cff', water: '#6fb6e8', water2: '#4f93cc', foam: '#eaf7ff' };

/** A soft un-outlined glow (vanishes under the red pen). */
function Glow({ id, cx, cy, rx, ry, color, opacity = 0.55 }: { id: string; cx: number; cy: number; rx: number; ry: number; color: string; opacity?: number }) {
  const pen = usePen();
  if (pen.redpen) return null;
  return (
    <>
      <defs>
        <radialGradient id={id}>
          <stop offset="0" stopColor={color} stopOpacity={0.95} />
          <stop offset="0.5" stopColor={color} stopOpacity={0.45} />
          <stop offset="1" stopColor={color} stopOpacity={0} />
        </radialGradient>
      </defs>
      <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill={`url(#${id})`} opacity={opacity} />
    </>
  );
}

/** Text in the pen's ink (or a filled, outlined word when given a fill). */
function Scrawl({ x, y, size, text, rot = 0, font = 'Permanent Marker, cursive', fill }: { x: number; y: number; size: number; text: string; rot?: number; font?: string; fill?: string }) {
  const pen = usePen();
  return (
    <text x={x} y={y} fontSize={size} fontFamily={font} textAnchor="middle" fill={fill ? pen.fill(fill) : pen.ink} stroke={fill ? pen.ink : undefined} strokeWidth={fill ? 0.8 : undefined} transform={rot ? `rotate(${rot} ${x} ${y})` : undefined}>
      {text}
    </text>
  );
}

/** A speech bubble with a tail pointing at (tx,ty). */
function Bubble({ x, y, w, h, tx, ty, text, size = 11, rot = 0 }: { x: number; y: number; w: number; h: number; tx: number; ty: number; text: string; size?: number; rot?: number }) {
  const hw = w / 2;
  const hh = h / 2;
  const d = `M${x - hw},${y} Q${x - hw},${y - hh} ${x},${y - hh} Q${x + hw},${y - hh} ${x + hw},${y} Q${x + hw},${y + hh} ${x + 6},${y + hh} L${tx},${ty} L${x - 4},${y + hh} Q${x - hw},${y + hh} ${x - hw},${y}Z`;
  return (
    <g transform={rot ? `rotate(${rot} ${x} ${y})` : undefined}>
      <Ink d={d} fill="#fffaf0" sw={2.8} />
      <Scrawl x={x} y={y + size * 0.36} size={size} text={text} />
    </g>
  );
}

/** A single brick, knocked loose. */
function Brick({ x, y, rot = 0, s = 1, fill = RK.brick }: { x: number; y: number; rot?: number; s?: number; fill?: string }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <Ink d="M-9,-4.5 L9,-4.5 L9,4.5 L-9,4.5Z" fill={fill} sw={2.6} />
      <Line pts={[[-5, -1], [-1, 1]]} sw={1.2} jitter={0} opacity={0.5} />
    </g>
  );
}

/** A flying rock chunk with a little speed tick behind it. */
function Chunk({ x, y, r = 6, fill = RK.stone, hot }: { x: number; y: number; r?: number; fill?: string; hot?: boolean }) {
  return (
    <g>
      <Pebble x={x} y={y} r={r} fill={fill} />
      {hot && <Line pts={[[x - r * 0.4, y + r * 0.1], [x + r * 0.3, y - r * 0.1]]} sw={1.6} color={RK.hot} jitter={0} />}
    </g>
  );
}

// ───────────────────────────── the falcon family head

/** The falcon's face, pointing straight down (beak at the bottom), centred at (100,150) like the
 *  base. `shout` opens the beak; `comet` adds the rocky horned brow and the molten cracks. */
function FalconHead({ shout, comet }: { shout?: boolean; comet?: boolean }) {
  return (
    <>
      <Blob cx={100} cy={150} rx={28} ry={26} fill={PF.hood} sketch />
      {/* white cheeks with the dark 'moustache' stripe of a peregrine */}
      <Blob cx={84} cy={160} rx={11} ry={12} fill={PF.bib} sw={3} />
      <Blob cx={116} cy={160} rx={11} ry={12} fill={PF.bib} sw={3} />
      <Shape pts={[[86, 152], [92, 160], [90, 172], [84, 170]]} fill={PF.hood} sw={2.4} />
      <Shape pts={[[114, 152], [108, 160], [110, 172], [116, 170]]} fill={PF.hood} sw={2.4} />
      {/* yellow eye-rings and the family scowl */}
      <Blob cx={89} cy={150} rx={10.5} ry={10.5} fill={PF.beak} sw={2.6} />
      <Blob cx={111} cy={150} rx={10.5} ry={10.5} fill={PF.beak} sw={2.6} />
      <Eye x={89} y={150} r={8} kind="angry" look={[0.15, 0.6]} brow={-3} />
      <Eye x={111} y={150} r={8} kind="angry" look={[-0.15, 0.6]} brow={3} />
      {comet && (
        <>
          <Line pts={[[96, 128], [100, 134], [104, 128]]} sw={2.2} color={RK.magma} jitter={0} />
          <Sparkle x={86} y={146} s={0.18} fill="#fff" />
        </>
      )}
      {shout ? (
        <>
          {/* beak wide open: SORRY! */}
          <Blob cx={100} cy={178} rx={9} ry={9} fill="#5b2236" sw={3} />
          <Blob cx={101} cy={182} rx={4.5} ry={3} fill="#ff8aa8" sw={1.8} />
          <Poly pts={[[90, 163], [110, 163], [104, 175], [100, 180], [96, 175]]} fill={PF.beak} sw={3.2} />
          <Shape pts={[[93, 186], [100, 190], [107, 186], [104, 192], [96, 192]]} fill={PF.beak} sw={2.6} />
        </>
      ) : (
        <>
          <Poly pts={[[90, 163], [110, 163], [105, 178], [100, 186], [95, 178]]} fill={PF.beak} sw={3.4} />
          <Poly pts={[[96, 179], [104, 179], [100, 186]]} fill={PF.hood} sw={2} />
        </>
      )}
    </>
  );
}

/** A long pointed flight feather, based at (x,y), pointing along angle a. */
function Feather({ x, y, a, L, w, fill, vane = PF.feather }: { x: number; y: number; a: number; L: number; w: number; fill: string; vane?: string }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${a})`}>
      <Shape pts={[[0, -w / 2], [L * 0.5, -w * 0.58], [L * 0.88, -w * 0.38], [L, 0], [L * 0.86, w * 0.34], [L * 0.5, w * 0.54], [0, w / 2]]} fill={fill} sw={3.6} tension={0.8} />
      <Line pts={[[L * 0.25, 0], [L * 0.8, 0]]} sw={1.5} color={vane} jitter={0} />
    </g>
  );
}

const lerp = (a: P, b: P, t: number): P => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
const deg = (a: number) => (a * Math.PI) / 180;

/** A falcon wing in page coords: an arm from shoulder S to wrist W, secondaries hanging off the arm
 *  at angle `sec`, and primaries fanned from the wrist at angles `prim` (lengths `plen`). The arm is
 *  plated in bricks (the Striker) or cracked meteor rock with burning tips (the Comet). */
function FeatherWing({ S, W, prim, plen, sec, armour }: { S: P; W: P; prim: number[]; plen: number[]; sec: number; armour: 'brick' | 'rock' }) {
  const ang = Math.atan2(W[1] - S[1], W[0] - S[0]);
  const nx = -Math.sin(ang);
  const ny = Math.cos(ang);
  const rock = armour === 'rock';
  const arm: P[] = [
    [S[0] + nx * 11, S[1] + ny * 11],
    [W[0] + nx * 8, W[1] + ny * 8],
    [W[0] + Math.cos(ang) * 8, W[1] + Math.sin(ang) * 8],
    [W[0] - nx * 8, W[1] - ny * 8],
    [S[0] - nx * 11, S[1] - ny * 11],
  ];
  return (
    <g>
      {[0.2, 0.45, 0.7, 0.92].map((t, i) => {
        const [x, y] = lerp(S, W, t);
        return <Feather key={'s' + i} x={x} y={y} a={sec} L={34 - t * 6} w={17} fill={i % 2 ? PF.wing2 : PF.wing} />;
      })}
      {prim.map((a, i) => (
        <Feather key={'p' + i} x={W[0]} y={W[1]} a={a} L={plen[i]} w={15} fill={i % 2 ? PF.wing : PF.wing2} vane={rock ? RK.magma : PF.feather} />
      ))}
      {rock &&
        prim.map((a, i) => (
          <g key={'f' + i} transform={`translate(${W[0] + Math.cos(deg(a)) * (plen[i] + 2)} ${W[1] + Math.sin(deg(a)) * (plen[i] + 2)}) rotate(${a + 90}) scale(0.42)`}>
            <Shape pts={[[0, -26], [9, -10], [13, 2], [7, 11], [-7, 11], [-13, 2], [-7, -8], [-4, -2]]} fill={RK.magma} sw={3.6} />
            <Shape pts={[[0, -10], [5, 0], [4, 7], [-4, 7], [-5, 1]]} fill={RK.hot} sw={2.6} />
          </g>
        ))}
      <Shape pts={arm} fill={rock ? RK.stone : PF.wing} sw={4} tension={0.6} />
      {rock ? (
        <Line pts={[lerp(S, W, 0.05), [lerp(S, W, 0.3)[0] + nx * 4, lerp(S, W, 0.3)[1] + ny * 4], lerp(S, W, 0.55), [lerp(S, W, 0.8)[0] - nx * 4, lerp(S, W, 0.8)[1] - ny * 4], lerp(S, W, 1)]} sw={2.6} color={RK.magma} smoothIt={false} jitter={0} />
      ) : (
        [0.22, 0.56, 0.88].map((t, i) => {
          const [x, y] = lerp(S, W, t);
          return (
            <g key={'b' + i} transform={`translate(${x} ${y}) rotate(${(ang * 180) / Math.PI})`}>
              <Ink d="M-9,-8 L9,-8 L9,8 L-9,8Z" fill={i === 1 ? RK.brick2 : RK.brick} sw={2.8} />
              <Line pts={[[-9, 0], [9, 0]]} sw={1.3} jitter={0} opacity={0.5} />
              <Line pts={[[i % 2 ? 3 : -3, -8], [i % 2 ? 3 : -3, 0]]} sw={1.3} jitter={0} opacity={0.5} />
              <Line pts={[[i % 2 ? -4 : 4, 0], [i % 2 ? -4 : 4, 8]]} sw={1.3} jitter={0} opacity={0.5} />
            </g>
          );
        })
      )}
    </g>
  );
}

/** The barred white bib and slate body of the diving falcon (pointing down, local frame). */
function DiveBody({ armour }: { armour: 'brick' | 'rock' }) {
  return (
    <>
      {/* tail, up top, barred */}
      <Shape pts={[[90, 86], [84, 40], [93, 46], [100, 34], [107, 46], [116, 40], [110, 86]]} fill={PF.tail} sw={3.6} tension={0.5} />
      {[52, 62, 72].map((y) => (
        <Line key={y} pts={[[90, y], [110, y]]} sw={1.8} color={PF.hood} jitter={0.2} opacity={0.7} />
      ))}
      <Ink d={blob(100, 112, 30, 40, { wob: 0.04 })} fill={PF.wing} sketch />
      <Ink d={blob(100, 124, 20, 24, { wob: 0.04 })} fill={PF.bib} sw={3.4} />
      {[[92, 110], [108, 110], [100, 118], [92, 126], [108, 126], [100, 134]].map(([x, y], i) => (
        <Line key={i} pts={[[x - 3.5, y - 2], [x, y + 1.5], [x + 3.5, y - 2]]} sw={2} color={PF.bar} jitter={0.2} />
      ))}
      {armour === 'rock' && (
        <>
          <Line pts={[[74, 96], [80, 106], [76, 116]]} sw={2.4} color={RK.magma} smoothIt={false} jitter={0} />
          <Line pts={[[126, 96], [120, 106], [124, 116]]} sw={2.4} color={RK.magma} smoothIt={false} jitter={0} />
        </>
      )}
    </>
  );
}

// The dive runs down-right at 30° off vertical. Body parts are drawn pointing straight down and
// rotated about (100,100); wings are laid out in page coordinates around the rotated shoulders.
const DIVE = 'rotate(-30 100 100)';

// ───────────────────────────── 247 Mill Striker

const MS_BRICKS: [number, number, number, number][] = [[176, 92, -20, 1], [190, 60, 30, 0.85], [168, 124, 40, 0.8], [24, 20, 14, 0.75], [104, 20, -50, 0.7], [44, 44, 20, 0.6]];

const peregrine2: Recipe = ({ bare }) => (
  <>
    {!bare && <Ground x={140} y={192} w={60} />}
    {/* the dive: hard speed lines along the stoop */}
    {[[30, 150], [182, 160], [150, 24], [20, 70], [176, 186]].map(([x, y], i) => (
      <Line key={i} pts={[[x, y], [x - 14, y - 24]]} sw={2.6} opacity={0.45} jitter={0.4} />
    ))}
    {/* bricks knocked off the chimney on the way past */}
    {MS_BRICKS.map(([x, y, r, s], i) => (
      <Brick key={i} x={x} y={y} rot={r} s={s} fill={i % 2 ? RK.brick2 : RK.brick} />
    ))}
    <Pebble x={188} y={108} r={4} fill="#d9a08a" />
    <Pebble x={124} y={14} r={3.5} fill="#d9a08a" />
    <FeatherWing armour="brick" S={[86, 110]} W={[56, 120]} prim={[188, 203, 218, 233]} plen={[44, 48, 46, 40]} sec={246} />
    <FeatherWing armour="brick" S={[114, 92]} W={[138, 70]} prim={[292, 277, 262, 247]} plen={[44, 48, 46, 40]} sec={234} />
    <g transform={DIVE}>
      <DiveBody armour="brick" />
      <FalconHead shout />
    </g>
    <Bubble x={44} y={174} w={64} h={24} tx={96} ty={168} text="SORRY!" size={13} rot={-6} />
  </>
);

// ───────────────────────────── 248 Chimney Comet

/** The meteor's flaming trail, streaming up-left behind the dive. */
function CometTrail() {
  // a wide flame cone along the dive axis: fat round front round the falcon, licking edges, tapering away
  const cone = (w: number, len: number, fill: string, sw: number, k: string, seed: number) => {
    const n = 6;
    const left: P[] = [];
    const right: P[] = [];
    for (let i = 0; i <= n; i++) {
      const t = i / n;
      const half = (w / 2) * Math.pow(1 - t, 0.7);
      const lick = ((i + seed) % 2 ? 7 : -2) * (1 - t * 0.5);
      left.push([-half - lick, -len * t + (i % 2 ? 4 : 0)]);
      right.push([half + lick * 0.8, -len * t * 0.94 + (i % 2 ? 0 : 4)]);
    }
    const tip: P = [-4, -len - 6];
    const front: P[] = [[w * 0.36, w * 0.22], [0, w * 0.36], [-w * 0.36, w * 0.22]];
    const pts: P[] = [...front, ...left.slice(0, n), tip, ...right.slice(0, n).reverse()];
    return <Shape key={k} pts={pts} fill={fill} sw={sw} tension={1} />;
  };
  return (
    <g transform="translate(110 112) rotate(-30)">
      {cone(140, 160, RK.magma, 4, 'a', 0)}
      {cone(96, 132, RK.glow, 3.2, 'b', 1)}
      {cone(56, 96, RK.hot, 2.8, 'c', 0)}
    </g>
  );
}

const peregrine3: Recipe = ({ bare }) => (
  <>
    <Glow id="pf3-glow" cx={110} cy={110} rx={100} ry={96} color={RK.glow} opacity={0.55} />
    {!bare && <Ground x={150} y={194} w={60} />}
    <CometTrail />
    {/* burning rock chunks shed in the trail */}
    {[[16, 30, 7], [60, 14, 5], [14, 96, 5.5], [150, 14, 4.5], [186, 70, 5], [36, 150, 4]].map(([x, y, r], i) => (
      <g key={i}>
        <Line pts={[[x - r * 0.4, y - r * 0.8], [x - r - 10, y - r - 16]]} sw={2.4} color={RK.magma} jitter={0} opacity={0.85} />
        <Chunk x={x} y={y} r={r} hot />
      </g>
    ))}
    <g transform="translate(106 110) scale(1.08) translate(-106 -110)">
      <FeatherWing armour="rock" S={[86, 110]} W={[60, 112]} prim={[196, 210, 224, 238]} plen={[40, 46, 46, 40]} sec={248} />
      <FeatherWing armour="rock" S={[114, 92]} W={[132, 72]} prim={[284, 270, 256, 242]} plen={[40, 46, 46, 40]} sec={232} />
      <g transform={DIVE}>
        {/* the meteor's heat shield: a mane of molten rock shards flaring back round the head */}
        {[156, 184, 212, 328, 356, 384].map((a, i) => {
          const r = (a * Math.PI) / 180;
          const L = i % 3 === 1 ? 50 : 42;
          const tip: P = [100 + Math.cos(r) * L, 152 + Math.sin(r) * L * 0.8];
          const b1: P = [100 + Math.cos(r - 0.42) * 18, 152 + Math.sin(r - 0.42) * 16];
          const b2: P = [100 + Math.cos(r + 0.42) * 18, 152 + Math.sin(r + 0.42) * 16];
          const mid: P = [100 + Math.cos(r) * (L - 10), 152 + Math.sin(r) * (L - 10) * 0.8];
          return (
            <g key={a}>
              <Poly pts={[b1, tip, b2]} fill={i % 2 ? '#b8ada0' : '#d0c6b8'} sw={3} />
              <Line pts={[[100 + Math.cos(r) * 30, 152 + Math.sin(r) * 24], mid]} sw={2.6} color={RK.magma} jitter={0} />
            </g>
          );
        })}
        <DiveBody armour="rock" />
        <FalconHead comet />
      </g>
      {/* one talon flung out, still checking its watch */}
      <g transform="translate(152 118) rotate(-20)">
        <Blob cx={0} cy={0} rx={8} ry={9} fill={PF.beak} sw={3} />
        <Ink d="M-8,-12 L8,-12 L8,-5 L-8,-5Z" fill="#8a6a4a" sw={2.2} offset={false} />
        <Blob cx={0} cy={-9} rx={6.5} ry={6.5} fill="#fffaf0" sw={2.4} />
        <Line pts={[[0, -9], [0, -13]]} sw={1.4} jitter={0} />
        <Line pts={[[0, -9], [3, -8]]} sw={1.4} jitter={0} />
        <Line pts={[[-5, 7], [-6, 11]]} sw={2.2} jitter={0} />
        <Line pts={[[1, 8], [1, 12]]} sw={2.2} jitter={0} />
      </g>
      <Scrawl x={172} y={100} size={14} text="!" rot={14} />
    </g>
    {/* bow shock in front of the beak */}
    <Line pts={[[116, 184], [142, 182], [162, 168], [174, 148]]} sw={2.8} color="#fff6c2" jitter={0.3} />
    <Line pts={[[130, 194], [158, 188], [178, 172], [188, 150]]} sw={2.2} jitter={0.3} opacity={0.6} />
    <Sparkle x={186} y={126} s={0.4} fill="#fff" />
  </>
);

// ───────────────────────────── 249 Canal Captain

/** The family cat face (furious, wet-spiky), centred near (98,80) like the base. */
function CatHead({ glare }: { glare?: 'down' | 'king' }) {
  return (
    <>
      <Poly pts={[[70, 70], [44, 50], [62, 84]]} fill={CC.fur} sw={3.8} />
      <Poly pts={[[126, 70], [152, 50], [134, 84]]} fill={CC.fur} sw={3.8} />
      <Poly pts={[[66, 72], [54, 62], [64, 80]]} fill={CC.pink} sw={2} />
      <Poly pts={[[130, 72], [142, 62], [132, 80]]} fill={CC.pink} sw={2} />
      <Ink d="M64,80 Q64,52 98,52 Q132,52 132,80 Q134,102 124,112 L118,120 L111,112 L103,122 L96,112 L88,120 L82,110 Q64,102 64,80Z" fill={CC.fur} sketch />
      <Line pts={[[90, 56], [92, 65]]} sw={3} color={CC.stripe} jitter={0} />
      <Line pts={[[98, 54], [98, 64]]} sw={3} color={CC.stripe} jitter={0} />
      <Line pts={[[106, 56], [104, 65]]} sw={3} color={CC.stripe} jitter={0} />
      <Line pts={[[66, 86], [74, 88]]} sw={2.6} color={CC.stripe} jitter={0} />
      <Line pts={[[130, 86], [122, 88]]} sw={2.6} color={CC.stripe} jitter={0} />
      <Eye x={86} y={82} r={10} kind="angry" look={glare === 'king' ? [0.3, 0.1] : [0.1, 0.8]} brow={-5} />
      <Eye x={110} y={82} r={10} kind="angry" look={glare === 'king' ? [0.3, 0.1] : [-0.1, 0.8]} brow={5} />
      <Poly pts={[[94, 92], [102, 92], [98, 97]]} fill={CC.pink} sw={2.2} />
      <Mouth x={98} y={103} w={15} kind="fangs" />
      <Line pts={[[78, 96], [56, 100]]} sw={1.6} jitter={0.3} />
      <Line pts={[[78, 100], [58, 108]]} sw={1.6} jitter={0.3} />
      <Line pts={[[118, 96], [140, 100]]} sw={1.6} jitter={0.3} />
      <Line pts={[[118, 100], [138, 108]]} sw={1.6} jitter={0.3} />
      <Blush x={74} y={94} r={4.5} />
      <Blush x={122} y={94} r={4.5} />
    </>
  );
}

/** The narrowboat tiller: a curved brass-tipped swan-neck with a painted wooden handle. */
function Tiller() {
  return (
    <g>
      <Line pts={[[150, 196], [154, 170], [162, 150], [176, 138]]} sw={7} jitter={0.2} />
      <Line pts={[[150, 196], [154, 170], [162, 150], [176, 138]]} sw={3.4} color={CC.gold} jitter={0} />
      <g transform="rotate(-40 176 138)">
        <Ink d="M170,132 L200,132 Q204,138 200,144 L170,144Z" fill="#c6463a" sw={3} />
        <Line pts={[[180, 132], [180, 144]]} sw={2.2} color="#ffd34d" jitter={0} />
        <Line pts={[[190, 132], [190, 144]]} sw={2.2} color="#4c9e5b" jitter={0} />
      </g>
    </g>
  );
}

/** The life ring, worn as a belt. */
function LifeRing({ cx, cy, rx, ry, gold }: { cx: number; cy: number; rx: number; ry: number; gold?: boolean }) {
  const band = gold ? CC.gold : '#fffaf0';
  const stripe = gold ? '#ff5a5a' : '#ff5a5a';
  return (
    <g>
      <Ink d={blob(cx, cy, rx, ry, { wob: 0.02 })} fill={band} sw={4} />
      <Ink d={blob(cx, cy - ry * 0.25, rx * 0.64, ry * 0.4, { wob: 0.02 })} fill={CC.fur} sw={3} offset={false} />
      {[-0.86, -0.3, 0.3, 0.86].map((t, i) => {
        const x = cx + t * rx;
        const y = cy + Math.sqrt(Math.max(0, 1 - t * t)) * ry * 0.75;
        return <Line key={i} pts={[[x - 1, y - 5], [x + 1, y + 5]]} sw={7} color={stripe} jitter={0} cap="butt" />;
      })}
    </g>
  );
}

/** The purple brolly, opened; drawn with its tip at (x,y). */
function Brolly({ x, y, s = 1, rot = 0, handle = 90 }: { x: number; y: number; s?: number; rot?: number; handle?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <Line pts={[[0, 4], [0, handle], [-2, handle + 8], [-8, handle + 8], [-10, handle + 2]]} sw={3.4} />
      <Ink d="M-45,36 Q0,-10 45,36 Q37,30 29,36 Q22,30 15,36 Q7,30 0,36 Q-7,30 -15,36 Q-22,30 -29,36 Q-37,30 -45,36Z" fill={CC.brolly} />
      <Line pts={[[0, 4], [0, -4]]} sw={3} jitter={0} />
      <Line pts={[[-15, 34], [-6, 4]]} sw={1.4} jitter={0} opacity={0.5} />
      <Line pts={[[15, 34], [6, 4]]} sw={1.4} jitter={0} opacity={0.5} />
    </g>
  );
}

const canalcat2: Recipe = ({ bare }) => (
  <>
    {/* the canal below, flinching away from the glare */}
    {!bare && (
      <>
        <Ink d="M-4,176 Q20,170 40,178 Q52,168 64,178 L64,204 L-4,204Z" fill={CC.water} sw={3} />
        <Ink d="M136,178 Q150,168 162,178 Q182,170 204,176 L204,204 L136,204Z" fill={CC.water} sw={3} />
        <Drop x={50} y={160} s={0.4} rot={-30} />
        <Drop x={150} y={160} s={0.4} rot={30} />
        {[[12, 150], [182, 150], [26, 120], [176, 122]].map(([x, y], i) => (
          <Line key={i} pts={[[x, y], [x - 3, y + 10]]} sw={2.2} jitter={0} opacity={0.6} />
        ))}
      </>
    )}
    {/* the tiller: steering by glaring, mostly */}
    <Tiller />
    {/* tail, fluffed up furious */}
    <Shape pts={[[70, 156], [44, 150], [28, 132], [24, 112], [16, 104], [26, 100], [32, 108], [36, 96], [42, 108], [44, 126], [56, 140], [74, 146]]} fill={CC.fur} sw={4} tension={0.7} />
    <Line pts={[[30, 116], [40, 114]]} sw={3} color={CC.stripe} jitter={0} />
    <Line pts={[[38, 132], [46, 128]]} sw={3} color={CC.stripe} jitter={0} />
    {/* boots planted wide on the roof */}
    <Stub x={82} y={168} w={17} h={16} fill={CC.navy} foot="#2a2a33" />
    <Stub x={116} y={168} w={17} h={16} fill={CC.navy} foot="#2a2a33" />
    {/* the captain's jacket */}
    <Ink d="M64,124 Q62,104 80,98 L118,98 Q136,104 134,124 L136,170 L62,170Z" fill={CC.navy} sketch />
    <Ink d="M88,100 L98,128 L108,100Z" fill={CC.fur} sw={3} offset={false} />
    <Line pts={[[90, 108], [96, 110]]} sw={2.2} color={CC.stripe} jitter={0} />
    {[118, 134, 150].map((y) => (
      <g key={y}>
        <circle cx={88} cy={y} r={2.6} fill={CC.gold} stroke="#1d1a2b" strokeWidth={1.4} />
        <circle cx={110} cy={y} r={2.6} fill={CC.gold} stroke="#1d1a2b" strokeWidth={1.4} />
      </g>
    ))}
    <LifeRing cx={99} cy={150} rx={46} ry={14} />
    {/* epaulettes */}
    <Ink d="M64,104 Q72,96 84,100 L82,108 Q72,106 66,112Z" fill={CC.gold} sw={2.6} />
    <Ink d="M134,104 Q126,96 114,100 L116,108 Q126,106 132,112Z" fill={CC.gold} sw={2.6} />
    {/* paw on the tiller */}
    <Stub x={142} y={132} w={12} h={22} rot={-120} fill={CC.navy} />
    <Blob cx={160} cy={144} rx={8} ry={7} fill={CC.fur} sw={3.4} />
    {/* other paw holds the brolly up: one drop still got through */}
    <Stub x={60} y={118} w={12} h={26} rot={150} fill={CC.navy} />
    <Blob cx={50} cy={96} rx={7.5} ry={7} fill={CC.fur} sw={3.4} />
    <Brolly x={52} y={12} s={0.72} handle={110} />
    <CatHead glare="down" />
    {/* the captain's cap, too big, jammed over the wet ears */}
    <Ink d="M70,56 Q66,34 98,30 Q132,32 128,56 Q100,48 70,56Z" fill="#fffaf0" sw={3.6} />
    <Ink d="M66,58 Q98,46 132,58 L130,64 Q98,54 68,64Z" fill={CC.navy} sw={3.2} />
    <Ink d="M78,62 Q98,56 120,62 Q112,72 98,72 Q86,72 78,62Z" fill="#2a2a33" sw={3} />
    <Blob cx={98} cy={47} rx={7} ry={5.5} fill={CC.gold} sw={2.4} />
    <Line pts={[[95, 47], [101, 47]]} sw={1.6} jitter={0} />
    {/* the glare: two lines straight down at the water */}
    {!bare && (
      <>
        <Line pts={[[82, 122], [70, 176]]} sw={2.4} color="#ff5a5a" jitter={0} opacity={0.75} />
        <Line pts={[[112, 122], [126, 176]]} sw={2.4} color="#ff5a5a" jitter={0} opacity={0.75} />
      </>
    )}
  </>
);

// ───────────────────────────── 250 Tidal Tom

/** The terrified wave the king rides: a huge curling crest behind him, with a face. */
function ScaredWave() {
  return (
    <g>
      {/* the wall of water, rearing up behind */}
      <Ink d="M-4,196 Q-6,120 24,70 Q50,26 104,16 Q160,8 186,34 Q204,54 194,80 Q184,98 166,92 Q176,70 160,58 Q140,46 120,60 Q150,72 150,110 Q150,150 176,170 L204,196Z" fill={CC.water} sketch />
      <Tone d="M8,190 Q6,124 32,80 Q40,120 40,190Z" fill={CC.water2} opacity={0.8} />
      <Tone d="M152,108 Q156,150 186,176 L200,190 L160,190 Q140,150 146,110Z" fill={CC.water2} opacity={0.7} />
      {/* foam along the curling lip */}
      <Ink d="M120,60 Q140,46 160,58 Q176,70 166,92 Q184,98 194,80 Q190,92 178,98 Q160,100 160,84 Q164,70 150,64 Q138,58 128,66Z" fill={CC.foam} sw={2.8} offset={false} />
      {[[30, 64], [62, 30], [100, 18], [146, 14], [182, 30]].map(([x, y], i) => (
        <Blob key={i} cx={x} cy={y} rx={7} ry={5} fill={CC.foam} sw={2.4} />
      ))}
      {/* its face: wide eyes, wobbly mouth, cold sweat */}
      <Eye x={34} y={104} r={9} kind="wide" look={[0.7, -0.2]} />
      <Eye x={58} y={92} r={9} kind="wide" look={[0.7, -0.2]} />
      <Line pts={[[26, 90], [36, 86]]} sw={2.6} jitter={0} />
      <Line pts={[[52, 78], [62, 78]]} sw={2.6} jitter={0} />
      <Mouth x={46} y={126} w={20} kind="wobble" />
      <Drop x={72} y={112} s={0.32} fill={CC.foam} />
      <Drop x={20} y={130} s={0.28} fill={CC.foam} />
      {[[60, 150], [84, 130], [30, 168], [176, 120]].map(([x, y], i) => (
        <Line key={i} pts={[[x, y], [x + 6, y - 2], [x + 12, y]]} sw={2} color="#2f6fa8" jitter={0} opacity={0.6} />
      ))}
    </g>
  );
}

/** A narrowboat windlass (the L-shaped lock key), held up like a sceptre. */
function Windlass({ x, y, rot = 0, s = 1 }: { x: number; y: number; rot?: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <Line pts={[[0, 0], [0, -46]]} sw={8} jitter={0} />
      <Line pts={[[0, 0], [0, -46]]} sw={4} color={CC.gold} jitter={0} />
      <Line pts={[[0, -46], [24, -46]]} sw={8} jitter={0} />
      <Line pts={[[0, -46], [24, -46]]} sw={4} color={CC.gold} jitter={0} />
      <Ink d="M20,-54 L32,-54 L32,-38 L20,-38Z" fill="#c6463a" sw={2.8} />
      <Ink d="M-7,-6 L7,-6 L7,6 L-7,6Z" fill="#3b3848" sw={2.6} />
      <Sparkle x={4} y={-50} s={0.28} fill="#fff" />
    </g>
  );
}

/** A traditional narrowboat rose, for the cape. */
function Rose({ x, y, s = 1, fill = '#ff5a6e' }: { x: number; y: number; s?: number; fill?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <Poly pts={[[-10, 2], [-6, 8], [6, 8], [10, 2]]} fill="#4c9e5b" sw={2} />
      <Blob cx={0} cy={0} rx={8} ry={7} fill={fill} sw={2.4} />
      <Line pts={[[-4, 0], [0, -3], [4, 0]]} sw={1.6} jitter={0} />
    </g>
  );
}

const canalcat3: Recipe = ({ bare }) => (
  <>
    <ScaredWave />
    {/* the narrowboat roof he stands on */}
    <Ink d="M30,170 L196,170 L198,196 L28,196Z" fill="#c6463a" sw={3.6} />
    <Line pts={[[30, 178], [197, 178]]} sw={3.4} color="#ffd34d" jitter={0} />
    {!bare && (
      <>
        <Windows x={48} y={182} cols={5} rows={1} dx={30} dy={0} w={10} h={8} fill="#ffe9a8" />
      </>
    )}
    {/* the royal cape: narrowboat green, painted with roses */}
    <Shape pts={[[72, 104], [126, 104], [150, 136], [162, 172], [132, 176], [100, 172], [66, 176], [38, 170], [50, 134]]} fill="#2f7d4f" sw={4.2} tension={0.7} />
    <Ink d="M40,170 Q68,180 100,172 Q132,180 160,170 L159,162 Q132,172 100,165 Q68,172 41,162Z" fill="#ffd34d" sw={3} offset={false} />
    <Rose x={54} y={148} s={0.9} />
    <Rose x={146} y={150} s={0.9} fill="#ffd34d" />
    <Rose x={64} y={126} s={0.7} fill="#ffd34d" />
    {/* boots, planted */}
    <Stub x={84} y={168} w={18} h={14} fill={CC.navy} foot="#2a2a33" />
    <Stub x={114} y={168} w={18} h={14} fill={CC.navy} foot="#2a2a33" />
    {/* a big orange tabby body, stripes and all */}
    <Blob cx={99} cy={138} rx={34} ry={34} fill={CC.fur} sketch />
    {[[72, 128, 82, 132], [70, 144, 80, 146], [126, 128, 116, 132], [128, 144, 118, 146]].map(([a, b, c, d], i) => (
      <Line key={i} pts={[[a, b], [c, d]]} sw={3} color={CC.stripe} jitter={0} />
    ))}
    {/* the gold life ring, now a royal belt */}
    <LifeRing cx={99} cy={152} rx={44} ry={14} gold />
    {/* tail lashing like a whip */}
    <Line pts={[[130, 158], [154, 150], [164, 128], [178, 120], [186, 128]]} sw={15} />
    <Line pts={[[130, 158], [154, 150], [164, 128], [178, 120], [186, 128]]} sw={9} color={CC.fur} jitter={0} />
    <Line pts={[[160, 140], [168, 138]]} sw={3} color={CC.stripe} jitter={0} />
    {/* raised paw commanding the wave, with the windlass sceptre */}
    <Stub x={128} y={112} w={13} h={26} rot={-140} fill={CC.fur} />
    <Windlass x={150} y={88} rot={14} s={0.9} />
    <Blob cx={148} cy={90} rx={8} ry={7.5} fill={CC.fur} sw={3.4} />
    {/* the other paw keeps the brolly over his head. Still dry. Always dry. */}
    <Stub x={70} y={114} w={12} h={22} rot={150} fill={CC.fur} />
    <Blob cx={62} cy={96} rx={7.5} ry={7} fill={CC.fur} sw={3.4} />
    <Brolly x={66} y={14} s={0.66} rot={8} handle={118} />
    <CatHead glare="king" />
    {/* the crown: a lock gate in gold, balance beams and all */}
    <g>
      <Poly pts={[[72, 54], [76, 30], [86, 44], [98, 24], [110, 44], [120, 30], [124, 54]]} fill={CC.gold} sw={3.4} />
      <Line pts={[[74, 48], [122, 48]]} sw={2} jitter={0} />
      <Blob cx={98} cy={40} rx={4.4} ry={4} fill="#4fb6ff" sw={2.2} />
      <Sparkle x={124} y={26} s={0.3} fill="#fff" />
    </g>
    {!bare && (
      <>
        <Drop x={186} y={150} s={0.45} rot={20} />
        <Drop x={14} y={40} s={0.35} rot={-20} />
      </>
    )}
  </>
);

export const MC_I_RECIPES: Record<string, Recipe> = { peregrine2, peregrine3, canalcat2, canalcat3 };

// ───────────────────────────── 248 Chimney Comet · Rare · "Next Stop: Impact"

/** A red-brick mill chimney with a band near the top. */
function Chimney({ x, base, top, w, chipped }: { x: number; base: number; top: number; w: number; chipped?: boolean }) {
  const tw = w * 0.7;
  const d = chipped
    ? `M${x - w / 2},${base} L${x - tw / 2},${top} L${x - 2},${top} L${x + 2},${top + 8} L${x + tw / 2 - 2},${top + 6} L${x + tw / 2},${top + 10} L${x + w / 2},${base}Z`
    : `M${x - w / 2},${base} L${x - tw / 2},${top} L${x + tw / 2},${top} L${x + w / 2},${base}Z`;
  return (
    <g>
      <Ink d={d} fill={RK.brick} sw={3} />
      <Bricks x={x - w / 2} y={top + 12} w={w} h={base - top - 12} opacity={0.3} />
      <Ink d={`M${x - tw / 2 - 3},${top + 12} L${x + tw / 2 + 3},${top + 12} L${x + tw / 2 + 3},${top + 18} L${x - tw / 2 - 3},${top + 18}Z`} fill={RK.brick2} sw={2.4} />
    </g>
  );
}

/** A falcon-shaped hole punched in the cobbles. */
function FalconCrater({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <Ink d="M-60,6 Q-30,-14 0,-6 Q30,-14 60,6 Q30,24 0,18 Q-30,24 -60,6Z" fill="#a89c8a" sw={3} />
      {/* the silhouette: spread wings, head and tail */}
      <Ink d="M-48,6 L-14,-2 L-8,-10 L-4,-8 L0,-12 L4,-8 L8,-10 L14,-2 L48,6 L36,8 L40,12 L22,10 L12,8 L6,14 L0,20 L-6,14 L-12,8 L-22,10 L-40,12 L-36,8Z" fill="#2e2a3a" sw={2.6} offset={false} />
      {[[-66, 0, -78, -8], [66, 2, 80, -4], [-30, 22, -36, 30], [30, 22, 38, 30]].map(([a, b, c, d], i) => (
        <Line key={i} pts={[[a, b], [c, d]]} sw={2} jitter={0} />
      ))}
    </g>
  );
}

/** A yellow tram, pulling away. */
function Tram({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <Line pts={[[20, -14], [30, -30]]} sw={2} jitter={0} />
      <Line pts={[[26, -30], [38, -30]]} sw={2} jitter={0} />
      <Ink d="M0,-14 L62,-14 Q70,-14 70,-4 L70,16 L0,16Z" fill="#ffd34d" sw={3} />
      <Windows x={6} y={-9} cols={4} rows={1} dx={14} dy={0} w={10} h={10} fill="#d6ecff" />
      <Line pts={[[0, 8], [70, 8]]} sw={2.2} color="#9aa3b5" jitter={0} />
      <circle cx={14} cy={17} r={4} fill="#3b3848" />
      <circle cx={56} cy={17} r={4} fill="#3b3848" />
    </g>
  );
}

const peregrine3Rare: Scene = {
  w: 220,
  h: 200,
  title: 'Next Stop: Impact',
  draw: () => (
    <>
      <Sky w={220} h={200} top="#57506e" bottom="#e7a98a" />
      <Cloud x={150} y={20} s={0.9} fill="#8c86a0" />
      <Cloud x={204} y={46} s={0.7} fill="#9b93ad" />
      <Rain x0={100} x1={220} y0={0} y1={150} n={24} seed={3} />
      {/* the tall glass tower it fell from */}
      <Ink d="M8,206 L8,22 L30,4 L52,22 L52,206Z" fill="#a9c7de" sw={3.2} />
      <Ink d="M30,4 L52,22 L52,206 L42,206 L42,24Z" fill="#88aac6" sw={2} offset={false} />
      {Array.from({ length: 13 }, (_, i) => 30 + i * 12).map((y) => (
        <Line key={y} pts={[[9, y], [51, y]]} sw={1.1} jitter={0} opacity={0.45} />
      ))}
      <Line pts={[[22, 22], [22, 200]]} sw={1.1} jitter={0} opacity={0.4} />
      <Line pts={[[34, 26], [34, 200]]} sw={1.1} jitter={0} opacity={0.4} />
      <Poly pts={[[28, 2], [34, 0], [36, 6]]} fill={RK.stone} sw={2} />
      {/* red-brick mills and their chimneys */}
      <Ink d="M120,206 L120,96 L226,96 L226,206Z" fill={RK.brick} sw={3} />
      <Bricks x={120} y={96} w={106} h={110} opacity={0.25} />
      <Windows x={128} y={104} cols={6} rows={4} dx={15} dy={16} w={8} h={10} fill="#ffe9a8" />
      <Chimney x={196} base={98} top={44} w={16} />
      <Chimney x={104} base={150} top={70} w={16} chipped />
      <Line pts={[[196, 40], [190, 30], [196, 22]]} sw={2.2} opacity={0.4} />
      {/* the street */}
      <Ink d="M-6,160 L226,160 L226,206 L-6,206Z" fill="#b9ad98" sw={3} />
      <Line pts={[[-6, 176], [226, 176]]} sw={2} color="#8f8577" jitter={0} />
      <Line pts={[[-6, 182], [226, 182]]} sw={2} color="#8f8577" jitter={0} />
      {/* the tram, which it has missed again */}
      <Tram x={164} y={162} s={0.8} />
      <Line pts={[[214, 146], [222, 142]]} sw={2} jitter={0} opacity={0.6} />
      <Line pts={[[216, 156], [224, 154]]} sw={2} jitter={0} opacity={0.6} />
      {/* the streak down from the top of the tower */}
      <Tone d="M30,4 Q40,20 52,34 L40,44 Q32,24 26,8Z" fill={RK.glow} opacity={0.7} />
      <FalconCrater x={120} y={186} s={0.72} />
      <Mon id="peregrine3" x={14} y={20} s={0.64} />
      {/* tram-stop notice */}
      <g transform="rotate(4 196 120)">
        <Line pts={[[196, 132], [196, 160]]} sw={3} jitter={0} />
        <Ink d="M174,106 L218,106 L218,134 L174,134Z" fill="#fffaf0" sw={2.6} />
        <Scrawl x={196} y={118} size={7.5} text="NEXT TRAM" font="Patrick Hand, cursive" />
        <Scrawl x={196} y={129} size={7.5} text="DEPARTED" font="Patrick Hand, cursive" fill="#ff5a5a" />
      </g>
      <Sparkle x={70} y={10} s={0.35} fill="#fff" />
    </>
  ),
};

// ───────────────────────────── 250 Tidal Tom · Rare · "Castlefield Lock-Down"

/** A wooden lock gate with its balance beam. */
function LockGate({ x, y, w, h, flip }: { x: number; y: number; w: number; h: number; flip?: boolean }) {
  const s = flip ? -1 : 1;
  return (
    <g>
      <Ink d={`M${x},${y} L${x + s * w},${y} L${x + s * w},${y + h} L${x},${y + h}Z`} fill="#6b4a32" sw={3} />
      {[0.33, 0.66].map((t) => (
        <Line key={t} pts={[[x, y + h * t], [x + s * w, y + h * t]]} sw={1.6} jitter={0} opacity={0.6} />
      ))}
      <Ink d={`M${x - s * 4},${y - 6} L${x - s * 42},${y - 10} L${x - s * 42},${y - 3} L${x - s * 4},${y + 1}Z`} fill="#fffaf0" sw={2.6} />
      <Line pts={[[x - s * 30, y - 9], [x - s * 30, y - 2]]} sw={1.6} jitter={0} />
    </g>
  );
}

const canalcat3Rare: Scene = {
  w: 220,
  h: 200,
  title: 'Castlefield Lock-Down',
  draw: () => (
    <>
      <Sky w={220} h={200} top="#6f7d98" bottom="#c9d3e2" />
      <Cloud x={28} y={14} s={0.9} fill="#a3abbe" />
      <Cloud x={196} y={18} s={1} fill="#a3abbe" />
      {/* red-brick warehouses either side */}
      <Ink d="M-6,30 L40,30 L40,150 L-6,150Z" fill={RK.brick} sw={3} />
      <Bricks x={-6} y={30} w={46} h={120} opacity={0.25} />
      <Windows x={2} y={40} cols={2} rows={5} dx={18} dy={20} w={9} h={12} fill="#ffe9a8" />
      <Ink d="M182,40 L226,40 L226,150 L182,150Z" fill="#b8674e" sw={3} />
      <Bricks x={182} y={40} w={44} h={110} opacity={0.25} />
      <Windows x={188} y={50} cols={2} rows={4} dx={18} dy={22} w={9} h={12} fill="#ffe9a8" />
      {/* the iron railway viaduct across the back */}
      <Ink d="M-6,62 L226,56 L226,70 L-6,76Z" fill="#6f7f99" sw={3} />
      {Array.from({ length: 11 }, (_, i) => -4 + i * 22).map((x, i) => (
        <Line key={i} pts={[[x, 75 - i * 0.6], [x + 11, 62 - i * 0.6], [x + 22, 74 - i * 0.6]]} sw={1.8} smoothIt={false} jitter={0} opacity={0.8} />
      ))}
      <Rain x0={0} x1={220} y0={0} y1={190} n={40} seed={11} />
      {/* the lock: stone walls and the gates, water heaved out of it */}
      <Ink d="M-6,150 L46,150 L46,206 L-6,206Z" fill="#a89c8a" sw={3} />
      <Ink d="M174,150 L226,150 L226,206 L174,206Z" fill="#a89c8a" sw={3} />
      <Bricks x={-6} y={150} w={52} h={56} row={9} opacity={0.3} />
      <Bricks x={174} y={150} w={52} h={56} row={9} opacity={0.3} />
      <LockGate x={46} y={140} w={14} h={50} />
      <LockGate x={174} y={140} w={14} h={50} flip />
      {/* what's left in the lock: a puddle, hiding */}
      <Water y={190} w={220} h={200} fill={CC.water} amp={1.2} period={16} />
      {/* Tom on his narrowboat roof, wave rearing behind */}
      <Mon id="canalcat3" x={24} y={-4} s={0.86} />
      {/* the bystanders */}
      <Mon id="mallard" x={180} y={118} s={0.24} />
      <g>
        <Ink d="M168,108 Q168,96 192,96 Q216,96 216,108 Q216,118 196,118 L188,126 L188,118 Q168,118 168,108Z" fill="#fffaf0" sw={2.4} />
        <text x={192} y={111} fontSize={7} fontFamily="Patrick Hand, cursive" textAnchor="middle" fill="#1d1a2b">
          POOR WATER
        </text>
      </g>
      <Ripples pts={[[10, 196], [196, 196]]} />
    </>
  ),
};

export const MC_I_SCENES: Record<string, Scene> = { 'peregrine3-248': peregrine3Rare, 'canalcat3-250': canalcat3Rare };
