// The games menu: the daily scratch card, solo games, and 2-player games for one phone.
import { useState } from 'react';
import { MonsterImg } from '../doodle/render';
import { ElementChart } from '../components/ElementChart';
import { ChallengeCard } from '../components/Challenge';
import { CARD, MONSTER } from '../data/cards';
import { REGIONS } from '../data/elements';
import { LEGENDS, legendStatus, type Legend } from '../engine/legends';

function Legends({ onLegend }: { onLegend: (l: Legend) => void }) {
  useSave();
  return (
    <>
      <h2 className="marker mb-1 mt-7 text-2xl">📜 Legends</h2>
      <p className="mb-3 text-[15px] leading-snug opacity-80">A page was torn in three and thrown to the wind…</p>
      <div className="flex flex-col gap-3">
        {LEGENDS.map((l) => {
          const s = legendStatus(l);
          const m = MONSTER[CARD[l.cardId].monster];
          const R = REGIONS[l.region];
          return (
            <button
              key={l.cardId}
              disabled={!s.unlocked}
              onClick={() => onLegend(l)}
              className="flex items-center gap-3 rounded-[20px] border-[3px] border-ink p-3 text-left text-white disabled:opacity-90"
              style={{ background: s.caught ? 'linear-gradient(135deg,#4b3f78,#b8860b)' : '#2c2747', boxShadow: '0 5px 0 #1d1a2b' }}
              data-legend={l.region}
            >
              <MonsterImg id={m.id} className="h-16 w-16 flex-none" style={s.caught ? undefined : { filter: 'brightness(0) drop-shadow(0 0 8px #ffd84d)' }} />
              <div className="min-w-0 flex-1">
                <div className="marker text-xl leading-tight">{s.caught ? m.name : '???'}</div>
                <div className="text-sm leading-tight opacity-90">
                  {s.caught ? `${R.icon} Caught! Face it again any time.` : s.unlocked ? `${R.icon} Something stirs in ${R.short}…` : `${R.icon} Collect ${s.need} ${R.short} cards to wake it (${Math.min(s.have, s.need)}/${s.need})`}
                </div>
              </div>
              <div className="marker grid h-11 w-11 flex-none place-items-center rounded-full border-[3px] border-ink bg-[#ffd84d] text-xl text-ink">{s.unlocked ? '▶' : '🔒'}</div>
            </button>
          );
        })}
      </div>
    </>
  );
}
import { today, useSave } from '../engine/save';

export type Game = 'catch' | 'pairs' | 'duo' | 'dash' | 'scratch' | 'quickdraw' | 'tug' | 'showdown' | null;

interface Entry {
  id: Game;
  title: string;
  blurb: string;
  time: string;
  bg: string;
  mon: string;
  best?: string;
}

const SOLO: Entry[] = [
  { id: 'catch', title: 'Pencil Case Catch', blurb: 'Catch falling monsters, dodge the ink blots. Same element in a row = combo!', time: '30 sec', bg: '#ffc2df', mon: 'puffin', best: 'catch' },
  { id: 'pairs', title: 'Peek Pairs', blurb: 'Peek at the monsters, then find the pairs from memory. Clear the board for a bonus!', time: '45 sec', bg: '#ffe680', mon: 'pigeon', best: 'pairs' },
  { id: 'dash', title: 'Element Dash', blurb: 'A monster charges! Tap the element that beats it. Faster and faster…', time: '30 sec', bg: '#d6c8ff', mon: 'adder', best: 'dash' },
];

const DUO: Entry[] = [
  { id: 'duo', title: 'Snap! Face-off', blurb: 'A SNAP button each. First to slam a match wins the pile!', time: 'First to 3', bg: '#a8e3f7', mon: 'starling' },
  { id: 'quickdraw', title: 'Quick Draw', blurb: 'Wait for it… DRAW! Fastest finger wins. Beware the trick words!', time: 'First to 3', bg: '#ffd0a8', mon: 'jackdaw' },
  { id: 'tug', title: 'Monster Tug of War', blurb: 'Tap like mad to drag the flag over your line!', time: 'Best of 3', bg: '#b8ecb0', mon: 'pony' },
  { id: 'showdown', title: 'Element Showdown', blurb: 'Race to tap the element that beats the monster. Wrong = locked out!', time: 'First to 5', bg: '#e3d6ff', mon: 'cuttlefish' },
];

function Row({ g, onPlay, best }: { g: Entry; onPlay: (g: Game) => void; best?: number }) {
  return (
    <button
      className="relative flex items-center gap-3 rounded-[20px] border-[3px] border-ink p-3 text-left transition-transform active:translate-y-1"
      style={{ background: g.bg, boxShadow: 'inset 0 -6px 0 rgba(0,0,0,.1), inset 0 4px 0 rgba(255,255,255,.5), 0 5px 0 #1d1a2b' }}
      onClick={() => onPlay(g.id)}
    >
      <MonsterImg id={g.mon} className="h-[72px] w-[72px] flex-none" />
      <div className="min-w-0 flex-1">
        <div className="marker text-[22px] leading-tight">{g.title}</div>
        <div className="text-[15px] leading-tight">{g.blurb}</div>
        <div className="mt-1 flex gap-3 text-sm opacity-80">
          <span>⏱ {g.time}</span>
          {best !== undefined && <span>🏆 Best: {best}</span>}
        </div>
      </div>
      <div className="marker grid h-11 w-11 flex-none place-items-center rounded-full border-[3px] border-ink bg-white text-xl">▶</div>
    </button>
  );
}

export function Play({ onPlay, onLegend }: { onPlay: (g: Game) => void; onLegend: (l: Legend) => void }) {
  const save = useSave();
  const ready = save.lastScratch !== today();
  const [chart, setChart] = useState(false);
  return (
    <div className="mx-auto max-w-[440px] px-4 pb-6 pt-2">
      <h1 className="marker text-center text-4xl">Games</h1>
      <p className="text-center text-base opacity-80">Every game earns pack tokens. Great rounds earn loads!</p>

      <button
        className="mt-4 flex w-full items-center gap-3 rounded-[20px] border-[3px] border-dashed border-ink p-3 text-left"
        style={{ background: ready ? '#ffe680' : '#efe6cf' }}
        onClick={ready ? () => onPlay('scratch') : undefined}
        disabled={!ready}
      >
        <div className="grid h-14 w-14 flex-none place-items-center rounded-2xl border-[3px] border-ink bg-[#d9dce6] text-3xl">🎟️</div>
        <div className="flex-1">
          <div className="marker text-xl leading-tight">Daily Scratch Card</div>
          <div className="text-[15px] leading-tight">{ready ? 'Match 3 to win a whole pack!' : 'Scratched today. Back tomorrow!'}</div>
        </div>
        {ready && <div className="marker grid h-11 w-11 place-items-center rounded-full border-[3px] border-ink bg-white text-xl">▶</div>}
      </button>

      <ChallengeCard />

      <button className="btn btn-blue mt-4 w-full !py-2 !text-lg" onClick={() => setChart(true)}>
        📖 Element chart: what beats what?
      </button>
      {chart && (
        <div className="fixed inset-0 z-[80] flex items-center justify-center overflow-y-auto bg-[#1d1a2b]/75 p-4" onClick={() => setChart(false)}>
          <div className="note my-auto w-full max-w-[360px] p-4" onClick={(e) => e.stopPropagation()}>
            <div className="marker mb-2 text-center text-2xl">Element chart</div>
            <ElementChart />
            <button className="btn btn-yellow mt-3 w-full" onClick={() => setChart(false)}>
              Got it!
            </button>
          </div>
        </div>
      )}

      <h2 className="marker mb-2 mt-6 text-2xl">🎮 Solo</h2>
      <div className="flex flex-col gap-4">
        {SOLO.map((g) => (
          <Row key={g.id} g={g} onPlay={onPlay} best={save.best[g.best!] ?? 0} />
        ))}
      </div>

      <h2 className="marker mb-1 mt-7 text-2xl">👯 2 Players, one phone</h2>
      <p className="mb-3 text-[15px] leading-snug opacity-80">Put the phone flat on the table between you. Each player gets the buttons at their end.</p>
      <div className="flex flex-col gap-4">
        {DUO.map((g) => (
          <Row key={g.id} g={g} onPlay={onPlay} />
        ))}
      </div>
      <Legends onLegend={onLegend} />
    </div>
  );
}
