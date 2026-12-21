import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { CARDS, MONSTER, RARITY, SHINIES, cardNumber, shinyOf, type Card } from '../data/cards';
import { REGIONS, type Region } from '../data/elements';
import { markSeen, useSave } from '../engine/save';
import { monsterUri } from '../doodle/render';
import { CardView } from './Card';
import { BinderCover } from './Trophies';

const SECTIONS: { key: Region | 'special'; title: string; icon: string; colour: string }[] = [
  { key: 'cornwall', title: REGIONS.cornwall.name, icon: REGIONS.cornwall.icon, colour: '#bfe4ff' },
  { key: 'manchester', title: REGIONS.manchester.name, icon: REGIONS.manchester.icon, colour: '#fff3a6' },
  { key: 'fylde', title: REGIONS.fylde.name, icon: REGIONS.fylde.icon, colour: '#ffd0e6' },
  { key: 'special', title: 'Holos, Full Arts & Secrets', icon: '✨', colour: '#e3d6ff' },
];

const isSpecial = (c: Card) => c.variant === 'holo' || c.num > 120;

export function Binder({ onInspect }: { onInspect: (c: Card) => void }) {
  const save = useSave();
  const fresh = useMemo(() => new Set(save.fresh), []); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => () => markSeen(), []);

  const owned = CARDS.filter((c) => save.cards[c.id]).length;
  const pct = Math.round((owned / CARDS.length) * 100);
  const holos = CARDS.filter((c) => RARITY[c.rarity].rank >= 3 && save.cards[c.id]).length;
  const shinies = SHINIES.filter((c) => save.cards[c.id]).length;
  const dupes = Object.values(save.cards).reduce((a, n) => a + Math.max(0, n - 1), 0);
  const w = Math.min(118, Math.floor((window.innerWidth - 64) / 3));

  return (
    <div className="binder mx-auto max-w-[440px] px-3 pb-32 pt-3">
      <BinderCover pct={pct} />
      <div className="relative ml-4 mt-3">
        <div className="text-lg leading-snug">
          {owned}/{CARDS.length} cards · {holos} holos & up · ✨ {shinies}/{SHINIES.length} shinies · {dupes} spares
        </div>
      </div>

      {SECTIONS.map((s, si) => {
        const list = CARDS.filter((c) => (s.key === 'special' ? isSpecial(c) : !isSpecial(c) && MONSTER[c.monster].region === s.key)).sort((a, b) => a.num - b.num);
        const got = list.filter((c) => save.cards[c.id]).length;
        const pages: Card[][] = [];
        for (let i = 0; i < list.length; i += 9) pages.push(list.slice(i, i + 9));
        return (
          <section key={s.key} className="mt-7">
            <div className="relative mb-3 ml-4 inline-block -rotate-1 border-[3px] border-ink px-3 pb-0.5 pt-1.5" style={{ background: s.colour, boxShadow: '3px 3px 0 #1d1a2b', borderRadius: '6px 12px 8px 10px' }}>
              <span className="marker text-xl">
                {s.icon} {s.title}
              </span>
              <span className="ml-2 text-lg">
                {got}/{list.length}
              </span>
            </div>
            {pages.map((page, pi) => (
              <div key={pi} className="relative mb-4 rounded-2xl border-[3px] border-ink bg-[#f4efe2] p-3 pl-7" style={{ boxShadow: '4px 5px 0 rgba(29,26,43,.25)', contentVisibility: 'auto', containIntrinsicSize: `auto ${Math.round(w * 4.6 + 80)}px` }}>
                {/* ring holes */}
                {[18, 50, 82].map((t) => (
                  <div key={t} className="absolute left-1.5 h-4 w-4 rounded-full border-[3px] border-ink bg-[#fdf8e8]" style={{ top: `${t}%` }} />
                ))}
                <LazyPage minHeight={Math.ceil(page.length / 3) * ((w * 35) / 25 + 34)} eager={si === 0 && pi === 0}>
                <div className="grid grid-cols-3 justify-items-center gap-2">
                  {page.map((c) => {
                    const n = save.cards[c.id] ?? 0;
                    const h = (w * 35) / 25;
                    const sh = shinyOf(c);
                    const sn = sh ? save.cards[sh.id] ?? 0 : 0;
                    const pocket = n ? (
                      <button key={c.id} className="relative transition-transform active:scale-95" style={{ width: w, height: h }} onClick={() => onInspect(c)}>
                        <CardView card={c} width={w} />
                        {n > 1 && <span className="absolute -right-1 -top-2 z-10 rounded-full border-[2.5px] border-ink bg-[#fff35c] px-1.5 text-sm leading-5">×{n}</span>}
                        {fresh.has(c.id) && <span className="tag-new" style={{ fontSize: 11 }}>NEW!</span>}
                      </button>
                    ) : (
                      <div key={c.id} className="relative grid place-items-center rounded-xl border-[2.5px] border-dashed border-[#9b94b0] bg-white/40" style={{ width: w, height: h }}>
                        <img src={monsterUri(c.monster)} alt="" className="absolute w-[85%] opacity-[0.09]" style={{ filter: 'brightness(0)' }} />
                        <div className="relative text-center text-[#7d7694]">
                          <div className="marker text-lg">{cardNumber(c).split('/')[0]}</div>
                          <div className="text-xs">{RARITY[c.rarity].name}</div>
                        </div>
                      </div>
                    );
                    return (
                      <div key={c.id} className="flex flex-col items-center gap-1.5">
                        {pocket}
                        {/* the shiny slot, tucked under the main pocket */}
                        {sh &&
                          (sn ? (
                            <button
                              className="marker relative w-full rounded-md border-[2.5px] border-ink pt-0.5 text-center text-xs leading-5"
                              style={{ width: w, background: 'linear-gradient(90deg, #ff9fd8, #fff35c, #9fe3ff)' }}
                              onClick={() => onInspect(sh)}
                            >
                              ✨ Shiny{sn > 1 ? ` ×${sn}` : ''}
                              {fresh.has(sh.id) && <span className="tag-new" style={{ fontSize: 10, top: -12 }}>NEW!</span>}
                            </button>
                          ) : (
                            <div className="rounded-md border-2 border-dashed border-[#c9c3d8] text-center text-xs leading-5 text-[#a9a2bd]" style={{ width: w }}>
                              ✨ ?
                            </div>
                          ))}
                      </div>
                    );
                  })}
                </div>
                </LazyPage>
              </div>
            ))}
          </section>
        );
      })}
    </div>
  );
}

/** Renders a binder page only once it scrolls near the screen, so a full binder opens instantly. */
function LazyPage({ children, minHeight, eager }: { children: ReactNode; minHeight: number; eager?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const [show, setShow] = useState(!!eager);
  useEffect(() => {
    if (show || !ref.current) return;
    const io = new IntersectionObserver((es) => es.some((e) => e.isIntersecting) && setShow(true), { rootMargin: '700px 0px' });
    io.observe(ref.current);
    return () => io.disconnect();
  }, [show]);
  return show ? <>{children}</> : <div ref={ref} style={{ minHeight }} />;
}
