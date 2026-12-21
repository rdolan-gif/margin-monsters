// Shared pieces for 2-player games on one phone: the phone lies flat between you, player 2's half is
// upside down so it faces them, each player has big buttons at their own end.
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { sfx } from '../../engine/sfx';

export type Who = 1 | 2;
export const P_COLOUR: Record<Who, string> = { 1: '#ff5aa8', 2: '#3aa0ff' };
export const P_LIGHT: Record<Who, string> = { 1: '#ffd0e6', 2: '#cfeaff' };

/** Full-screen two-ended layout. */
export function DuoLayout({ top, middle, bottom, onQuit, middleClass = '', overlay }: { top: ReactNode; middle: ReactNode; bottom: ReactNode; onQuit: () => void; middleClass?: string; overlay?: ReactNode }) {
  return (
    <div className="paper fixed inset-0 z-50 flex flex-col no-select" data-shake-zone>
      <div className="safe-top" />
      <div className="flex flex-1 rotate-180 flex-col">{top}</div>
      <div className={`relative flex items-center justify-center border-y-[3px] border-dashed border-ink/40 ${middleClass}`}>
        {middle}
        <button className="btn absolute left-2 top-1/2 z-20 h-11 w-11 -translate-y-1/2 !p-0 text-base" onClick={onQuit} aria-label="Quit">
          ✕
        </button>
      </div>
      <div className="flex flex-1 flex-col">{bottom}</div>
      <div className="pb-[env(safe-area-inset-bottom)]" />
      {overlay}
    </div>
  );
}

/** "Player 1 ●●○" */
export function DuoScore({ who, wins, target }: { who: Who; wins: number; target: number }) {
  return (
    <div className="flex items-center gap-2">
      <span className="marker text-xl" style={{ color: P_COLOUR[who], WebkitTextStroke: '1.5px #1d1a2b', paintOrder: 'stroke fill' }}>
        Player {who}
      </span>
      <span className="flex gap-1">
        {Array.from({ length: target }).map((_, i) => (
          <span key={i} className="inline-block h-5 w-5 rounded-full border-[3px] border-ink" style={{ background: wins > i ? P_COLOUR[who] : '#fff' }} />
        ))}
      </span>
    </div>
  );
}

/** A big round-cornered slam button. Fires on touch-down for speed. */
export function SlamButton({ label, colour, onPress, disabled, small }: { label: ReactNode; colour: string; onPress: () => void; disabled?: boolean; small?: boolean }) {
  const [down, setDown] = useState(false);
  return (
    <button
      className={`marker relative grid touch-none select-none place-items-center rounded-[34px] border-[4px] border-ink text-white ${small ? 'h-[min(22vw,90px)] w-full text-2xl' : 'h-[min(28vw,112px)] w-[min(70vw,290px)] text-[clamp(30px,10vw,46px)]'}`}
      style={{
        background: colour,
        WebkitTextStroke: '3px #1d1a2b',
        paintOrder: 'stroke fill',
        boxShadow: down ? 'inset 0 -4px 0 rgba(0,0,0,.18), 0 1px 0 #1d1a2b' : 'inset 0 -7px 0 rgba(0,0,0,.18), inset 0 5px 0 rgba(255,255,255,.45), 0 7px 0 #1d1a2b',
        transform: down ? 'translateY(6px)' : '',
        transition: 'transform .05s, box-shadow .05s',
        opacity: disabled ? 0.4 : 1,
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

/** Match bookkeeping: first to `target` round wins. */
export function useDuoMatch(target: number, onEnd: (winner: Who, wins: [number, number]) => void) {
  const [wins, setWins] = useState<[number, number]>([0, 0]);
  const ref = useRef<[number, number]>([0, 0]);
  const [over, setOver] = useState(false);
  /** Gives `who` the round. Returns true if that wins the match (the end screen follows by itself). */
  const award = (who: Who) => {
    const w: [number, number] = [...ref.current] as [number, number];
    w[who - 1] += 1;
    ref.current = w;
    setWins(w);
    if (w[who - 1] >= target) {
      setOver(true);
      sfx.fanfare();
      window.setTimeout(() => onEnd(who, w), 1800);
      return true;
    }
    return false;
  };
  return { wins, award, over };
}

/** 3-2-1 with the rules on a card, readable from both ends. */
export function DuoCountdown({ onDone, title, hint }: { onDone: () => void; title: string; hint: string }) {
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
    }, 900);
    return () => clearTimeout(t);
  }, [n]); // eslint-disable-line react-hooks/exhaustive-deps
  const card = (
    <div className="note max-w-[300px] p-3 text-center text-base leading-snug">
      <div className="marker text-xl">{title}</div>
      {hint}
    </div>
  );
  return (
    <div className="absolute inset-0 z-30 flex flex-col items-center justify-between bg-[#fbf1d6]/85 py-10">
      <div className="rotate-180">{card}</div>
      <div key={n} className="pop-word marker text-8xl text-[#ffd84d]" style={{ WebkitTextStroke: '6px #1d1a2b', paintOrder: 'stroke fill', textShadow: '0 6px 0 #1d1a2b' }}>
        {n || 'GO!'}
      </div>
      {card}
    </div>
  );
}

/** A result line under each player's button ("You win the round!" / "Too slow!"). */
export function Verdict({ text, good }: { text: string; good: boolean }) {
  return (
    <div key={text} className="pop-word marker px-2 text-center text-2xl" style={{ color: good ? '#1f8a3b' : '#d7263d', ['--tilt' as string]: '0deg' }}>
      {text}
    </div>
  );
}
