// Comic-book rarity tells, adapted from PackDraft: flat colour, ink outlines, one sound-effect word,
// bigger for rarer pulls. Red Pen secrets get the teacher scrawling all over the page instead.
import type { CSSProperties } from 'react';
import type { Rarity } from '../data/cards';

const INK = '#1d1a2b';
const BURST =
  'polygon(50% 0, 61% 18%, 82% 10%, 80% 32%, 100% 40%, 85% 56%, 96% 76%, 74% 78%, 68% 100%, 50% 88%, 32% 100%, 26% 78%, 4% 76%, 15% 56%, 0 40%, 20% 32%, 18% 10%, 39% 18%)';
const STAR = 'polygon(50% 0, 62% 36%, 100% 38%, 70% 60%, 80% 100%, 50% 76%, 20% 100%, 30% 60%, 0 38%, 38% 36%)';

export function Word({ text, size, fill, tilt = -6, delay = 0, stroke = INK }: { text: string; size: number; fill: string; tilt?: number; delay?: number; stroke?: string }) {
  const style: CSSProperties = {
    fontSize: `min(${size}px, ${(88 / (0.62 * text.length)).toFixed(1)}vw)`,
    color: fill,
    WebkitTextStroke: `${Math.max(4, size / 14)}px ${stroke}`,
    paintOrder: 'stroke fill',
    textShadow: `${Math.max(4, size / 12)}px ${Math.max(4, size / 12)}px 0 ${stroke}`,
    ['--tilt' as string]: `${tilt}deg`,
    animationDelay: `${delay}ms`,
  };
  return (
    <div className="comic-word marker relative whitespace-nowrap leading-none" style={style}>
      {text}
    </div>
  );
}

function Stars({ colours, count = 14 }: { colours: string[]; count?: number }) {
  return (
    <>
      {Array.from({ length: count }).map((_, i) => {
        const a = (i / count) * Math.PI * 2 + (i % 2) * 0.2;
        const d = 34 + (i % 3) * 9;
        return (
          <span
            key={i}
            className="comic-star absolute left-1/2 top-1/2"
            style={
              {
                width: 18 + (i % 3) * 8,
                height: 18 + (i % 3) * 8,
                background: colours[i % colours.length],
                clipPath: STAR,
                ['--dx' as string]: `${Math.cos(a) * d}vmin`,
                ['--dy' as string]: `${Math.sin(a) * d}vmin`,
                ['--spin' as string]: `${(i % 2 ? 1 : -1) * (120 + i * 20)}deg`,
                animationDelay: `${(i % 4) * 40}ms`,
                filter: `drop-shadow(2px 2px 0 ${INK})`,
              } as CSSProperties
            }
          />
        );
      })}
    </>
  );
}

function Rays({ a, b }: { a: string; b: string }) {
  const size = Math.ceil(Math.hypot(window.innerWidth, window.innerHeight) * 1.08);
  return <div className="comic-rays absolute left-1/2 top-1/2" style={{ width: size, height: size, background: `repeating-conic-gradient(from 0deg, ${a} 0 9deg, ${b} 9deg 18deg)` }} />;
}

export function ComicTell({ rarity, name }: { rarity: Rarity | 'rip' | 'shiny'; name?: string }) {
  if (rarity === 'shiny')
    return (
      <div className="absolute inset-0 overflow-hidden">
        <div className="comic-fade absolute inset-0">
          <Rays a="#fff0fa" b="#e6f7ff" />
        </div>
        <Stars colours={['#ff9fd8', '#fff35c', '#9fe3ff', '#c58cff', '#ffffff']} count={20} />
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
          <Word text="✨SHINY!✨" size={104} fill="#ff9fd8" tilt={-7} />
          <Word text="colour variant!" size={40} fill="#9fe3ff" tilt={4} delay={200} />
        </div>
      </div>
    );

  if (rarity === 'rip' || rarity === 'common' || rarity === 'uncommon')
    return (
      <div className="absolute inset-0 flex items-center justify-center">
        <Word text="RIIIP!" size={84} fill="#fffdf6" tilt={-10} />
      </div>
    );

  if (rarity === 'rare')
    return (
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="comic-halftone absolute left-1/2 top-1/2 h-[80vmin] w-[80vmin] rounded-full" style={{ ['--dot' as string]: '#b39cf2' }} />
        <div className="comic-word relative" style={{ ['--tilt' as string]: '-5deg' }}>
          <div className="absolute inset-[-34px_-40px]" style={{ background: INK, clipPath: BURST, transform: 'translate(7px, 7px)' }} />
          <div className="absolute inset-[-34px_-40px]" style={{ background: '#fff35c', clipPath: BURST }} />
          <div className="marker relative px-3 text-5xl leading-none" style={{ color: '#fffdf6', WebkitTextStroke: `5px ${INK}`, paintOrder: 'stroke fill' }}>
            RARE!
          </div>
        </div>
      </div>
    );

  if (rarity === 'holo')
    return (
      <div className="absolute inset-0 overflow-hidden">
        <div className="comic-fade absolute inset-0">
          <Rays a="#ffd6f0" b="#d4f1ff" />
          <div className="comic-halftone-full absolute inset-0" />
        </div>
        <Stars colours={['#ff9fd8', '#9fe3ff', '#fff59a', '#b8a2ff', '#9fffd8']} count={16} />
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
          <Word text="KA-POW!" size={110} fill="#fff35c" tilt={-8} />
          {name && <Word text="HOLO!" size={56} fill="#9fe3ff" tilt={5} delay={160} />}
        </div>
      </div>
    );

  if (rarity === 'fullart')
    return (
      <div className="absolute inset-0 overflow-hidden">
        <div className="comic-panel-flash absolute inset-0 bg-white" />
        <div className="comic-fade absolute inset-0" style={{ animationDelay: '120ms' }}>
          <Rays a="#fff35c" b="#ffb86b" />
        </div>
        <Stars colours={['#fff35c', '#fffdf6', '#ff9fd8', '#9fe3ff']} count={18} />
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
          <Word text="WHOOAAA!" size={110} fill="#ff9fd8" tilt={-7} delay={120} />
          <Word text="FULL ART" size={52} fill="#fff35c" tilt={4} delay={260} />
        </div>
      </div>
    );

  // Red Pen secret: the teacher scrawls on the page
  return (
    <div className="absolute inset-0 overflow-hidden">
      <div className="comic-panel-flash absolute inset-0 bg-white" />
      <div className="comic-fade absolute inset-0 paper" style={{ animationDelay: '100ms' }} />
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 160" preserveAspectRatio="none">
        <path className="comic-scrawl" d="M10,40 C30,20 70,15 88,40 C100,60 80,90 50,92 C20,94 2,70 12,45" fill="none" stroke="#d7263d" strokeWidth="1.6" strokeLinecap="round" />
        <path className="comic-scrawl" d="M14,120 l8,10 l18,-26" fill="none" stroke="#d7263d" strokeWidth="2" strokeLinecap="round" style={{ animationDelay: '300ms' }} />
        <path className="comic-scrawl" d="M60,118 l8,10 l18,-26" fill="none" stroke="#d7263d" strokeWidth="2" strokeLinecap="round" style={{ animationDelay: '450ms' }} />
      </svg>
      <Stars colours={['#f5c518', '#fff3a0', '#d7263d']} count={18} />
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-4">
        <Word text="SEE ME!" size={110} fill="#d7263d" tilt={-9} stroke="#fffdf6" delay={150} />
        <Word text="★ A+ ★" size={60} fill="#f5c518" tilt={6} delay={500} />
      </div>
    </div>
  );
}
