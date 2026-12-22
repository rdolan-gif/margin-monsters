// Discovery moments for the pack reveal: a soft glow and spotlight, sparkles drifting up, a medal and
// a ribbon banner. Rarer finds get warmer light, more sparkles and a grander banner.
import type { CSSProperties } from 'react';
import type { Rarity } from '../data/cards';

const INK = '#1d1a2b';

/** Big cartoon title text: chunky rounded letters, an ink outline and a soft drop. */
export function Title({ text, size, fill, tilt = -3, delay = 0 }: { text: string; size: number; fill: string; tilt?: number; delay?: number }) {
  const style: CSSProperties = {
    fontSize: `min(${size}px, ${(92 / (0.56 * text.length)).toFixed(1)}vw)`,
    color: fill,
    WebkitTextStroke: `${Math.max(4, size / 13)}px ${INK}`,
    paintOrder: 'stroke fill',
    textShadow: `0 ${Math.max(4, size / 11)}px 0 ${INK}`,
    ['--tilt' as string]: `${tilt}deg`,
    animationDelay: `${delay}ms`,
  };
  return (
    <div className="pop-word marker relative whitespace-nowrap leading-none" style={style}>
      {text}
    </div>
  );
}

/** A ribbon banner with folded tails. */
export function Ribbon({ text, fill, tails, sub }: { text: string; fill: string; tails: string; sub?: string }) {
  return (
    <div className="ribbon flex flex-col items-center">
      <div className="relative px-9">
        {/* the tails, tucked behind */}
        <div className="absolute left-0 top-4 h-[72%] w-14" style={{ background: tails, clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%, 28% 50%)', boxShadow: `inset 0 0 0 3px ${INK}` }} />
        <div className="absolute right-0 top-4 h-[72%] w-14" style={{ background: tails, clipPath: 'polygon(0 0, 100% 0, 72% 50%, 100% 100%, 0 100%)', boxShadow: `inset 0 0 0 3px ${INK}` }} />
        <div
          className="marker relative whitespace-nowrap rounded-xl px-5 pb-2 pt-2.5 text-[min(9.5vw,40px)] leading-none text-white"
          style={{ background: fill, border: `3.5px solid ${INK}`, boxShadow: `inset 0 -6px 0 rgba(0,0,0,.15), inset 0 4px 0 rgba(255,255,255,.45), 0 6px 0 ${INK}`, WebkitTextStroke: `3px ${INK}`, paintOrder: 'stroke fill' }}
        >
          {text}
        </div>
      </div>
      {sub && <div className="marker mt-3 rounded-full border-[3px] border-ink bg-[#fff8e6] px-4 pt-1 text-lg">{sub}</div>}
    </div>
  );
}

function Sparkles({ colours, n }: { colours: string[]; n: number }) {
  return (
    <>
      {Array.from({ length: n }).map((_, i) => (
        <span
          key={i}
          className="disc-spark"
          style={
            {
              left: `${(i * 37) % 100}%`,
              ['--s' as string]: `${10 + (i % 4) * 6}px`,
              ['--c' as string]: colours[i % colours.length],
              ['--d' as string]: `${1.3 + (i % 5) * 0.12}s`,
              ['--delay' as string]: `${(i % 6) * 60}ms`,
            } as CSSProperties
          }
        />
      ))}
    </>
  );
}

function Medal({ icon, fill }: { icon: string; fill: string }) {
  return (
    <div className="medal mb-3 grid h-20 w-20 place-items-center rounded-full text-4xl" style={{ background: fill, border: `4px solid ${INK}`, boxShadow: `inset 0 -6px 0 rgba(0,0,0,.18), inset 0 5px 0 rgba(255,255,255,.5), 0 6px 0 ${INK}` }}>
      <span className="marker text-white" style={{ WebkitTextStroke: `2.5px ${INK}`, paintOrder: 'stroke fill' }}>
        {icon}
      </span>
    </div>
  );
}

interface Look {
  glow: string;
  sparks: string[];
  n: number;
  beams?: boolean;
  medal: [string, string];
  text: string;
  fill: string;
  tails: string;
  sub?: string;
}

const LOOKS: Record<'rare' | 'holo' | 'fullart' | 'secret' | 'bluepen' | 'legendary' | 'shiny', Look> = {
  rare: { glow: 'rgba(255, 226, 120, .85)', sparks: ['#ffd84d', '#fff', '#ffb3d9'], n: 14, medal: ['★', '#ffcf3a'], text: 'Rare Find!', fill: '#ffcf3a', tails: '#e0a81e' },
  holo: {
    glow: 'rgba(200, 170, 255, .9)',
    sparks: ['#ff9fd8', '#9fe3ff', '#fff59a', '#b8a2ff', '#9fffd8'],
    n: 24,
    beams: true,
    medal: ['✦', '#b39cf2'],
    text: 'Holo Treasure!',
    fill: 'linear-gradient(100deg, #ff7fc8, #5fc8f0 30%, #f5d936 55%, #9a7cf0 80%)',
    tails: '#8e72e0',
  },
  fullart: { glow: 'rgba(255, 200, 90, .95)', sparks: ['#ffd84d', '#fff', '#ff9f5a'], n: 28, beams: true, medal: ['✪', '#ff9f3a'], text: 'Legendary Find!', fill: '#ffa53a', tails: '#e07c1e', sub: 'Full Art' },
  secret: { glow: 'rgba(255, 120, 120, .85)', sparks: ['#ffd84d', '#fff', '#ff6b6b'], n: 26, beams: true, medal: ['A+', '#e8344b'], text: 'Secret Discovery!', fill: '#e8344b', tails: '#a81c30', sub: 'Redrawn in red pen' },
  legendary: { glow: 'rgba(255, 215, 90, .95)', sparks: ['#ffd84d', '#fff', '#ffb3d9', '#9fe3ff'], n: 34, beams: true, medal: ['♛', '#f5c518'], text: 'LEGENDARY!', fill: 'linear-gradient(100deg, #fff3a0, #f5c518 40%, #e0a81e 70%, #fff3a0)', tails: '#b8860b', sub: 'A piece of the Torn Page' },
  bluepen: { glow: 'rgba(120, 160, 255, .85)', sparks: ['#ffd84d', '#fff', '#6b8cff'], n: 26, beams: true, medal: ['A+', '#2f5fd0'], text: 'Secret Discovery!', fill: '#2f5fd0', tails: '#1c3a8f', sub: 'Redrawn in blue pen' },
  shiny: {
    glow: 'rgba(170, 240, 255, .9)',
    sparks: ['#ff9fd8', '#fff35c', '#9fe3ff', '#c58cff', '#fff'],
    n: 24,
    beams: true,
    medal: ['✨', '#9fe3ff'],
    text: 'Shiny Discovery!',
    fill: 'linear-gradient(100deg, #ff9fd8, #7fd4f2 45%, #c2adff)',
    tails: '#7fc8e8',
    sub: 'A colour variant!',
  },
};

/** The full-screen moment shown when a special card flips (or a puff of sparkle when a pack opens). */
export function DiscoveryTell({ rarity }: { rarity: Rarity | 'rip' | 'shiny' | 'bluepen' }) {
  if (rarity === 'rip' || rarity === 'common' || rarity === 'uncommon')
    return (
      <div className="absolute inset-0 overflow-hidden">
        <div className="disc-glow" style={{ ['--glow' as string]: 'rgba(255, 248, 220, .8)' } as CSSProperties} />
        <Sparkles colours={['#ffd84d', '#fff', '#9fe3ff']} n={10} />
      </div>
    );
  const look = LOOKS[rarity];
  return (
    <div className="absolute inset-0 overflow-hidden">
      <div className="disc-fade absolute inset-0 bg-[#1d1a2b]/35" />
      <div className="disc-glow" style={{ ['--glow' as string]: look.glow } as CSSProperties} />
      {look.beams && (
        <>
          <div className="disc-beam" style={{ left: '8%', transform: 'rotate(14deg)' }} />
          <div className="disc-beam" style={{ right: '8%', transform: 'rotate(-14deg)' }} />
        </>
      )}
      <Sparkles colours={look.sparks} n={look.n} />
      <div className="disc-fade absolute inset-0 flex flex-col items-center justify-center">
        <Medal icon={look.medal[0]} fill={look.medal[1]} />
        <Ribbon text={look.text} fill={look.fill} tails={look.tails} sub={look.sub} />
      </div>
    </div>
  );
}
