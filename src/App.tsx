import { useState } from 'react';
import { CARDS, GAME_NAME, MONSTERS, type Card } from './data/cards';
import { TOKENS_PER_PACK, addPacks, bump, bumpMax, claimDaily, getSave, openPack, spendScratch, today, useSave } from './engine/save';
import type { SwapDeal } from './engine/swapshop';
import { Swap } from './components/Swap';
import { TrophyWatcher } from './components/Trophies';
import { InstallHint, Welcome } from './components/Welcome';
import { PACK_KINDS, makePack, type PackKind } from './engine/packs';
import { isMuted, setMuted, sfx } from './engine/sfx';
import { MonsterImg, warmUp } from './doodle/render';
import { SCENES } from './doodle/registry';
import { Binder } from './components/Binder';
import { Inspect } from './components/Inspect';
import { PackOpener } from './components/PackOpener';
import { PackWrapper } from './components/PackWrapper';
import { Reward, type RewardInfo } from './components/Reward';
import { Catch } from './games/Catch';
import { SnapDuo, SnapSolo } from './games/Snap';
import { Dash } from './games/Dash';
import { Scratch } from './games/Scratch';
import { PAYOUT } from './engine/economy';

type Tab = 'packs' | 'play' | 'swap' | 'binder';
type Game = 'catch' | 'snap' | 'duo' | 'dash' | 'scratch' | null;

// draw every monster in the background shortly after start-up
setTimeout(() => warmUp([...MONSTERS.map((m) => m.id), ...Object.keys(SCENES).map((id) => 'scene:' + id)]), 2500);

export default function App() {
  const save = useSave();
  const [tab, setTab] = useState<Tab>('packs');
  const [inspect, setInspect] = useState<Card | null>(null);
  const [pack, setPack] = useState<{ cards: Card[]; isNew: boolean[]; key: number; kind: PackKind } | null>(null);
  const [kind, setKindState] = useState<PackKind>(() => {
    try {
      return (localStorage.getItem('mm-pack-kind') as PackKind) || 'standard';
    } catch {
      return 'standard';
    }
  });
  const setKind = (k: PackKind) => {
    setKindState(k);
    try {
      localStorage.setItem('mm-pack-kind', k);
    } catch {
      /* ignore */
    }
  };
  const [game, setGame] = useState<Game>(null);
  const [gameKey, setGameKey] = useState(0);
  const [reward, setReward] = useState<RewardInfo | null>(null);
  const [muted, setMute] = useState(isMuted());

  const startPack = (extra?: SwapDeal['pack']) => {
    if (getSave().packs <= 0) return;
    sfx.unlock();
    sfx.select();
    const first = getSave().opened === 0 && !extra;
    const k: PackKind = first ? 'standard' : extra ? extra.kind ?? 'standard' : kind;
    const cards = makePack({ first, kind: k, ...extra });
    const isNew = cards.map((c, i) => !getSave().cards[c.id] && cards.findIndex((o) => o.id === c.id) === i);
    setPack({ cards, isNew, key: Date.now(), kind: k });
    setTab('packs');
  };

  const play = (g: Game) => {
    if (g === 'scratch' && !spendScratch()) return;
    sfx.unlock();
    sfx.select();
    setReward(null);
    setGame(g);
    setGameKey((k) => k + 1);
  };

  const endGame = (info: Omit<RewardInfo, 'id'>) => {
    setGame(null);
    setReward({ ...info, id: Date.now() });
  };

  return (
    <div className="paper min-h-[100dvh]">
      {/* top bar */}
      <div className="safe-top sticky top-0 z-30 flex items-center justify-between gap-2 bg-[#fdf8e8]/90 px-3 py-2 backdrop-blur-sm">
        <div className="flex items-center gap-2">
          <div key={save.packs} className="marker flex animate-pop items-center gap-1 rounded-lg border-[3px] border-ink bg-[#ff9fd8] px-2 pt-1 text-lg" title="Unopened packs">
            🎴 {save.packs}
          </div>
          <div className="relative h-7 w-24 overflow-hidden rounded-lg border-[3px] border-ink bg-white" title="Tokens to the next pack">
            <div className="h-full bg-[#fff35c] transition-[width] duration-700 ease-out" style={{ width: `${(save.tokens / TOKENS_PER_PACK) * 100}%` }} />
            <div className="absolute inset-0 grid place-items-center text-sm leading-none">{save.tokens}/100</div>
          </div>
        </div>
        <button
          className="text-2xl"
          aria-label={muted ? 'Sound off' : 'Sound on'}
          onClick={() => {
            setMuted(!muted);
            setMute(!muted);
          }}
        >
          {muted ? '🔇' : '🔊'}
        </button>
      </div>

      <main className="pb-28">
        {pack && (
          <div className={`mx-auto max-w-[440px] px-2 pt-2 ${tab === 'packs' ? '' : 'hidden'}`}>
            <PackOpener
              key={pack.key}
              cards={pack.cards}
              isNew={pack.isNew}
              onRip={() => openPack(pack.cards.map((c) => c.id))}
              onInspect={setInspect}
              packsLeft={save.packs}
              onNext={() => startPack()}
              kind={pack.kind}
              onDone={() => {
                setPack(null);
                if (getSave().packs === 0) setTab('binder');
              }}
            />
          </div>
        )}
        {tab === 'packs' && !pack && <Home onOpen={() => startPack()} onPlay={() => setTab('play')} kind={kind} setKind={setKind} />}
        {tab === 'play' && <PlayMenu onPlay={play} />}
        {tab === 'swap' && (
          <Swap
            onInspect={setInspect}
            onSwapPack={(deal) => {
              // the Swap Shop's pack is opened straight away
              addPacks(1);
              startPack(deal.pack);
            }}
          />
        )}
        {tab === 'binder' && <Binder onInspect={setInspect} />}
      </main>

      <nav className="tabs">
        {(
          [
            ['packs', '🎴 Packs', '#ff9fd8'],
            ['play', '🎮 Play', '#a8f0a0'],
            ['swap', '🤝 Swap', '#fff35c'],
            ['binder', '📒 Binder', '#9fe3ff'],
          ] as const
        ).map(([k, label, bg]) => (
          <button
            key={k}
            className="tab relative"
            aria-selected={tab === k}
            style={{ background: bg }}
            onClick={() => {
              sfx.unlock();
              sfx.click();
              setTab(k);
            }}
          >
            {label}
            {k === 'packs' && save.packs > 0 && !pack && <span className="badge">{save.packs}</span>}
            {k === 'binder' && save.fresh.length > 0 && <span className="badge">{save.fresh.length}</span>}
          </button>
        ))}
      </nav>

      <TrophyWatcher />
      {!save.seenIntro && <Welcome />}
      {inspect && <Inspect card={inspect} onClose={() => setInspect(null)} />}

      {game === 'catch' && (
        <Catch
          key={gameKey}
          onQuit={() => setGame(null)}
          onEnd={(score, x) =>
            (bumpMax('catchCombo', Math.min(5, x.bestCombo)),
            endGame({ game: 'catch', title: "TIME'S UP!", score, tokens: PAYOUT.catch(score), scored: true, lines: x.bestCombo > 1 ? [`Best combo ×${Math.min(5, x.bestCombo)}`] : undefined }))
          }
        />
      )}
      {game === 'snap' && <SnapSolo key={gameKey} onQuit={() => setGame(null)} onEnd={(score) => endGame({ game: 'snap', title: 'SNAPPED!', score, tokens: PAYOUT.snap(score), scored: true })} />}
      {game === 'duo' && (
        <SnapDuo
          key={gameKey}
          onQuit={() => setGame(null)}
          onEnd={(winner, wins) =>
            (bump('duoGames'), endGame({
              game: 'duo',
              title: `PLAYER ${winner} WINS!`,
              score: Math.max(...wins),
              tokens: PAYOUT.duo(winner === 1),
              lines: [`Piles: ${wins[0]} – ${wins[1]}`, winner === 1 ? 'Winner bonus! (tokens go to this phone)' : 'Tokens go to this phone. Rematch?'],
            }))
          }
        />
      )}
      {game === 'dash' && (
        <Dash
          key={gameKey}
          onQuit={() => setGame(null)}
          onEnd={(score, x) => (bumpMax('dashStreak', x.best), endGame({ game: 'dash', title: 'DASHED!', score, tokens: PAYOUT.dash(score), scored: true, lines: x.best > 1 ? [`Best streak ×${x.best}`] : undefined }))}
        />
      )}
      {game === 'scratch' && (
        <Scratch
          key={gameKey}
          onQuit={() => setGame(null)}
          onEnd={(won, panels) => (won && bump('scratchWins'), endGame({ game: 'scratch', title: won ? 'WINNER!' : 'SO CLOSE!', score: panels, scoreLabel: won ? '3 in a row!' : 'Back tomorrow!', tokens: PAYOUT.scratch(panels), prize: won ? 1 : 0, noAgain: true }))}
        />
      )}
      {reward && (
        <Reward
          key={reward.game + gameKey}
          info={reward}
          onAgain={() => play(reward.game as Game)}
          onPacks={() => {
            setReward(null);
            startPack();
          }}
          onBack={() => {
            setReward(null);
            setTab('play');
          }}
        />
      )}
    </div>
  );
}

function Home({ onOpen, onPlay, kind, setKind }: { onOpen: () => void; onPlay: () => void; kind: PackKind; setKind: (k: PackKind) => void }) {
  const save = useSave();
  const owned = CARDS.filter((c) => save.cards[c.id]).length;
  const dailyReady = save.lastDaily !== today();
  return (
    <div className="mx-auto flex max-w-[440px] flex-col items-center px-4 pt-1">
      <h1
        className="marker mt-1 text-center text-[clamp(44px,14vw,64px)] leading-[0.85] text-[#fff35c]"
        style={{ WebkitTextStroke: '7px #1d1a2b', paintOrder: 'stroke fill', textShadow: '4px 5px 0 #1d1a2b', transform: 'rotate(-4deg)' }}
      >
        {GAME_NAME.split(' ').map((w) => (
          <div key={w}>{w}</div>
        ))}
      </h1>
      <div className="relative -mb-4 -mt-1 w-[min(56vw,230px)]">
        <MonsterImg id="jackdaw" className="w-full animate-bob" />
        <div className="note absolute right-0 top-[6%] max-w-[130px] rotate-6 px-2 py-1 text-center text-base leading-tight">
          {save.opened === 0 ? 'Oi! Rip a pack. I\'m in the first one…' : `${owned}/${CARDS.length} collected!`}
        </div>
      </div>

      {save.packs > 0 && save.opened > 0 && (
        <div className="mt-3 flex flex-wrap justify-center gap-1.5" role="tablist" aria-label="Pack type">
          {PACK_KINDS.map((p) => (
            <button
              key={p.kind}
              role="tab"
              aria-selected={kind === p.kind}
              className={`rounded-lg border-[2.5px] border-ink px-2.5 pb-0.5 pt-1 text-base leading-tight transition ${kind === p.kind ? 'marker -rotate-2 bg-[#fff35c] shadow-[2px_3px_0_#1d1a2b]' : 'bg-white/70'}`}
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
        <button className="relative mt-3 flex flex-col items-center" onClick={onOpen}>
          <div key={kind} className="pack animate-pop" style={{ width: 'min(44vw, 170px)' }}>
            <PackWrapper small kind={save.opened === 0 ? 'standard' : kind} />
          </div>
          {save.opened > 0 && <div className="mt-2 text-base opacity-75">{PACK_KINDS.find((p) => p.kind === kind)?.blurb}</div>}
          <div className="btn btn-pink btn-big mt-4">
            Rip a pack! <span className="text-lg">({save.packs})</span>
          </div>
        </button>
      ) : (
        <div className="note mt-6 max-w-[300px] -rotate-1 p-4 text-center text-xl">
          No packs left! Play a mini-game to earn tokens. 100 tokens = 1 pack.
          <button className="btn btn-green mt-3" onClick={onPlay}>
            🎮 Play
          </button>
        </div>
      )}

      {dailyReady && (
        <button
          className="btn btn-yellow mt-5"
          onClick={() => {
            if (claimDaily()) {
              sfx.unlock();
              sfx.fanfare();
            }
          }}
        >
          🎁 Free daily pack!
        </button>
      )}
      <InstallHint />
    </div>
  );
}

function PlayMenu({ onPlay }: { onPlay: (g: Game) => void }) {
  const save = useSave();
  const games: { id: Game; title: string; blurb: string; time: string; bg: string; mon: string; best?: string }[] = [
    { id: 'catch', title: 'Pencil Case Catch', blurb: 'Catch falling monsters, dodge the ink blots. Same element in a row = combo!', time: '30 sec', bg: '#ffd0e6', mon: 'puffin', best: 'catch' },
    { id: 'snap', title: 'Snap!', blurb: 'Slam SNAP when the top two cards match. Fast!', time: '20 sec', bg: '#fff3a6', mon: 'pigeon', best: 'snap' },
    { id: 'dash', title: 'Element Dash', blurb: 'A monster charges! Tap the element that beats it. Faster and faster…', time: '30 sec', bg: '#d4c2ff', mon: 'adder', best: 'dash' },
    { id: 'duo', title: 'Snap! 2 Players', blurb: 'Phone flat on the table. A SNAP button each. First to 3 piles wins!', time: 'Best of 5', bg: '#bfe4ff', mon: 'starling' },
  ];
  return (
    <div className="mx-auto max-w-[440px] px-4 pt-3">
      <h1 className="marker ml-6 -rotate-1 text-4xl">Mini-games</h1>
      <p className="ml-6 text-lg">Every game earns pack tokens. Great rounds earn loads.</p>
      <ScratchTile onPlay={() => onPlay('scratch')} />
      <div className="flex flex-col gap-4 pb-6">
        {games.map((g, i) => (
          <button
            key={g.id}
            className="relative flex items-center gap-3 rounded-2xl border-[3px] border-ink p-3 text-left"
            style={{ background: g.bg, boxShadow: '4px 5px 0 #1d1a2b', transform: `rotate(${i % 2 ? 0.8 : -0.8}deg)` }}
            onClick={() => onPlay(g.id)}
          >
            <MonsterImg id={g.mon} className="h-20 w-20 flex-none" />
            <div className="flex-1">
              <div className="marker text-2xl leading-tight">{g.title}</div>
              <div className="text-base leading-tight">{g.blurb}</div>
              <div className="mt-1 flex gap-3 text-sm opacity-80">
                <span>⏱ {g.time}</span>
                {g.best && <span>🏆 Best: {save.best[g.best] ?? 0}</span>}
              </div>
            </div>
            <div className="marker text-3xl">▶</div>
          </button>
        ))}
      </div>

    </div>
  );
}

function ScratchTile({ onPlay }: { onPlay: () => void }) {
  const save = useSave();
  const ready = save.lastScratch !== today();
  return (
    <button
      className="relative mb-5 mt-4 flex w-full items-center gap-3 rounded-2xl border-[3px] border-dashed border-ink p-3 text-left"
      style={{ background: ready ? '#fff3a6' : '#efeadc', transform: 'rotate(-0.6deg)' }}
      onClick={ready ? onPlay : undefined}
      disabled={!ready}
    >
      <div className="grid h-16 w-16 flex-none place-items-center rounded-xl border-[3px] border-ink bg-[#d9dce6] text-3xl">🎟️</div>
      <div className="flex-1">
        <div className="marker text-2xl leading-tight">Daily Scratch Card</div>
        <div className="text-base leading-tight">{ready ? 'Scratch 3 panels. Match 3 to win a whole pack!' : 'Already scratched today. Back tomorrow!'}</div>
        <div className="mt-1 text-sm opacity-80">⏱ 10 sec · once a day</div>
      </div>
      {ready && <div className="marker text-3xl">▶</div>}
    </button>
  );
}
