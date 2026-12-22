// Set 2 Full Arts (200×282, full bleed) and Blue Pen secret scenes for Cornwall.
import type { ReactNode } from 'react';
import { Blob, Drop, Flame, Ink, Line, Poly, Shape, Sparkle, Wisp, blob, smooth, usePen } from './parts';
import type { P, Scene } from './scenekit';
import { Boat, Cloud, Cottage, FarGull, Mon, Note, Ripples, Sky, Tone, Water } from './scenekit';

/** A tapering tube (tentacle tips) as a closed path around a centreline. */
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

/** Handwriting that follows the pen. */
function Hand({ x, y, size = 8, rot = 0, font = 'Patrick Hand, cursive', anchor = 'middle', children, color }: { x: number; y: number; size?: number; rot?: number; font?: string; anchor?: 'start' | 'middle' | 'end'; children: ReactNode; color?: string }) {
  const pen = usePen();
  return (
    <text x={x} y={y} fontSize={size} fontFamily={font} textAnchor={anchor} fill={color ?? pen.ink} transform={rot ? `rotate(${rot} ${x} ${y})` : undefined}>
      {children}
    </text>
  );
}

/** A Cornish pasty, crimp on top. */
function Pasty({ x, y, s = 1, rot = 0 }: { x: number; y: number; s?: number; rot?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <Ink d="M-22,8 Q-20,-14 0,-15 Q20,-14 22,8Z" fill="#f5c26b" sw={2.8} />
      {[-15, -9, -3, 3, 9, 15].map((dx) => (
        <Line key={dx} pts={[[dx - 2, -10 + Math.abs(dx) * 0.25], [dx + 2, -14 + Math.abs(dx) * 0.25]]} sw={1.8} jitter={0} />
      ))}
    </g>
  );
}

/** A Cornish engine house with its tall chimney. */
function EngineHouse({ x, y, s = 1, stack = true }: { x: number; y: number; s?: number; stack?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {stack && <Poly pts={[[16, 0], [16, -62], [24, -64], [26, 0]]} fill="#8c8278" sw={2.6} />}
      {stack && <Poly pts={[[14, -62], [26, -62], [26, -68], [14, -68]]} fill="#6f655c" sw={2.4} />}
      <Poly pts={[[-14, 0], [-14, -30], [0, -42], [14, -30], [14, 0]]} fill="#a1968a" sw={2.8} />
      <Ink d="M-4,0 L-4,-12 Q0,-17 4,-12 L4,0Z" fill="#3b3440" sw={2} />
      <Ink d="M-3,-22 L-3,-28 Q0,-31 3,-28 L3,-22Z" fill="#3b3440" sw={1.8} />
    </g>
  );
}

/** The St Piran's flag: white cross on black. */
function Piran({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <Line pts={[[0, 0], [0, -36]]} sw={2.4} jitter={0} />
      <Ink d="M0,-36 Q10,-38 22,-34 L22,-20 Q10,-24 0,-22Z" fill="#1d1a2b" sw={2.2} />
      <Line pts={[[1, -28.5], [22, -27]]} sw={2.4} color="#ffffff" jitter={0} />
      <Line pts={[[10, -36], [10, -22]]} sw={2.4} color="#ffffff" jitter={0} />
    </g>
  );
}

/** A tiny person (head, body), optionally with arms up. */
function Person({ x, y, s = 1, top = '#ff8a6b', up, hat }: { x: number; y: number; s?: number; top?: string; up?: boolean; hat?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <Line pts={[[-3, 0], [-2, -8]]} sw={2.2} jitter={0} />
      <Line pts={[[3, 0], [2, -8]]} sw={2.2} jitter={0} />
      {up ? (
        <>
          <Line pts={[[-4, -15], [-9, -24]]} sw={2} jitter={0} />
          <Line pts={[[4, -15], [9, -24]]} sw={2} jitter={0} />
        </>
      ) : (
        <>
          <Line pts={[[-4, -15], [-7, -8]]} sw={2} jitter={0} />
          <Line pts={[[4, -15], [7, -8]]} sw={2} jitter={0} />
        </>
      )}
      <Blob cx={0} cy={-12} rx={5} ry={6} fill={top} sw={2.2} />
      <Blob cx={0} cy={-22} rx={4.5} ry={4.5} fill="#ffd9b8" sw={2.2} />
      {hat && <Poly pts={[[-6, -25], [6, -25], [4, -29], [-4, -29]]} fill={hat} sw={1.8} />}
    </g>
  );
}

// ───────────────────────────── 317 Krakenwall · Full Art · "Over the Harbour Wall"

const KR_TIPS: { pts: P[]; w: number }[] = [
  { pts: [[22, 190], [14, 206], [18, 222], [30, 224], [32, 214]], w: 14 },
  { pts: [[70, 192], [66, 210], [72, 224], [84, 222], [82, 214]], w: 13 },
  { pts: [[132, 192], [136, 210], [130, 224], [118, 222], [121, 214]], w: 13 },
  { pts: [[180, 190], [188, 206], [184, 222], [172, 224], [172, 214]], w: 14 },
];

const krakenFull: Scene = {
  w: 200,
  h: 282,
  title: 'Over the Harbour Wall',
  draw: () => (
    <>
      <Sky w={200} h={282} top="#3a2c66" bottom="#e98aa0" />
      {/* a stormy pink dusk over Mousehole */}
      <circle cx={150} cy={62} r={34} fill="#ffd1a8" opacity={0.35} />
      <Blob cx={150} cy={62} rx={18} ry={18} fill="#ffe9a8" sw={2.8} />
      <Cloud x={40} y={56} s={0.6} fill="#9d8cc4" />
      <Cloud x={176} y={96} s={0.45} fill="#b29bd0" />
      {/* the far headland with a lighthouse */}
      <Ink d="M-6,140 Q20,122 46,124 Q66,126 80,140Z" fill="#5b5078" sw={2.6} />
      <Poly pts={[[30, 124], [36, 124], [35, 106], [31, 106]]} fill="#fffaf0" sw={2.2} />
      <Poly pts={[[29, 106], [37, 106], [33, 100]]} fill="#ff5a6a" sw={1.8} />
      <Line pts={[[38, 104], [62, 96]]} sw={2} color="#fff3b0" jitter={0} opacity={0.8} />
      {/* the harbour water, slopping */}
      <Water y={138} w={200} h={282} fill="#3f6f9c" amp={3} />
      <Ripples pts={[[8, 152], [168, 150], [186, 162], [90, 148]]} />
      {/* the kraken, rising out of the harbour */}
      <Mon id="octopus3" x={6} y={30} s={0.94} />
      {/* a fishing boat lifted clean out of the water on the right, crew peering over */}
      {/* the harbour wall: granite blocks, arms slung over the top */}
      <Ink d="M-6,200 L206,200 L206,288 L-6,288Z" fill="#b9ad9c" sw={3.2} />
      <Ink d="M-6,192 L206,192 L206,204 L-6,204Z" fill="#cfc4b2" sw={3} />
      {[216, 230, 244, 258, 272].map((y, j) => (
        <g key={y}>
          <Line pts={[[-6, y], [206, y]]} sw={1.4} jitter={0.4} opacity={0.45} />
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
            <Line key={i} pts={[[(j % 2 ? 12 : 0) + i * 28, y - 14], [(j % 2 ? 12 : 0) + i * 28, y]]} sw={1.4} jitter={0} opacity={0.45} />
          ))}
        </g>
      ))}
      <Tone d="M-6,204 L206,204 L206,212 L-6,212Z" fill="#7e7466" opacity={0.35} />
      {KR_TIPS.map(({ pts, w }, i) => (
        <g key={i}>
          <Ink d={tube(pts, w, 4)} fill="#b9a4ea" sw={3} />
          {[0.25, 0.55].map((t, k) => {
            const p = pts[Math.round(t * (pts.length - 1))];
            return <Blob key={k} cx={p[0] + (i < 2 ? 3 : -3)} cy={p[1]} rx={2.6} ry={2.6} fill="#ffd9ec" sw={1.6} />;
          })}
        </g>
      ))}
      {/* the pasty kiosk on the wall, its counter being raided */}
      <g transform="translate(16 192)">
        <Poly pts={[[-4, 0], [30, 0], [30, -26], [-4, -26]]} fill="#fffaf0" sw={2.6} />
        <Poly pts={[[-8, -26], [34, -26], [30, -34], [-4, -34]]} fill="#ff6b6b" sw={2.4} />
        {[0, 8, 16, 24].map((dx) => (
          <Poly key={dx} pts={[[-4 + dx, -26], [0 + dx, -26], [-2 + dx, -22]]} fill="#fffaf0" sw={1.4} />
        ))}
        <Hand x={13} y={-28} size={6.5} font="Permanent Marker, cursive">PASTIES</Hand>
        <Pasty x={6} y={-6} s={0.32} />
        <Pasty x={20} y={-6} s={0.32} rot={6} />
      </g>
      <Note x={150} y={164} w={44} h={22} rot={6} lines={['8 PASTIES', 'MAX PER OCTO']} size={6} />
      {/* the shopkeeper hiding behind a lobster pot */}
      <Person x={60} y={192} s={0.85} top="#5ac8ff" up />
      <Line pts={[[50, 172], [46, 166]]} sw={1.6} jitter={0} />
      <Line pts={[[70, 170], [74, 164]]} sw={1.6} jitter={0} />
      <Sparkle x={112} y={42} s={0.4} fill="#fff" />
      <Sparkle x={182} y={28} s={0.3} fill="#fff" />
    </>
  ),
};

// ───────────────────────────── 318 Kernow Phoenix · Full Art · "Dawn at Botallack"

const phoenixFull: Scene = {
  w: 200,
  h: 282,
  title: 'Dawn at the Engine House',
  draw: () => (
    <>
      <Sky w={200} h={282} top="#2b1d4a" bottom="#ffb36b" />
      {/* the sun coming up out of the sea, right behind it */}
      <circle cx={100} cy={150} r={80} fill="#ffcf6b" opacity={0.3} />
      <circle cx={100} cy={150} r={50} fill="#ffe08a" opacity={0.45} />
      <Water y={150} w={200} h={282} fill="#e98a5a" amp={2} />
      <Tone d="M74,154 L126,154 L150,282 L50,282Z" fill="#ffe08a" opacity={0.4} />
      <Ripples pts={[[14, 166], [170, 162], [36, 180]]} />
      {/* the far cliff with a smaller engine house */}
      <Ink d="M206,170 Q180,160 160,168 Q146,176 140,200 L206,200Z" fill="#4a3d4e" sw={2.8} />
      <EngineHouse x={178} y={168} s={0.55} />
      {/* the near cliffs, black against the dawn */}
      <Ink d="M-6,196 Q30,184 60,194 Q100,206 140,196 Q176,188 206,198 L206,288 L-6,288Z" fill="#3b3040" sw={3} />
      <Piran x={18} y={196} s={0.8} />
      {/* a column of fire roaring up out of the old chimney */}
      <Ink d="M98,190 Q86,170 96,150 Q92,166 104,170 Q100,156 110,146 Q116,168 110,190Z" fill="#ff9a3d" sw={2.6} />
      <Ink d="M101,190 Q96,178 102,166 Q106,176 108,190Z" fill="#fff06b" sw={1.8} offset={false} />
      <EngineHouse x={82} y={244} s={0.98} />
      {/* flames licking up round it from the chimney */}
      {[[70, 176, -24, 0.6], [132, 176, 24, 0.6], [56, 150, -30, 0.45], [146, 150, 30, 0.45]].map(([x, y, r, k], i) => (
        <Flame key={i} x={x} y={y} s={k} rot={r} />
      ))}
      <Mon id="chough3" x={8} y={2} s={0.92} />
      {/* embers and sparks */}
      {[[20, 60], [184, 50], [14, 160], [190, 140], [60, 188], [146, 190]].map(([x, y], i) => (
        <Sparkle key={i} x={x} y={y} s={0.3 + (i % 3) * 0.08} fill={i % 2 ? '#fff06b' : '#ffb347'} />
      ))}
      {/* early-rising fans on the cliff top */}
      <Person x={160} y={200} s={0.85} top="#1d1a2b" up />
      <Person x={176} y={202} s={0.75} top="#fff35c" up hat="#ff5a6a" />
      <Person x={42} y={198} s={0.75} top="#5ac8ff" up />
    </>
  ),
};

// ───────────────────────────── 319 Megagob · Full Art · "Low Tide, High Yawn"

const megagobFull: Scene = {
  w: 200,
  h: 282,
  title: 'Where the Tide Went',
  draw: () => (
    <>
      <Sky w={200} h={282} top="#7cc6ff" bottom="#e2f4ff" />
      <Cloud x={30} y={60} s={0.5} />
      <Cloud x={172} y={50} s={0.42} />
      {/* the whole sea, being slurped up into the yawn */}
      <Mon id="shark3" x={0} y={12} s={1.0} />
      {/* streams of sea pouring uphill into the mouth */}
      {[[[6, 206], [30, 196], [56, 186], [76, 178]], [[194, 206], [170, 196], [144, 186], [124, 178]]].map((pts, i) => (
        <g key={i}>
          <Ink d={tube(pts as P[], 16, 6)} fill="#6fc0f0" sw={2.4} />
          <Line pts={(pts as P[]).map(([x, y]) => [x, y - 1] as P)} sw={1.4} color="#ffffff" jitter={0.4} opacity={0.7} />
        </g>
      ))}
      {/* the drained harbour: wet sand, boats keeled over */}
      <Ink d="M-6,196 Q50,184 100,190 Q150,196 206,186 L206,288 L-6,288Z" fill="#e8cf96" sw={3.2} />
      <Tone d="M-6,214 Q60,204 120,212 Q170,216 206,208 L206,288 L-6,288Z" fill="#d6b77a" />
      {[[30, 198], [150, 204], [96, 200]].map(([x, y], i) => (
        <Blob key={i} cx={x} cy={y} rx={10} ry={2.4} fill="#9fd4ef" sw={1.6} />
      ))}
      <g transform="rotate(-22 34 208)">
        <Boat x={34} y={208} s={0.75} hull="#ff8a6b" sail="#fffaf0" />
      </g>
      <g transform="rotate(18 170 210)">
        <Boat x={170} y={210} s={0.7} hull="#5ac8ff" />
      </g>
      {/* the harbourmaster, holding the tide times, staring */}
      <g transform="translate(108 212)">
        <Person x={0} y={0} s={0.9} top="#2f4f9c" hat="#1d1a2b" />
        <Poly pts={[[6, -24], [26, -26], [27, -10], [7, -8]]} fill="#fffaf0" sw={2} />
        <Hand x={16.5} y={-19} size={4.5} rot={-4}>TIDE</Hand>
        <Hand x={16.5} y={-13} size={4.5} rot={-4}>???</Hand>
      </g>
      {/* a crab, a fish and a starfish left high and dry */}
      <g transform="translate(66 206)">
        <Blob cx={0} cy={0} rx={7} ry={5} fill="#f6a183" sw={2.2} />
        <Line pts={[[-3, -4], [-4, -9]]} sw={1.6} jitter={0} />
        <Line pts={[[3, -4], [4, -9]]} sw={1.6} jitter={0} />
        <circle cx={-4} cy={-10} r={2} fill="#fff" stroke="#1d1a2b" strokeWidth={1.2} />
        <circle cx={4} cy={-10} r={2} fill="#fff" stroke="#1d1a2b" strokeWidth={1.2} />
      </g>
      <Shape pts={[[140, 192], [146, 196], [140, 200], [134, 196]]} fill="#9be38f" sw={1.8} />
      <Hand x={60} y={182} size={6} rot={-8}>slurrrp</Hand>
      {[[22, 110], [180, 120], [12, 150]].map(([x, y], i) => (
        <Drop key={i} x={x} y={y} s={0.45} rot={i * 20 - 10} />
      ))}
      <FarGull x={168} y={88} s={0.4} />
    </>
  ),
};

// ───────────────────────────── 320 Otterly Massive · Full Art · "Padstow, Sold Out"

const otterFull: Scene = {
  w: 200,
  h: 282,
  title: 'Padstow: Sold Out',
  draw: () => (
    <>
      <Sky w={200} h={282} top="#8fd0ff" bottom="#fff0c2" />
      <g transform="translate(0 -30)">
      {/* the quayside, every shop sold out */}
      <Ink d="M-6,128 L206,128 L206,142 L-6,142Z" fill="#cfc4b2" sw={2.8} />
      {[
        [-2, 92, 30, 36, '#fffaf0', '#7d8597'],
        [30, 86, 32, 42, '#bfe4ff', '#5b6170'],
        [64, 94, 28, 34, '#ffe1c2', '#7d8597'],
        [94, 84, 34, 44, '#fffaf0', '#8a5a44'],
        [130, 92, 30, 36, '#d6f0c2', '#5b6170'],
        [162, 86, 40, 42, '#ffd0e6', '#7d8597'],
      ].map(([x, y, w, h, wall, roof], i) => (
        <g key={i}>
          <Cottage x={x as number} y={y as number} w={w as number} h={h as number} wall={wall as string} roof={roof as string} />
          <g transform={`rotate(${i % 2 ? 8 : -8} ${(x as number) + (w as number) / 2} ${(y as number) + (h as number) - 10})`}>
            <Poly pts={[[(x as number) + 3, (y as number) + (h as number) - 15], [(x as number) + (w as number) - 3, (y as number) + (h as number) - 15], [(x as number) + (w as number) - 3, (y as number) + (h as number) - 6], [(x as number) + 3, (y as number) + (h as number) - 6]]} fill="#ff5a6a" sw={1.8} />
            <Hand x={(x as number) + (w as number) / 2} y={(y as number) + (h as number) - 8.4} size={5.6} color="#ffffff" font="Permanent Marker, cursive">
              SOLD OUT
            </Hand>
          </g>
        </g>
      ))}
      </g>
      <FarGull x={70} y={18} s={0.4} />
      <FarGull x={130} y={14} s={0.35} />
      {/* the harbour */}
      <Water y={110} w={200} h={282} fill="#6cc4e6" amp={2.4} />
      <Ripples pts={[[10, 124], [170, 128], [60, 230], [150, 238]]} />
      <Boat x={186} y={120} s={0.55} hull="#ffd23f" sail="#ff6b6b" />
      {/* the otter, afloat like a great furry beach ball */}
      <Mon id="otter2" x={4} y={78} s={0.92} />
      {/* a rubber ring that didn't fit, popped */}
      <g transform="translate(170 214) rotate(-14)">
        <Ink d={blob(0, 0, 18, 7, { wob: 0.05 })} fill="#ff9ccb" sw={2.6} />
        <Ink d={blob(0, -1, 8, 3, { wob: 0.05 })} fill="#6cc4e6" sw={2} />
        <Line pts={[[16, -6], [22, -12]]} sw={1.6} jitter={0} />
        <Line pts={[[18, -2], [26, -4]]} sw={1.6} jitter={0} />
      </g>
      {/* the ring of surface rings round it, bobbing */}
      <Ink d="M-6,224 Q40,214 100,222 Q160,230 206,218" fill="none" sw={2} opacity={0.5} />
      {/* a gull queueing for a seat at the table */}
      <g transform="translate(26 176)">
        <Blob cx={0} cy={0} rx={9} ry={7} fill="#ffffff" sw={2.4} />
        <Blob cx={7} cy={-7} rx={5} ry={5} fill="#ffffff" sw={2.2} />
        <Poly pts={[[11, -7], [18, -5], [11, -4]]} fill="#ffd23f" sw={1.6} />
        <circle cx={8} cy={-8} r={1.2} fill="#1d1a2b" />
        <Poly pts={[[-4, -6], [4, -6], [3, -10], [-3, -10]]} fill="#1d1a2b" sw={0} />
      </g>
      <Sparkle x={188} y={70} s={0.35} fill="#fff" />
    </>
  ),
};

// ───────────────────────────── 329 Chip Tyrant · Blue Pen secret · "Detention, Your Majesty"

const tyrantSecret: Scene = {
  w: 220,
  h: 200,
  title: 'Detention, Your Majesty',
  draw: () => (
    <>
      <Note x={4} y={10} w={52} h={32} rot={-6} lines={['CROWNS ARE', 'NOT SCHOOL', 'UNIFORM.']} size={7} />
      <Mon id="jackdaw3" x={56} y={-2} s={0.7} />
      {/* the teacher's marking all over the page */}
      <Line pts={[[50, 40], [90, 34], [110, 22]]} sw={1.8} jitter={0.3} />
      <Line pts={[[105, 21], [110, 22], [107, 27]]} sw={1.8} jitter={0} />
      <Ink d={blob(194, 128, 20, 13, { wob: 0.1 })} fill="none" sw={2.2} />
      <Hand x={194} y={130} size={12} font="Permanent Marker, cursive">E</Hand>
      <Hand x={194} y={148} size={6.5}>see me</Hand>
      <Hand x={30} y={92} size={8} rot={-6}>chips</Hand>
      <Hand x={30} y={102} size={8} rot={-6}>confiscated</Hand>
      <Line pts={[[44, 82], [58, 80], [64, 86]]} sw={1.6} jitter={0.2} />
      {/* the lines it was set */}
      {[146, 158, 170, 182].map((y, i) => (
        <Hand key={y} x={16} y={y} size={7.5} anchor="start" rot={-1}>
          {['I must not tax the chips.', 'I must not tax the chips.', 'I must not tax the chips.', 'I must not tax the ch'][i]}
        </Hand>
      ))}
      <Line pts={[[110, 186], [130, 172]]} sw={1.6} jitter={0.2} />
      <Hand x={160} y={164} size={7} rot={-6}>ROYAL DECREE:</Hand>
      <Hand x={160} y={174} size={7} rot={-6}>lines abolished</Hand>
      <Line pts={[[130, 178], [192, 168]]} sw={1.8} jitter={0.2} />
      <Hand x={174} y={190} size={7} rot={-4}>nice try. x100</Hand>
      <Wisp x={22} y={124} s={0.45} rot={-12} />
    </>
  ),
};

export const SP_CW_SCENES: Record<string, Scene> = {
  'octopus3-317': krakenFull,
  'chough3-318': phoenixFull,
  'shark3-319': megagobFull,
  'otter2-320': otterFull,
  'jackdaw3-329': tyrantSecret,
};
