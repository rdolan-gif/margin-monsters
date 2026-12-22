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
          const L = i % 3 === 1 ? 60 : 50;
          const tip: P = [100 + Math.cos(r) * L, 152 + Math.sin(r) * L * 0.8];
          const b1: P = [100 + Math.cos(r - 0.4) * 27, 152 + Math.sin(r - 0.4) * 24];
          const b2: P = [100 + Math.cos(r + 0.4) * 27, 152 + Math.sin(r + 0.4) * 24];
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

/** The narrowboat tiller: a brass swan-neck rising off the stern, with a painted wooden handle. */
function Tiller() {
  return (
    <g>
      <Line pts={[[176, 186], [178, 160], [170, 140], [156, 130]]} sw={8} jitter={0.2} />
      <Line pts={[[176, 186], [178, 160], [170, 140], [156, 130]]} sw={4} color={CC.gold} jitter={0} />
      <g transform="rotate(20 150 128)">
        <Ink d="M118,123 L156,123 Q160,128 156,133 L118,133 Q114,128 118,123Z" fill="#c6463a" sw={3} />
        <Line pts={[[126, 123], [126, 133]]} sw={2.6} color="#ffd34d" jitter={0} />
        <Line pts={[[146, 123], [146, 133]]} sw={2.6} color="#4c9e5b" jitter={0} />
      </g>
    </g>
  );
}

/** The life ring, worn as a belt. */
function LifeRing({ cx, cy, rx, ry, gold }: { cx: number; cy: number; rx: number; ry: number; gold?: boolean }) {
  return (
    <g>
      <Ink d={blob(cx, cy, rx, ry, { wob: 0.02 })} fill={gold ? CC.gold : '#fffaf0'} sw={4} />
      <Ink d={blob(cx, cy - ry * 0.25, rx * 0.64, ry * 0.4, { wob: 0.02 })} fill={CC.fur} sw={3} offset={false} />
      {[-0.86, -0.3, 0.3, 0.86].map((t, i) => {
        const x = cx + t * rx;
        const y = cy + Math.sqrt(Math.max(0, 1 - t * t)) * ry * 0.75;
        return <Line key={i} pts={[[x - 1, y - 5], [x + 1, y + 5]]} sw={7} color="#ff5a5a" jitter={0} cap="butt" />;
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

/** A fat tabby tail along a path, with stripes, ending in a curl round something. */
function Tail({ pts, stripes }: { pts: P[]; stripes: P[][] }) {
  return (
    <g>
      <Line pts={pts} sw={16} jitter={0.3} />
      <Line pts={pts} sw={10} color={CC.fur} jitter={0} />
      {stripes.map((st, i) => (
        <Line key={i} pts={st} sw={3} color={CC.stripe} jitter={0} />
      ))}
    </g>
  );
}

/** The narrowboat's stern deck: red cabin side, yellow coach line. */
function Stern({ x0 = 20, x1 = 200, y = 172 }: { x0?: number; x1?: number; y?: number }) {
  return (
    <g>
      <Ink d={`M${x0},${y} L${x1 - 10},${y} Q${x1 + 6},${y + 2} ${x1 + 6},${y + 14} L${x1},${y + 34} L${x0 + 6},${y + 34}Z`} fill="#c6463a" sw={3.6} />
      <Line pts={[[x0 + 2, y + 8], [x1 + 4, y + 8]]} sw={3.4} color="#ffd34d" jitter={0} />
      <Line pts={[[x0 + 4, y + 14], [x1 + 2, y + 14]]} sw={3} color="#2f5a9a" jitter={0} />
    </g>
  );
}

const canalcat2: Recipe = ({ bare }) => (
  <>
    {!bare && <Ground x={104} y={196} w={110} />}
    <Stern x0={36} x1={196} y={174} />
    {/* the canal ahead, flinching away from the glare */}
    {!bare && (
      <>
        {/* a little wave, cowering */}
        <Ink d="M-6,206 L-6,150 Q0,128 22,134 Q36,140 32,154 Q24,148 20,156 Q30,170 40,206Z" fill={CC.water} sw={3.2} />
        <Ink d="M10,138 Q22,132 30,142 Q24,140 18,146Z" fill={CC.foam} sw={2.2} offset={false} />
        <circle cx={6} cy={160} r={2.4} fill="#1d1a2b" />
        <circle cx={16} cy={162} r={2.4} fill="#1d1a2b" />
        <Line pts={[[4, 172], [8, 170], [12, 173], [16, 170]]} sw={1.8} jitter={0} />
        <Drop x={36} y={136} s={0.28} fill={CC.foam} rot={30} />
      </>
    )}
    {/* the tail holds the brolly up: paws are for steering and pointing */}
    <Tail pts={[[132, 158], [158, 150], [170, 124], [166, 96], [168, 72], [158, 58]]} stripes={[[[160, 140], [170, 146]], [[164, 110], [174, 110]], [[162, 82], [172, 84]]]} />
    <Brolly x={152} y={10} s={0.78} rot={-10} handle={60} />
    {/* boots planted wide on the deck */}
    <Stub x={84} y={168} w={18} h={14} fill={CC.navy} foot="#2a2a33" />
    <Stub x={118} y={168} w={18} h={14} fill={CC.navy} foot="#2a2a33" />
    {/* the captain's jacket */}
    <Ink d="M62,120 Q60,98 80,94 L120,94 Q140,98 138,120 L140,172 L60,172Z" fill={CC.navy} sketch />
    <Ink d="M88,96 L100,126 L112,96Z" fill={CC.fur} sw={3} offset={false} />
    <Line pts={[[92, 104], [98, 106]]} sw={2.2} color={CC.stripe} jitter={0} />
    {[118, 134].map((y) => (
      <g key={y}>
        <circle cx={88} cy={y} r={2.8} fill={CC.gold} stroke="#1d1a2b" strokeWidth={1.4} />
        <circle cx={112} cy={y} r={2.8} fill={CC.gold} stroke="#1d1a2b" strokeWidth={1.4} />
      </g>
    ))}
    <LifeRing cx={100} cy={152} rx={48} ry={14} />
    {/* epaulettes */}
    <Ink d="M60,100 Q70,90 84,94 L82,104 Q70,102 62,110Z" fill={CC.gold} sw={2.6} />
    <Ink d="M140,100 Q130,90 116,94 L118,104 Q130,102 138,110Z" fill={CC.gold} sw={2.6} />
    {[64, 70, 76].map((x) => (
      <Line key={x} pts={[[x, 104], [x - 2, 112]]} sw={2} color={CC.gold} jitter={0} />
    ))}
    <Tiller />
    {/* paw on the tiller */}
    <Stub x={136} y={118} w={13} h={22} rot={-70} fill={CC.navy} />
    <Blob cx={154} cy={128} rx={8} ry={7.5} fill={CC.fur} sw={3.4} />
    {/* other paw jabbing at the water: that way */}
    <Stub x={66} y={114} w={13} h={28} rot={62} fill={CC.navy} />
    <Blob cx={40} cy={130} rx={8} ry={7.5} fill={CC.fur} sw={3.4} />
    <g transform="translate(0 -4)">
      <CatHead glare="down" />
    </g>
    {/* the captain's cap, too big, jammed over the wet ears */}
    <Ink d="M70,52 Q66,28 98,24 Q132,26 128,52 Q100,44 70,52Z" fill="#fffaf0" sw={3.6} />
    <Ink d="M66,54 Q98,42 132,54 L130,60 Q98,50 68,60Z" fill={CC.navy} sw={3.2} />
    <Ink d="M76,58 Q98,52 122,58 Q112,68 98,68 Q86,68 76,58Z" fill="#2a2a33" sw={3} />
    <Blob cx={98} cy={42} rx={7} ry={5.5} fill={CC.gold} sw={2.4} />
    <Line pts={[[95, 42], [101, 42]]} sw={1.6} jitter={0} />
    {/* the glare: two hard lines straight at the water */}
    {!bare && (
      <>
        <Line pts={[[78, 80], [26, 152]]} sw={2.6} color="#ff5a5a" jitter={0} opacity={0.8} />
        <Line pts={[[102, 82], [34, 158]]} sw={2.6} color="#ff5a5a" jitter={0} opacity={0.8} />
        <Scrawl x={14} y={124} size={16} text="!" rot={-10} />
      </>
    )}
  </>
);

// ───────────────────────────── 250 Tidal Tom

/** The terrified wave the king rides: a huge curling crest behind him, with a face. */
function ScaredWave() {
  return (
    <g>
      {/* the wall of canal water, rearing up behind and curling over at the top right */}
      <Ink d="M-6,200 L-6,100 Q0,50 40,28 Q90,2 140,12 Q182,22 192,52 Q198,78 180,86 Q162,90 158,76 Q156,62 170,60 Q160,44 140,42 Q108,40 86,58 Q62,80 64,124 L70,200Z" fill={CC.water} sketch />
      <Tone d="M4,196 Q2,130 26,84 Q20,140 32,196Z" fill={CC.water2} opacity={0.8} />
      {/* the inside of the curl */}
      <Ink d="M170,60 Q160,44 140,42 Q108,40 86,58 Q110,50 132,54 Q150,58 158,70 Q160,64 170,60Z" fill={CC.water2} sw={2.4} offset={false} />
      <Line pts={[[168, 78], [176, 74], [182, 62], [178, 48]]} sw={2} color={CC.foam} jitter={0} />
      {/* foam fringe along the crest, and foam claws dripping off the lip */}
      {([[2, 88, 6], [14, 60, 7], [34, 38, 7.5], [58, 22, 8], [86, 10, 8], [116, 8, 8], [146, 14, 8], [172, 28, 7.5], [190, 48, 7], [192, 70, 6]] as [number, number, number][]).map(([x, y, r], i) => (
        <Blob key={i} cx={x} cy={y} rx={r} ry={r * 0.72} fill={CC.foam} sw={2.4} />
      ))}
      {[[184, 88], [170, 92], [158, 84]].map(([x, y], i) => (
        <Shape key={i} pts={[[x - 5, y - 4], [x + 5, y - 4], [x + 3, y + 6], [x, y + 12], [x - 3, y + 6]]} fill={CC.foam} sw={2.4} />
      ))}
      {/* spray */}
      {[[22, 22], [6, 40], [198, 30], [192, 104], [180, 116]].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={3} fill="#fff" stroke="#1d1a2b" strokeWidth={1.8} />
      ))}
      {/* its face: wide eyes, wobbly mouth, cold sweat */}
      <Line pts={[[14, 100], [24, 104]]} sw={2.6} jitter={0} />
      <Line pts={[[38, 98], [48, 94]]} sw={2.6} jitter={0} />
      <Eye x={22} y={116} r={8.5} kind="wide" look={[0.6, -0.5]} />
      <Eye x={44} y={110} r={8.5} kind="wide" look={[0.6, -0.5]} />
      <Mouth x={32} y={138} w={18} kind="wobble" />
      <Drop x={56} y={128} s={0.32} fill={CC.foam} />
      <Drop x={8} y={140} s={0.28} fill={CC.foam} />
      {[[36, 166], [14, 176], [104, 30], [66, 46], [30, 80]].map(([x, y], i) => (
        <Line key={i} pts={[[x, y], [x + 6, y - 2], [x + 12, y]]} sw={2} color="#2f6fa8" jitter={0} opacity={0.6} />
      ))}
    </g>
  );
}

/** A narrowboat windlass (the L-shaped lock key), brandished like a sceptre. */
function Windlass({ x, y, rot = 0, s = 1 }: { x: number; y: number; rot?: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <Line pts={[[0, 6], [0, -44]]} sw={8} jitter={0} />
      <Line pts={[[0, 6], [0, -44]]} sw={4} color={CC.gold} jitter={0} />
      <Line pts={[[0, -44], [-22, -44]]} sw={8} jitter={0} />
      <Line pts={[[0, -44], [-22, -44]]} sw={4} color={CC.gold} jitter={0} />
      <Ink d="M-34,-52 L-20,-52 L-20,-36 L-34,-36Z" fill="#c6463a" sw={2.8} />
      <Line pts={[[-27, -52], [-27, -36]]} sw={2} color="#ffd34d" jitter={0} />
      <Ink d="M-6,2 L6,2 L6,14 L-6,14Z" fill="#3b3848" sw={2.6} />
      <Sparkle x={2} y={-30} s={0.3} fill="#fff" />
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
    <Stern x0={36} x1={194} y={172} />
    {/* the royal cape: narrowboat green, painted with roses */}
    <Shape pts={[[72, 104], [128, 104], [150, 136], [160, 174], [132, 178], [100, 174], [68, 178], [42, 174], [52, 136]]} fill="#2f7d4f" sw={4.2} tension={0.7} />
    <Ink d="M42,174 Q68,182 100,174 Q132,182 160,174 L159,165 Q132,174 100,167 Q68,174 43,165Z" fill="#ffd34d" sw={3} offset={false} />
    <Rose x={56} y={152} s={0.9} />
    <Rose x={146} y={154} s={0.9} fill="#ffd34d" />
    {/* the tail holds the brolly. He is the only dry thing on the canal. */}
    <Tail pts={[[128, 160], [158, 156], [176, 132], [178, 104], [168, 84], [160, 74]]} stripes={[[[160, 150], [166, 160]], [[172, 126], [182, 128]], [[170, 98], [180, 94]]]} />
    <Brolly x={160} y={10} s={0.8} rot={6} handle={58} />
    {/* boots, planted */}
    <Stub x={84} y={166} w={18} h={14} fill={CC.navy} foot="#2a2a33" />
    <Stub x={116} y={166} w={18} h={14} fill={CC.navy} foot="#2a2a33" />
    {/* a big orange tabby body, stripes and all */}
    <Blob cx={100} cy={138} rx={34} ry={34} fill={CC.fur} sketch />
    {[[73, 128, 83, 132], [71, 144, 81, 146], [127, 128, 117, 132], [129, 144, 119, 146]].map(([a, b, c, d], i) => (
      <Line key={i} pts={[[a, b], [c, d]]} sw={3} color={CC.stripe} jitter={0} />
    ))}
    {/* the gold life ring, now a royal belt */}
    <LifeRing cx={100} cy={154} rx={46} ry={14} gold />
    {/* paw on hip */}
    <Stub x={128} y={120} w={13} h={18} rot={-30} fill={CC.fur} />
    {/* the other paw brandishes the windlass at the water. The water flinches. */}
    <Stub x={72} y={118} w={13} h={30} rot={140} fill={CC.fur} />
    <Windlass x={56} y={90} rot={-16} s={0.9} />
    <Blob cx={56} cy={92} rx={8.5} ry={8} fill={CC.fur} sw={3.4} />
    <CatHead glare="king" />
    {/* the crown: gold, with a lock-gate beam across it */}
    <Poly pts={[[72, 54], [74, 28], [86, 42], [98, 20], [110, 42], [122, 28], [124, 54]]} fill={CC.gold} sw={3.4} />
    <Ink d="M70,46 L126,46 L126,54 L70,54Z" fill="#fffaf0" sw={2.6} />
    <Line pts={[[82, 46], [82, 54]]} sw={1.6} jitter={0} />
    <Line pts={[[114, 46], [114, 54]]} sw={1.6} jitter={0} />
    <Blob cx={98} cy={36} rx={4.4} ry={4} fill="#4fb6ff" sw={2.2} />
    <Sparkle x={128} y={24} s={0.3} fill="#fff" />
    {!bare && (
      <>
        <Ground x={110} y={196} w={140} />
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
      <FalconCrater x={124} y={184} s={0.92} />
      {[[82, 172, 3], [168, 178, 3.5], [92, 192, 2.5], [158, 194, 3]].map(([x, y, r], i) => (
        <Pebble key={i} x={x} y={y} r={r} fill="#a89c8a" />
      ))}
      <Mon id="peregrine3" x={8} y={12} s={0.7} />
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

/** The far lock gates: two timber leaves meeting in a shallow V, each with a white-tipped balance beam. */
function LockGates({ x0, x1, y, h }: { x0: number; x1: number; y: number; h: number }) {
  const mid = (x0 + x1) / 2;
  return (
    <g>
      <Ink d={`M${x0},${y} L${mid},${y + 4} L${mid},${y + h} L${x0},${y + h}Z`} fill="#6b4a32" sw={3} />
      <Ink d={`M${mid},${y + 4} L${x1},${y} L${x1},${y + h} L${mid},${y + h}Z`} fill="#5d4029" sw={3} />
      {[0.35, 0.7].map((t) => (
        <g key={t}>
          <Line pts={[[x0 + 2, y + h * t], [mid - 2, y + 4 + h * t * 0.96]]} sw={1.6} jitter={0} opacity={0.6} />
          <Line pts={[[mid + 2, y + 4 + h * t * 0.96], [x1 - 2, y + h * t]]} sw={1.6} jitter={0} opacity={0.6} />
        </g>
      ))}
      {/* balance beams, black with white ends */}
      <Ink d={`M${x0 + 6},${y - 6} L${x0 - 40},${y - 12} L${x0 - 40},${y - 4} L${x0 + 6},${y + 2}Z`} fill="#2a2a33" sw={2.6} />
      <Ink d={`M${x0 - 28},${y - 10.5} L${x0 - 40},${y - 12} L${x0 - 40},${y - 4} L${x0 - 28},${y - 3}Z`} fill="#fffaf0" sw={2.2} offset={false} />
      <Ink d={`M${x1 - 6},${y - 6} L${x1 + 40},${y - 12} L${x1 + 40},${y - 4} L${x1 - 6},${y + 2}Z`} fill="#2a2a33" sw={2.6} />
      <Ink d={`M${x1 + 28},${y - 10.5} L${x1 + 40},${y - 12} L${x1 + 40},${y - 4} L${x1 + 28},${y - 3}Z`} fill="#fffaf0" sw={2.2} offset={false} />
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
      <Ink d="M-6,24 L48,24 L48,130 L-6,130Z" fill={RK.brick} sw={3} />
      <Bricks x={-6} y={24} w={54} h={106} opacity={0.25} />
      <Windows x={2} y={34} cols={2} rows={4} dx={20} dy={22} w={10} h={13} fill="#ffe9a8" />
      <Ink d="M172,34 L226,34 L226,130 L172,130Z" fill="#b8674e" sw={3} />
      <Bricks x={172} y={34} w={54} h={96} opacity={0.25} />
      <Windows x={180} y={44} cols={2} rows={3} dx={20} dy={24} w={10} h={13} fill="#ffe9a8" />
      {/* the iron railway viaduct across the back */}
      <Ink d="M-6,56 L226,50 L226,64 L-6,70Z" fill="#6f7f99" sw={3} />
      {Array.from({ length: 11 }, (_, i) => -4 + i * 22).map((x, i) => (
        <Line key={i} pts={[[x, 69 - i * 0.6], [x + 11, 56 - i * 0.6], [x + 22, 68 - i * 0.6]]} sw={1.8} smoothIt={false} jitter={0} opacity={0.8} />
      ))}
      <Rain x0={0} x1={220} y0={0} y1={190} n={40} seed={11} />
      {/* the towpath and the far lock gates */}
      <Ink d="M-6,124 L226,124 L226,136 L-6,136Z" fill="#b9ad98" sw={2.6} />
      <LockGates x0={58} x1={162} y={118} h={40} />
      {/* the lock chamber's stone walls running towards us */}
      <Ink d="M-6,140 L46,140 L22,206 L-6,206Z" fill="#a89c8a" sw={3} />
      <Ink d="M174,140 L226,140 L226,206 L198,206Z" fill="#a89c8a" sw={3} />
      <Line pts={[[40, 146], [6, 152]]} sw={1.4} jitter={0} opacity={0.4} />
      <Line pts={[[32, 168], [-2, 176]]} sw={1.4} jitter={0} opacity={0.4} />
      <Line pts={[[180, 146], [214, 152]]} sw={1.4} jitter={0} opacity={0.4} />
      <Line pts={[[188, 168], [222, 176]]} sw={1.4} jitter={0} opacity={0.4} />
      {/* what's left in the lock: a puddle, hiding */}
      <Water y={186} w={220} h={200} fill={CC.water} amp={1.2} period={16} />
      {/* Tom on his narrowboat roof, the canal rearing up behind him */}
      <Mon id="canalcat3" x={28} y={22} s={0.8} />
      {/* the bystanders */}
      <Mon id="mallard" x={182} y={110} s={0.22} />
      <g>
        <Ink d="M170,100 Q170,88 194,88 Q218,88 218,100 Q218,110 198,110 L190,118 L190,110 Q170,110 170,100Z" fill="#fffaf0" sw={2.4} />
        <Scrawl x={194} y={103} size={7} text="POOR WATER" font="Patrick Hand, cursive" />
      </g>
      <Ripples pts={[[30, 196], [176, 196]]} />
    </>
  ),
};

export const MC_I_SCENES: Record<string, Scene> = { 'peregrine3-248': peregrine3Rare, 'canalcat3-250': canalcat3Rare };
