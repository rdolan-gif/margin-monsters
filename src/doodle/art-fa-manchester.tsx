// Extra Full Art scenes for manchester (200×282, full bleed).
import type { ReactNode } from 'react';
import { Blob, Bolt, INK, Ink, Leaf, Line, Pebble, Poly, Shape, Sparkle, usePen } from './parts';
import type { Scene } from './scenekit';
import { Bricks, Mon, Rain, Ripples, Sky, Tone, Windows } from './scenekit';

type P = [number, number];

/** Hand-written text that goes through the pen. */
function Scrawl({ x, y, size, text, rot = 0, font = 'Permanent Marker, cursive', fill }: { x: number; y: number; size: number; text: string; rot?: number; font?: string; fill?: string }) {
  const pen = usePen();
  return (
    <text x={x} y={y} fontSize={size} fontFamily={font} textAnchor="middle" fill={fill ? pen.fill(fill) : pen.ink} stroke={fill ? pen.ink : undefined} strokeWidth={fill ? 0.7 : undefined} transform={rot ? `rotate(${rot} ${x} ${y})` : undefined}>
      {text}
    </text>
  );
}

/** A soft glow (un-outlined), pale under the red pen. */
function Glow({ x, y, r, fill, opacity = 0.35 }: { x: number; y: number; r: number; fill: string; opacity?: number }) {
  const pen = usePen();
  if (pen.redpen) return null;
  return <circle cx={x} cy={y} r={r} fill={fill} opacity={opacity} />;
}

/** Seeded scatter of points in a box. */
function scatter(x0: number, y0: number, x1: number, y1: number, n: number, seed: number): P[] {
  let a = seed * 7919;
  const r = () => ((a = (a * 9301 + 49297) % 233280) / 233280);
  return Array.from({ length: n }, () => [x0 + r() * (x1 - x0), y0 + r() * (y1 - y0)] as P);
}

// ───────────────────────────── 129 Sparky Coo · Feral Pigeon · zap

const pigeonFull: Scene = {
  w: 200,
  h: 282,
  title: 'Free Ride to Piccadilly',
  draw: () => (
    <>
      <Sky w={200} h={282} top="#2a2a5e" bottom="#ff9a6b" />
      {/* last of the sunset behind the mills */}
      <Tone d="M-6,120 Q100,96 206,116 L206,170 L-6,170Z" fill="#ffc48a" opacity={0.55} />
      {/* far-off city: a few towers with lit windows */}
      <Ink d="M132,74 L150,74 L150,170 L132,170Z" fill="#5a5b86" sw={2.4} />
      <Windows x={135} y={80} cols={2} rows={6} dx={8} dy={13} w={4} h={6} fill="#ffe9a0" />
      <Ink d="M152,96 L176,92 L176,170 L152,170Z" fill="#4c4d78" sw={2.4} />
      <Windows x={156} y={102} cols={2} rows={4} dx={11} dy={14} w={5} h={6} fill="#ffe9a0" />
      <Line pts={[[141, 74], [141, 60]]} sw={1.8} jitter={0} />
      <Glow x={141} y={59} r={4} fill="#ff5a5a" opacity={0.8} />
      {/* the old cotton mill, chimney and all */}
      <Ink d="M8,30 L22,30 L26,124 L4,124Z" fill="#9c4f3d" sw={2.8} />
      <Bricks x={6} y={30} w={18} h={92} row={6} opacity={0.3} />
      <Ink d="M5,30 L25,30 L25,24 L5,24Z" fill="#7c3b2e" sw={2.4} />
      {/* chimney smoke drifting off */}
      <Blob cx={26} cy={16} rx={10} ry={6} fill="#b9b3cf" sw={2} />
      <Blob cx={42} cy={10} rx={8} ry={5} fill="#c9c3dd" sw={1.8} />
      <Ink d="M-6,92 L126,92 L126,176 L-6,176Z" fill="#b25a44" sw={3} />
      <Poly pts={[[-6, 92], [126, 92], [120, 82], [0, 82]]} fill="#4a4d63" sw={2.6} />
      <Bricks x={-6} y={92} w={132} h={84} row={7} opacity={0.3} />
      <Windows x={4} y={98} cols={8} rows={3} dx={15} dy={20} w={9} h={13} fill="#ffe08a" />
      {/* a few windows gone dark */}
      <Windows x={49} y={98} cols={1} rows={1} dx={0} dy={0} w={9} h={13} fill="#4a5276" />
      <Windows x={94} y={118} cols={1} rows={1} dx={0} dy={0} w={9} h={13} fill="#4a5276" />
      <Ink d="M176,110 L206,104 L206,176 L176,176Z" fill="#a8604c" sw={2.6} />
      <Windows x={182} y={116} cols={2} rows={3} dx={12} dy={16} w={6} h={9} fill="#ffe08a" />
      {/* wet street at the far side */}
      <Ink d="M-6,172 L206,172 L206,200 L-6,200Z" fill="#5d6585" sw={2.8} />
      <Tone d="M8,178 L30,178 L26,198 L12,198Z" fill="#ffe680" opacity={0.35} />
      <Tone d="M150,178 L172,178 L168,198 L154,198Z" fill="#ffe680" opacity={0.35} />
      {/* overhead pole and the wire the tram runs on */}
      <Ink d="M184,40 L190,40 L192,190 L182,190Z" fill="#6b7390" sw={2.4} />
      <Line pts={[[150, 46], [190, 44]]} sw={2.4} jitter={0} />
      <Line pts={[[-6, 134], [100, 128], [206, 114]]} sw={2.2} jitter={0} smoothIt={false} />
      <Line pts={[[-6, 142], [206, 124]]} sw={1.6} jitter={0} opacity={0.6} />
      <Rain x0={0} x1={200} y0={30} y1={190} n={34} seed={7} />
      {/* the tram: one long yellow side under the pigeon */}
      <Ink d="M-6,190 L206,190 L206,288 L-6,288Z" fill="#ffe14d" sw={3.2} />
      {/* windows with the paying passengers inside */}
      <Ink d="M4,210 L60,210 L60,246 L4,246Z" fill="#fff4c4" sw={2.6} />
      <Ink d="M70,210 L130,210 L130,246 L70,246Z" fill="#fff4c4" sw={2.6} />
      <Ink d="M140,210 L196,210 L196,246 L140,246Z" fill="#fff4c4" sw={2.6} />
      {[[18, 240], [42, 242], [86, 241], [116, 240], [158, 240], [182, 242]].map(([x, y], i) => (
        <g key={i}>
          <Blob cx={x} cy={y} rx={8} ry={8} fill={['#8fa7d8', '#d88fb0', '#9ad3a0'][i % 3]} sw={2} />
          <Blob cx={x} cy={y - 12} rx={5} ry={5} fill="#f0c8a0" sw={2} />
        </g>
      ))}
      <Line pts={[[-6, 252], [206, 252]]} sw={2.2} jitter={0} />
      {/* the fares sign nobody on the roof reads */}
      <Ink d="M76,212 L124,212 L124,223 L76,223Z" fill="#fffaf0" sw={1.8} />
      <text x={100} y={220.5} fontSize={7} fontFamily="Patrick Hand, cursive" textAnchor="middle" fill={INK}>
        TICKETS PLEASE
      </text>
      {/* sparks off the pantograph */}
      <Glow x={100} y={124} r={22} fill="#c6f4ff" opacity={0.35} />
      <Sparkle x={66} y={128} s={0.5} fill="#c6f4ff" />
      <Sparkle x={168} y={122} s={0.45} fill="#fff36b" />
      <Bolt x={30} y={152} s={0.55} rot={-30} />
      <Mon id="pigeon" x={8} y={20} s={0.92} />
      <Ripples pts={[[40, 186], [120, 184], [168, 188]]} />
    </>
  ),
};

// ───────────────────────────── 130 Pebbledash · Hedgehog · rock

function LeafPile({ seed }: { seed: number }): ReactNode {
  const cols = ['#f2b45a', '#e08a5a', '#c8553d', '#e8c25a', '#b87a3d'];
  return (
    <>
      <Ink d="M-6,262 Q-2,214 40,206 Q90,196 140,204 Q190,212 206,240 L206,288 L-6,288Z" fill="#c9844a" sw={3} />
      {scatter(0, 210, 200, 270, 26, seed).map(([x, y], i) => (
        <Leaf key={i} x={x} y={y} s={0.55 + (i % 3) * 0.12} rot={(i * 67) % 360} fill={cols[i % cols.length]} />
      ))}
    </>
  );
}

const hedgehogFull: Scene = {
  w: 200,
  h: 282,
  title: 'Lights Out in Stockport',
  draw: () => (
    <>
      <Sky w={200} h={282} top="#1b2050" bottom="#3d4a86" />
      {/* the moon and a few stars */}
      <Glow x={160} y={58} r={26} fill="#fff6c8" opacity={0.25} />
      <Blob cx={160} cy={58} rx={15} ry={15} fill="#fff6c8" sw={2.8} />
      <circle cx={155} cy={54} r={3} fill="#e8ddb0" />
      <circle cx={165} cy={63} r={2.2} fill="#e8ddb0" />
      {[[120, 40], [186, 88], [100, 66], [190, 34]].map(([x, y], i) => (
        <Sparkle key={i} x={x} y={y} s={0.28} fill="#fff6c8" />
      ))}
      {/* the back of the pebbledashed semi */}
      <Ink d="M-6,70 L92,70 L92,190 L-6,190Z" fill="#d9ccb0" sw={3} />
      <Poly pts={[[-6, 72], [96, 72], [78, 34], [-6, 34]]} fill="#6b4f4a" sw={2.8} />
      {[42, 50, 58, 66].map((y) => (
        <Line key={y} pts={[[-4, y], [80 + (y - 34) * 0.4, y]]} sw={1.1} jitter={0} opacity={0.35} />
      ))}
      {scatter(-4, 74, 90, 188, 90, 3).map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={0.9 + (i % 3) * 0.5} fill={INK} opacity={0.35} />
      ))}
      {/* kitchen window, telly on upstairs */}
      <Ink d="M10,80 L40,80 L40,104 L10,104Z" fill="#8fb4ff" sw={2.4} />
      <Line pts={[[25, 80], [25, 104]]} sw={1.6} jitter={0} />
      <Glow x={25} y={92} r={16} fill="#8fb4ff" opacity={0.3} />
      <Ink d="M52,80 L80,80 L80,104 L52,104Z" fill="#2e3460" sw={2.4} />
      <Ink d="M10,124 L44,124 L44,150 L10,150Z" fill="#ffe08a" sw={2.4} />
      <Line pts={[[27, 124], [27, 150]]} sw={1.6} jitter={0} />
      <Glow x={27} y={137} r={18} fill="#ffe08a" opacity={0.3} />
      <Ink d="M58,120 L82,120 L82,188 L58,188Z" fill="#5a7d6b" sw={2.6} />
      <circle cx={77} cy={156} r={1.8} fill="#ffd34d" stroke={INK} strokeWidth={1.2} />
      {/* fence along the bottom of the garden */}
      <Ink d="M92,120 L206,120 L206,190 L92,190Z" fill="#8a6a4f" sw={2.8} />
      {[104, 118, 132, 146, 160, 174, 188, 202].map((x) => (
        <Line key={x} pts={[[x, 122], [x, 188]]} sw={1.4} jitter={0} opacity={0.5} />
      ))}
      <Line pts={[[92, 140], [206, 140]]} sw={1.4} jitter={0} opacity={0.5} />
      {/* wheelie bin by the fence */}
      <Ink d="M170,128 L198,128 L195,186 L173,186Z" fill="#3a6448" sw={2.6} />
      <Ink d="M167,120 L201,122 L201,130 L167,128Z" fill="#2e523a" sw={2.4} />
      <Blob cx={176} cy={186} rx={4} ry={4} fill="#3b3848" sw={1.8} />
      {/* washing line with socks and a pair of pants */}
      <Line pts={[[-6, 112], [100, 124], [206, 104]]} sw={1.6} jitter={0} />
      <Poly pts={[[112, 122], [122, 121], [122, 133], [126, 136], [118, 138], [112, 132]]} fill="#ff8aa8" sw={2} />
      <Poly pts={[[132, 119], [158, 115], [158, 124], [150, 132], [145, 124], [140, 133], [133, 128]]} fill="#bfe4ff" sw={2.2} />
      <Poly pts={[[166, 114], [175, 112], [176, 124], [181, 127], [173, 129], [167, 124]]} fill="#ffd34d" sw={2} />
      {[[112, 122], [122, 121], [132, 119], [158, 115], [166, 114], [175, 112]].map(([x, y], i) => (
        <Line key={i} pts={[[x, y - 3], [x, y + 3]]} sw={2.2} jitter={0} />
      ))}
      {/* lawn */}
      <Ink d="M-6,184 Q100,178 206,186 L206,288 L-6,288Z" fill="#3f6a4f" sw={3} />
      {scatter(0, 190, 200, 220, 18, 9).map(([x, y], i) => (
        <Line key={i} pts={[[x, y], [x + 1.5, y - 5]]} sw={1.4} jitter={0} opacity={0.5} />
      ))}
      {/* the garden gnome keeping watch */}
      <g transform="translate(142 146) scale(0.75)">
        <Blob cx={10} cy={32} rx={10} ry={11} fill="#5a8de0" sw={2.4} />
        <Blob cx={10} cy={20} rx={7} ry={6} fill="#f0c8a0" sw={2.2} />
        <Shape pts={[[4, 24], [10, 38], [16, 24], [10, 27]]} fill="#fffaf0" sw={2} />
        <Poly pts={[[2, 17], [10, -4], [18, 17]]} fill="#ff5a5a" sw={2.4} />
        <circle cx={8} cy={20} r={1.2} fill={INK} />
        <circle cx={12.5} cy={20} r={1.2} fill={INK} />
      </g>
      <LeafPile seed={5} />
      <Mon id="hedgehog" x={-16} y={86} s={0.94} />
      {/* leaves tucked round its feet like a duvet */}
      {scatter(10, 236, 150, 262, 12, 13).map(([x, y], i) => (
        <Leaf key={i} x={x} y={y} s={0.6 + (i % 2) * 0.15} rot={(i * 53) % 360} fill={['#f2b45a', '#e08a5a', '#c8553d', '#e8c25a'][i % 4]} />
      ))}
      {/* saucer of something meaty */}
      <Blob cx={182} cy={229} rx={16} ry={5} fill="#fffaf0" sw={2.4} />
      <Blob cx={182} cy={225} rx={9} ry={4} fill="#8a5a3d" sw={2} />
      {[[178, 223], [185, 222]].map(([x, y], i) => (
        <Pebble key={i} x={x} y={y} r={2} fill="#a46b47" />
      ))}
      <Scrawl x={172} y={168} size={14} text="z" rot={-12} />
      <Scrawl x={182} y={150} size={18} text="Z" rot={-12} />
      <Scrawl x={190} y={124} size={22} text="Z" rot={-12} fill="#fff6c8" />
    </>
  ),
};

export const FA_MANCHESTER_SCENES: Record<string, Scene> = {
  'pigeon-129': pigeonFull,
  'hedgehog-130': hedgehogFull,
};
