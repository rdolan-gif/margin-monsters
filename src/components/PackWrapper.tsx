import { MonsterImg } from '../doodle/render';
import { GAME_NAME } from '../data/cards';

/** The foil booster wrapper: the Jackdaw on the front, a perforated strip to tear across the top. */
export function PackWrapper({ tear = 0, ripped = false, small = false }: { tear?: number; ripped?: boolean; small?: boolean }) {
  return (
    <>
      <div className="pack-body">
        {/* doodle stars on the foil */}
        <div
          className="absolute inset-0 opacity-40"
          style={{
            background:
              'radial-gradient(circle, #fff 1.5px, transparent 2.5px) 0 0 / 22px 22px, radial-gradient(circle, #fff35c 1.5px, transparent 2.5px) 11px 11px / 22px 22px',
          }}
        />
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
          <div className="absolute inset-[8%] rounded-full bg-[#e3d6ff]" style={{ border: '3px solid #1d1a2b' }} />
          <MonsterImg id="jackdaw" className="relative w-full" />
        </div>
        <div className="absolute bottom-[6%] left-1/2 -translate-x-1/2 -rotate-2 whitespace-nowrap rounded-md border-[3px] border-ink bg-[#fffdf6] px-3 pt-1 text-center text-lg leading-tight">
          Booster · 5 cards
        </div>
      </div>
      <div className={`pack-top ${ripped ? 'ripped' : ''}`}>
        <div
          className="pack-body"
          style={{ clipPath: 'polygon(0 18%, 4% 0, 8% 18%, 12% 0, 16% 18%, 20% 0, 24% 18%, 28% 0, 32% 18%, 36% 0, 40% 18%, 44% 0, 48% 18%, 52% 0, 56% 18%, 60% 0, 64% 18%, 68% 0, 72% 18%, 76% 0, 80% 18%, 84% 0, 88% 18%, 92% 0, 96% 18%, 100% 0, 100% 100%, 0 100%)', filter: 'brightness(0.92)' }}
        />
        <div className="absolute inset-x-0 top-[40%] text-center text-sm font-bold tracking-widest text-white/90">✂ TEAR HERE ✂</div>
      </div>
      {!ripped && <div className="pack-perf" />}
      {!ripped && tear > 0 && <div className="absolute left-[2%] top-[16%] z-[5] h-[5px] -translate-y-[1px] rounded bg-[#fff35c]" style={{ width: `${tear * 96}%`, boxShadow: '0 0 8px #fff35c' }} />}
    </>
  );
}
