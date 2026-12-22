// The Home Screen: Snatchdaw welcomes you to the expedition, a shortcut to add the game to your
// phone's home screen, quick ways in, and the expedition map of the three regions.
import { useEffect, useMemo, useState } from 'react';
import { CARDS, GAME_NAME, MONSTER } from '../data/cards';
import type { Region } from '../data/elements';
import { MonsterImg } from '../doodle/render';
import { claimDaily, patch, today, useSave } from '../engine/save';
import { ChallengeCard } from '../components/Challenge';
import { legendHint } from '../engine/legends';
import { canPrompt, isIOS, isStandalone, onInstallChange, promptInstall } from '../engine/install';
import { sfx } from '../engine/sfx';
import { goldConfetti } from '../engine/fx';

export type Dest = 'packs' | 'play' | 'swap' | 'binder';

const INTRO = [
  "Welcome, explorer! I'm Snatchdaw, card No. 001. I'll be your guide. (I'll also be eating your chips.)",
  'There are 120 monsters hiding across Cornwall, Manchester, and Fleetwood & Blackpool. Rip packs to find them!',
  'Out of packs? Play games for tokens: 100 tokens make a pack. Some games are for two players on one phone!',
  'Got spares? Swap them with each other in the Swap tab. It works with no signal!',
];
const JOKES = ['Seen any chips going spare?', "I've never stolen anything. Today.", 'Shiny things go in the binder. Chips go in me.', 'Keep exploring. I can smell a holo nearby.'];

function greeting() {
  const h = new Date().getHours();
  return h < 12 ? 'Morning, explorer!' : h < 18 ? 'Afternoon, explorer!' : 'Evening, explorer!';
}

export function Home({ go }: { go: (d: Dest) => void }) {
  const save = useSave();
  const owned = CARDS.filter((c) => save.cards[c.id]).length;
  const pct = Math.round((owned / CARDS.length) * 100);
  const intro = !save.seenIntro;
  const [step, setStep] = useState(0);
  const [tip, setTip] = useState(0);
  const dailyReady = save.lastDaily !== today();

  const tips = useMemo(() => {
    const t: string[] = [];
    if (save.lastDaily !== today()) t.push('Your free daily pack is waiting! Grab it below.');
    if (save.packs > 0) t.push(`You've got ${save.packs} pack${save.packs > 1 ? 's' : ''} to open. Go on, rip one!`);
    if (save.lastScratch !== today()) t.push("Today's scratch card is ready in Play.");
    if (save.fresh.length) t.push(`${save.fresh.length} new monster${save.fresh.length > 1 ? 's are' : ' is'} waiting in your binder.`);
    if (save.outbox.length) t.push('A trade is waiting for its confirm code in Swap.');
    const lh = legendHint();
    // an awake legend jumps the queue; otherwise the hint is Snatchdaw's second tip
    if (lh) t.splice(lh.startsWith('Something old') ? 0 : Math.min(1, t.length), 0, lh);
    t.push(`${owned} of ${CARDS.length} cards found. ${JOKES[new Date().getDate() % JOKES.length]}`);
    return t;
  }, [save, owned]);

  const say = intro ? INTRO[step] : tip === 0 ? `${greeting()} ${tips[0]}` : tips[tip % tips.length];

  const poke = () => {
    sfx.unlock();
    sfx.boing();
    if (intro) {
      if (step < INTRO.length - 1) setStep(step + 1);
      else patch(() => ({ seenIntro: true }));
    } else setTip((t) => t + 1);
  };

  return (
    <div className="mx-auto flex max-w-[440px] flex-col items-center px-4 pb-6 pt-1">
      {/* title */}
      <h1
        className="marker mt-1 text-center text-[clamp(42px,13vw,60px)] leading-[0.86] text-[#ffd84d]"
        style={{ WebkitTextStroke: '7px #1d1a2b', paintOrder: 'stroke fill', textShadow: '0 6px 0 #1d1a2b' }}
      >
        {GAME_NAME.split(' ').map((w) => (
          <div key={w}>{w}</div>
        ))}
      </h1>
      <div className="marker -mt-1 rounded-full border-[3px] border-ink bg-[#7fd4f2] px-4 pt-1 text-base" style={{ boxShadow: '0 4px 0 #1d1a2b' }}>
        🧭 A Monster Expedition
      </div>

      {/* Snatchdaw, your guide */}
      <div className="relative mt-3 flex w-full items-end gap-1">
        <button className="float relative w-[42%] flex-none" onClick={poke} aria-label="Talk to Snatchdaw">
          <MonsterImg id="jackdaw" className="w-full" />
        </button>
        <div className="note relative mb-10 flex-1 p-3 text-[17px] leading-snug" onClick={poke}>
          {/* speech-bubble tail */}
          <div className="absolute -left-[13px] bottom-6 h-5 w-5 rotate-45 border-b-[3px] border-l-[3px] border-ink bg-[#fff8e6]" />
          <div key={say} className="pop-word" style={{ ['--tilt' as string]: '0deg' }}>
            {say}
          </div>
          {intro ? (
            <button className="btn btn-yellow mt-2 !px-3 !py-1.5 !text-base" onClick={(e) => (e.stopPropagation(), poke())}>
              {step < INTRO.length - 1 ? `Next ▸ ${step + 1}/${INTRO.length}` : "Let's explore!"}
            </button>
          ) : (
            <div className="mt-1 text-sm opacity-60">Tap me for more tips</div>
          )}
        </div>
      </div>

      <InstallCard />

      {dailyReady && (
        <button
          className="btn btn-yellow wiggle mt-4 w-full"
          onClick={() => {
            if (claimDaily()) {
              sfx.unlock();
              sfx.fanfare();
              goldConfetti(0.6);
            }
          }}
        >
          🎁 Claim your free daily pack!
        </button>
      )}

      <ChallengeCard go={go} />

      {/* the four ways in */}
      <div className="mt-4 grid w-full grid-cols-2 gap-3">
        <Tile icon="🎴" title="Open Packs" sub={save.packs ? `${save.packs} to open!` : 'Earn more in Play'} bg="#ff8fc7" onClick={() => go('packs')} badge={save.packs} />
        <Tile icon="🎮" title="Play" sub="Solo & 2-player games" bg="#8ee07a" onClick={() => go('play')} />
        <Tile icon="🤝" title="Swap" sub="Trade with codes" bg="#ffd84d" onClick={() => go('swap')} />
        <Tile icon="📒" title="Binder" sub={`${pct}% found`} bg="#7fd4f2" onClick={() => go('binder')} badge={save.fresh.length} />
      </div>

      <ExpeditionMap onRegion={() => go('binder')} />
      <div className="mt-4 text-xs opacity-50" data-version>
        Version {__BUILD__}
      </div>
    </div>
  );
}

function Tile({ icon, title, sub, bg, onClick, badge }: { icon: string; title: string; sub: string; bg: string; onClick: () => void; badge?: number }) {
  return (
    <button
      className="relative flex flex-col items-start rounded-[20px] border-[3px] border-ink p-3 text-left transition-transform active:translate-y-1"
      style={{ background: bg, boxShadow: 'inset 0 -6px 0 rgba(0,0,0,.13), inset 0 4px 0 rgba(255,255,255,.55), 0 5px 0 #1d1a2b' }}
      onClick={() => {
        sfx.unlock();
        sfx.click();
        onClick();
      }}
    >
      <span className="text-3xl leading-none">{icon}</span>
      <span className="marker mt-1 text-xl leading-tight">{title}</span>
      <span className="text-sm leading-tight opacity-80">{sub}</span>
      {!!badge && <span className="absolute -right-2 -top-2 grid h-7 min-w-7 place-items-center rounded-full border-[2.5px] border-ink bg-[#ff5a5a] px-1.5 text-sm font-black text-white">{badge}</span>}
    </button>
  );
}

/** The Add to Home Screen shortcut (hidden once the game is installed). */
function InstallCard() {
  const [, force] = useState(0);
  const [steps, setSteps] = useState(false);
  useEffect(() => onInstallChange(() => force((n) => n + 1)), []);
  if (isStandalone()) return null;
  const ios = isIOS();
  return (
    <>
      <button
        className="mt-1 flex w-full items-center gap-3 rounded-[20px] border-[3px] border-ink bg-[#c2adff] p-3 text-left transition-transform active:translate-y-1"
        style={{ boxShadow: 'inset 0 -6px 0 rgba(0,0,0,.13), inset 0 4px 0 rgba(255,255,255,.5), 0 5px 0 #1d1a2b' }}
        onClick={async () => {
          sfx.unlock();
          sfx.click();
          if (canPrompt()) {
            if (await promptInstall()) sfx.fanfare();
          } else setSteps(true);
        }}
      >
        <div className="grid h-12 w-12 flex-none place-items-center rounded-2xl border-[3px] border-ink bg-white text-2xl">📲</div>
        <div className="flex-1">
          <div className="marker text-lg leading-tight">Add to Home Screen</div>
          <div className="text-sm leading-tight">Play it like an app, even with no signal</div>
        </div>
        <div className="marker text-2xl">＋</div>
      </button>
      {steps && (
        <div className="fixed inset-0 z-[80] flex items-center justify-center bg-[#1d1a2b]/70 p-5" onClick={() => setSteps(false)}>
          <div className="note w-full max-w-[340px] p-4" onClick={(e) => e.stopPropagation()}>
            <div className="marker text-2xl">📲 Add to Home Screen</div>
            <ol className="mt-3 flex flex-col gap-3 text-lg leading-snug">
              {ios ? (
                <>
                  <li>
                    1. Tap the <b>Share</b> button <span className="inline-block rounded-md border-2 border-ink bg-white px-1.5">⬆︎</span> at the bottom of Safari.
                  </li>
                  <li>
                    2. Scroll down and tap <b>Add to Home Screen</b>.
                  </li>
                  <li>
                    3. Tap <b>Add</b>. Snatchdaw moves onto your home screen!
                  </li>
                </>
              ) : (
                <>
                  <li>
                    1. Tap the browser menu <span className="inline-block rounded-md border-2 border-ink bg-white px-1.5">⋮</span> (top right).
                  </li>
                  <li>
                    2. Tap <b>Add to Home screen</b> or <b>Install app</b>.
                  </li>
                  <li>
                    3. Tap <b>Add</b> / <b>Install</b>. Done!
                  </li>
                </>
              )}
            </ol>
            <button className="btn btn-yellow mt-4 w-full" onClick={() => setSteps(false)}>
              Got it
            </button>
          </div>
        </div>
      )}
    </>
  );
}

const REGIONS: { key: Region; label: string; x: number; y: number }[] = [
  { key: 'fylde', label: 'Fleetwood & Blackpool', x: 92, y: 64 },
  { key: 'manchester', label: 'Manchester', x: 252, y: 78 },
  { key: 'cornwall', label: 'Cornwall', x: 98, y: 182 },
];

/** A cartoon expedition map: three regions, a dotted trail, and how much of each you've found. */
function ExpeditionMap({ onRegion }: { onRegion: (r: Region) => void }) {
  const save = useSave();
  const pct = (r: Region) => {
    const list = CARDS.filter((c) => !c.variant && c.num <= 120 && MONSTER[c.monster].region === r);
    return Math.round((list.filter((c) => save.cards[c.id]).length / list.length) * 100);
  };
  return (
    <div className="mt-6 w-full">
      <div className="marker mb-2 ml-1 text-2xl">🗺️ Expedition map</div>
      <svg viewBox="0 0 340 230" className="w-full rounded-[22px] border-[3px] border-ink" style={{ boxShadow: '0 5px 0 #1d1a2b', background: '#8fd6ee' }}>
        {/* waves */}
        {[[30, 120], [180, 150], [300, 190], [210, 30], [20, 30], [160, 210]].map(([x, y], i) => (
          <path key={i} d={`M${x},${y} q5,-5 10,0 t10,0`} fill="none" stroke="#fff" strokeWidth={2.5} strokeLinecap="round" opacity={0.8} />
        ))}
        {/* the Fylde coast */}
        <path d="M60,30 C90,18 128,24 140,44 C150,62 138,92 112,100 C84,108 58,96 52,76 C46,58 44,40 60,30Z" fill="#f2d98f" stroke="#1d1a2b" strokeWidth={3} />
        <path d="M70,38 C96,30 122,36 130,52 C138,68 128,88 108,92 C86,96 68,88 64,72Z" fill="#9fd47f" />
        {/* the Tower */}
        <path d="M100,66 L106,38 L112,66 Z" fill="#d9654f" stroke="#1d1a2b" strokeWidth={2} />
        <path d="M103,52 L109,52 M102,59 L110,59" stroke="#1d1a2b" strokeWidth={1.4} />
        {/* Manchester */}
        <path d="M200,40 C240,22 300,34 312,64 C322,92 298,120 258,122 C220,124 196,104 192,80 C188,60 186,48 200,40Z" fill="#9fd47f" stroke="#1d1a2b" strokeWidth={3} />
        <rect x={238} y={58} width={26} height={20} fill="#d98a6a" stroke="#1d1a2b" strokeWidth={2} />
        <rect x={258} y={40} width={6} height={20} fill="#c97a5c" stroke="#1d1a2b" strokeWidth={2} />
        <circle cx={226} cy={70} r={5} fill="#ffd23f" stroke="#1d1a2b" strokeWidth={2} />
        {/* Cornwall: the long peninsula */}
        <path d="M12,196 C30,176 70,168 110,164 C150,160 180,150 200,156 C214,162 206,184 184,190 C150,200 110,206 70,212 C40,216 14,214 12,196Z" fill="#9fd47f" stroke="#1d1a2b" strokeWidth={3} />
        <path d="M150,170 L156,158 L162,170" fill="#c9c0b1" stroke="#1d1a2b" strokeWidth={2} />
        {/* the dotted trail between them */}
        <path d="M110,176 C150,130 70,120 96,86 M118,64 C160,40 200,70 238,74" fill="none" stroke="#d7263d" strokeWidth={3} strokeDasharray="2 7" strokeLinecap="round" />
        {/* compass */}
        <g transform="translate(300,196)">
          <circle r={18} fill="#fff8e6" stroke="#1d1a2b" strokeWidth={2.5} />
          <path d="M0,-14 L4,0 L0,14 L-4,0Z" fill="#d7263d" stroke="#1d1a2b" strokeWidth={1.5} />
          <text y={-20} fontSize={10} textAnchor="middle" fontFamily="Lilita One" fill="#1d1a2b">
            N
          </text>
        </g>
        {/* region pins */}
        {REGIONS.map((r) => (
          <g key={r.key} onClick={() => onRegion(r.key)} style={{ cursor: 'pointer' }}>
            <rect x={r.x - 52} y={r.y - 13} width={104} height={26} rx={13} fill="#fff8e6" stroke="#1d1a2b" strokeWidth={2.5} />
            <text x={r.x} y={r.y + 5} fontSize={r.label.length > 12 ? 10 : 13} textAnchor="middle" fontFamily="Lilita One" fill="#1d1a2b">
              {r.label}
            </text>
            <circle cx={r.x + 50} cy={r.y - 14} r={14} fill={pct(r.key) === 100 ? '#ffd84d' : '#ff8fc7'} stroke="#1d1a2b" strokeWidth={2.5} />
            <text x={r.x + 50} y={r.y - 10} fontSize={10} textAnchor="middle" fontFamily="Nunito" fontWeight={900} fill="#1d1a2b">
              {pct(r.key)}%
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
}
