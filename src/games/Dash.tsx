// ELEMENT DASH (30 s, 3 lives): a monster charges down the page. Tap the element that beats it
// before it reaches you. Every right answer makes the next one charge faster. Wrong answers show
// the rule, so the element wheel teaches itself.
import { useEffect, useRef, useState } from 'react';
import { MONSTERS, type Monster } from '../data/cards';
import { ELEMENTS, WHEEL, beatLine, beaters, beatenBy, type Element } from '../data/elements';
import { MonsterImg } from '../doodle/render';
import { sfx } from '../engine/sfx';
import { burstAt, shakeScreen } from '../engine/fx';

const DURATION = 30;
const START_CHARGE = 3.2; // seconds for the first monster to reach you
const MIN_CHARGE = 0.95;

interface Round {
  key: number;
  mon: Monster;
  options: Element[];
  answer: Element;
  charge: number;
}

const shuffle = <T,>(a: T[]) => [...a].sort(() => Math.random() - 0.5);

function newRound(prev: Round | null, charge: number): Round {
  let mon: Monster;
  do mon = MONSTERS[Math.floor(Math.random() * MONSTERS.length)];
  while (prev && mon.id === prev.mon.id);
  const winners = beaters(mon.element);
  const answer = winners[Math.floor(Math.random() * 2)];
  // decoys: mostly elements that LOSE to it (the tempting wrong answers), never the other winner
  const losers = shuffle(beatenBy(mon.element));
  const others = shuffle(WHEEL.filter((e) => e !== mon.element && !winners.includes(e) && !losers.includes(e)));
  const decoys = [losers[0], Math.random() < 0.5 ? losers[1] : others[0]];
  return { key: Date.now() + Math.random(), mon, answer, options: shuffle([answer, ...decoys]), charge };
}

export function Dash({ onEnd, onQuit }: { onEnd: (score: number, extra: { best: number }) => void; onQuit: () => void }) {
  const [count, setCount] = useState(3);
  const [round, setRound] = useState<Round | null>(null);
  const [progress, setProgress] = useState(0);
  const [score, setScore] = useState(0);
  const [lives, setLives] = useState(3);
  const [streak, setStreak] = useState(0);
  const [time, setTime] = useState(DURATION);
  const [hint, setHint] = useState<{ text: string; key: number } | null>(null);
  const [hit, setHit] = useState<{ key: number; good: boolean } | null>(null);
  const st = useRef({ t0: 0, roundStart: 0, charge: START_CHARGE, over: false, score: 0, lives: 3, streak: 0, best: 0, paused: 0, round: null as Round | null });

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
    window.setTimeout(() => onEnd(st.current.score, { best: st.current.best }), 900);
  };

  const next = () => {
    const r = newRound(st.current.round, st.current.charge);
    st.current.round = r;
    st.current.roundStart = performance.now();
    setRound(r);
    setProgress(0);
  };

  const lose = (why: 'wrong' | 'late') => {
    const r = st.current.round!;
    st.current.lives -= 1;
    st.current.streak = 0;
    setLives(st.current.lives);
    setStreak(0);
    sfx.buzz();
    shakeScreen('heavy');
    navigator.vibrate?.([40, 30, 40]);
    setHit({ key: Date.now(), good: false });
    const w = beaters(r.mon.element);
    setHint({ text: `${why === 'late' ? 'Too slow! ' : ''}${ELEMENTS[w[0]].icon} ${beatLine(w[0], r.mon.element)}, and ${ELEMENTS[w[1]].icon} ${ELEMENTS[w[1]].name} works too`, key: Date.now() });
    st.current.paused = performance.now() + 1300;
    if (st.current.lives <= 0) {
      st.current.round = null;
      finish();
    }
  };

  // the game loop
  useEffect(() => {
    if (count > 0) return;
    st.current.t0 = performance.now();
    next();
    let raf = 0;
    const frame = (now: number) => {
      if (st.current.over) return;
      const el = (now - st.current.t0) / 1000;
      setTime(Math.max(0, DURATION - el));
      if (el >= DURATION) return finish();
      if (now < st.current.paused) {
        raf = requestAnimationFrame(frame);
        return;
      }
      if (st.current.paused) {
        st.current.paused = 0;
        setHint(null);
        next();
      }
      const r = st.current.round;
      if (r) {
        const p = (now - st.current.roundStart) / 1000 / r.charge;
        setProgress(Math.min(1, p));
        if (p >= 1) lose('late');
      }
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, [count]); // eslint-disable-line react-hooks/exhaustive-deps

  const answer = (e: Element, btn: HTMLElement) => {
    const r = st.current.round;
    if (!r || st.current.over || st.current.paused) return;
    if (e !== r.answer && !beaters(r.mon.element).includes(e)) return lose('wrong');
    // right! faster answers and longer streaks score more
    const left = 1 - (performance.now() - st.current.roundStart) / 1000 / r.charge;
    st.current.streak += 1;
    st.current.best = Math.max(st.current.best, st.current.streak);
    const pts = 10 + Math.round(left * 10) + Math.min(5, st.current.streak - 1) * 4;
    st.current.score += pts;
    st.current.charge = Math.max(MIN_CHARGE, st.current.charge * 0.92);
    setScore(st.current.score);
    setStreak(st.current.streak);
    sfx.pop(st.current.streak + 2);
    setHit({ key: Date.now(), good: true });
    const b = btn.getBoundingClientRect();
    burstAt(b.left + b.width / 2, b.top, [ELEMENTS[e].deep, '#fff', ELEMENTS[e].bg], 26);
    navigator.vibrate?.(12);
    if (st.current.streak % 5 === 0) shakeScreen('micro');
    next();
  };

  const timePct = (time / DURATION) * 100;
  const size = Math.min(150, window.innerWidth * 0.38);
  return (
    <div className="paper fixed inset-0 z-50 flex flex-col no-select" data-shake-zone>
      <div className="safe-top relative z-10 flex items-center gap-2 px-3 pt-2">
        <button className="btn px-3 py-1 text-base" onClick={onQuit}>
          ✕
        </button>
        <div className="h-5 flex-1 overflow-hidden rounded-full border-[3px] border-ink bg-white">
          <div className="h-full" style={{ width: `${timePct}%`, background: time < 6 ? '#ff6b6b' : '#a8f0a0' }} />
        </div>
        <div className="text-2xl">
          {'❤️'.repeat(Math.max(0, lives))}
          {'🖤'.repeat(3 - Math.max(0, lives))}
        </div>
        <div className="marker min-w-[56px] text-right text-2xl">{score}</div>
      </div>
      <div className="mt-1 h-8 text-center text-lg">
        {streak > 1 ? <span key={streak} className="hilite marker inline-block animate-pop">Streak ×{streak}!</span> : <span className="opacity-70">Tap the element that beats it!</span>}
      </div>

      {/* the charge lane */}
      <div className="relative mx-auto w-full max-w-[420px] flex-1">
        <div className="absolute inset-x-6 bottom-3 border-b-[4px] border-dashed border-[#ff6b6b]" />
        <div className="absolute bottom-4 right-7 text-sm text-[#d7263d]">you</div>
        {round && (
          <div
            key={round.key}
            className="absolute left-1/2 flex flex-col items-center"
            style={{ top: `calc(${progress * 78}% - ${progress * size * 0.5}px)`, transform: `translateX(-50%) scale(${0.7 + progress * 0.45})` }}
          >
            <div className="relative" style={{ width: size, height: size }}>
              <MonsterImg id={round.mon.id} className="h-full w-full" />
              {hit && !hit.good && <div key={hit.key} className="absolute inset-0 animate-shake" />}
            </div>
            <div className="marker -mt-2 flex items-center gap-1 rounded-lg border-[3px] border-ink px-2 pt-1 text-lg" style={{ background: ELEMENTS[round.mon.element].bg }}>
              {ELEMENTS[round.mon.element].icon} {ELEMENTS[round.mon.element].name}
            </div>
          </div>
        )}
        {hint && (
          <div key={hint.key} className="note absolute inset-x-6 top-[38%] z-20 animate-pop p-3 text-center text-xl leading-snug">
            {hint.text}
          </div>
        )}
        {hit?.good && (
          <div key={hit.key} className="pop-text text-4xl" style={{ left: '50%', top: '30%', color: '#a8f0a0' }}>
            ZAPPED!
          </div>
        )}
      </div>

      {/* the three answers */}
      <div className="grid grid-cols-3 gap-2 px-3 pb-[calc(18px+env(safe-area-inset-bottom))] pt-2">
        {(round?.options ?? WHEEL.slice(0, 3)).map((e) => (
          <button
            key={e + (round?.key ?? '')}
            className="btn flex-col !gap-1 !px-1 !py-3 text-lg"
            style={{ background: ELEMENTS[e].bg }}
            onPointerDown={(ev) => {
              ev.preventDefault();
              answer(e, ev.currentTarget);
            }}
          >
            <span className="text-4xl leading-none">{ELEMENTS[e].icon}</span>
            {ELEMENTS[e].name}
          </button>
        ))}
      </div>

      {count > 0 && (
        <div className="absolute inset-0 z-30 flex flex-col items-center justify-center gap-4 bg-[#fdf8e8]/80">
          <div key={count} className="comic-word marker text-8xl" style={{ WebkitTextStroke: '6px #1d1a2b', paintOrder: 'stroke fill', color: '#fff35c' }}>
            {count}
          </div>
          <div className="note max-w-[300px] rotate-1 p-3 text-center text-lg leading-snug">
            A monster's charging! Tap an element that beats it before it reaches you. Each element beats the next two round the wheel:
            <div className="mt-2 flex flex-wrap justify-center gap-x-1 text-2xl">
              {WHEEL.map((e, i) => (
                <span key={e}>
                  {ELEMENTS[e].icon}
                  {i < WHEEL.length - 1 ? <span className="text-base">→</span> : <span className="text-base">↩</span>}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
