import { useEffect, useState } from 'react';
import { MONSTER } from '../data/cards';
import { MonsterImg } from '../doodle/render';
import { TROPHIES, awardTrophies, isDone, rewardLabel, titlesFor, type Trophy } from '../engine/trophies';
import { getSave, patch, useSave } from '../engine/save';
import { sfx } from '../engine/sfx';
import { goldConfetti } from '../engine/fx';

export function Sticker({ id, size = 44, faded }: { id: string; size?: number; faded?: boolean }) {
  return (
    <div
      className="grid flex-none place-items-center overflow-hidden rounded-full border-[3px] border-ink bg-white"
      style={{ width: size, height: size, opacity: faded ? 0.3 : 1, filter: faded ? 'grayscale(1)' : undefined, boxShadow: faded ? undefined : '2px 3px 0 rgba(29,26,43,.35)' }}
    >
      {MONSTER[id] ? <MonsterImg id={id} className="h-[115%] w-[115%] max-w-none" /> : <span style={{ fontSize: size * 0.52 }}>{id}</span>}
    </div>
  );
}

/** Awards any newly completed trophies and shows a toast for each. Lives once, in App. */
export function TrophyWatcher() {
  const save = useSave();
  const [queue, setQueue] = useState<Trophy[]>([]);
  useEffect(() => {
    // reads the live save, so a second run (React dev mode) finds nothing left to award
    const fresh = awardTrophies();
    if (fresh.length) setQueue((q) => [...q, ...fresh.filter((t) => !q.some((x) => x.id === t.id))]);
  }, [save]);
  const t = queue[0];
  useEffect(() => {
    if (!t) return;
    sfx.trophy();
    goldConfetti(0.6);
    const id = window.setTimeout(() => setQueue((q) => q.slice(1)), 2800);
    return () => clearTimeout(id);
  }, [t]);
  if (!t) return null;
  return (
    <div className="pointer-events-none fixed inset-x-0 top-[calc(12px+env(safe-area-inset-top))] z-[95] flex justify-center px-3">
    <button key={t.id} className="note animate-pop pointer-events-auto flex w-full max-w-[380px] items-center gap-3 p-3 text-left" onClick={() => setQueue((q) => q.slice(1))}>
      <Sticker id={t.sticker} size={52} />
      <div className="flex-1">
        <div className="marker text-lg leading-tight">🏆 Trophy: {t.title}!</div>
        <div className="text-base leading-tight">{t.desc}</div>
        <div className="marker text-base text-[#d7263d]">
          {rewardLabel(t)}
          {t.unlocks ? ` · new title: ${t.unlocks}` : ''} · sticker unlocked
        </div>
      </div>
    </button>
    </div>
  );
}

export function TrophyList({ onClose }: { onClose: () => void }) {
  const save = useSave();
  const got = TROPHIES.filter((t) => save.trophies.includes(t.id)).length;
  return (
    <div className="fixed inset-0 z-[70] overflow-y-auto bg-[#1d1a2b]/80 px-4 py-6 backdrop-blur-sm" onClick={onClose}>
      <div className="paper mx-auto max-w-[420px] rounded-2xl border-[3px] border-ink p-4" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between">
          <h2 className="marker text-3xl">🏆 Trophies</h2>
          <span className="marker text-xl">
            {got}/{TROPHIES.length}
          </span>
        </div>
        <div className="mt-3 flex flex-col gap-2">
          {TROPHIES.map((t) => {
            const done = save.trophies.includes(t.id) || isDone(t, save);
            const [a, b] = t.progress(save);
            return (
              <div key={t.id} className="flex items-center gap-3 rounded-xl border-[2.5px] border-ink p-2" style={{ background: done ? '#fff7a8' : '#ffffffaa' }}>
                <Sticker id={t.sticker} faded={!done} />
                <div className="min-w-0 flex-1">
                  <div className="marker text-lg leading-tight">
                    {t.title} {done && '✓'}
                  </div>
                  <div className="text-base leading-tight">{t.desc}</div>
                  {!done && b > 1 && (
                    <div className="mt-1 h-2.5 overflow-hidden rounded-full border-2 border-ink bg-white">
                      <div className="h-full bg-[#a8f0a0]" style={{ width: `${(a / b) * 100}%` }} />
                    </div>
                  )}
                </div>
                <div className="text-right text-sm leading-tight">
                  {t.reward ? `+${t.reward} 🎴` : `+${t.tokens} 🪙`}
                  {t.unlocks && <div className="opacity-70">+ title</div>}
                </div>
              </div>
            );
          })}
        </div>
        <button className="btn mt-4 w-full" onClick={onClose}>
          Close
        </button>
      </div>
    </div>
  );
}

const COLOURS = ['#5b7fe0', '#ef6f9b', '#3f9a6a', '#f2a03d', '#8a6ad8', '#3b3848'];

/** The binder's exercise-book cover: colour, title and every trophy sticker earned. */
export function BinderCover({ pct, height = 200 }: { pct: number; height?: number }) {
  const save = useSave();
  const [edit, setEdit] = useState(false);
  const [list, setList] = useState(false);
  const earned = TROPHIES.filter((t) => save.trophies.includes(t.id));
  // fixed sticker spots round the label
  const spots = [
    [6, 10, -12], [78, 6, 10], [84, 58, -6], [4, 62, 8], [26, 76, -4], [62, 80, 12], [44, 4, 6], [90, 32, -10],
    [16, 38, 14], [70, 40, -14], [36, 86, 6], [54, 64, -8], [2, 84, 10], [86, 84, -12], [24, 2, -6], [60, 20, 8],
    [48, 48, 4], [12, 22, -2], [74, 70, 6], [32, 60, -10], [92, 14, 4], [40, 24, -6],
  ];
  const title = save.cover.title;
  return (
    <div className="mx-2 mt-2">
      <div
        className="relative overflow-hidden rounded-[10px_22px_22px_10px] border-[3px] border-ink"
        style={{
          height,
          // an explorer's journal: textured cover, stitched edge, brass corners
          background: `radial-gradient(circle, rgba(255,255,255,.12) 1px, transparent 1.6px) 0 0 / 10px 10px, linear-gradient(135deg, rgba(255,255,255,.18), rgba(0,0,0,.12)), ${save.cover.colour}`,
          boxShadow: 'inset 0 -6px 0 rgba(0,0,0,.15), 0 6px 0 rgba(29,26,43,.3)',
          outline: '2.5px dashed rgba(255,255,255,.5)',
          outlineOffset: -12,
        }}
      >
        <div className="absolute inset-y-0 left-0 w-4 border-r-[3px] border-ink bg-black/20" />
        {[
          'right-0 top-0 rounded-bl-[14px]',
          'right-0 bottom-0 rounded-tl-[14px]',
        ].map((c) => (
          <div key={c} className={`absolute h-7 w-7 border-[3px] border-ink bg-[#ffcf3a] ${c}`} style={{ margin: -3 }} />
        ))}
        {earned.map((t, i) => {
          const [x, y, r] = spots[i % spots.length];
          return (
            <div key={t.id} className="absolute" style={{ left: `${x}%`, top: `${y}%`, transform: `rotate(${r}deg)` }}>
              <Sticker id={t.sticker} size={40} />
            </div>
          );
        })}
        <div className="absolute left-1/2 top-1/2 w-[62%] -translate-x-1/2 -translate-y-1/2 -rotate-2 rounded-lg border-[3px] border-ink bg-[#fffdf6] px-3 py-2 text-center" style={{ boxShadow: '3px 3px 0 rgba(0,0,0,.25)' }}>
          <div className="marker text-2xl leading-none">My Binder</div>
          {title && <div className="marker mt-1 text-base text-[#d7263d]">★ {title} ★</div>}
          <div className="mt-1 h-3 overflow-hidden rounded-full border-2 border-ink bg-white">
            <div className="h-full bg-[#a8f0a0]" style={{ width: `${pct}%` }} />
          </div>
          <div className="text-sm">{pct}% complete</div>
        </div>
      </div>
      <div className="mt-3 flex gap-2">
        <button className="btn btn-yellow flex-1 !text-base" onClick={() => setList(true)}>
          🏆 Trophies {earned.length}/{TROPHIES.length}
        </button>
        <button className="btn flex-1 !text-base" onClick={() => setEdit(!edit)}>
          ✏️ Cover
        </button>
      </div>
      {edit && (
        <div className="note mt-3 p-3">
          <div className="text-lg">Cover colour</div>
          <div className="mt-1 flex gap-2">
            {COLOURS.map((c) => (
              <button
                key={c}
                aria-label={`Colour ${c}`}
                className="h-10 w-10 rounded-full border-[3px] border-ink"
                style={{ background: c, outline: save.cover.colour === c ? '3px solid #ff5aa8' : undefined, outlineOffset: 2 }}
                onClick={() => patch((s) => ({ cover: { ...s.cover, colour: c } }))}
              />
            ))}
          </div>
          <div className="mt-3 text-lg">Title (earn more with trophies)</div>
          <div className="mt-1 flex flex-wrap gap-1.5">
            {titlesFor(getSave()).map((t) => (
              <button
                key={t || 'none'}
                className={`rounded-lg border-[2.5px] border-ink px-2 pt-0.5 text-base ${save.cover.title === t ? 'marker bg-[#fff35c]' : 'bg-white'}`}
                onClick={() => patch((s) => ({ cover: { ...s.cover, title: t } }))}
              >
                {t || 'No title'}
              </button>
            ))}
          </div>
        </div>
      )}
      {list && <TrophyList onClose={() => setList(false)} />}
    </div>
  );
}
