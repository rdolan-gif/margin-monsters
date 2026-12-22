// The binder as a real book: a cover, then 9-pocket sleeves you flick through. Drag a page and it
// follows your finger, curling over at the spine; let go and it turns (or falls back). Coloured
// divider tabs jump to each region. Only the pages in view are drawn.
import { memo, useEffect, useMemo, useRef, useState, type PointerEvent as RPointerEvent, type ReactNode } from 'react';
import { CARDS, MONSTER, RARITY, SHINIES, cardNumber, shinyOf, type Card } from '../data/cards';
import { REGIONS, type Region } from '../data/elements';
import { markSeen, useSave, type Friend, type Save } from '../engine/save';
import { ago, avatarMonster, friendCards } from '../engine/friends';
import { MonsterImg } from '../doodle/render';
import { monsterUri } from '../doodle/render';
import { sfx } from '../engine/sfx';
import { CardView } from './Card';
import { BinderCover } from './Trophies';

type SectionKey = Region | 'special' | 'evo' | 'legend';
const SECTIONS: { key: SectionKey; title: string; short: string; icon: string; colour: string }[] = [
  { key: 'cornwall', title: REGIONS.cornwall.name, short: 'Cornwall', icon: REGIONS.cornwall.icon, colour: '#7fd4f2' },
  { key: 'manchester', title: REGIONS.manchester.name, short: 'Manc', icon: REGIONS.manchester.icon, colour: '#ffd84d' },
  { key: 'fylde', title: REGIONS.fylde.name, short: 'Fylde', icon: REGIONS.fylde.icon, colour: '#ff8fc7' },
  { key: 'special', title: 'Holos, Full Arts & Secrets', short: 'Specials', icon: '✨', colour: '#c2adff' },
  { key: 'evo', title: 'Evolutions', short: 'Evolved', icon: '🧬', colour: '#8ee07a' },
  { key: 'legend', title: 'The Torn Page', short: 'Legends', icon: '📜', colour: '#ffd84d' },
];

const isLegend = (c: Card) => c.num > 400;
const isEvo = (c: Card) => c.num > 200 && !isLegend(c);
const isSpecial = (c: Card) => !isEvo(c) && (c.variant === 'holo' || c.num > 120);

type Page = { kind: 'cover' } | { kind: 'cards'; section: (typeof SECTIONS)[number]; cards: Card[]; n: number; of: number; got: number; total: number };

function buildPages(save: Save): Page[] {
  const pages: Page[] = [{ kind: 'cover' }];
  for (const s of SECTIONS) {
    const list = CARDS.filter((c) => (s.key === 'legend' ? isLegend(c) : s.key === 'evo' ? isEvo(c) : s.key === 'special' ? isSpecial(c) : !isLegend(c) && !isEvo(c) && !isSpecial(c) && MONSTER[c.monster].region === s.key)).sort((a, b) => a.num - b.num);
    const got = list.filter((c) => save.cards[c.id]).length;
    const of = Math.ceil(list.length / 9);
    for (let i = 0; i < of; i++) pages.push({ kind: 'cards', section: s, cards: list.slice(i * 9, i * 9 + 9), n: i + 1, of, got, total: list.length });
  }
  return pages;
}

// the page you were on, kept while you visit other tabs
let lastPage = 0;

interface Turn {
  from: number;
  to: number;
  /** 1 = forwards (page turns over to the left), -1 = backwards */
  dir: 1 | -1;
  /** 0 = not started, 1 = fully turned */
  p: number;
  /** animating (vs following a finger) */
  anim: boolean;
}

const TURN_MS = 420;

/** Your own binder, or (with `friend`) a read-only look through a friend's album. */
export function Binder({ onInspect, friend }: { onInspect: (c: Card) => void; friend?: Friend }) {
  const mySave = useSave();
  // when browsing a friend, the book shows their cards; `mine` is still yours, for "You need!" tags
  const save = useMemo(() => (friend ? { ...mySave, cards: friendCards(friend) } : mySave), [mySave, friend]);
  const fresh = useMemo(() => new Set(friend ? [] : mySave.fresh), []); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => () => void (friend || markSeen()), []); // eslint-disable-line react-hooks/exhaustive-deps
  const pages = useMemo(() => buildPages(save), [save]);
  const [page, setPage] = useState(() => (friend ? 0 : Math.min(lastPage, pages.length - 1)));
  const [turn, setTurn] = useState<Turn | null>(null);
  const drag = useRef<{ x: number; t: number; moved: boolean } | null>(null);
  const timer = useRef(0);
  useEffect(() => {
    if (!friend) lastPage = page;
  }, [page, friend]);
  useEffect(() => () => clearTimeout(timer.current), []);

  // size the book to the screen
  const W = Math.min(window.innerWidth - 56, 400);
  const H = Math.max(420, Math.min(window.innerHeight - 214, 650));
  const cardW = Math.floor(Math.min((W - 62) / 3, ((H - 70) / 3 - 32) / 1.4, 118));

  const owned = CARDS.filter((c) => save.cards[c.id]).length;
  const pct = Math.round((owned / CARDS.length) * 100);

  /** Finish (or undo) a turn with an animation, then settle on the right page. */
  const settle = (t: Turn, complete: boolean) => {
    if (complete) sfx.pageTurn();
    setTurn({ ...t, p: complete ? 1 : 0, anim: true });
    clearTimeout(timer.current);
    timer.current = window.setTimeout(() => {
      if (complete) setPage(t.to);
      setTurn(null);
    }, TURN_MS);
  };

  const flipTo = (to: number) => {
    if (turn || to === page || to < 0 || to >= pages.length) return;
    sfx.unlock();
    const t: Turn = { from: page, to, dir: to > page ? 1 : -1, p: 0, anim: false };
    setTurn(t);
    // start the animation on the next frame so the leaf begins flat
    requestAnimationFrame(() => requestAnimationFrame(() => settle(t, true)));
  };

  // ── dragging a page
  const down = (e: RPointerEvent<HTMLDivElement>) => {
    if (turn?.anim) return;
    drag.current = { x: e.clientX, t: performance.now(), moved: false };
  };
  const move = (e: RPointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d) return;
    const dx = e.clientX - d.x;
    if (!d.moved && Math.abs(dx) < 10) return;
    if (!d.moved) {
      d.moved = true;
      e.currentTarget.setPointerCapture?.(e.pointerId);
    }
    const dir: 1 | -1 = dx < 0 ? 1 : -1;
    const to = page + dir;
    if (to < 0 || to >= pages.length) {
      setTurn(null);
      return;
    }
    const p = Math.min(1, Math.abs(dx) / (W * 0.95));
    setTurn({ from: page, to, dir, p, anim: false });
  };
  const up = (e: RPointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    drag.current = null;
    if (!d?.moved || !turn || turn.anim) return;
    const v = Math.abs(e.clientX - d.x) / Math.max(1, performance.now() - d.t);
    settle(turn, turn.p > 0.35 || v > 0.6);
    // swallow the click that follows a drag, so it doesn't open a card
    const stop = (ev: Event) => {
      ev.stopPropagation();
      ev.preventDefault();
    };
    window.addEventListener('click', stop, { capture: true, once: true });
    window.setTimeout(() => window.removeEventListener('click', stop, { capture: true }), 50);
  };

  // arrow keys on a computer
  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') flipTo(page + 1);
      if (e.key === 'ArrowLeft') flipTo(page - 1);
    };
    window.addEventListener('keydown', k);
    return () => window.removeEventListener('keydown', k);
  });

  const render = (i: number) => (
    <PageView page={pages[i]} W={W} H={H} cardW={cardW} save={save} mine={mySave.cards} friend={friend} friends={mySave.friends} fresh={fresh} onInspect={onInspect} pct={pct} onOpen={() => flipTo(1)} />
  );

  // what's on screen: the page underneath, and the leaf that's turning over the top of it
  const base = turn ? (turn.dir === 1 ? turn.to : turn.from) : page;
  const leafIdx = turn ? (turn.dir === 1 ? turn.from : turn.to) : null;
  const angle = turn ? (turn.dir === 1 ? -180 * turn.p : -180 * (1 - turn.p)) : 0;
  const shade = turn ? Math.sin((Math.abs(angle) / 180) * Math.PI) : 0;
  const cur = pages[turn ? (turn.p > 0.5 ? turn.to : turn.from) : page];
  const curSection = cur.kind === 'cards' ? cur.section.key : null;

  return (
    <div className="binder no-select mx-auto flex max-w-[460px] flex-col items-center pt-3">
      {/* nudged left so the divider tabs on the right have room */}
      <div className="relative" style={{ width: W, height: H, marginRight: 26 }}>
        {/* divider tabs down the right-hand edge */}
        <div className="absolute -right-[30px] top-6 z-0 flex flex-col gap-1.5">
          {SECTIONS.map((s) => {
            const first = pages.findIndex((p) => p.kind === 'cards' && p.section.key === s.key);
            const on = curSection === s.key;
            return (
              <button
                key={s.key}
                className="marker rounded-r-xl border-[3px] border-l-0 border-ink py-2 pl-2 pr-1 text-[13px] leading-none transition-transform"
                style={{ background: s.colour, writingMode: 'vertical-rl', transform: on ? 'translateX(4px)' : 'none', boxShadow: on ? '2px 2px 0 #1d1a2b' : 'none' }}
                onClick={() => {
                  sfx.click();
                  flipTo(first);
                }}
                aria-label={`Jump to ${s.title}`}
              >
                {s.icon} {s.short}
              </button>
            );
          })}
        </div>

        {/* the book */}
        <div className="absolute inset-0 touch-pan-y" style={{ perspective: 1700 }} onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}>
          <div className="absolute inset-0">{render(base)}</div>
          {/* the shadow the turning page casts */}
          {turn && <div className="pointer-events-none absolute inset-0 rounded-[10px_20px_20px_10px]" style={{ background: `linear-gradient(90deg, rgba(29,26,43,${0.28 * shade}), rgba(29,26,43,${0.06 * shade}))` }} />}
          {leafIdx !== null && (
            <div
              className="absolute inset-0"
              style={{
                transformStyle: 'preserve-3d',
                transformOrigin: 'left center',
                transform: `rotateY(${angle}deg)`,
                transition: turn?.anim ? `transform ${TURN_MS}ms cubic-bezier(.3,.7,.3,1)` : 'none',
              }}
            >
              <div className="absolute inset-0" style={{ backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden' }}>
                {render(leafIdx)}
                <div className="pointer-events-none absolute inset-0 rounded-[10px_20px_20px_10px]" style={{ background: `linear-gradient(270deg, rgba(29,26,43,${0.35 * shade}), transparent 60%)` }} />
              </div>
              {/* the back of the sleeve, seen as it turns */}
              <div
                className="absolute inset-0 rounded-[20px_10px_10px_20px] border-[3px] border-ink"
                style={{ transform: 'rotateY(180deg)', backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden', background: 'linear-gradient(90deg, #e9e2d0, #f6f1e4 70%, #e3dbc7)' }}
              />
            </div>
          )}
        </div>
      </div>

      {/* page controls */}
      <div className="mt-3 flex w-full max-w-[400px] items-center justify-between gap-2 px-3">
        <button className="btn !px-4 !py-2 text-xl" onClick={() => flipTo(page - 1)} disabled={page === 0} aria-label="Previous page">
          ◀
        </button>
        <div className="text-center text-[15px] leading-tight">
          {cur.kind === 'cover' ? (
            <span className="marker text-lg">Swipe to open ▶</span>
          ) : (
            <>
              <div className="marker text-lg leading-tight">
                {cur.section.icon} {cur.section.short} · page {cur.n} of {cur.of}
              </div>
              <div className="opacity-70">
                {cur.got}/{cur.total} found here
              </div>
            </>
          )}
        </div>
        <button className="btn !px-4 !py-2 text-xl" onClick={() => flipTo(page + 1)} disabled={page === pages.length - 1} aria-label="Next page">
          ▶
        </button>
      </div>
    </div>
  );
}

interface PageViewProps {
  page: Page;
  W: number;
  H: number;
  cardW: number;
  save: Save;
  /** My own cards (differs from save.cards when browsing a friend). */
  mine: Record<string, number>;
  friend?: Friend;
  friends: Friend[];
  fresh: Set<string>;
  onInspect: (c: Card) => void;
  pct: number;
  onOpen: () => void;
}

/** One page of the book. Memoised, so dragging only moves pages instead of redrawing them. */
const PageView = memo(function PageView({ page, W, H, cardW, save, mine, friend, friends, fresh, onInspect, pct, onOpen }: PageViewProps) {
  if (page.kind === 'cover') return friend ? <FriendCover W={W} H={H} friend={friend} save={save} onOpen={onOpen} /> : <CoverPage W={W} H={H} save={save} pct={pct} onOpen={onOpen} />;
  const { section } = page;
  return (
    <div
      className="relative flex h-full flex-col overflow-hidden rounded-[10px_20px_20px_10px] border-[3px] border-ink"
      style={{ width: W, background: 'linear-gradient(90deg, #e6dfcc 0, #f7f2e5 26px, #f4efe2)', boxShadow: '0 6px 0 rgba(29,26,43,.25)' }}
    >
      {/* the binder rings */}
      {[14, 50, 86].map((t) => (
        <div key={t} className="absolute left-2 h-[18px] w-[18px] rounded-full border-[3px] border-ink bg-[#fbf1d6]" style={{ top: `${t}%`, boxShadow: 'inset 0 2px 0 rgba(0,0,0,.2)' }} />
      ))}
      <div className="ml-8 mr-3 mt-2 flex items-center justify-between rounded-xl border-[2.5px] border-ink px-2.5 py-1" style={{ background: section.colour }}>
        <span className="marker truncate text-lg leading-tight">
          {section.icon} {section.title}
        </span>
        <span className="ml-2 flex-none text-sm font-black">
          {page.n}/{page.of}
        </span>
      </div>
      <div className="ml-8 mr-3 mt-2 grid flex-1 grid-cols-3 content-start justify-items-center gap-x-2 gap-y-1.5">
        {page.cards.map((c) => (
          <Pocket
            key={c.id}
            c={c}
            w={cardW}
            n={save.cards[c.id] ?? 0}
            save={save}
            fresh={fresh}
            onInspect={onInspect}
            need={!!friend && (save.cards[c.id] ?? 0) > 1 && !mine[c.id]}
            helpers={friend ? [] : friends.filter((f) => f.spares.includes(c.id)).map((f) => f.name)}
          />
        ))}
      </div>
    </div>
  );
});

function Pocket({ c, w, n, save, fresh, onInspect, need, helpers = [] }: { c: Card; w: number; n: number; save: Save; fresh: Set<string>; onInspect: (c: Card) => void; need?: boolean; helpers?: string[] }) {
  const h = (w * 35) / 25;
  const sh = shinyOf(c);
  const sn = sh ? save.cards[sh.id] ?? 0 : 0;
  return (
    <div className="flex flex-col items-center gap-1">
      {n ? (
        <button className="relative transition-transform active:scale-95" style={{ width: w, height: h }} onClick={() => onInspect(c)}>
          <CardView card={c} width={w} />
          {n > 1 && <span className="absolute -right-1 -top-2 z-10 rounded-full border-[2.5px] border-ink bg-[#ffd84d] px-1.5 text-xs font-black leading-5">×{n}</span>}
          {fresh.has(c.id) && <span className="tag-new" style={{ fontSize: 10 }}>NEW!</span>}
          {/* browsing a friend: they've a spare of something you haven't got */}
          {need && (
            <span className="marker absolute inset-x-0 -bottom-1 z-10 mx-auto w-fit rounded-full border-[2.5px] border-ink bg-[#8ee07a] px-2 pt-0.5 text-[11px] leading-4">
              You need!
            </span>
          )}
        </button>
      ) : (
        <div className="relative grid place-items-center rounded-xl border-[2.5px] border-dashed border-[#a89f86] bg-white/40" style={{ width: w, height: h }}>
          <img src={monsterUri(c.monster)} alt="" className="absolute w-[85%] opacity-[0.09]" style={{ filter: 'brightness(0)' }} draggable={false} />
          <div className="relative text-center text-[#8a8170]">
            <div className="marker text-base">{cardNumber(c).split('/')[0]}</div>
            <div className="text-[10px] leading-tight">{RARITY[c.rarity].name}</div>
          </div>
          {/* a friend has a spare of this one */}
          {helpers.length > 0 && (
            <span className="absolute inset-x-1 bottom-1 rounded-lg border-2 border-ink bg-[#8ee07a] px-0.5 py-px text-center text-[10px] font-black leading-[11px]">
              <span className="block truncate">{helpers[0]}{helpers.length > 1 ? ` +${helpers.length - 1}` : ''}</span>
              has a spare
            </span>
          )}
        </div>
      )}
      {sh &&
        (sn ? (
          <button
            className="marker relative rounded-md border-2 border-ink text-center text-[11px] leading-[18px]"
            style={{ width: w, background: 'linear-gradient(90deg, #ff9fd8, #fff35c, #9fe3ff)' }}
            onClick={() => onInspect(sh)}
          >
            ✨ Shiny{sn > 1 ? ` ×${sn}` : ''}
            {fresh.has(sh.id) && <span className="tag-new" style={{ fontSize: 9, top: -12 }}>NEW!</span>}
          </button>
        ) : (
          <div className="rounded-md border-2 border-dashed border-[#cfc6b0] text-center text-[11px] leading-[16px] text-[#b0a78f]" style={{ width: w }}>
            ✨ ?
          </div>
        ))}
    </div>
  );
}

function CoverPage({ W, H, save, pct, onOpen }: { W: number; H: number; save: Save; pct: number; onOpen: () => void }): ReactNode {
  const holos = CARDS.filter((c) => RARITY[c.rarity].rank >= 3 && save.cards[c.id]).length;
  const shinies = SHINIES.filter((c) => save.cards[c.id]).length;
  const dupes = Object.values(save.cards).reduce((a, n) => a + Math.max(0, n - 1), 0);
  const owned = CARDS.filter((c) => save.cards[c.id]).length;
  return (
    <div className="flex h-full flex-col overflow-y-auto" style={{ width: W }}>
      <BinderCover pct={pct} height={Math.max(220, H - 190)} />
      <div className="mx-2 mt-3 grid grid-cols-2 gap-2 text-center">
        {[
          ['📒', `${owned}/${CARDS.length}`, 'cards'],
          ['✦', String(holos), 'holos & up'],
          ['✨', `${shinies}/${SHINIES.length}`, 'shinies'],
          ['🔁', String(dupes), 'spares'],
        ].map(([i, v, l]) => (
          <div key={l} className="rounded-xl border-[2.5px] border-ink bg-[#fff8e6] px-2 py-1">
            <span className="marker text-lg">
              {i} {v}
            </span>{' '}
            <span className="text-sm opacity-75">{l}</span>
          </div>
        ))}
      </div>
      <button className="btn btn-yellow mx-auto mt-3" onClick={onOpen}>
        Open the binder ▶
      </button>
    </div>
  );
}

function FriendCover({ W, H, friend, save, onOpen }: { W: number; H: number; friend: Friend; save: Save; onOpen: () => void }) {
  const owned = CARDS.filter((c) => save.cards[c.id]).length;
  const shinies = SHINIES.filter((c) => save.cards[c.id]).length;
  return (
    <div className="flex h-full flex-col items-center overflow-y-auto" style={{ width: W }}>
      <div
        className="relative flex w-full flex-col items-center rounded-[10px_22px_22px_10px] border-[3px] border-ink p-4"
        style={{ height: Math.max(240, H - 170), background: 'linear-gradient(135deg, rgba(255,255,255,.2), rgba(0,0,0,.1)), #ef6f9b', outline: '2.5px dashed rgba(255,255,255,.5)', outlineOffset: -12 }}
      >
        <MonsterImg id={avatarMonster(friend.avatar)} className="float w-[58%]" />
        <div className="marker -mt-2 rounded-xl border-[3px] border-ink bg-[#fff8e6] px-4 pt-1 text-center text-2xl">{friend.name}'s Binder</div>
        <div className="mt-2 text-sm font-black text-white" style={{ textShadow: '0 1px 0 #1d1a2b' }}>
          Synced {ago(friend.at)} · scan their card again to update
        </div>
      </div>
      <div className="mt-3 flex gap-2">
        <div className="rounded-xl border-[2.5px] border-ink bg-[#fff8e6] px-3 py-1 marker text-lg">📒 {owned}/{CARDS.length}</div>
        <div className="rounded-xl border-[2.5px] border-ink bg-[#fff8e6] px-3 py-1 marker text-lg">✨ {shinies}</div>
        <div className="rounded-xl border-[2.5px] border-ink bg-[#fff8e6] px-3 py-1 marker text-lg">🔁 {friend.spares.length}</div>
      </div>
      <button className="btn btn-yellow mt-3" onClick={onOpen}>
        Look inside ▶
      </button>
    </div>
  );
}
