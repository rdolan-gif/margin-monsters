import { useEffect, useRef, useState } from 'react';
import { EvolvePanel, EvolveScene } from './Evolve';
import { MONSTER, RARITY, type Card } from '../data/cards';
import { ELEMENTS, REGIONS } from '../data/elements';
import { Matchups } from './ElementChart';
import { useSave } from '../engine/save';
import { CardView, tiltTo } from './Card';
import { sfx } from '../engine/sfx';
import { SCENES } from '../doodle/registry';

/** Big card view: drag (or tilt the phone) to move the shine, with the flavour text underneath. */
export function Inspect({ card, onClose, onSwap }: { card: Card; onClose: () => void; onSwap?: (c: Card) => void }) {
  const [evolving, setEvolving] = useState(false);
  const save = useSave();
  const m = MONSTER[card.monster];
  const wrap = useRef<HTMLDivElement>(null);
  const w = Math.min(320, window.innerWidth - 56, (window.innerHeight - 260) * (25 / 35));

  useEffect(() => sfx.whoosh(), []);

  useEffect(() => {
    const onTilt = (e: DeviceOrientationEvent) => {
      const el = wrap.current?.querySelector<HTMLElement>('.mm-card');
      if (!el || e.gamma == null || e.beta == null) return;
      const px = Math.max(0, Math.min(1, 0.5 + e.gamma / 50));
      const py = Math.max(0, Math.min(1, 0.5 + (e.beta - 45) / 50));
      tiltTo(el, px, py);
    };
    window.addEventListener('deviceorientation', onTilt);
    return () => window.removeEventListener('deviceorientation', onTilt);
  }, []);

  return (
    <div className="fixed inset-0 z-[70] flex flex-col items-center justify-center overflow-y-auto bg-[#1d1a2b]/80 px-4 py-6 backdrop-blur-sm" onClick={onClose}>
      <div ref={wrap} className="animate-pop" onClick={(e) => e.stopPropagation()}>
        <CardView card={card} width={w} interactive />
      </div>
      <div className="note relative mt-5 w-full max-w-[340px] rotate-1 p-3 pt-2 text-lg leading-snug" onClick={(e) => e.stopPropagation()}>
        <div className="tape -top-3 left-1/2 -translate-x-1/2 -rotate-3" />
        <div className="marker text-xl">
          {m.name} <span className="text-base opacity-70">the {m.animal}</span>
        </div>
        {SCENES[card.id] && <div className="mt-0.5 text-base italic opacity-80">Card art: “{SCENES[card.id].title}”</div>}
        <div className="mt-1">“{m.flavour}”</div>
        <div className="mt-2 flex flex-wrap gap-x-3 text-base opacity-80">
          <span>
            {ELEMENTS[m.element].icon} {ELEMENTS[m.element].name}
          </span>
          <span>
            {REGIONS[m.region].icon} {REGIONS[m.region].name}
          </span>
          <span>{RARITY[card.rarity].name}</span>
          {card.shiny && <span>✨ Shiny colour variant</span>}
          <span>You've got ×{save.cards[card.id] ?? 0}</span>
        </div>
        <Matchups e={m.element} />
        <EvolvePanel card={card} onEvolve={() => setEvolving(true)} />
      </div>
      <button className="btn mt-4" onClick={onClose}>
        Close
      </button>
      {evolving && <EvolveScene from={card} onDone={(c) => (setEvolving(false), c && onSwap?.(c))} />}
    </div>
  );
}
