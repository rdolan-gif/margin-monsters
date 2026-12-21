// MONSTER TUG OF WAR (2 players): a rope runs between you with a flag in the middle. Tap as fast as
// you can to pull it over your line. Best of 3.
import { useEffect, useRef, useState } from 'react';
import { MONSTERS } from '../../data/cards';
import { MonsterImg } from '../../doodle/render';
import { sfx } from '../../engine/sfx';
import { burstAt, shakeScreen } from '../../engine/fx';
import { DuoCountdown, DuoLayout, DuoScore, P_COLOUR, SlamButton, Verdict, useDuoMatch, type Who } from './DuoKit';

const TARGET = 2;
const PULL = 0.045; // each tap moves the flag this much of the way to a line

export function Tug({ onEnd, onQuit }: { onEnd: (w: Who, wins: [number, number]) => void; onQuit: () => void }) {
  const match = useDuoMatch(TARGET, onEnd);
  const [started, setStarted] = useState(false);
  const [live, setLive] = useState(false);
  const [pos, setPos] = useState(0); // -1 = player 2's line (top), +1 = player 1's line (bottom)
  const [taps, setTaps] = useState<[number, number]>([0, 0]);
  const [result, setResult] = useState<Who | null>(null);
  const [mons] = useState(() => {
    const pick = () => MONSTERS[Math.floor(Math.random() * MONSTERS.length)].id;
    let a = pick();
    let b = pick();
    while (b === a) b = pick();
    return { 1: a, 2: b } as Record<Who, string>;
  });
  const p = useRef(0);
  const liveRef = useRef(false);
  const timer = useRef(0);
  useEffect(() => () => clearTimeout(timer.current), []);

  const go = () => {
    p.current = 0;
    setPos(0);
    setTaps([0, 0]);
    setResult(null);
    liveRef.current = true;
    setLive(true);
    sfx.go();
  };

  const tap = (who: Who) => {
    if (!liveRef.current || match.over) return;
    p.current = Math.max(-1, Math.min(1, p.current + (who === 1 ? PULL : -PULL)));
    setPos(p.current);
    setTaps((t) => (who === 1 ? [t[0] + 1, t[1]] : [t[0], t[1] + 1]));
    sfx.pop(Math.round((who === 1 ? p.current : -p.current) * 8) + 6);
    navigator.vibrate?.(4);
    if (Math.abs(p.current) >= 1) {
      liveRef.current = false;
      setLive(false);
      setResult(who);
      shakeScreen('heavy');
      sfx.snap();
      burstAt(window.innerWidth / 2, who === 1 ? window.innerHeight * 0.75 : window.innerHeight * 0.25, [P_COLOUR[who], '#fff', '#ffd84d'], 50);
      const won = match.award(who);
      if (!won) timer.current = window.setTimeout(() => setStarted(false), 1600);
    }
  };

  const half = (who: Who) => (
    <div className="flex flex-1 flex-col items-center justify-center gap-2 px-4">
      <DuoScore who={who} wins={match.wins[who - 1]} target={TARGET} />
      <SlamButton label={live ? 'PULL!' : 'Ready…'} colour={P_COLOUR[who]} onPress={() => tap(who)} disabled={!live} />
      <div className="h-8">{result && <Verdict text={result === who ? 'You pulled it over!' : 'Pulled over the line!'} good={result === who} />}</div>
    </div>
  );

  // the rope runs from player 2's monster (top) to player 1's (bottom); the flag moves with pos
  const flagY = 50 + pos * 40; // % down the rope area
  return (
    <DuoLayout
      onQuit={onQuit}
      top={half(2)}
      bottom={half(1)}
      middleClass="h-[34vh]"
      middle={
        <div className="relative h-full w-full max-w-[420px]">
          <div className="absolute inset-x-[12%] top-[10%] border-t-[4px] border-dashed" style={{ borderColor: P_COLOUR[2] }} />
          <div className="absolute inset-x-[12%] bottom-[10%] border-t-[4px] border-dashed" style={{ borderColor: P_COLOUR[1] }} />
          {/* the rope */}
          <div className="absolute left-1/2 top-0 h-full w-3 -translate-x-1/2 rounded-full border-2 border-ink" style={{ background: 'repeating-linear-gradient(45deg, #e8c07a 0 6px, #c9974a 6px 12px)' }} />
          <MonsterImg id={mons[2]} className="absolute left-1/2 top-0 h-16 w-16 -translate-x-[110%] rotate-180" />
          <MonsterImg id={mons[1]} className="absolute bottom-0 left-1/2 h-16 w-16 translate-x-[10%]" />
          {/* the flag */}
          <div className="absolute left-1/2 grid h-12 w-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-[3px] border-ink bg-[#ffd84d] text-2xl transition-[top] duration-75" style={{ top: `${flagY}%`, boxShadow: '0 4px 0 #1d1a2b' }}>
            🚩
          </div>
          <div className="absolute right-3 top-1/2 -translate-y-1/2 text-right text-sm opacity-70">
            {taps[1]} taps
            <br />
            vs
            <br />
            {taps[0]} taps
          </div>
        </div>
      }
      overlay={
        !started && (
          <DuoCountdown
            title={match.wins[0] + match.wins[1] === 0 ? 'Monster Tug of War' : `Round ${match.wins[0] + match.wins[1] + 1}`}
            hint="Tap your PULL! button as fast as you can. Drag the flag over your line to win the round. Best of 3!"
            onDone={() => {
              setStarted(true);
              go();
            }}
          />
        )
      }
    />
  );
}
