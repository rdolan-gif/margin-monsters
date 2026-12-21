import { useEffect, useRef, useState } from 'react';
import { TOKENS_PER_PACK, addPacks, addTokens, getSave, setBest } from '../engine/save';
import { verdict } from '../engine/economy';
import { sfx } from '../engine/sfx';
import { goldConfetti } from '../engine/fx';
import { Title } from './Discovery';

const APPLIED = new Map<number, { start: number; best: boolean }>();

export interface RewardInfo {
  id: number;
  game: string;
  title: string;
  score: number;
  tokens: number;
  lines?: string[];
  /** Score counts towards a high score table. */
  scored?: boolean;
  /** Whole packs won outright (the scratch card). */
  prize?: number;
  /** Shown instead of the number (e.g. "3 panels"). */
  scoreLabel?: string;
  /** Once-a-day games can't be replayed straight away. */
  noAgain?: boolean;
}

export function Reward({ info, onAgain, onPacks, onBack }: { info: RewardInfo; onAgain: () => void; onPacks: () => void; onBack: () => void }) {
  // Apply the reward exactly once per round, however many times React renders this.
  let a = APPLIED.get(info.id);
  if (!a) {
    const before = getSave().tokens;
    const isBest = info.scored ? setBest(info.game, info.score) && info.score > 0 : false;
    addTokens(info.tokens);
    if (info.prize) addPacks(info.prize);
    a = { start: before, best: isBest };
    APPLIED.set(info.id, a);
  }
  const start = useRef(a.start);
  const best = a.best;
  const [shown, setShown] = useState(0);
  const [packs, setPacks] = useState(0);

  useEffect(() => {
    const t0 = performance.now();
    const dur = 600 + Math.min(1600, info.tokens * 12);
    let lastStep = -1;
    let raf = 0;
    const step = (now: number) => {
      const k = Math.min(1, (now - t0) / dur);
      const v = Math.round(info.tokens * (1 - Math.pow(1 - k, 2)));
      setShown(v);
      const s = Math.floor(v / 5);
      if (s !== lastStep) {
        lastStep = s;
        sfx.coin(s % 24);
      }
      const crossed = Math.floor((start.current + v) / TOKENS_PER_PACK);
      setPacks((p) => {
        if (crossed > p && k > 0) {
          sfx.fanfare();
          goldConfetti(0.8);
        }
        return Math.max(p, crossed);
      });
      if (k < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const meter = ((start.current + shown) % TOKENS_PER_PACK) / TOKENS_PER_PACK;
  return (
    <div className="paper fixed inset-0 z-50 flex flex-col items-center justify-center gap-5 px-6">
      <Title text={info.title} size={60} fill="#fff35c" tilt={-5} />
      <div className={`marker ${info.scoreLabel ? 'text-3xl' : 'text-5xl'}`}>{info.scoreLabel ?? info.score}</div>
      {best && <div className="marker animate-stamp rounded-md border-[3px] border-[#d7263d] px-3 pt-1 text-2xl text-[#d7263d]">NEW HIGH SCORE!</div>}
      {info.lines?.map((l) => (
        <div key={l} className="text-xl">
          {l}
        </div>
      ))}
      <div className="w-full max-w-[320px]">
        <div className="mb-1 flex justify-between text-xl">
          <span>Pack tokens</span>
          <span className="marker">+{shown}</span>
        </div>
        <div className="relative h-9 overflow-hidden rounded-xl border-[3px] border-ink bg-white">
          <div className="h-full bg-[#fff35c]" style={{ width: `${meter * 100}%`, backgroundImage: 'repeating-linear-gradient(-45deg, transparent 0 8px, rgba(255,255,255,.6) 8px 16px)' }} />
          <div className="absolute inset-0 grid place-items-center text-lg">{Math.round(meter * 100)}/100 to next pack</div>
        </div>
      </div>
      <div className="marker -mt-2 text-xl opacity-80">{info.prize ? 'Jackpot!' : verdict(info.tokens)}</div>
      {!!info.prize && (
        <div className="animate-pop">
          <Title text={`🎁 +${info.prize} PACK PRIZE!`} size={44} fill="#a8f0a0" tilt={-3} />
        </div>
      )}
      {packs > 0 && (
        <div key={packs} className="animate-pop">
          <Title text={`+${packs} PACK${packs > 1 ? 'S' : ''}!`} size={54} fill="#ff9fd8" tilt={4} />
        </div>
      )}
      <div className="mt-2 flex flex-wrap justify-center gap-3">
        {!info.noAgain && (
          <button className="btn btn-green btn-big" onClick={onAgain}>
            Again!
          </button>
        )}
        {getSave().packs > 0 && (
          <button className="btn btn-pink btn-big" onClick={onPacks}>
            Rip packs ({getSave().packs})
          </button>
        )}
        <button className="btn" onClick={onBack}>
          Back
        </button>
      </div>
    </div>
  );
}
