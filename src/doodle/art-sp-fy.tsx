// Set 2 Full Arts and Blue Pen secret scenes.
import type { ReactNode } from 'react';
import type { Scene } from './scenekit';
import { Blob, Flame, Ink, Line, Poly, Snowflake, Sparkle, blob, usePen } from './parts';
import { Bulbs, Cloud, LatticeTower, Mon, Murmuration, Note, Sky, Tone, Water } from './scenekit';

/** A soft, un-outlined glow (fades out under the teacher's pen). */
function Glow({ cx, cy, r, fill, opacity = 0.35 }: { cx: number; cy: number; r: number; fill: string; opacity?: number }) {
  const pen = usePen();
  return <circle cx={cx} cy={cy} r={r} fill={pen.fill(fill)} opacity={pen.redpen ? 0 : opacity} />;
}

/** Marker lettering. */
function Txt({ x, y, size, children, rot = 0, fill, font = 'Permanent Marker, cursive' }: { x: number; y: number; size: number; children: ReactNode; rot?: number; fill?: string; font?: string }) {
  const pen = usePen();
  return (
    <text x={x} y={y} fontSize={size} fontFamily={font} textAnchor="middle" fill={pen.redpen ? pen.ink : fill ?? pen.ink} transform={rot ? `rotate(${rot} ${x} ${y})` : undefined}>
      {children}
    </text>
  );
}

/** One chip. */
function Chip({ x, y, rot = 0, s = 1, fill = '#ffd25c' }: { x: number; y: number; rot?: number; s?: number; fill?: string }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <Poly pts={[[-3, -9], [3, -9], [3, 9], [-3, 9]]} fill={fill} sw={1.8} />
    </g>
  );
}

/** A tiny holidaymaker looking up. */
function Person({ x, y, shirt, arm = 'up', s = 1 }: { x: number; y: number; shirt: string; arm?: 'up' | 'phone' | 'none'; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <Line pts={[[-2, 0], [-3, 9]]} sw={2.2} jitter={0} />
      <Line pts={[[2, 0], [3, 9]]} sw={2.2} jitter={0} />
      <Ink d="M-5,-12 L5,-12 L4,1 L-4,1Z" fill={shirt} sw={1.8} />
      <Blob cx={0} cy={-17} rx={4.4} ry={4.4} fill="#ffd9b8" sw={1.8} />
      <circle cx={-1.4} cy={-18.4} r={0.9} fill="#1d1a2b" />
      <circle cx={1.4} cy={-18.4} r={0.9} fill="#1d1a2b" />
      <ellipse cx={0} cy={-15.4} rx={1.1} ry={1.4} fill="#1d1a2b" />
      {arm === 'up' && <Line pts={[[4, -10], [9, -21]]} sw={2} jitter={0} />}
      {arm === 'up' && <Line pts={[[-4, -10], [-9, -21]]} sw={2} jitter={0} />}
      {arm === 'phone' && (
        <>
          <Line pts={[[4, -9], [8, -19]]} sw={2} jitter={0} />
          <Poly pts={[[6, -26], [10, -26], [10, -19], [6, -19]]} fill="#fff" sw={1.2} />
        </>
      )}
    </g>
  );
}

// ───────────────────────────── 325 Tower Trotter · Full Art · "Blackpool All the Way Through"

/** The end of a giant stick of rock, with BLACKPOOL running round it. */
function RockEnd({ cx, cy, r }: { cx: number; cy: number; r: number }) {
  const pen = usePen();
  return (
    <g>
      <Glow cx={cx} cy={cy} r={r + 22} fill="#ff7fc8" opacity={0.22} />
      <Glow cx={cx} cy={cy} r={r + 10} fill="#ffb3dc" opacity={0.3} />
      <Ink d={blob(cx, cy, r, r, { wob: 0.015 })} fill="#ff8fc8" sw={3.4} />
      <Ink d={blob(cx, cy, r * 0.84, r * 0.84, { wob: 0.015, seed: 3 })} fill="#fff4f8" sw={2.4} offset={false} />
      <text x={cx + 4} y={cy - 2} fontSize={r * 0.42} fontFamily="Permanent Marker, cursive" textAnchor="middle" fill={pen.redpen ? pen.ink : '#d7263d'}>
        BLACK
      </text>
      <text x={cx + 4} y={cy + r * 0.4} fontSize={r * 0.42} fontFamily="Permanent Marker, cursive" textAnchor="middle" fill={pen.redpen ? pen.ink : '#d7263d'}>
        POOL
      </text>
    </g>
  );
}

const donkey3Full: Scene = {
  w: 200,
  h: 282,
  title: 'Blackpool All the Way Through',
  draw: () => (
    <>
      <Sky w={200} h={282} top="#120c30" bottom="#5a2a78" />
      {[[16, 46], [60, 22], [118, 34], [184, 52], [10, 120], [190, 140]].map(([x, y], i) => (
        <Sparkle key={i} x={x} y={y} s={0.24 + (i % 2) * 0.08} fill="#fff" />
      ))}
      {/* the Tower, right behind him, lit top to bottom */}
      <LatticeTower x={184} base={214} top={40} w={36} lights />
      {/* the giant stick of rock end, like a neon sun behind him */}
      <RockEnd cx={126} cy={104} r={48} />
      {/* the illuminations swagged right across the card */}
      <Bulbs x0={-6} x1={92} y={56} sag={26} n={9} />
      <Bulbs x0={92} x1={206} y={48} sag={6} n={8} />
      {/* the sea and the prom far below */}
      <Water y={196} w={200} h={288} fill="#3a3a7a" amp={1.8} period={16} />
      <Tone d="M-6,204 Q100,196 206,206 L206,212 Q100,202 -6,210Z" fill="#ff7fc8" opacity={0.5} />
      <Ink d="M-6,214 L206,210 L206,288 L-6,288Z" fill="#8a7a9a" sw={3} />
      <Line pts={[[-6, 226], [206, 222]]} sw={1.4} jitter={0} />
      <Line pts={[[-6, 232], [206, 228]]} sw={1.4} jitter={0} />
      {/* fans on the prom, phones up */}
      <Person x={20} y={214} shirt="#3ab0ff" arm="phone" s={0.9} />
      <Person x={36} y={216} shirt="#ffcf3d" arm="up" s={0.9} />
      <Person x={176} y={212} shirt="#8dff8a" arm="phone" s={0.9} />
      {/* the star of the show, rearing up over the prom */}
      <Mon id="donkey3" x={-10} y={70} s={0.96} />
      <Sparkle x={182} y={92} s={0.4} fill="#fff6a8" />
      <Sparkle x={14} y={170} s={0.34} fill="#ffb3dc" />
    </>
  ),
};

// ───────────────────────────── 326 Full Moon · Full Art · "Moonrise Over Fleetwood"

const jelly3Full: Scene = {
  w: 200,
  h: 282,
  title: 'Moonrise Over Fleetwood',
  draw: () => (
    <>
      <Sky w={200} h={282} top="#0e0c2a" bottom="#3a2f6e" />
      {[[14, 30], [52, 14], [150, 22], [188, 46], [8, 150], [192, 170], [30, 196]].map(([x, y], i) => (
        <Sparkle key={i} x={x} y={y} s={0.22 + (i % 3) * 0.06} fill={i % 2 ? '#fff6a8' : '#fff'} />
      ))}
      {/* the jelly's moonlight halo */}
      <Glow cx={100} cy={110} r={96} fill="#e8e0ff" opacity={0.1} />
      <Glow cx={100} cy={110} r={74} fill="#fff6c8" opacity={0.14} />
      {/* the ghost moon, rising and rising */}
      <Mon id="jelly3" x={-8} y={36} s={1.08} />
      {/* Fleetwood, tiny, underneath it */}
      <Ink d="M-6,226 L10,226 L10,214 L22,206 L34,214 L34,222 L52,222 L52,210 L64,210 L64,224 L120,224 L120,212 L136,212 L136,222 L206,220 L206,288 L-6,288Z" fill="#241f48" sw={2.8} />
      {[[14, 218], [26, 216], [56, 216], [124, 216]].map(([x, y], i) => (
        <Poly key={i} pts={[[x, y], [x + 4, y], [x + 4, y + 4], [x, y + 4]]} fill="#fff3b0" sw={1} />
      ))}
      {/* the Pharos lighthouse, beam swung up in alarm */}
      <Tone d="M164,170 L206,116 L206,146Z" fill="#fff6a8" opacity={0.22} />
      <Ink d="M156,224 L160,176 L170,176 L174,224Z" fill="#f2e6c8" sw={2.6} />
      <Line pts={[[158, 206], [172, 206]]} sw={1.6} jitter={0} />
      <Line pts={[[159, 190], [171, 190]]} sw={1.6} jitter={0} />
      <Poly pts={[[159, 176], [171, 176], [171, 168], [159, 168]]} fill="#fff36b" sw={2} />
      <Poly pts={[[157, 168], [173, 168], [165, 160]]} fill="#d7263d" sw={2} />
      {/* the empty sands, and the tide hiding behind the lighthouse */}
      <Ink d="M-6,232 Q100,226 206,232 L206,288 L-6,288Z" fill="#b5a476" sw={3} />
      <Ink d="M174,222 Q178,214 186,216 Q194,212 200,220 L206,226 L206,232 L174,232Z" fill="#6a8ac8" sw={2.4} />
      <circle cx={180} cy={221} r={1.5} fill="#1d1a2b" />
      <circle cx={186} cy={220} r={1.5} fill="#1d1a2b" />
      <Line pts={[[180, 226], [183, 224.5], [186, 226]]} sw={1.3} jitter={0} />
      <Line pts={[[190, 212], [192, 206]]} sw={1.4} jitter={0} />
      <Line pts={[[196, 214], [200, 208]]} sw={1.4} jitter={0} />
    </>
  ),
};

// ───────────────────────────── 327 Inferno Gull · Full Art · "Cooked AND Gone"

const gull3Full: Scene = {
  w: 200,
  h: 282,
  title: 'Cooked AND Gone',
  draw: () => (
    <>
      <Sky w={200} h={282} top="#3a0f2e" bottom="#ff8a3a" />
      <Cloud x={30} y={46} s={0.7} fill="#8a2f4a" />
      <Cloud x={176} y={30} s={0.8} fill="#a03a4a" />
      {/* a blazing trail down out of the sky */}
      <Tone d="M206,-6 Q170,40 140,92 L104,92 Q150,30 170,-6Z" fill="#ffcf3d" opacity={0.45} />
      <Tone d="M206,20 Q176,60 150,104 L128,100 Q160,50 190,10Z" fill="#ff6b3a" opacity={0.4} />
      <Flame x={170} y={34} s={0.9} rot={-140} />
      <Flame x={186} y={10} s={0.7} rot={-140} />
      {/* the Tower, scorched at the tip */}
      <LatticeTower x={30} base={214} top={70} w={40} lights />
      <Flame x={30} y={64} s={0.5} />
      {/* the Golden Mile */}
      <Ink d="M-6,214 L206,214 L206,288 L-6,288Z" fill="#d9c9a8" sw={3} />
      <Ink d="M118,214 L118,170 L200,170 L200,214Z" fill="#fff1d6" sw={2.6} />
      <Ink d="M114,176 L204,176 L204,190 L114,190Z" fill="#ff4f6a" sw={2.2} offset={false} />
      <Txt x={159} y={187} size={10} fill="#fffaf0">FISH &amp; CHIPS</Txt>
      <Ink d="M112,196 L206,196 L202,204 L116,204Z" fill="#fff35c" sw={2} offset={false} />
      <Bulbs x0={60} x1={206} y={164} sag={6} n={10} />
      {/* every chip on the prom, cooked and heading upward */}
      {[[50, 196, 20], [60, 184, -30], [70, 170, 50], [172, 190, -10], [182, 176, 30], [164, 160, -40], [44, 154, 10], [190, 150, 60], [58, 140, -20]].map(([x, y, r], i) => (
        <Chip key={i} x={x} y={y} rot={r} s={0.7} fill={i % 3 ? '#e8a23a' : '#c9762a'} />
      ))}
      <Person x={58} y={218} shirt="#3ab0ff" arm="up" />
      <Person x={174} y={216} shirt="#8dff8a" arm="up" />
      <Person x={190} y={220} shirt="#ff8fd0" arm="none" />
      {/* the dive */}
      <Glow cx={104} cy={118} r={70} fill="#ffcf3d" opacity={0.25} />
      <g transform="rotate(-14 100 120)">
        <Mon id="gull3" x={2} y={28} s={0.98} />
      </g>
      <Sparkle x={14} y={110} s={0.36} fill="#fff6a8" />
    </>
  ),
};

// ───────────────────────────── 328 Cod Almighty · Full Art · "Will NOT Be Battered"

const cod3Full: Scene = {
  w: 200,
  h: 282,
  title: 'Will NOT Be Battered',
  draw: () => (
    <>
      <Sky w={200} h={282} top="#14204a" bottom="#5a8ac8" />
      {/* the northern lights over the Irish Sea */}
      <Tone d="M-6,40 Q40,20 90,46 Q140,70 206,34 L206,56 Q140,92 90,66 Q40,42 -6,62Z" fill="#7dffb8" opacity={0.35} />
      <Tone d="M-6,78 Q60,56 120,84 Q170,104 206,80 L206,94 Q170,118 120,98 Q60,72 -6,92Z" fill="#9ad8ff" opacity={0.3} />
      {[[20, 24], [170, 18], [100, 14], [186, 120]].map(([x, y], i) => (
        <Sparkle key={i} x={x} y={y} s={0.26} fill="#fff" />
      ))}
      {/* the sea, freezing solid outwards from him */}
      <Water y={176} w={200} h={288} fill="#3a6aa8" amp={2} period={18} />
      <Ink d="M-6,196 L30,186 L60,194 L100,182 L140,194 L170,186 L206,192 L206,288 L-6,288Z" fill="#d3f1ff" sw={3} />
      <Line pts={[[20, 210], [50, 204], [70, 216]]} sw={1.6} jitter={0.4} opacity={0.6} />
      <Line pts={[[130, 212], [160, 204], [186, 214]]} sw={1.6} jitter={0.4} opacity={0.6} />
      {/* ice spikes heaving up round him */}
      <Poly pts={[[-6, 200], [8, 130], [24, 196]]} fill="#a8dcf6" sw={3} />
      <Poly pts={[[14, 198], [30, 150], [42, 194]]} fill="#d3f1ff" sw={3} />
      <Poly pts={[[166, 196], [186, 120], [206, 196]]} fill="#a8dcf6" sw={3} />
      <Poly pts={[[150, 194], [162, 152], [176, 194]]} fill="#d3f1ff" sw={3} />
      {/* a Fleetwood trawler, frozen mid-getaway */}
      <g transform="translate(28 182) scale(0.7)">
        <Ink d="M-20,0 L20,0 L14,10 L-14,10Z" fill="#ff8a6b" sw={2.6} />
        <Poly pts={[[-6, 0], [-6, -12], [6, -12], [6, 0]]} fill="#fffaf0" sw={2.2} />
        <Line pts={[[10, 0], [10, -22]]} sw={2} jitter={0} />
      </g>
      {/* the batter bowl, tipped over and frozen solid */}
      <g transform="rotate(-18 150 214)">
        <Ink d="M128,206 Q150,232 172,206Z" fill="#fffaf0" sw={2.8} />
        <Ink d="M130,206 L170,206 Q166,212 158,212 Q156,220 152,212 Q140,214 130,206Z" fill="#ffe7a0" sw={1.8} offset={false} />
        <Txt x={150} y={222} size={6} font="Patrick Hand, cursive">BATTER</Txt>
      </g>
      <Line pts={[[146, 196], [178, 172]]} sw={2.4} jitter={0} />
      <Blob cx={182} cy={168} rx={6} ry={4} fill="#d3f1ff" sw={2} rot={-36} />
      {/* the titan himself */}
      <Glow cx={100} cy={120} r={80} fill="#d3f1ff" opacity={0.16} />
      <Mon id="cod3" x={-6} y={34} s={1.04} />
      <Snowflake x={18} y={70} s={0.6} />
      <Snowflake x={184} y={98} s={0.5} />
      <Snowflake x={110} y={238} s={0.45} />
    </>
  ),
};

// ───────────────────────────── 331 Murmuration Max · Blue Pen · "Draw ONE Starling"

const starling3Secret: Scene = {
  w: 220,
  h: 200,
  title: 'I Said ONE Starling',
  draw: () => (
    <>
      <Note x={8} y={8} w={74} h={30} rot={-5} lines={['Task: draw ONE', 'starling. ONE.']} size={8} />
      {/* Max, doing the opposite */}
      <Murmuration cx={70} cy={112} sx={1.3} sy={0.9} n={56} turns={0.66} />
      <Mon id="starling3" x={-4} y={30} s={0.78} />
      {/* the teacher's tally, abandoned */}
      <g transform="rotate(4 176 70)">
        <Txt x={176} y={30} size={9} font="Patrick Hand, cursive">Birds counted:</Txt>
        {[0, 1, 2, 3].map((row) =>
          [0, 1].map((col) => {
            const x = 146 + col * 30;
            const y = 38 + row * 16;
            return (
              <g key={`${row}-${col}`}>
                {[0, 1, 2, 3].map((k) => (
                  <Line key={k} pts={[[x + k * 5, y], [x + k * 5, y + 11]]} sw={1.6} jitter={0.3} />
                ))}
                <Line pts={[[x - 2, y + 9], [x + 18, y + 2]]} sw={1.6} jitter={0.3} />
              </g>
            );
          }),
        )}
        <Line pts={[[148, 104], [154, 104]]} sw={1.6} jitter={0.3} />
        <Txt x={180} y={110} size={9} font="Patrick Hand, cursive">...gave up</Txt>
      </g>
      {/* arrow from the note to the swarm */}
      <Line pts={[[150, 128], [132, 140], [118, 138]]} sw={1.8} jitter={0} />
      <Line pts={[[118, 138], [126, 133]]} sw={1.8} jitter={0} smoothIt={false} />
      <Line pts={[[118, 138], [125, 144]]} sw={1.8} jitter={0} smoothIt={false} />
      <Txt x={176} y={126} size={8} font="Patrick Hand, cursive" rot={-3}>these all count</Txt>
      <Txt x={176} y={136} size={8} font="Patrick Hand, cursive" rot={-3}>as copying</Txt>
      {/* the grade */}
      <g transform="rotate(-10 178 172)">
        <Ink d={blob(178, 172, 34, 20, { wob: 0.06 })} fill="none" sw={2.4} offset={false} />
        <Txt x={178} y={170} size={11}>1,000,000</Txt>
        <Txt x={178} y={184} size={10}>/ 10</Txt>
      </g>
    </>
  ),
};

export const SP_FY_SCENES: Record<string, Scene> = {
  'donkey3-325': donkey3Full,
  'jelly3-326': jelly3Full,
  'gull3-327': gull3Full,
  'cod3-328': cod3Full,
  'starling3-331': starling3Secret,
};
