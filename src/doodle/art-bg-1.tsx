// Element backdrops for Common and Uncommon cards (220×200 art window, no monster: the card's own
// monster drawing sits on top, centred, feet around y≈165).
// Kept quiet on purpose: detail lives round the edges and corners, the middle stays pale and soft.
import type { ReactNode } from 'react';
import { Blob, Ink, Line, Pebble, Poly, Shape, Sparkle } from './parts';
import { Cloud, Flower, Ripples, Sky, Tone, type Scene } from './scenekit';

type P = [number, number];

/** Little seeded scatter so the dots never move between renders. */
function scatter(seed: number, n: number, x0: number, x1: number, y0: number, y1: number): P[] {
  let a = seed * 7919;
  const r = () => ((a = (a * 9301 + 49297) % 233280) / 233280);
  return Array.from({ length: n }, () => [x0 + r() * (x1 - x0), y0 + r() * (y1 - y0)] as P);
}

/** A tuft of grass blades. */
function Tuft({ x, y, s = 1, color = '#4f8f3e' }: { x: number; y: number; s?: number; color?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <Line pts={[[-4, 0], [-6, -9]]} sw={1.8} jitter={0} color={color} />
      <Line pts={[[0, 0], [0, -12]]} sw={1.8} jitter={0} color={color} />
      <Line pts={[[4, 0], [7, -8]]} sw={1.8} jitter={0} color={color} />
    </g>
  );
}

/** A frond of seaweed swaying up from the floor. */
function Weed({ x, y, h, lean = 1, fill = '#7cc47a' }: { x: number; y: number; h: number; lean?: number; fill?: string }) {
  const pts: P[] = [];
  for (let i = 0; i <= 6; i++) {
    const t = i / 6;
    pts.push([x + Math.sin(t * Math.PI * 2) * 4 * lean + t * 6 * lean, y - h * t]);
  }
  const left = pts.map(([px, py], i) => [px - 4 * (1 - i / 7), py] as P);
  const right = pts.map(([px, py], i) => [px + 4 * (1 - i / 7), py] as P).reverse();
  return <Shape pts={[...left, ...right]} fill={fill} sw={2.4} tension={0.8} />;
}

/** A pointy crystal cluster. */
function Crystals({ x, y, s = 1, fill, flip }: { x: number; y: number; s?: number; fill: string; flip?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <Tone d="M-26,2 a30,22 0 1,1 52,0 Z" fill={fill} opacity={0.28} />
      <Poly pts={[[-14, 0], [-17, -16], [-11, -26], [-6, -14], [-6, 0]]} fill={fill} sw={2.4} />
      <Poly pts={[[-6, 0], [-5, -28], [1, -40], [7, -26], [7, 0]]} fill={fill} sw={2.6} />
      <Poly pts={[[7, 0], [10, -14], [17, -20], [18, -6], [15, 0]]} fill={fill} sw={2.4} />
      <Line pts={[[1, -36], [1, -6]]} sw={1.4} jitter={0} color="#ffffff" opacity={0.8} />
      <Line pts={[[-11, -22], [-10, -6]]} sw={1.2} jitter={0} color="#ffffff" opacity={0.7} />
    </g>
  );
}

export const BACKDROPS_1: Record<string, Scene> = {
  // ─────────────────────────────── blaze: a volcano rumbling on a warm evening
  blaze: {
    w: 220,
    h: 200,
    title: 'Volcano Evening',
    draw: () => {
      const embers: ReactNode[] = [...scatter(3, 9, 4, 60, 8, 120), ...scatter(8, 9, 160, 216, 60, 140)].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={1.4 + (i % 3) * 0.6} fill={i % 2 ? '#ff8a3d' : '#ffc94d'} opacity={0.85} />
      ));
      return (
        <>
          <Sky w={220} h={200} top="#ffb184" bottom="#fff0d6" />
          {/* glow low on the horizon */}
          <Tone d="M-10,150 Q110,70 230,150 L230,210 L-10,210Z" fill="#ffe2b0" opacity={0.6} />
          {/* the volcano far off to the right, smoking */}
          <Blob cx={194} cy={30} rx={14} ry={9} fill="#e9dcd6" sw={2.2} />
          <Blob cx={210} cy={16} rx={13} ry={8} fill="#e9dcd6" sw={2.2} />
          <Blob cx={190} cy={50} rx={9} ry={7} fill="#efe4de" sw={2.2} />
          <Ink d="M150,150 Q170,112 186,78 L202,78 Q212,100 230,120 L230,150Z" fill="#d79b80" sw={2.8} />
          <Ink d="M186,78 Q194,74 202,78 L199,86 Q196,82 193,90 Q190,83 186,78Z" fill="#ff8a3d" sw={2.2} />
          <Line pts={[[193, 90], [190, 106], [194, 124]]} sw={2.4} color="#ff8a3d" jitter={0} opacity={0.8} />
          {/* a smaller hill on the left */}
          <Ink d="M-10,140 Q20,98 52,118 Q70,128 84,150 L-10,150Z" fill="#e3b394" sw={2.6} />
          {embers}
          {/* warm cracked ground */}
          <Ink d="M-6,160 Q50,154 110,158 Q170,162 226,155 L226,206 L-6,206Z" fill="#efc9a0" sw={3} />
          <Line pts={[[8, 182], [22, 176], [30, 186], [44, 180]]} sw={1.8} color="#ff7a3d" jitter={0} opacity={0.75} />
          <Line pts={[[170, 186], [182, 178], [196, 184], [212, 176]]} sw={1.8} color="#ff7a3d" jitter={0} opacity={0.75} />
          <Line pts={[[88, 172], [100, 170]]} sw={1.4} jitter={0} opacity={0.3} />
          <Line pts={[[122, 176], [138, 174]]} sw={1.4} jitter={0} opacity={0.3} />
          {/* warm rocks in the corners, a little flame licking between them */}
          <Pebble x={14} y={176} r={14} fill="#b9826a" />
          <Pebble x={36} y={186} r={9} fill="#c99478" />
          <Pebble x={206} y={174} r={15} fill="#b9826a" />
          <Pebble x={186} y={188} r={9} fill="#c99478" />
          <g transform="translate(26 172) scale(0.5)">
            <Shape pts={[[0, -26], [9, -10], [13, 2], [7, 11], [-7, 11], [-13, 2], [-7, -8], [-4, -2]]} fill="#ff9f5a" sw={4} />
            <Shape pts={[[0, -10], [5, 0], [4, 7], [-4, 7], [-5, 1]]} fill="#ffe066" sw={3} />
          </g>
        </>
      );
    },
  },

  // ─────────────────────────────── splash: sunlit shallows over a sandy bottom
  splash: {
    w: 220,
    h: 200,
    title: 'Sunlit Shallows',
    draw: () => {
      const bubbles: P[] = [
        [14, 120], [22, 98], [12, 78], [26, 60], [200, 130], [208, 104], [196, 84], [210, 58], [186, 40], [34, 34],
      ];
      return (
        <>
          <Sky w={220} h={200} top="#8fd4f2" bottom="#e2f6fd" />
          {/* the wavy surface up top, with light pouring down */}
          <Ink d="M-6,-6 L226,-6 L226,14 q-7,-4 -14,0 t-14,0 t-14,0 t-14,0 t-14,0 t-14,0 t-14,0 t-14,0 t-14,0 t-14,0 t-14,0 t-14,0 t-14,0 t-14,0 t-14,0 t-14,0 t-14,0Z" fill="#c9eefc" sw={2.6} />
          <Tone d="M40,14 L66,14 L110,170 L70,170Z" fill="#ffffff" opacity={0.28} />
          <Tone d="M110,14 L126,14 L160,170 L132,170Z" fill="#ffffff" opacity={0.22} />
          <Tone d="M170,14 L182,14 L206,170 L188,170Z" fill="#ffffff" opacity={0.2} />
          <Ripples pts={[[30, 28], [150, 26], [188, 32]]} />
          {/* far rocks, misty */}
          <Ink d="M-6,166 Q-4,126 22,120 Q44,118 52,140 Q58,154 66,166Z" fill="#b8d6de" sw={2.4} />
          <Ink d="M160,166 Q166,132 190,128 Q214,126 226,140 L226,166Z" fill="#b8d6de" sw={2.4} />
          {/* seaweed up the sides */}
          <Weed x={10} y={172} h={86} lean={1} />
          <Weed x={24} y={174} h={58} lean={-1} fill="#9bd68a" />
          <Weed x={206} y={172} h={92} lean={-1} />
          <Weed x={192} y={176} h={52} lean={1} fill="#a8c95a" />
          {bubbles.map(([x, y], i) => (
            <g key={i}>
              <circle cx={x} cy={y} r={2.2 + (i % 3) * 1.2} fill="#f2fbff" stroke="#1d1a2b" strokeWidth={1.5} />
              <circle cx={x - 0.8} cy={y - 0.8} r={0.8} fill="#ffffff" />
            </g>
          ))}
          {/* the sandy bottom */}
          <Ink d="M-6,164 Q50,158 110,162 Q170,166 226,158 L226,206 L-6,206Z" fill="#f6e4b6" sw={3} />
          <Line pts={[[70, 178], [80, 176], [90, 178]]} sw={1.4} jitter={0} opacity={0.3} />
          <Line pts={[[128, 184], [138, 182], [148, 184]]} sw={1.4} jitter={0} opacity={0.3} />
          <Pebble x={16} y={184} r={10} fill="#c9c4bc" />
          <Pebble x={204} y={186} r={11} fill="#c9c4bc" />
          <Pebble x={184} y={192} r={6} fill="#e0d8cc" />
          {/* a scallop shell and a starfish-shaped sand ripple, no one home */}
          <g transform="translate(40 188)">
            <Ink d="M-8,2 Q-9,-8 0,-9 Q9,-8 8,2 Q0,5 -8,2Z" fill="#ffc4a8" sw={2} />
            <Line pts={[[0, 2], [0, -7]]} sw={1.1} jitter={0} opacity={0.6} />
            <Line pts={[[-4, 2], [-4, -6]]} sw={1.1} jitter={0} opacity={0.6} />
            <Line pts={[[4, 2], [4, -6]]} sw={1.1} jitter={0} opacity={0.6} />
          </g>
          <g transform="translate(166 190)">
            <Ink d="M0,-6 Q-2,0 -8,-2 Q-3,2 -6,7 Q0,3 2,6 Q3,1 8,-1 Q2,-1 0,-6Z" fill="#ffe08a" sw={1.8} />
          </g>
        </>
      );
    },
  },

  // ─────────────────────────────── sprout: a meadow by the garden fence
  sprout: {
    w: 220,
    h: 200,
    title: 'Garden Meadow',
    draw: () => {
      const posts = [6, 34, 186, 214];
      return (
        <>
          <Sky w={220} h={200} top="#b5e2fb" bottom="#f1fae6" />
          <Cloud x={34} y={26} s={0.55} />
          <Cloud x={186} y={20} s={0.48} />
          {/* rolling hills far back */}
          <Ink d="M-6,130 Q40,96 96,116 Q140,100 180,108 Q206,112 226,104 L226,160 L-6,160Z" fill="#cdeab4" sw={2.4} />
          <Line pts={[[150, 112], [158, 116], [168, 114]]} sw={1.2} jitter={0} opacity={0.3} />
          {/* a hedge on each side */}
          <Ink d="M-6,160 L-6,90 Q4,78 16,86 Q28,76 40,88 Q54,84 56,100 Q62,112 54,124 Q62,140 52,160Z" fill="#8fcc77" sw={2.6} />
          <Ink d="M226,160 L226,84 Q214,74 202,84 Q188,78 180,92 Q166,98 170,112 Q162,126 172,138 Q164,150 170,160Z" fill="#8fcc77" sw={2.6} />
          {[[14, 104], [36, 120], [22, 138], [206, 100], [186, 120], [200, 140]].map(([x, y], i) => (
            <path key={i} d={`M${x - 4},${y} q4,-5 8,0`} fill="none" stroke="#1d1a2b" strokeWidth={1.4} opacity={0.45} />
          ))}
          {/* the little picket fence peeking out from the hedges */}
          {posts.map((x) => (
            <Poly key={x} pts={[[x - 4, 162], [x - 4, 140], [x, 134], [x + 4, 140], [x + 4, 162]]} fill="#fff8ea" sw={2.2} />
          ))}
          <Line pts={[[0, 146], [40, 146]]} sw={2} jitter={0.4} />
          <Line pts={[[180, 146], [220, 146]]} sw={2} jitter={0.4} />
          {/* grass */}
          <Ink d="M-6,162 Q50,156 110,160 Q170,164 226,156 L226,206 L-6,206Z" fill="#b6e39a" sw={3} />
          <Tuft x={70} y={178} s={0.8} />
          <Tuft x={150} y={182} s={0.8} />
          <Tuft x={104} y={194} s={0.7} />
          <Tuft x={8} y={196} />
          <Tuft x={214} y={196} />
          {/* flowers in the corners */}
          <Line pts={[[18, 190], [16, 172]]} sw={1.8} jitter={0} color="#4f8f3e" />
          <Flower x={16} y={170} fill="#ff9ccb" s={0.9} />
          <Line pts={[[38, 194], [40, 180]]} sw={1.8} jitter={0} color="#4f8f3e" />
          <Flower x={40} y={178} fill="#fff3a8" s={0.7} />
          <Line pts={[[200, 192], [202, 170]]} sw={1.8} jitter={0} color="#4f8f3e" />
          <Flower x={202} y={168} fill="#c9b4ff" s={0.95} />
          <Line pts={[[182, 196], [180, 184]]} sw={1.8} jitter={0} color="#4f8f3e" />
          <Flower x={180} y={182} fill="#ffb37a" s={0.65} />
        </>
      );
    },
  },

  // ─────────────────────────────── rock: a cave with glowing crystals
  rock: {
    w: 220,
    h: 200,
    title: 'Crystal Cave',
    draw: () => (
      <>
        <Sky w={220} h={200} top="#ddd3c6" bottom="#f4eee4" />
        {/* faint strata on the back wall */}
        <Line pts={[[50, 60], [80, 56], [110, 62], [140, 58], [170, 62]]} sw={1.3} jitter={0} opacity={0.18} />
        <Line pts={[[46, 100], [76, 104], [120, 98], [174, 104]]} sw={1.3} jitter={0} opacity={0.15} />
        <Line pts={[[44, 136], [90, 132], [130, 138], [176, 132]]} sw={1.3} jitter={0} opacity={0.15} />
        {/* the cave mouth: walls framing the window, a roof with drips */}
        <Ink d="M-6,-6 L226,-6 L226,40 Q200,30 180,34 L172,46 L164,34 Q140,24 118,30 L112,42 L106,30 Q84,22 62,32 L56,48 L48,34 Q26,30 -6,40Z" fill="#a99c8d" sw={2.8} />
        <Ink d="M-6,30 Q22,34 34,60 Q44,90 34,120 Q28,146 40,170 L-6,170Z" fill="#b5a898" sw={2.8} />
        <Ink d="M226,30 Q196,36 186,62 Q176,94 188,122 Q194,148 180,170 L226,170Z" fill="#b5a898" sw={2.8} />
        <Line pts={[[8, 70], [20, 66]]} sw={1.4} jitter={0} opacity={0.4} />
        <Line pts={[[6, 110], [18, 116]]} sw={1.4} jitter={0} opacity={0.4} />
        <Line pts={[[204, 80], [214, 76]]} sw={1.4} jitter={0} opacity={0.4} />
        <Line pts={[[200, 124], [214, 128]]} sw={1.4} jitter={0} opacity={0.4} />
        {/* a lantern hanging off a hook on the left wall */}
        <Line pts={[[30, 46], [30, 56]]} sw={1.6} jitter={0} />
        <Tone d="M12,70 a18,18 0 1,0 36,0 a18,18 0 1,0 -36,0Z" fill="#fff1a8" opacity={0.5} />
        <Poly pts={[[24, 58], [36, 58], [38, 82], [22, 82]]} fill="#fff3a0" sw={2.2} />
        <Poly pts={[[22, 56], [38, 56], [34, 52], [26, 52]]} fill="#8a7c6e" sw={2} />
        <Line pts={[[22, 84], [38, 84]]} sw={2.6} jitter={0} />
        <Blob cx={30} cy={72} rx={2.4} ry={4} fill="#ffb84d" sw={1.4} />
        {/* the floor */}
        <Ink d="M-6,162 Q50,156 110,160 Q170,164 226,156 L226,206 L-6,206Z" fill="#d8ccbb" sw={3} />
        <Line pts={[[78, 176], [92, 174]]} sw={1.4} jitter={0} opacity={0.3} />
        <Line pts={[[130, 182], [146, 180]]} sw={1.4} jitter={0} opacity={0.3} />
        {/* crystals glowing in the corners */}
        <Crystals x={196} y={170} s={0.9} fill="#c4b0ff" />
        <Crystals x={20} y={186} s={0.62} fill="#9fe6dc" flip />
        <Sparkle x={176} y={130} s={0.45} fill="#efe6ff" />
        <Sparkle x={44} y={150} s={0.35} fill="#e6fffb" />
        {/* pebbles */}
        <Pebble x={48} y={190} r={7} fill="#bfb3a2" />
        <Pebble x={170} y={190} r={9} fill="#b0a493" />
        <Pebble x={150} y={196} r={5} fill="#cfc4b4" />
        <Pebble x={64} y={180} r={4} fill="#cfc4b4" />
      </>
    ),
  },
};
