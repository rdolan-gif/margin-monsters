// Pick a pack (Booster or a region) and rip it.
import { PACK_KINDS, type PackKind } from '../engine/packs';
import { useSave } from '../engine/save';
import { sfx } from '../engine/sfx';
import { PackWrapper } from '../components/PackWrapper';

export function Packs({ onOpen, onPlay, kind, setKind }: { onOpen: () => void; onPlay: () => void; kind: PackKind; setKind: (k: PackKind) => void }) {
  const save = useSave();
  const first = save.opened === 0;
  return (
    <div className="mx-auto flex max-w-[440px] flex-col items-center px-4 pt-2">
      <h1 className="marker text-4xl">Open Packs</h1>
      <p className="text-center text-base leading-snug opacity-80">{first ? 'Your first pack has a special guest inside…' : 'Pick where to explore, then tear it open!'}</p>
      {save.packs > 0 && !first && (
        <div className="mt-3 flex flex-wrap justify-center gap-2" role="tablist" aria-label="Pack type">
          {PACK_KINDS.map((p) => (
            <button
              key={p.kind}
              role="tab"
              aria-selected={kind === p.kind}
              className={`marker rounded-full border-[3px] border-ink px-3 pb-0.5 pt-1.5 text-base leading-tight transition ${kind === p.kind ? 'bg-[#ffd84d] shadow-[0_4px_0_#1d1a2b]' : 'bg-white/80'}`}
              onClick={() => {
                sfx.unlock();
                sfx.click();
                setKind(p.kind);
              }}
            >
              {p.kind === 'fylde' ? 'Fylde' : p.name}
            </button>
          ))}
        </div>
      )}
      {save.packs > 0 ? (
        <button className="relative mt-4 flex flex-col items-center" onClick={onOpen}>
          <div key={kind} className="pack animate-pop float" style={{ width: 'min(56vw, 220px)' }}>
            <PackWrapper small kind={first ? 'standard' : kind} />
          </div>
          {!first && <div className="mt-3 text-base opacity-75">{PACK_KINDS.find((p) => p.kind === kind)?.blurb}</div>}
          <div className="btn btn-pink btn-big mt-4">
            Open a pack! <span className="text-lg">({save.packs})</span>
          </div>
        </button>
      ) : (
        <div className="note mt-6 max-w-[320px] p-4 text-center text-lg leading-snug">
          No packs left! Play games to earn tokens: 100 tokens make a pack.
          <button className="btn btn-green mt-3" onClick={onPlay}>
            🎮 Play
          </button>
        </div>
      )}
    </div>
  );
}
