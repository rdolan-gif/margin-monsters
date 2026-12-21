// The Evolve panel (under a card in Inspect) and the evolution sequence.
import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { MONSTER, type Card } from '../data/cards';
import { evolve, evolveStatus } from '../engine/evolve';
import { useSave } from '../engine/save';
import { sfx } from '../engine/sfx';
import { goldConfetti, rainbowConfetti } from '../engine/fx';
import { CardView } from './Card';
import { DiscoveryTell, Title } from './Discovery';

export function EvolvePanel({ card, onEvolve }: { card: Card; onEvolve: () => void }) {
  useSave();
  const st = evolveStatus(card);
  if (!st || !st.owned) return null;
  const pct = Math.min(100, (st.have / st.cost) * 100);
  return (
    <div className="mt-3 rounded-xl border-[2.5px] border-ink bg-[#e3f9de] p-2" data-evolve>
      <div className="marker text-lg leading-tight">
        🧬 Evolves into {st.already ? st.monster.name : '???'}
        {st.monster.stage === 3 && <span className="ml-1 text-sm">(final stage!)</span>}
      </div>
      <div className="text-[15px] leading-snug">
        Power it up with {st.cost} spare {st.element.icon} {st.element.name} cards. You keep {MONSTER[card.monster].name}.
      </div>
      <div className="mt-1 flex items-center gap-2">
        <div className="h-3.5 flex-1 overflow-hidden rounded-full border-2 border-ink bg-white">
          <div className="h-full" style={{ width: `${pct}%`, background: st.ready ? '#8ee07a' : st.element.deep }} />
        </div>
        <span className="marker text-base">
          {Math.min(st.have, st.cost)}/{st.cost}
        </span>
      </div>
      <button className={`btn mt-2 w-full !py-2 !text-lg ${st.ready ? 'btn-pink wiggle' : ''}`} disabled={!st.ready} onClick={onEvolve}>
        {st.ready ? '✨ Evolve!' : `Need ${st.cost - st.have} more ${st.element.name} spare${st.cost - st.have === 1 ? '' : 's'}`}
      </button>
    </div>
  );
}

/** The whole sequence: charge up → flash → the new card. Calls onDone with the evolved card. */
export function EvolveScene({ from, onDone }: { from: Card; onDone: (c: Card | null) => void }) {
  const [phase, setPhase] = useState<'charge' | 'reveal'>('charge');
  const [got, setGot] = useState<Card | null>(null);
  const w = Math.min(280, window.innerWidth - 80, (window.innerHeight - 260) * (25 / 35));

  useEffect(() => {
    sfx.unlock();
    sfx.rumble();
    const beats = [0, 500, 900, 1250, 1550, 1800, 2000].map((t) => window.setTimeout(() => sfx.heartbeat(), t));
    const t = window.setTimeout(() => {
      const c = evolve(from);
      if (!c) return onDone(null);
      setGot(c);
      setPhase('reveal');
      sfx.stinger(c.variant === 'holo' ? 'holo' : 'rare');
      sfx.fanfare();
      if (c.variant === 'holo') rainbowConfetti(2200);
      else goldConfetti(1);
      navigator.vibrate?.([30, 40, 80]);
    }, 2300);
    return () => (beats.forEach(clearTimeout), clearTimeout(t));
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const fromName = MONSTER[from.monster].name;
  return createPortal(
    <div className="fixed inset-0 z-[96] flex flex-col items-center justify-center overflow-hidden bg-[#1d1a2b]/95 px-4" onClick={(e) => (e.stopPropagation(), phase === 'reveal' && onDone(got))}>
      {phase === 'charge' ? (
        <>
          <div className="evo-ring" />
          <div className="evo-ring" style={{ animationDelay: '0.5s' }} />
          <div className="marker mb-4 text-center text-2xl text-white">What? {fromName} is evolving!</div>
          <div className="evo-charge">
            <CardView card={from} width={w} />
          </div>
        </>
      ) : (
        got && (
          <>
            <div className="evo-flash" />
            <DiscoveryTell rarity={got.variant === 'holo' ? 'holo' : got.rarity} />
            <div className="relative z-10 mb-3">
              <Title text="EVOLVED!" size={44} fill="#8ee07a" />
            </div>
            <div className="relative z-10 animate-pop">
              <CardView card={got} width={w} interactive />
            </div>
            <div className="marker relative z-10 mt-4 text-center text-xl leading-snug text-white">
              {fromName} evolved into {MONSTER[got.monster].name}!
              {got.variant === 'holo' && <div className="text-[#ffd84d]">✦ And it's a HOLO! ✦</div>}
            </div>
            <div className="relative z-10 mt-2 text-base text-white/70">Tap to continue</div>
          </>
        )
      )}
    </div>,
    document.body,
  );
}
