import type { ReactNode } from 'react';
import { MonsterImg } from '../doodle/render';
import { GAME_NAME } from '../data/cards';
import type { PackKind } from '../engine/packs';

interface Look {
  bg: string;
  disc: string;
  label: string;
  /** Doodled pattern on the foil. */
  pattern: string;
  mascot: ReactNode;
  badge?: ReactNode;
}

const DOTS = 'radial-gradient(circle, #fff 1.5px, transparent 2.5px) 0 0 / 22px 22px, radial-gradient(circle, #fff35c 1.5px, transparent 2.5px) 11px 11px / 22px 22px';

const LOOKS: Record<PackKind, Look> = {
  standard: {
    bg: 'linear-gradient(160deg, #b39cf2, #7f6ad8 45%, #5d4bb8)',
    disc: '#e3d6ff',
    label: 'Booster · 5 cards',
    pattern: DOTS,
    mascot: (
      <>
        <MonsterImg id="bee" className="absolute -left-[14%] top-[18%] w-[52%] -rotate-12" />
        <MonsterImg id="starling" className="absolute -right-[14%] top-[18%] w-[52%] rotate-12" />
        <MonsterImg id="jackdaw" className="relative w-full" />
      </>
    ),
  },
  cornwall: {
    bg: 'linear-gradient(170deg, #8fd3ff, #3f8fd0 50%, #2a5f9e)',
    disc: '#cdeeff',
    label: 'Cornwall · 5 cards',
    pattern: 'repeating-radial-gradient(circle at 50% 120%, transparent 0 14px, rgba(255,255,255,.22) 14px 17px)',
    mascot: <MonsterImg id="jackdaw" className="relative w-full" />,
    // St Piran's flag: a white cross on black
    badge: (
      <div className="relative h-[26px] w-[38px] rotate-6 border-[2.5px] border-ink bg-[#1d1a2b]">
        <div className="absolute inset-x-0 top-1/2 h-[5px] -translate-y-1/2 bg-white" />
        <div className="absolute inset-y-0 left-1/2 w-[5px] -translate-x-1/2 bg-white" />
      </div>
    ),
  },
  manchester: {
    bg: 'linear-gradient(170deg, #ffe066, #f5b82e 55%, #d98a2a)',
    disc: '#fff6c9',
    label: 'Manchester · 5 cards',
    pattern: 'repeating-linear-gradient(-30deg, transparent 0 18px, rgba(29,26,43,.18) 18px 26px)',
    mascot: <MonsterImg id="bee" className="relative w-full" />,
    badge: <div className="marker rotate-6 rounded border-[2.5px] border-ink bg-[#d94a3a] px-1.5 pt-0.5 text-sm text-white">🐝 MCR</div>,
  },
  fylde: {
    bg: 'linear-gradient(170deg, #ffb3d6, #ef6f9b 55%, #b94a8a)',
    disc: '#ffe1ef',
    label: 'Fleetwood & Blackpool',
    pattern: 'radial-gradient(circle, #fff35c 2.2px, transparent 3px) 0 0 / 26px 18px, radial-gradient(circle, #8dffda 2.2px, transparent 3px) 13px 9px / 26px 18px',
    mascot: <MonsterImg id="starling" className="relative w-full" />,
    badge: <div className="marker rotate-6 rounded border-[2.5px] border-ink bg-[#fffaf0] px-1.5 pt-0.5 text-sm text-[#d7263d]">🎢 FYLDE</div>,
  },
};

/** The foil booster wrapper, with a perforated strip to tear across the top. One design per pack type. */
export function PackWrapper({ tear = 0, ripped = false, small = false, kind = 'standard' }: { tear?: number; ripped?: boolean; small?: boolean; kind?: PackKind }) {
  const look = LOOKS[kind];
  return (
    <>
      <div className="pack-body" style={{ ['--pack-bg' as string]: look.bg }}>
        <div className="absolute inset-0 opacity-40" style={{ background: look.pattern }} />
        <div className="absolute inset-x-0 top-[19%] flex flex-col items-center">
          <div
            className="marker text-center leading-[0.9] text-[#fff35c]"
            style={{ fontSize: small ? 22 : 'min(9.5vw, 36px)', WebkitTextStroke: '5px #1d1a2b', paintOrder: 'stroke fill', transform: 'rotate(-4deg)', textShadow: '3px 3px 0 #1d1a2b' }}
          >
            {GAME_NAME.split(' ').map((w) => (
              <div key={w}>{w}</div>
            ))}
          </div>
        </div>
        <div className="absolute left-1/2 top-[40%] w-[86%] -translate-x-1/2">
          <div className="absolute inset-[8%] rounded-full" style={{ border: '3px solid #1d1a2b', background: look.disc }} />
          {look.mascot}
        </div>
        {look.badge && <div className="absolute right-[7%] top-[38%] z-[2]" style={{ transform: small ? 'scale(.75)' : undefined }}>{look.badge}</div>}
        <div
          className="absolute bottom-[6%] left-1/2 -translate-x-1/2 -rotate-2 whitespace-nowrap rounded-md border-[3px] border-ink bg-[#fffdf6] px-3 pt-1 text-center leading-tight"
          style={{ fontSize: small ? 13 : 18 }}
        >
          {look.label}
        </div>
      </div>
      <div className={`pack-top ${ripped ? 'ripped' : ''}`}>
        <div
          className="pack-body"
          style={{
            ['--pack-bg' as string]: look.bg,
            clipPath: 'polygon(0 18%, 4% 0, 8% 18%, 12% 0, 16% 18%, 20% 0, 24% 18%, 28% 0, 32% 18%, 36% 0, 40% 18%, 44% 0, 48% 18%, 52% 0, 56% 18%, 60% 0, 64% 18%, 68% 0, 72% 18%, 76% 0, 80% 18%, 84% 0, 88% 18%, 92% 0, 96% 18%, 100% 0, 100% 100%, 0 100%)',
            filter: 'brightness(0.92)',
          }}
        />
        <div className="absolute inset-x-0 top-[40%] text-center text-sm font-bold tracking-widest text-white/90">✂ TEAR HERE ✂</div>
      </div>
      {!ripped && <div className="pack-perf" />}
      {!ripped && tear > 0 && <div className="absolute left-[2%] top-[16%] z-[5] h-[5px] -translate-y-[1px] rounded bg-[#fff35c]" style={{ width: `${tear * 96}%`, boxShadow: '0 0 8px #fff35c' }} />}
    </>
  );
}
