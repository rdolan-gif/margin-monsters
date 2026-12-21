// SNAP! Cards flip onto the pile at speed. Slam SNAP when the top two match:
// same monster = big points, same element = small points. A wrong snap costs a life.
// 2-player: phone flat on the table, a SNAP button at each end. First to slam wins the pile; best of 5.
import { useCallback, useEffect, useRef, useState } from 'react';
import { CARDS, MONSTER, RARITY, type Card } from '../data/cards';
import { ELEMENTS } from '../data/elements';
import { sfx } from '../engine/sfx';
import { burstAt, shakeScreen } from '../engine/fx';
import { CardView } from '../components/Card';

const DURATION = 20;
const BASE = CARDS.filter((c) => RARITY[c.rarity].rank <= 2 && !c.variant && c.num <= 200);

interface PileCard {
  card: Card;
  key: number;
  rot: number;
  dx: number;
}

type Match = 'monster' | 'element' | null;
const matchOf = (a?: PileCard, b?: PileCard): Match => {
  if (!a || !b) return null;
  if (a.card.monster === b.card.monster) return 'monster';
  if (MONSTER[a.card.monster].element === MONSTER[b.card.monster].element) return 'element';
  return null;
};

/** Deals cards with a healthy chance of snaps. */
function useDealer() {
  const pool = useRef<Card[]>([]);
  if (!pool.current.length) pool.current = [...BASE].sort(() => Math.random() - 0.5).slice(0, 9);
  const keyN = useRef(0);
  return useCallback((prev?: PileCard): PileCard => {
    const r = Math.random();
    let card: Card;
    if (prev && r < 0.2) card = prev.card;
    else if (prev && r < 0.36) {
      const el = MONSTER[prev.card.monster].element;
      const same = BASE.filter((c) => MONSTER[c.monster].element === el && c.monster !== prev.card.monster);
      card = same.length ? same[Math.floor(Math.random() * same.length)] : pool.current[0];
    } else card = pool.current[Math.floor(Math.random() * pool.current.length)];
    return { card, key: ++keyN.current, rot: (Math.random() - 0.5) * 16, dx: (Math.random() - 0.5) * 18 };
  }, []);
}

function Pile({ pile, width, flash }: { pile: PileCard[]; width: number; flash?: string | null }) {
  const show = pile.slice(-3);
  return (
    <div className="relative" style={{ width: width * 1.25, height: (width * 35) / 25 + 24 }}>
      {show.map((p, i) => {
        const top = i === show.length - 1;
        const second = i === show.length - 2;
        return (
          <div
            key={p.key}
            className="absolute left-1/2 top-1/2"
            style={{
              transform: `translate(calc(-50% + ${p.dx + (top ? 16 : second ? -16 : 0)}px), calc(-50% + ${top ? 10 : second ? -10 : 0}px)) rotate(${p.rot}deg)`,
              animation: top ? 'deal .28s cubic-bezier(.2,1.3,.4,1) both' : undefined,
              opacity: top || second ? 1 : 0.6,
            }}
          >
            <CardView card={p.card} width={width} />
          </div>
        );
      })}
      {flash && (
        <div key={flash} className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center">
          <div className="pop-word marker whitespace-nowrap text-5xl" style={{ color: '#fff35c', WebkitTextStroke: '6px #1d1a2b', paintOrder: 'stroke fill', ['--tilt' as string]: '-8deg' }}>
            {flash.split('|')[0]}
          </div>
        </div>
      )}
    </div>
  );
}

function SnapButton({ onPress, label = 'SNAP!', colour = '#ff5a5a', disabled }: { onPress: () => void; label?: string; colour?: string; disabled?: boolean }) {
  const [down, setDown] = useState(false);
  return (
    <button
      className="marker relative grid h-[min(30vw,120px)] w-[min(68vw,280px)] touch-none select-none place-items-center rounded-[40px] border-[4px] border-ink text-[clamp(36px,11vw,52px)] text-white"
      style={{
        background: colour,
        WebkitTextStroke: '3px #1d1a2b',
        paintOrder: 'stroke fill',
        boxShadow: down ? '1px 2px 0 #1d1a2b' : '5px 7px 0 #1d1a2b',
        transform: down ? 'translate(3px,5px) scale(.97)' : '',
        transition: 'transform .06s, box-shadow .06s',
        opacity: disabled ? 0.5 : 1,
      }}
      onPointerDown={(e) => {
        e.preventDefault();
        setDown(true);
        if (!disabled) onPress();
      }}
      onPointerUp={() => setDown(false)}
      onPointerLeave={() => setDown(false)}
      onPointerCancel={() => setDown(false)}
    >
      {label}
    </button>
  );
}

function Countdown({ onDone, hint }: { onDone: () => void; hint: string }) {
  const [n, setN] = useState(3);
  useEffect(() => {
    if (n === 0) {
      onDone();
      return;
    }
    sfx.count();
    const t = window.setTimeout(() => {
      if (n === 1) sfx.go();
      setN(n - 1);
    }, 650);
    return () => clearTimeout(t);
  }, [n]); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <div className="absolute inset-0 z-30 flex flex-col items-center justify-center gap-4 bg-[#fdf8e8]/70">
      <div key={n} className="pop-word marker text-8xl" style={{ WebkitTextStroke: '6px #1d1a2b', paintOrder: 'stroke fill', color: '#fff35c' }}>
        {n || 'GO!'}
      </div>
      <div className="note max-w-[290px] rotate-1 p-3 text-center text-lg">{hint}</div>
    </div>
  );
}

// ─────────────────────────────────────────── solo

export function SnapSolo({ onEnd, onQuit }: { onEnd: (score: number) => void; onQuit: () => void }) {
  const deal = useDealer();
  const [started, setStarted] = useState(false);
  const [pile, setPile] = useState<PileCard[]>([]);
  const [score, setScore] = useState(0);
  const [lives, setLives] = useState(3);
  const [time, setTime] = useState(DURATION);
  const [flash, setFlash] = useState<string | null>(null);
  const [streak, setStreak] = useState(0);
  const st = useRef({ pile: [] as PileCard[], over: false, score: 0, lives: 3, landed: 0, freezeUntil: 0 });
  const w = Math.min(170, window.innerWidth * 0.42);

  const finish = useCallback(() => {
    if (st.current.over) return;
    st.current.over = true;
    sfx.whistle();
    window.setTimeout(() => onEnd(st.current.score), 900);
  }, [onEnd]);

  // dealing loop
  useEffect(() => {
    if (!started) return;
    let t0 = performance.now();
    let next = 500;
    let timer = 0;
    const tick = () => {
      if (st.current.over) return;
      const el = (performance.now() - t0) / 1000;
      setTime(Math.max(0, DURATION - el));
      if (el >= DURATION) return finish();
      if (performance.now() >= st.current.freezeUntil) {
        next -= 50;
        if (next <= 0) {
          const p = deal(st.current.pile[st.current.pile.length - 1]);
          st.current.pile = [...st.current.pile.slice(-6), p];
          st.current.landed = performance.now();
          setPile(st.current.pile);
          sfx.flip();
          next = Math.max(520, 1150 - el * 32);
        }
      }
      timer = window.setTimeout(tick, 50);
    };
    tick();
    return () => {
      clearTimeout(timer);
      t0 = 0;
    };
  }, [started, deal, finish]);

  const snap = () => {
    if (!started || st.current.over || performance.now() < st.current.freezeUntil) return;
    const p = st.current.pile;
    const m = matchOf(p[p.length - 1], p[p.length - 2]);
    const btn = document.querySelector('[data-snapbtn]')?.getBoundingClientRect();
    if (m) {
      const react = performance.now() - st.current.landed;
      const speedBonus = Math.max(0, Math.round((1200 - react) / 60));
      const pts = (m === 'monster' ? 50 : 15) + speedBonus + streak * 5;
      st.current.score += pts;
      setScore(st.current.score);
      setStreak((s) => s + 1);
      sfx.snap();
      sfx.pop(streak + 3);
      setFlash(`${m === 'monster' ? 'SNAP!' : 'SNAP!'} +${pts}|${Date.now()}`);
      shakeScreen('micro');
      if (btn) burstAt(btn.left + btn.width / 2, btn.top, m === 'monster' ? ['#fff35c', '#ff9fd8', '#fff'] : ['#9fe3ff', '#fff'], m === 'monster' ? 50 : 24);
      navigator.vibrate?.(20);
      // clear the pile
      st.current.freezeUntil = performance.now() + 700;
      window.setTimeout(() => {
        st.current.pile = [];
        setPile([]);
      }, 450);
    } else {
      st.current.lives -= 1;
      setLives(st.current.lives);
      setStreak(0);
      sfx.buzz();
      shakeScreen('heavy');
      setFlash(`NOPE!|${Date.now()}`);
      navigator.vibrate?.([40, 30, 40]);
      st.current.freezeUntil = performance.now() + 450;
      if (st.current.lives <= 0) finish();
    }
  };

  const top = pile[pile.length - 1];
  const under = pile[pile.length - 2];
  return (
    <div className="paper fixed inset-0 z-50 flex flex-col items-center no-select" data-shake-zone>
      <div className="safe-top flex w-full items-center gap-2 px-3 pt-2">
        <button className="btn px-3 py-1 text-base" onClick={onQuit}>
          ✕
        </button>
        <div className="h-5 flex-1 overflow-hidden rounded-full border-[3px] border-ink bg-white">
          <div className="h-full" style={{ width: `${(time / DURATION) * 100}%`, background: time < 5 ? '#ff6b6b' : '#a8f0a0' }} />
        </div>
        <div className="text-2xl">{'❤️'.repeat(Math.max(0, lives))}{'🖤'.repeat(3 - Math.max(0, lives))}</div>
        <div className="marker min-w-[56px] text-right text-2xl">{score}</div>
      </div>
      <div className="mt-2 h-8 text-lg">
        {streak > 1 ? <span className="hilite marker">Snap streak ×{streak}!</span> : <span className="opacity-70">Same monster = 50 · same element = 15</span>}
      </div>
      <div className="flex flex-1 items-center justify-center">
        <Pile pile={pile} width={w} flash={flash} />
      </div>
      <div className="mb-2 h-6 text-lg opacity-70">
        {top && under ? (
          <>
            {ELEMENTS[MONSTER[under.card.monster].element].icon} vs {ELEMENTS[MONSTER[top.card.monster].element].icon}
          </>
        ) : null}
      </div>
      <div className="pb-[calc(20px+env(safe-area-inset-bottom))]" data-snapbtn>
        <SnapButton onPress={snap} />
      </div>
      {!started && <Countdown onDone={() => setStarted(true)} hint="Cards land on the pile. Slam SNAP when the top two match: same monster for big points, same element for small points. Wrong snaps cost a life!" />}
    </div>
  );
}

// ─────────────────────────────────────────── 2 players, one phone

function Half({ who, wins, banner, onPress }: { who: 1 | 2; wins: [number, number]; banner: { text: string; who: 1 | 2; good: boolean } | null; onPress: () => void }) {
  return (
    <div className={`flex flex-1 flex-col items-center justify-center gap-3 ${who === 2 ? 'rotate-180' : ''}`}>
      <div className="flex items-center gap-3">
        <div className="marker text-2xl">Player {who}</div>
        <div className="flex gap-1">
          {[0, 1, 2].map((i) => (
            <span key={i} className={`inline-block h-6 w-6 rounded-full border-[3px] border-ink ${wins[who - 1] > i ? (who === 1 ? 'bg-[#ff9fd8]' : 'bg-[#9fe3ff]') : 'bg-white'}`} />
          ))}
        </div>
      </div>
      <SnapButton onPress={onPress} colour={who === 1 ? '#ff5aa8' : '#3aa0ff'} />
      {banner && (
        <div className={`marker animate-pop px-2 text-center text-xl ${banner.good === (banner.who === who) ? 'text-[#1f8a3b]' : 'text-[#d7263d]'}`}>
          {banner.good === (banner.who === who) ? 'You win the pile! 🎉' : banner.good ? 'Too slow!' : 'Oops, wrong snap!'}
        </div>
      )}
    </div>
  );
}


export function SnapDuo({ onEnd, onQuit }: { onEnd: (winner: 1 | 2, wins: [number, number]) => void; onQuit: () => void }) {
  const deal = useDealer();
  const [started, setStarted] = useState(false);
  const [pile, setPile] = useState<PileCard[]>([]);
  const [wins, setWins] = useState<[number, number]>([0, 0]);
  const [banner, setBanner] = useState<{ text: string; who: 1 | 2; good: boolean } | null>(null);
  const st = useRef({ pile: [] as PileCard[], resolved: false, wins: [0, 0] as [number, number], round: 0 });
  const w = Math.min(130, window.innerHeight * 0.17, window.innerWidth * 0.34);

  // deal a round
  useEffect(() => {
    if (!started) return;
    let timer = 0;
    let n = 0;
    const tick = () => {
      if (st.current.resolved) return;
      const p = deal(st.current.pile[st.current.pile.length - 1]);
      st.current.pile = [...st.current.pile.slice(-6), p];
      setPile(st.current.pile);
      sfx.flip();
      n++;
      timer = window.setTimeout(tick, Math.max(480, 1000 - n * 40));
    };
    timer = window.setTimeout(tick, 400);
    return () => clearTimeout(timer);
  }, [started, deal, st.current.round]); // eslint-disable-line react-hooks/exhaustive-deps

  const press = (who: 1 | 2) => {
    if (!started || st.current.resolved) return;
    const p = st.current.pile;
    const m = matchOf(p[p.length - 1], p[p.length - 2]);
    st.current.resolved = true;
    const winner: 1 | 2 = m ? who : who === 1 ? 2 : 1;
    const ws: [number, number] = [...st.current.wins] as [number, number];
    ws[winner - 1] += 1;
    st.current.wins = ws;
    setWins(ws);
    if (m) {
      sfx.snap();
      sfx.fanfare();
      shakeScreen('micro');
      setBanner({ text: m === 'monster' ? 'SNAP! Same monster!' : 'SNAP! Same element!', who, good: true });
    } else {
      sfx.buzz();
      shakeScreen('heavy');
      setBanner({ text: 'Wrong snap! Pile goes to the other player', who, good: false });
    }
    navigator.vibrate?.(30);
    window.setTimeout(() => {
      if (ws[0] >= 3 || ws[1] >= 3) {
        onEnd(ws[0] >= 3 ? 1 : 2, ws);
        return;
      }
      st.current.pile = [];
      setPile([]);
      setBanner(null);
      st.current.resolved = false;
      st.current.round += 1;
      setStarted(false);
      window.setTimeout(() => setStarted(true), 50);
    }, 1600);
  };

  return (
    <div className="paper fixed inset-0 z-50 flex flex-col no-select" data-shake-zone>
      <button className="btn absolute left-2 top-1/2 z-20 h-11 w-11 -translate-y-1/2 !p-0 text-base" onClick={onQuit}>
        ✕
      </button>
      <div className="safe-top" />
      <Half who={2} wins={wins} banner={banner} onPress={() => press(2)} />
      <div className="relative flex items-center justify-center border-y-[3px] border-dashed border-ink/40 py-1">
        <div className="rotate-90">
          <Pile pile={pile} width={w} />
        </div>
        <div className="absolute right-3 top-1/2 -translate-y-1/2 rotate-90 text-sm opacity-70">first to 3</div>
      </div>
      <Half who={1} wins={wins} banner={banner} onPress={() => press(1)} />
      <div className="pb-[env(safe-area-inset-bottom)]" />
      {!started && st.current.round === 0 && (
        <Countdown onDone={() => setStarted(true)} hint="Put the phone flat between you. Slam your SNAP when the top two cards share a monster or an element. First to win 3 piles wins!" />
      )}
    </div>
  );
}
