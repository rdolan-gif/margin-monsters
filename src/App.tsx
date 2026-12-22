import { useState } from 'react';
import { EVOLUTIONS, MONSTERS, type Card } from './data/cards';
import { TOKENS_PER_PACK, addPacks, bump, bumpMax, getSave, openPack, spendScratch, useSave } from './engine/save';
import { reportChallenge } from './engine/challenge';
import { ChallengeWatcher } from './components/Challenge';
import { LegendEncounter } from './games/Legend';
import type { Legend } from './engine/legends';
import type { SwapDeal } from './engine/swapshop';
import { Swap } from './components/Swap';
import { TrophyWatcher } from './components/Trophies';
import { isPackKind, makePack, type PackKind } from './engine/packs';
import { isMuted, setMuted, sfx } from './engine/sfx';
import { warmUp } from './doodle/render';
import { SCENES } from './doodle/registry';
import { Binder } from './components/Binder';
import { Inspect } from './components/Inspect';
import { PackOpener } from './components/PackOpener';
import { Reward, type RewardInfo } from './components/Reward';
import { Catch } from './games/Catch';
import { SnapDuo } from './games/Snap';
import { Pairs } from './games/Pairs';
import { Dash } from './games/Dash';
import { Scratch } from './games/Scratch';
import { PAYOUT } from './engine/economy';
import { Home } from './screens/Home';
import { Packs } from './screens/Packs';
import { Play, type Game } from './screens/Play';
import { QuickDraw } from './games/duo/QuickDraw';
import { Tug } from './games/duo/Tug';
import { Showdown } from './games/duo/Showdown';
import type { Who } from './games/duo/DuoKit';

type Tab = 'home' | 'packs' | 'play' | 'swap' | 'binder';

const DUO_NAMES: Record<string, string> = { duo: 'Snap! Face-off', quickdraw: 'Quick Draw', tug: 'Tug of War', showdown: 'Element Showdown' };

// draw every monster in the background shortly after start-up
setTimeout(() => warmUp([...MONSTERS.map((m) => m.id), ...EVOLUTIONS.map((m) => m.id), ...Object.keys(SCENES).map((id) => 'scene:' + id)]), 2500);

export default function App() {
  const save = useSave();
  const [tab, setTab] = useState<Tab>('home');
  const [inspect, setInspect] = useState<Card | null>(null);
  const [pack, setPack] = useState<{ cards: Card[]; isNew: boolean[]; key: number; kind: PackKind } | null>(null);
  const [kind, setKindState] = useState<PackKind>(() => {
    try {
      const k = localStorage.getItem('mm-pack-kind');
      return isPackKind(k) ? k : 'standard';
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
  const [legend, setLegend] = useState<Legend | null>(null);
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

  /** Every 2-player game ends the same way: both players' piles, a winner, tokens for this phone. */
  const endDuo = (g: string, unit: string) => (winner: Who, wins: [number, number]) => {
    bump('duoGames');
    reportChallenge({ type: 'duo', game: g });
    endGame({
      game: g,
      title: `PLAYER ${winner} WINS!`,
      score: Math.max(...wins),
      scoreLabel: `${wins[0]} – ${wins[1]}`,
      tokens: PAYOUT.duo(winner === 1),
      lines: [`${DUO_NAMES[g]}: ${unit} won`, winner === 1 ? 'Winner bonus! (tokens go to this phone)' : 'Tokens go to this phone. Rematch?'],
    });
  };

  return (
    <div className="paper min-h-[100dvh]">
      {/* top bar */}
      <div className="safe-top sticky top-0 z-30 flex items-center justify-between gap-2 bg-[#fbf1d6]/90 px-3 py-2 backdrop-blur-sm">
        <div className="flex items-center gap-2">
          <button key={save.packs} className="marker flex animate-pop items-center gap-1 rounded-full border-[3px] border-ink bg-[#ff8fc7] px-3 pt-1 text-lg" style={{ boxShadow: '0 3px 0 #1d1a2b' }} title="Unopened packs" onClick={() => setTab('packs')}>
            🎴 {save.packs}
          </button>
          <div className="relative h-8 w-28 overflow-hidden rounded-full border-[3px] border-ink bg-white" style={{ boxShadow: '0 3px 0 #1d1a2b' }} title="Tokens to the next pack">
            <div className="h-full bg-[#ffd84d] transition-[width] duration-700 ease-out" style={{ width: `${(save.tokens / TOKENS_PER_PACK) * 100}%` }} />
            <div className="absolute inset-0 grid place-items-center text-[13px] font-black leading-none">🪙 {save.tokens}/100</div>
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
              onRip={() => {
                const ids = pack.cards.map((c) => c.id);
                reportChallenge({ type: 'pack', ids, isNew: openPack(ids) });
              }}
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
        {tab === 'home' && <Home go={setTab} />}
        {tab === 'packs' && !pack && <Packs onOpen={() => startPack()} onPlay={() => setTab('play')} kind={kind} setKind={setKind} />}
        {tab === 'play' && <Play onPlay={play} onLegend={(l) => (sfx.unlock(), sfx.select(), setLegend(l))} />}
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
            ['home', '🏠', 'Home', '#ffd84d'],
            ['packs', '🎴', 'Packs', '#ff8fc7'],
            ['play', '🎮', 'Play', '#8ee07a'],
            ['swap', '🤝', 'Swap', '#ffe680'],
            ['binder', '📒', 'Binder', '#7fd4f2'],
          ] as const
        ).map(([k, icon, label, bg]) => (
          <button
            key={k}
            className="tab"
            aria-selected={tab === k}
            style={{ ['--tab-bg' as string]: bg }}
            onClick={() => {
              sfx.unlock();
              sfx.click();
              setTab(k);
            }}
          >
            <span className="ico">{icon}</span>
            {label}
            {k === 'packs' && save.packs > 0 && !pack && <span className="badge">{save.packs}</span>}
            {k === 'binder' && save.fresh.length > 0 && <span className="badge">{save.fresh.length}</span>}
          </button>
        ))}
      </nav>

      {legend && <LegendEncounter key={legend.cardId} legend={legend} onDone={() => setLegend(null)} />}
      <TrophyWatcher />
      <ChallengeWatcher hidden={!!game || !!legend || (!!pack && tab === 'packs')} />
      {inspect && <Inspect key={inspect.id} card={inspect} onClose={() => setInspect(null)} onSwap={setInspect} />}

      {game === 'catch' && (
        <Catch
          key={gameKey}
          onQuit={() => setGame(null)}
          onEnd={(score, x) =>
            (bumpMax('catchCombo', Math.min(5, x.bestCombo)),
            reportChallenge({ type: 'game', game: 'catch', score, combo: x.bestCombo }),
            endGame({ game: 'catch', title: "TIME'S UP!", score, tokens: PAYOUT.catch(score), scored: true, lines: x.bestCombo > 1 ? [`Best combo ×${Math.min(5, x.bestCombo)}`] : undefined }))
          }
        />
      )}
      {game === 'pairs' && (
        <Pairs
          key={gameKey}
          onQuit={() => setGame(null)}
          onEnd={(score, x) => (reportChallenge({ type: 'game', game: 'pairs', score, boards: x.boards }), endGame({ game: 'pairs', title: "TIME'S UP!", score, tokens: PAYOUT.pairs(score), scored: true, lines: x.boards ? [`${x.boards} board${x.boards === 1 ? '' : 's'} cleared`] : undefined }))}
        />
      )}
      {game === 'duo' && <SnapDuo key={gameKey} onQuit={() => setGame(null)} onEnd={endDuo('duo', 'piles')} />}
      {game === 'quickdraw' && <QuickDraw key={gameKey} onQuit={() => setGame(null)} onEnd={endDuo('quickdraw', 'draws')} />}
      {game === 'tug' && <Tug key={gameKey} onQuit={() => setGame(null)} onEnd={endDuo('tug', 'tugs')} />}
      {game === 'showdown' && <Showdown key={gameKey} onQuit={() => setGame(null)} onEnd={endDuo('showdown', 'points')} />}
      {game === 'dash' && (
        <Dash
          key={gameKey}
          onQuit={() => setGame(null)}
          onEnd={(score, x) => (bumpMax('dashStreak', x.best), reportChallenge({ type: 'game', game: 'dash', score, streak: x.best }), endGame({ game: 'dash', title: 'DASHED!', score, tokens: PAYOUT.dash(score), scored: true, lines: x.best > 1 ? [`Best streak ×${x.best}`] : undefined }))}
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
