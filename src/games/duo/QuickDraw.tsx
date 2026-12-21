// QUICK DRAW (2 players): Snatchdaw holds up a sign. Wait for it… wait for it… DRAW! First to tap
// wins the round. Tap too soon, or on a trick word like "DRAGON!", and the round goes to the other player.
import { useEffect, useRef, useState } from 'react';
import { MonsterImg } from '../../doodle/render';
import { sfx } from '../../engine/sfx';
import { shakeScreen } from '../../engine/fx';
import { DuoCountdown, DuoLayout, DuoScore, P_COLOUR, SlamButton, Verdict, useDuoMatch, type Who } from './DuoKit';

const TARGET = 3;
const TRICKS = ['DRAGON!', 'DRAIN!', 'DRAWERS!', 'DRAT!', 'DREAM!', 'DRIZZLE!'];
type Phase = 'ready' | 'wait' | 'trick' | 'draw' | 'done';

export function QuickDraw({ onEnd, onQuit }: { onEnd: (w: Who, wins: [number, number]) => void; onQuit: () => void }) {
  const match = useDuoMatch(TARGET, onEnd);
  const [started, setStarted] = useState(false);
  const [phase, setPhase] = useState<Phase>('ready');
  const [sign, setSign] = useState('Ready…');
  const [result, setResult] = useState<{ who: Who; good: boolean; ms?: number } | null>(null);
  const timers = useRef<number[]>([]);
  const drawAt = useRef(0);
  const ph = useRef<Phase>('ready');
  const set = (p: Phase) => ((ph.current = p), setPhase(p));
  const later = (ms: number, f: () => void) => timers.current.push(window.setTimeout(f, ms));
  const clear = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
  };
  useEffect(() => clear, []);

  const round = () => {
    clear();
    setResult(null);
    set('ready');
    setSign('Ready…');
    sfx.tick();
    later(900, () => {
      set('wait');
      setSign('Wait for it…');
      let t = 1300 + Math.random() * 2600;
      // sometimes a trick word first
      if (Math.random() < 0.45) {
        later(t, () => {
          set('trick');
          setSign(TRICKS[Math.floor(Math.random() * TRICKS.length)]);
          sfx.select();
        });
        later(t + 850, () => {
          set('wait');
          setSign('Wait for it…');
        });
        t += 850 + 900 + Math.random() * 1800;
      }
      later(t, () => {
        set('draw');
        setSign('DRAW!');
        drawAt.current = performance.now();
        sfx.go();
        navigator.vibrate?.(30);
      });
    });
  };

  const tap = (who: Who) => {
    const p = ph.current;
    if (!started || p === 'done' || p === 'ready' || match.over) return;
    clear();
    set('done');
    if (p === 'draw') {
      const ms = Math.round(performance.now() - drawAt.current);
      setResult({ who, good: true, ms });
      sfx.snap();
      const won = match.award(who);
      if (!won) later(1700, round);
    } else {
      // too soon (or fell for a trick word)
      setResult({ who, good: false });
      sfx.buzz();
      shakeScreen('heavy');
      const other: Who = who === 1 ? 2 : 1;
      const won = match.award(other);
      if (!won) later(1900, round);
    }
  };

  const signColour = phase === 'draw' ? '#8ee07a' : phase === 'trick' ? '#ffd84d' : '#fff8e6';
  const half = (who: Who) => {
    const mine = result && result.who === who;
    const verdict = !result
      ? null
      : result.good
        ? mine
          ? `Quickest! ${result.ms}ms`
          : 'Too slow!'
        : mine
          ? 'Too soon!'
          : 'They jumped! Your point';
    const good = !!result && (result.good ? !!mine : !mine);
    return (
      <div className="flex flex-1 flex-col items-center justify-center gap-3 px-4">
        <DuoScore who={who} wins={match.wins[who - 1]} target={TARGET} />
        <div className="marker rounded-2xl border-[3px] border-ink px-5 pt-1.5 text-[clamp(28px,9vw,40px)]" style={{ background: signColour, boxShadow: '0 4px 0 #1d1a2b' }}>
          {sign}
        </div>
        <SlamButton label="DRAW!" colour={P_COLOUR[who]} onPress={() => tap(who)} />
        <div className="h-8">{verdict && <Verdict text={verdict} good={good} />}</div>
      </div>
    );
  };

  return (
    <DuoLayout
      onQuit={onQuit}
      top={half(2)}
      bottom={half(1)}
      middleClass="py-1"
      middle={
        <div className="flex items-center gap-3">
          <MonsterImg id="jackdaw" className={`h-24 w-24 ${phase === 'draw' ? 'animate-bigshake' : ''}`} />
          <div className="marker text-lg opacity-70">first to {TARGET}</div>
        </div>
      }
      overlay={
        !started && (
          <DuoCountdown
            title="Quick Draw"
            hint="Wait for Snatchdaw's sign to say DRAW!, then slam your button first. Tap too soon, or on a trick word, and the point goes to the other player!"
            onDone={() => {
              setStarted(true);
              round();
            }}
          />
        )
      }
    />
  );
}
