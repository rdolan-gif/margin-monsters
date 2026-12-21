// ELEMENT SHOWDOWN (2 players): a monster appears. Race to tap an element that beats it. A wrong tap
// locks you out for that round. First to 5.
import { useEffect, useRef, useState } from 'react';
import { MONSTERS, type Monster } from '../../data/cards';
import { ELEMENTS, WHEEL, beatLine, beaters, strongAgainst, type Element } from '../../data/elements';
import { MonsterImg } from '../../doodle/render';
import { sfx } from '../../engine/sfx';
import { shakeScreen } from '../../engine/fx';
import { DuoCountdown, DuoLayout, DuoScore, P_COLOUR, Verdict, useDuoMatch, type Who } from './DuoKit';

const TARGET = 5;
const shuffle = <T,>(a: T[]) => [...a].sort(() => Math.random() - 0.5);

interface Round {
  mon: Monster;
  options: Record<Who, Element[]>;
}

function newRound(prev?: Monster): Round {
  let mon: Monster;
  do mon = MONSTERS[Math.floor(Math.random() * MONSTERS.length)];
  while (prev && mon.element === prev.element);
  const winners = beaters(mon.element);
  const win = winners[Math.floor(Math.random() * winners.length)];
  const losers = strongAgainst(mon.element).filter((e) => !winners.includes(e));
  const others = WHEEL.filter((e) => !winners.includes(e) && !losers.includes(e));
  const decoy1 = losers.length ? losers[Math.floor(Math.random() * losers.length)] : others[0];
  const rest = others.filter((e) => e !== decoy1);
  const set = [win, decoy1, rest[Math.floor(Math.random() * rest.length)]];
  // same three choices, in a different order at each end
  return { mon, options: { 1: shuffle(set), 2: shuffle(set) } };
}

export function Showdown({ onEnd, onQuit }: { onEnd: (w: Who, wins: [number, number]) => void; onQuit: () => void }) {
  const match = useDuoMatch(TARGET, onEnd);
  const [started, setStarted] = useState(false);
  const [round, setRound] = useState<Round>(() => newRound());
  const [locked, setLocked] = useState<Record<Who, boolean>>({ 1: false, 2: false });
  const [result, setResult] = useState<{ who: Who | null; text: string } | null>(null);
  const done = useRef(false);
  const lockRef = useRef<Record<Who, boolean>>({ 1: false, 2: false });
  const timer = useRef(0);
  useEffect(() => () => clearTimeout(timer.current), []);

  const next = () => {
    done.current = false;
    lockRef.current = { 1: false, 2: false };
    setLocked({ 1: false, 2: false });
    setResult(null);
    setRound((r) => newRound(r.mon));
    sfx.flip();
  };

  const pick = (who: Who, e: Element) => {
    if (!started || done.current || lockRef.current[who] || match.over) return;
    const w = beaters(round.mon.element);
    if (w.includes(e)) {
      done.current = true;
      sfx.snap();
      sfx.pop(6);
      setResult({ who, text: beatLine(e, round.mon.element) + '!' });
      const won = match.award(who);
      if (!won) timer.current = window.setTimeout(next, 1700);
    } else {
      sfx.buzz();
      shakeScreen('micro');
      lockRef.current = { ...lockRef.current, [who]: true };
      setLocked(lockRef.current);
      if (lockRef.current[1] && lockRef.current[2]) {
        done.current = true;
        const a = round.options[1].find((x) => w.includes(x)) ?? w[0];
        setResult({ who: null, text: `${ELEMENTS[a].icon} ${beatLine(a, round.mon.element)}` });
        timer.current = window.setTimeout(next, 2000);
      }
    }
  };

  const half = (who: Who) => {
    const verdict = result ? (result.who === who ? 'Point to you!' : result.who ? 'Beaten to it!' : 'Nobody got it!') : locked[who] ? 'Wrong! Locked out' : '';
    return (
      <div className="flex flex-1 flex-col items-center justify-center gap-2 px-3">
        <DuoScore who={who} wins={match.wins[who - 1]} target={TARGET} />
        <div className="flex items-center gap-2">
          <MonsterImg key={round.mon.id} id={round.mon.id} className="pop-word h-20 w-20" />
          <div data-el={round.mon.element} className="marker rounded-xl border-[3px] border-ink px-2 pt-1 text-lg" style={{ background: ELEMENTS[round.mon.element].bg }}>
            {ELEMENTS[round.mon.element].icon} {ELEMENTS[round.mon.element].name}
          </div>
        </div>
        <div className="grid w-full max-w-[360px] grid-cols-3 gap-2">
          {round.options[who].map((e) => (
            <button
              key={e + round.mon.id}
              data-who={who}
              data-el={e}
              className="btn flex-col !gap-0.5 !px-1 !py-2 text-base"
              style={{ background: ELEMENTS[e].bg, opacity: locked[who] ? 0.4 : 1 }}
              onPointerDown={(ev) => {
                ev.preventDefault();
                pick(who, e);
              }}
            >
              <span className="text-3xl leading-none">{ELEMENTS[e].icon}</span>
              {ELEMENTS[e].name}
            </button>
          ))}
        </div>
        <div className="h-7">{verdict && <Verdict text={verdict} good={result?.who === who} />}</div>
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
        <div className="flex min-h-[44px] items-center justify-center px-14 text-center">
          {result ? (
            <span className="marker text-lg">{result.text}</span>
          ) : (
            <span className="marker text-lg opacity-70" style={{ color: P_COLOUR[1] }}>
              Which element wins? <span style={{ color: P_COLOUR[2] }}>First to {TARGET}</span>
            </span>
          )}
        </div>
      }
      overlay={
        !started && (
          <DuoCountdown
            title="Element Showdown"
            hint="A monster appears. Race to tap an element that beats it! A wrong tap locks you out for that round. First to 5."
            onDone={() => {
              setStarted(true);
              sfx.flip();
            }}
          />
        )
      }
    />
  );
}
