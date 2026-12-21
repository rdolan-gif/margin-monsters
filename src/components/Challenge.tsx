// The daily challenge card (Home and Games screens) and the "challenge done!" pop-up.
import { useEffect, useRef, useState } from 'react';
import { CHALLENGE_TOKENS, STREAK_PACK_EVERY, claimChallenge, currentStreak, todaysChallenge, type Dest } from '../engine/challenge';
import { useSave } from '../engine/save';
import { sfx } from '../engine/sfx';
import { goldConfetti } from '../engine/fx';

function claim() {
  const r = claimChallenge();
  if (!r) return null;
  sfx.unlock();
  sfx.fanfare();
  goldConfetti(r.pack ? 1 : 0.6);
  return r;
}

const streakLine = (s: number) => {
  const left = STREAK_PACK_EVERY - (s % STREAK_PACK_EVERY);
  return left === STREAK_PACK_EVERY && s > 0 ? `🔥 ${s}-day streak!` : `🔥 ${s}-day streak · ${left} more for a bonus pack`;
};

export function ChallengeCard({ go }: { go?: (d: Dest) => void }) {
  useSave();
  const { challenge: c, progress, done, claimed } = todaysChallenge();
  const streak = currentStreak();
  const [paid, setPaid] = useState<{ pack: boolean } | null>(null);
  const pct = (progress / c.goal) * 100;
  return (
    <div className="relative mt-4 w-full rounded-[20px] border-[3px] border-ink p-3" style={{ background: claimed ? '#e3f9de' : '#fff3a6', boxShadow: '0 5px 0 #1d1a2b' }} data-challenge>
      <div className="flex items-center gap-3">
        <div className="grid h-14 w-14 flex-none place-items-center rounded-2xl border-[3px] border-ink bg-white text-3xl">{claimed ? '✅' : c.icon}</div>
        <div className="min-w-0 flex-1">
          <div className="text-sm font-black uppercase tracking-wide opacity-70">Daily challenge</div>
          <div className="marker text-lg leading-tight">{c.text}</div>
        </div>
      </div>
      {!claimed && (
        <div className="mt-2 flex items-center gap-2">
          <div className="h-4 flex-1 overflow-hidden rounded-full border-[2.5px] border-ink bg-white">
            <div className="h-full transition-[width] duration-500" style={{ width: `${pct}%`, background: done ? '#8ee07a' : '#ffb84d' }} />
          </div>
          <div className="marker min-w-[64px] text-right text-base">
            {progress}/{c.goal}
          </div>
        </div>
      )}
      <div className="mt-2 flex items-center gap-2">
        <div className="flex-1 text-sm leading-tight">
          {claimed ? (paid?.pack ? 'Bonus pack won! Back tomorrow for a new one.' : 'Done! A new challenge tomorrow.') : `Reward: ${CHALLENGE_TOKENS} tokens`}
          <br />
          {streak > 0 && streakLine(streak)}
          {streak === 0 && `Do one every day for a bonus pack every ${STREAK_PACK_EVERY} days`}
        </div>
        {done && !claimed ? (
          <button className="btn btn-pink wiggle !px-4 !py-2 !text-lg" onClick={() => setPaid(claim())}>
            Claim!
          </button>
        ) : (
          !claimed &&
          go && (
            <button className="btn !px-4 !py-2 !text-base" onClick={() => (sfx.click(), go(c.go))}>
              Go ▶
            </button>
          )
        )}
      </div>
    </div>
  );
}

/** Pops up once when today's challenge gets done, wherever you are. */
export function ChallengeWatcher({ hidden }: { hidden?: boolean }) {
  useSave();
  const { challenge: c, done, claimed } = todaysChallenge();
  const shown = useRef<string>('');
  const [open, setOpen] = useState(false);
  const [paid, setPaid] = useState<{ pack: boolean } | null>(null);
  useEffect(() => {
    // only pop up when it completes during this visit (not when it was already done on load)
    if (!shown.current) shown.current = done ? c.text : 'pending';
    else if (done && !claimed && shown.current !== c.text) {
      shown.current = c.text;
      setOpen(true);
      sfx.trophy();
    }
  }, [done, claimed, c.text]);
  useEffect(() => {
    if (!paid) return;
    const id = window.setTimeout(() => (setOpen(false), setPaid(null)), 1800);
    return () => clearTimeout(id);
  }, [paid]);
  if (!open || hidden) return null;
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-[calc(92px+env(safe-area-inset-bottom))] z-[90] flex justify-center px-3">
      <div className="note animate-pop pointer-events-auto flex w-full max-w-[380px] items-center gap-3 p-3">
        <div className="text-4xl">🏅</div>
        <div className="min-w-0 flex-1">
          <div className="marker text-lg leading-tight">{paid ? (paid.pack ? `+${CHALLENGE_TOKENS} tokens and a bonus pack!` : `+${CHALLENGE_TOKENS} tokens!`) : 'Daily challenge done!'}</div>
          <div className="text-sm leading-tight">{c.text}</div>
        </div>
        {!paid && (
          <button className="btn btn-pink !px-3 !py-1.5 !text-base" onClick={() => setPaid(claim())}>
            Claim
          </button>
        )}
        <button className="text-xl opacity-60" aria-label="Close" onClick={() => setOpen(false)}>
          ✕
        </button>
      </div>
    </div>
  );
}
