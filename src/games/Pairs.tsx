// PEEK PAIRS (45 s): a memory game. Every board starts with a quick peek at all the monsters,
// then they flip face down. Flip two at a time to find pairs. Pairs in a row build a streak;
// clearing the board earns a bonus and deals a new, bigger board.
import { useEffect, useRef, useState } from 'react';
import { MONSTERS } from '../data/cards';
import { ELEMENTS } from '../data/elements';
import { MonsterImg } from '../doodle/render';
import { sfx } from '../engine/sfx';
import { burstAt, goldConfetti, shakeScreen } from '../engine/fx';

const DURATION = 45;
const PEEK_MS = 1600;
const MISS_MS = 650;
/** Board sizes in pairs: 6 (3×4), then 8 (4×4), then 10 (4×5) from then on. */
const PAIRS = [6, 8, 10];

interface Tile {
  key: number;
  mon: string;
  up: boolean;
  done: boolean;
}

const shuffle = <T,>(a: T[]) => {
  const b = [...a];
  for (let i = b.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [b[i], b[j]] = [b[j], b[i]];
  }
  return b;
};

function deal(n: number): Tile[] {
  const mons = shuffle(MONSTERS).slice(0, n).map((m) => m.id);
  return shuffle([...mons, ...mons]).map((mon, i) => ({ key: Date.now() + i, mon, up: true, done: false }));
}

export function Pairs({ onEnd, onQuit }: { onEnd: (score: number, extra: { boards: number }) => void; onQuit: () => void }) {
  const [count, setCount] = useState(3);
  const [tiles, setTiles] = useState<Tile[]>(() => deal(PAIRS[0]).map((t) => ({ ...t, up: false })));
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [time, setTime] = useState(DURATION);
  const [peeking, setPeeking] = useState(false);
  const [pop, setPop] = useState<{ key: number; text: string; x: number; y: number } | null>(null);
  const st = useRef({ over: false, score: 0, streak: 0, boards: 0, open: [] as number[], busy: false, t0: 0, tiles: [] as Tile[] });
  const boardRef = useRef<HTMLDivElement>(null);

  const set = (t: Tile[]) => {
    st.current.tiles = t;
    setTiles(t);
  };

  // countdown
  useEffect(() => {
    if (count <= 0) return;
    sfx.count();
    const t = window.setTimeout(() => {
      if (count === 1) sfx.go();
      setCount((c) => c - 1);
    }, 650);
    return () => clearTimeout(t);
  }, [count]);

  const finish = () => {
    if (st.current.over) return;
    st.current.over = true;
    sfx.whistle();
    window.setTimeout(() => onEnd(st.current.score, { boards: st.current.boards }), 900);
  };

  /** Deals a board face up, then flips it face down after a peek. */
  const newBoard = () => {
    const n = PAIRS[Math.min(st.current.boards, PAIRS.length - 1)];
    st.current.busy = true;
    st.current.open = [];
    set(deal(n));
    setPeeking(true);
    sfx.slide();
    window.setTimeout(() => {
      if (st.current.over) return;
      set(st.current.tiles.map((t) => ({ ...t, up: false })));
      setPeeking(false);
      sfx.flip();
      st.current.busy = false;
    }, PEEK_MS);
  };

  // timer
  useEffect(() => {
    if (count > 0) return;
    st.current.t0 = performance.now();
    newBoard();
    let raf = 0;
    const frame = (now: number) => {
      if (st.current.over) return;
      const el = (now - st.current.t0) / 1000;
      setTime(Math.max(0, DURATION - el));
      if (el >= DURATION) return finish();
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, [count]); // eslint-disable-line react-hooks/exhaustive-deps

  const flip = (i: number, el: HTMLElement) => {
    const s = st.current;
    const t = s.tiles[i];
    if (s.over || s.busy || count > 0 || t.up || t.done) return;
    sfx.flip();
    const open = [...s.open, i];
    s.open = open;
    set(s.tiles.map((x, j) => (j === i ? { ...x, up: true } : x)));
    if (open.length < 2) return;

    const [a, b] = open;
    s.open = [];
    if (s.tiles[a].mon === s.tiles[b].mon) {
      s.streak += 1;
      const pts = 20 + Math.min(6, s.streak - 1) * 5;
      s.score += pts;
      setScore(s.score);
      setStreak(s.streak);
      sfx.pop(s.streak + 2);
      navigator.vibrate?.(12);
      const r = el.getBoundingClientRect();
      const m = MONSTERS.find((x) => x.id === t.mon)!;
      burstAt(r.left + r.width / 2, r.top + r.height / 2, [ELEMENTS[m.element].deep, '#fff', ELEMENTS[m.element].bg], 22);
      setPop({ key: Date.now(), text: `+${pts}`, x: r.left + r.width / 2, y: r.top });
      const next = s.tiles.map((x, j) => (j === a || j === b ? { ...x, up: true, done: true } : x));
      set(next);
      if (next.every((x) => x.done)) {
        // board cleared: bonus for the time left on the clock
        s.boards += 1;
        const bonus = 50 + s.boards * 10;
        s.score += bonus;
        setScore(s.score);
        sfx.fanfare();
        goldConfetti(0.5);
        setPop({ key: Date.now() + 1, text: `CLEARED! +${bonus}`, x: window.innerWidth / 2, y: window.innerHeight * 0.35 });
        s.busy = true;
        window.setTimeout(() => !s.over && newBoard(), 900);
      }
    } else {
      s.streak = 0;
      setStreak(0);
      s.busy = true;
      window.setTimeout(() => {
        sfx.buzz();
        shakeScreen('micro');
        set(st.current.tiles.map((x, j) => (j === a || j === b ? { ...x, up: false } : x)));
        st.current.busy = false;
      }, MISS_MS);
    }
  };

  const cols = tiles.length <= 12 ? 3 : 4;
  const rows = Math.ceil(tiles.length / cols);
  const timePct = (time / DURATION) * 100;
  return (
    <div className="paper fixed inset-0 z-50 flex flex-col no-select" data-shake-zone>
      <div className="safe-top relative z-10 flex items-center gap-2 px-3 pt-2">
        <button className="btn px-3 py-1 text-base" onClick={onQuit}>
          ✕
        </button>
        <div className="h-5 flex-1 overflow-hidden rounded-full border-[3px] border-ink bg-white">
          <div className="h-full" style={{ width: `${timePct}%`, background: time < 8 ? '#ff6b6b' : '#a8f0a0' }} />
        </div>
        <div className="marker min-w-[56px] text-right text-2xl">{score}</div>
      </div>
      <div className="mt-1 h-8 text-center text-lg">
        {peeking ? (
          <span key="peek" className="marker inline-block animate-pop text-xl">👀 Quick, remember them!</span>
        ) : streak > 1 ? (
          <span key={streak} className="hilite marker inline-block animate-pop">Streak ×{streak}!</span>
        ) : (
          <span className="opacity-70">Flip two cards to find a pair</span>
        )}
      </div>

      <div className="flex min-h-0 flex-1 items-center justify-center px-3 pb-[calc(14px+env(safe-area-inset-bottom))]">
        <div
          ref={boardRef}
          className="grid h-full max-h-[640px] w-full max-w-[420px] gap-2"
          style={{ gridTemplateColumns: `repeat(${cols}, 1fr)`, gridTemplateRows: `repeat(${rows}, 1fr)` }}
        >
          {tiles.map((t, i) => {
            const m = MONSTERS.find((x) => x.id === t.mon)!;
            const E = ELEMENTS[m.element];
            return (
              <button
                key={t.key}
                aria-label={t.up ? m.name : 'Face-down card'}
                data-mon={t.mon}
                className="relative min-h-0 [perspective:600px]"
                onPointerDown={(e) => {
                  e.preventDefault();
                  flip(i, e.currentTarget);
                }}
              >
                <div className="absolute inset-0 transition-transform duration-300 [transform-style:preserve-3d]" style={{ transform: t.up ? 'rotateY(180deg)' : 'none' }}>
                  {/* back */}
                  <div
                    className="absolute inset-0 grid place-items-center rounded-xl border-[3px] border-ink [backface-visibility:hidden]"
                    style={{ background: 'repeating-linear-gradient(45deg,#5b7fe0 0 10px,#6d8ff0 10px 20px)', boxShadow: '0 4px 0 #1d1a2b' }}
                  >
                    <span className="marker grid h-9 w-9 place-items-center rounded-full border-[3px] border-ink bg-[#ffd84d] text-xl">?</span>
                  </div>
                  {/* face */}
                  <div
                    className="absolute inset-0 grid place-items-center overflow-hidden rounded-xl border-[3px] border-ink [backface-visibility:hidden] [transform:rotateY(180deg)]"
                    style={{ background: E.bg, boxShadow: '0 4px 0 #1d1a2b', opacity: t.done ? 0.55 : 1 }}
                  >
                    <MonsterImg id={t.mon} className="h-[92%] w-[92%] object-contain" />
                    <span className="absolute left-1 top-0.5 text-sm">{E.icon}</span>
                    {t.done && <span className="absolute right-1 top-0.5 text-lg">✅</span>}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {pop && (
        <div key={pop.key} className="pop-text fixed z-40 -translate-x-1/2 text-3xl" style={{ left: pop.x, top: pop.y, color: '#ffd84d' }}>
          {pop.text}
        </div>
      )}

      {count > 0 && (
        <div className="absolute inset-0 z-30 flex flex-col items-center justify-center gap-4 bg-[#fdf8e8]/80">
          <div key={count} className="pop-word marker text-8xl" style={{ WebkitTextStroke: '6px #1d1a2b', paintOrder: 'stroke fill', color: '#fff35c' }}>
            {count}
          </div>
          <div className="note max-w-[300px] -rotate-1 p-3 text-center text-lg leading-snug">
            You get a quick peek at every monster, then they flip over. Find the pairs! Pairs in a row score more, and clearing the board deals a bigger one.
          </div>
        </div>
      )}
    </div>
  );
}
