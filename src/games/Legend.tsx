// A Legendary Encounter: a boss battle. The legend attacks with an element; tap an element that
// beats it before the attack lands. 10 hits wins it; 3 misses and it escapes (try again any time).
import { useEffect, useRef, useState } from 'react';
import { CARD, MONSTER } from '../data/cards';
import { ELEMENTS, WHEEL, beatLine, beaters, type Element } from '../data/elements';
import { MonsterImg } from '../doodle/render';
import { catchLegend, TORN_PAGE, type Legend } from '../engine/legends';
import { sfx } from '../engine/sfx';
import { burstAt, goldConfetti, rainbowConfetti, shakeScreen } from '../engine/fx';
import { CardView } from '../components/Card';
import { DiscoveryTell, Title } from '../components/Discovery';

const HP = 10;
const LIVES = 3;
const shuffle = <T,>(a: T[]) => [...a].sort(() => Math.random() - 0.5);

interface Round {
  key: number;
  attack: Element;
  options: Element[];
  time: number;
}

function newRound(l: Legend, hits: number): Round {
  const attack = l.attacks[Math.floor(Math.random() * l.attacks.length)];
  const win = beaters(attack);
  const answer = win[Math.floor(Math.random() * win.length)];
  const decoys = shuffle(WHEEL.filter((e) => !win.includes(e))).slice(0, 2);
  return { key: Date.now() + Math.random(), attack, options: shuffle([answer, ...decoys]), time: Math.max(1.5, 3 - hits * 0.15) };
}

export function LegendEncounter({ legend, onDone }: { legend: Legend; onDone: () => void }) {
  const card = CARD[legend.cardId];
  const m = MONSTER[card.monster];
  const [phase, setPhase] = useState<'intro' | 'fight' | 'won' | 'lost'>('intro');
  const [hp, setHp] = useState(HP);
  const [lives, setLives] = useState(LIVES);
  const [round, setRound] = useState<Round | null>(null);
  const [progress, setProgress] = useState(0);
  const [hint, setHint] = useState('');
  const [hitKey, setHitKey] = useState(0);
  const [reunited, setReunited] = useState(false);
  const st = useRef({ hp: HP, lives: LIVES, start: 0, round: null as Round | null, pause: 0, over: false });

  const next = () => {
    const r = newRound(legend, HP - st.current.hp);
    st.current.round = r;
    st.current.start = performance.now();
    setRound(r);
    setProgress(0);
  };

  const end = (won: boolean) => {
    st.current.over = true;
    if (won) {
      const torn = catchLegend(legend);
      setReunited(torn);
      sfx.fanfare();
      sfx.stinger('secret');
      goldConfetti(1.4);
      rainbowConfetti(2500);
      setPhase('won');
    } else {
      sfx.sad();
      setPhase('lost');
    }
  };

  const miss = (late: boolean) => {
    const r = st.current.round!;
    st.current.lives -= 1;
    setLives(st.current.lives);
    sfx.buzz();
    shakeScreen('heavy');
    const w = beaters(r.attack)[0];
    setHint(`${late ? 'Too slow! ' : ''}${ELEMENTS[w].icon} ${beatLine(w, r.attack)}`);
    if (st.current.lives <= 0) return window.setTimeout(() => end(false), 900);
    st.current.pause = performance.now() + 1100;
  };

  useEffect(() => {
    if (phase !== 'fight') return;
    next();
    let raf = 0;
    const frame = (now: number) => {
      if (st.current.over) return;
      if (now < st.current.pause) return void (raf = requestAnimationFrame(frame));
      if (st.current.pause) {
        st.current.pause = 0;
        setHint('');
        next();
      }
      const r = st.current.round;
      if (r) {
        const p = (now - st.current.start) / 1000 / r.time;
        setProgress(Math.min(1, p));
        if (p >= 1) {
          st.current.round = null;
          miss(true);
        }
      }
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, [phase]); // eslint-disable-line react-hooks/exhaustive-deps

  const answer = (e: Element, el: HTMLElement) => {
    const r = st.current.round;
    if (!r || st.current.over || st.current.pause) return;
    st.current.round = null;
    if (!beaters(r.attack).includes(e)) return miss(false);
    st.current.hp -= 1;
    setHp(st.current.hp);
    setHitKey(Date.now());
    sfx.pop(HP - st.current.hp);
    const b = el.getBoundingClientRect();
    burstAt(b.left + b.width / 2, b.top, [ELEMENTS[e].deep, '#fff', '#ffd84d'], 30);
    navigator.vibrate?.(15);
    if (st.current.hp <= 0) return window.setTimeout(() => end(true), 500);
    st.current.pause = performance.now() + 350;
  };

  const w = Math.min(300, window.innerWidth - 70);
  return (
    <div className="fixed inset-0 z-50 flex flex-col no-select" style={{ background: 'radial-gradient(circle at 50% 35%, #4b3f78, #1d1a2b 75%)' }} data-shake-zone>
      {phase === 'intro' && (
        <div className="flex flex-1 flex-col items-center justify-center gap-4 px-5 text-center text-white">
          <div className="marker text-lg text-[#ffd84d]">A piece of the Torn Page stirs…</div>
          <MonsterImg id={m.id} className="h-56 w-56 animate-pulse" style={{ filter: 'brightness(0) drop-shadow(0 0 18px #ffd84d)' }} />
          <div className="max-w-[320px] text-lg leading-snug">It attacks with elements. Tap one that beats each attack before it lands. Land {HP} hits to win it. Miss {LIVES} times and it escapes.</div>
          <div className="flex gap-3">
            <button className="btn text-ink" onClick={onDone}>
              Not yet
            </button>
            <button className="btn btn-yellow wiggle text-ink" onClick={() => (sfx.unlock(), sfx.go(), setPhase('fight'))}>
              Face it!
            </button>
          </div>
        </div>
      )}

      {phase === 'fight' && (
        <>
          <div className="safe-top flex items-center gap-2 px-3 pt-2 text-white">
            <button className="btn px-3 py-1 text-base text-ink" onClick={onDone}>
              ✕
            </button>
            <div className="h-5 flex-1 overflow-hidden rounded-full border-[3px] border-ink bg-white">
              <div className="h-full transition-[width]" style={{ width: `${(hp / HP) * 100}%`, background: 'linear-gradient(90deg,#f5c518,#ff8fc7)' }} />
            </div>
            <div className="text-2xl">
              {'❤️'.repeat(Math.max(0, lives))}
              {'🖤'.repeat(LIVES - Math.max(0, lives))}
            </div>
          </div>
          <div className="marker mt-1 text-center text-xl text-[#ffd84d]">{m.name}</div>
          <div className="relative flex flex-1 flex-col items-center justify-center">
            <div key={hitKey} className={hitKey ? 'animate-shake' : ''}>
              <MonsterImg id={m.id} className="h-60 w-60" />
            </div>
            {round && (
              <div key={round.key} className="mt-2 flex flex-col items-center">
                <div className="marker rounded-xl border-[3px] border-ink px-3 pt-1 text-xl" style={{ background: ELEMENTS[round.attack].bg }}>
                  {ELEMENTS[round.attack].icon} {ELEMENTS[round.attack].name} attack!
                </div>
                <div className="mt-2 h-3 w-48 overflow-hidden rounded-full border-2 border-ink bg-white">
                  <div className="h-full" style={{ width: `${(1 - progress) * 100}%`, background: progress > 0.7 ? '#ff6b6b' : '#8ee07a' }} />
                </div>
              </div>
            )}
            {hint && <div className="note absolute inset-x-6 top-[40%] p-3 text-center text-xl leading-snug">{hint}</div>}
          </div>
          <div className="grid grid-cols-3 gap-2 px-3 pb-[calc(18px+env(safe-area-inset-bottom))] pt-2">
            {(round?.options ?? WHEEL.slice(0, 3)).map((e) => (
              <button
                key={e + (round?.key ?? '')}
                className="btn flex-col !gap-1 !px-1 !py-3 text-lg"
                style={{ background: ELEMENTS[e].bg }}
                onPointerDown={(ev) => (ev.preventDefault(), answer(e, ev.currentTarget))}
              >
                <span className="text-4xl leading-none">{ELEMENTS[e].icon}</span>
                {ELEMENTS[e].name}
              </button>
            ))}
          </div>
        </>
      )}

      {phase === 'won' && (
        <div className="relative flex flex-1 flex-col items-center justify-center overflow-hidden px-4" onClick={onDone}>
          <DiscoveryTell rarity="legendary" />
          <div className="relative z-10 mb-3">
            <Title text="LEGENDARY!" size={42} fill="#f5c518" />
          </div>
          <div className="relative z-10 animate-pop">
            <CardView card={reunited ? CARD[TORN_PAGE] : card} width={w} interactive />
          </div>
          <div className="marker relative z-10 mt-3 text-center text-xl leading-snug text-white">
            {reunited ? 'All three pieces… THE TORN PAGE IS WHOLE AGAIN!' : `You won ${m.name}! A piece of the Torn Page is yours.`}
          </div>
          <div className="relative z-10 mt-1 text-base text-white/70">Tap to continue</div>
        </div>
      )}

      {phase === 'lost' && (
        <div className="flex flex-1 flex-col items-center justify-center gap-4 px-5 text-center text-white">
          <MonsterImg id={m.id} className="h-48 w-48 opacity-60" />
          <div className="marker text-2xl">{m.name} escaped…</div>
          <div className="text-lg">It'll be back. Try again whenever you're ready.</div>
          <button className="btn btn-yellow text-ink" onClick={onDone}>
            OK
          </button>
        </div>
      )}
    </div>
  );
}
