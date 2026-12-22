// Pack opening, adapted from PackDraft's PackOpener: swipe along the perforation to tear the wrapper,
// the cards are dealt face down, and you tap each one to flip it. Rares and up get a build-up first:
// the card shakes and glows, then a comic burst, a stinger and confetti.
import { useEffect, useMemo, useRef, useState, type PointerEvent as RPointerEvent } from 'react';
import { createPortal } from 'react-dom';
import { RARITY, type Card, type Rarity } from '../data/cards';
import { bestOf, type PackKind } from '../engine/packs';
import { sfx } from '../engine/sfx';
import { burstAt, goldConfetti, rainbowConfetti, redConfetti, shakeScreen } from '../engine/fx';
import { CardBack, CardView } from './Card';
import { DiscoveryTell } from './Discovery';
import { PackWrapper } from './PackWrapper';

type Stage = 'sealed' | 'rip' | 'cards';

const GLOW: Record<Rarity, string> = {
  common: '#fff',
  uncommon: '#9fe3ff',
  rare: '#fff35c',
  holo: 'conic-gradient(#ff9fd8, #9fe3ff, #fff59a, #b8a2ff, #9fffd8, #ff9fd8)',
  fullart: 'conic-gradient(#fff35c, #ff9fd8, #fff35c, #ffb86b, #fff35c)',
  secret: '#d7263d',
  legendary: '#f5c518',
};

interface Props {
  cards: Card[];
  isNew: boolean[];
  onInspect: (c: Card) => void;
  /** Called the moment the wrapper is torn (the cards are added to the binder). */
  onRip: () => void;
  packsLeft: number;
  kind?: PackKind;
  onNext: () => void;
  onDone: () => void;
}

export function PackOpener({ cards, isNew, onInspect, onRip, packsLeft, onNext, onDone, kind = 'standard' }: Props) {
  const [stage, setStage] = useState<Stage>('sealed');
  const [flipped, setFlipped] = useState<boolean[]>(() => cards.map(() => false));
  const [charging, setCharging] = useState<number | null>(null);
  const [tell, setTell] = useState<{ key: number; rarity: Rarity | 'rip' | 'shiny' | 'bluepen' } | null>(null);
  const [tear, setTear] = useState(0);
  const timers = useRef<number[]>([]);
  const drag = useRef<{ x: number; w: number } | null>(null);
  const lastTick = useRef(0);
  const best = useMemo(() => bestOf(cards), [cards]);
  const bigPull = RARITY[best.rarity].rank >= 3 || cards.some((c) => c.shiny);
  const busy = charging !== null;

  useEffect(() => () => timers.current.forEach(clearTimeout), []);
  const later = (ms: number, fn: () => void) => timers.current.push(window.setTimeout(fn, ms));

  const w = Math.min(122, Math.floor((Math.min(window.innerWidth, 440) - 64) / 3));

  // ── tearing
  const rip = () => {
    if (stage !== 'sealed') return;
    onRip();
    sfx.rip();
    shakeScreen('micro');
    setTear(1);
    setStage('rip');
    setTell({ key: Date.now(), rarity: 'rip' });
    later(800, () => {
      setTell(null);
      setStage('cards');
      sfx.slide();
    });
  };
  const down = (e: RPointerEvent<HTMLDivElement>) => {
    if (stage !== 'sealed') return;
    sfx.unlock();
    e.currentTarget.setPointerCapture?.(e.pointerId);
    drag.current = { x: e.clientX, w: e.currentTarget.getBoundingClientRect().width };
    sfx.tearTick();
  };
  const move = (e: RPointerEvent<HTMLDivElement>) => {
    if (!drag.current || stage !== 'sealed') return;
    const p = Math.min(1, Math.abs(e.clientX - drag.current.x) / (drag.current.w * 0.65));
    if (p <= tear) return;
    setTear(p);
    const now = performance.now();
    if (now - lastTick.current > 45) {
      sfx.tearTick();
      lastTick.current = now;
      navigator.vibrate?.(5);
    }
    if (p >= 1) {
      drag.current = null;
      rip();
    }
  };
  const up = () => {
    drag.current = null;
  };

  // ── flipping
  const celebrate = (i: number, r: Rarity) => {
    const el = document.querySelector(`[data-slot="${i}"]`);
    const b = el?.getBoundingClientRect();
    const cx = b ? b.left + b.width / 2 : window.innerWidth / 2;
    const cy = b ? b.top + b.height / 2 : window.innerHeight / 2;
    if (r === 'uncommon') burstAt(cx, cy, ['#9fe3ff', '#fffdf6', '#b39cf2'], 18);
    if (r === 'rare') {
      burstAt(cx, cy, ['#fff35c', '#fffdf6', '#ff9fd8', '#b39cf2'], 60);
      shakeScreen('micro');
    }
    if (r === 'holo') {
      rainbowConfetti();
      shakeScreen('heavy');
    }
    if (r === 'fullart') {
      goldConfetti(1.2);
      rainbowConfetti(1200);
      shakeScreen('heavy');
    }
    if (r === 'secret') {
      if (cards[i].num <= 200) redConfetti();
      goldConfetti(0.8);
      shakeScreen('heavy');
    }
  };

  const doFlip = (i: number) => {
    setFlipped((f) => f.map((v, k) => (k === i ? true : v)));
    const r = cards[i].rarity;
    if (cards[i].shiny) {
      // a shiny is a big moment whatever its rarity
      sfx.stinger('holo');
      setTell({ key: Date.now(), rarity: 'shiny' });
      later(1700, () => setTell(null));
      later(80, () => {
        celebrate(i, r);
        rainbowConfetti(1000);
        shakeScreen('heavy');
      });
      return;
    }
    if (RARITY[r].rank >= 2) {
      sfx.stinger(r === 'rare' ? 'rare' : (r as 'holo'));
      setTell({ key: Date.now(), rarity: r === 'secret' && cards[i].num > 200 ? 'bluepen' : r });
      later(r === 'rare' ? 1000 : 1700, () => setTell(null));
    } else {
      sfx.flip();
      if (isNew[i]) sfx.stinger('common');
    }
    later(80, () => celebrate(i, r));
  };

  const flip = (i: number) => {
    if (flipped[i] || busy) return;
    const r = cards[i].rarity;
    const rank = cards[i].shiny ? Math.max(3, RARITY[r].rank) : RARITY[r].rank;
    if (rank < 2) return doFlip(i);
    // build-up: shake and glow, then the reveal
    setCharging(i);
    const ms = rank >= 3 ? 1500 : 750;
    sfx.rumble();
    if (rank >= 3) {
      sfx.heartbeat();
      later(700, () => sfx.heartbeat());
    }
    later(ms, () => {
      setCharging(null);
      doFlip(i);
    });
  };

  const flipAll = () => {
    if (busy) return;
    const rankAt = (i: number) => (cards[i].shiny ? Math.max(3, RARITY[cards[i].rarity].rank) : RARITY[cards[i].rarity].rank);
    const order = cards.map((_, i) => i).filter((i) => !flipped[i]).sort((a, b) => rankAt(a) - rankAt(b));
    let t = 0;
    order.forEach((i) => {
      const rank = rankAt(i);
      if (rank >= 2) {
        later(t + 200, () => flip(i));
        t += 2000;
      } else {
        later(t, () => doFlip(i));
        t += 230;
      }
    });
  };

  const allFlipped = flipped.every(Boolean);

  return (
    <div className="relative flex w-full flex-col items-center" data-shake-zone>
      {tell &&
        createPortal(
          <div key={tell.key} className="pointer-events-none fixed inset-0 z-[90]">
            <DiscoveryTell rarity={tell.rarity} />
          </div>,
          document.body,
        )}

      {stage !== 'cards' && (
        <div className="flex flex-col items-center pt-2">
          <div className="marker mb-3 h-7 text-center text-xl">
            {stage === 'sealed' ? (bigPull ? <span className="hilite">Something's wobbling…</span> : <span>Swipe along the dotted line ✂</span>) : null}
          </div>
          <div className={`pack ${bigPull && stage === 'sealed' ? 'rumbling' : ''}`}>
            <PackWrapper tear={tear} ripped={stage !== 'sealed'} kind={kind} />
            {stage === 'sealed' && (
              <div className="absolute inset-x-0 top-0 z-10 h-[26%] touch-none" onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}>
                {tear === 0 && (
                  <div className="pack-hint pointer-events-none absolute left-[10%] top-[48%] text-4xl" style={{ filter: 'drop-shadow(2px 2px 0 #1d1a2b)' }}>
                    👆
                  </div>
                )}
              </div>
            )}
          </div>
          {stage === 'sealed' && (
            <button className="mt-6 text-lg underline decoration-wavy opacity-70" onClick={rip}>
              or just tap here to rip it
            </button>
          )}
        </div>
      )}

      {stage === 'cards' && (
        <>
          <div className="marker mb-3 mt-1 text-center text-xl">{allFlipped ? 'Tap a card to look closer' : 'Tap to flip!'}</div>
          <div className="flex max-w-[400px] flex-wrap justify-center gap-x-[10px] gap-y-4 px-2">
            {cards.map((c, i) => {
              const h = (w * 35) / 25;
              return (
                <div
                  key={i}
                  data-slot={i}
                  className={`flip deal relative ${flipped[i] ? 'flipped' : ''} ${charging === i ? 'charging' : ''}`}
                  style={{ width: w, height: h, animationDelay: `${i * 90}ms` }}
                  onClick={() => (flipped[i] ? onInspect(c) : flip(i))}
                >
                  <div className="charge-glow" style={{ background: c.shiny ? 'conic-gradient(#ff9fd8, #fff35c, #9fe3ff, #c58cff, #ff9fd8)' : GLOW[c.rarity] }} />
                  <div className="flip-inner" style={{ width: w, height: h }}>
                    <div className="flip-face absolute inset-0">
                      <CardBack width={w} />
                    </div>
                    <div className="flip-face flip-front">
                      <CardView card={c} width={w} />
                    </div>
                  </div>
                  {flipped[i] && <span className={`tag-new ${isNew[i] ? '' : 'tag-got'}`}>{isNew[i] ? 'NEW!' : 'got got'}</span>}
                </div>
              );
            })}
          </div>
          <div className="mt-6 flex flex-wrap justify-center gap-3 pb-4">
            {!allFlipped ? (
              <button className="btn btn-yellow" onClick={flipAll} disabled={busy}>
                Flip all
              </button>
            ) : (
              <>
                {packsLeft > 0 && (
                  <button className="btn btn-pink btn-big" onClick={onNext}>
                    Next pack ({packsLeft})
                  </button>
                )}
                <button className="btn btn-blue" onClick={onDone}>
                  {packsLeft > 0 ? 'Done' : 'To my binder'}
                </button>
              </>
            )}
          </div>
        </>
      )}
    </div>
  );
}
