// The daily challenge: one small goal a day, the same on every phone (it's picked from the date),
// so you can race each other. Finishing it pays tokens, and every 3rd day in a row pays a pack.
import { CARD, MONSTER } from '../data/cards';
import { ELEMENTS, WHEEL, type Element } from '../data/elements';
import { addPacks, addTokens, getSave, patch, today } from './save';

export const CHALLENGE_TOKENS = 50;
/** Every this-many days in a row also pays a whole pack. */
export const STREAK_PACK_EVERY = 3;

export type Dest = 'play' | 'packs';

export interface Challenge {
  text: string;
  goal: number;
  icon: string;
  go: Dest;
  /** How much an event moves this challenge on (0 = not at all). `set` means progress = max(progress, n). */
  on: (e: ChallengeEvent) => { add?: number; set?: number } | null;
}

export type ChallengeEvent =
  | { type: 'game'; game: string; score: number; boards?: number; streak?: number; combo?: number }
  | { type: 'duo'; game: string }
  | { type: 'pack'; ids: string[]; isNew: boolean[] };

const SOLO_NAMES: Record<string, string> = { catch: 'Pencil Case Catch', pairs: 'Peek Pairs', dash: 'Element Dash' };

const score = (game: string, target: number): Challenge => ({
  text: `Score ${target} in ${SOLO_NAMES[game]}`,
  goal: target,
  icon: '🎯',
  go: 'play',
  on: (e) => (e.type === 'game' && e.game === game ? { set: e.score } : null),
});

const pullElement = (el: Element, n: number): Challenge => ({
  text: `Pull ${n} ${ELEMENTS[el].icon} ${ELEMENTS[el].name} card${n > 1 ? 's' : ''} from packs`,
  goal: n,
  icon: ELEMENTS[el].icon,
  go: 'packs',
  on: (e) => (e.type === 'pack' ? { add: e.ids.filter((id) => MONSTER[CARD[id]?.monster]?.element === el).length } : null),
});

/** Built fresh each call so element picks vary by day. */
function pool(r: () => number): Challenge[] {
  const el = WHEEL[Math.floor(r() * WHEEL.length)];
  return [
    score('catch', 250),
    score('catch', 400),
    score('pairs', 250),
    score('pairs', 400),
    score('dash', 200),
    score('dash', 350),
    pullElement(el, 2),
    {
      text: 'Find 2 cards you haven’t got yet',
      goal: 2,
      icon: '🆕',
      go: 'packs',
      on: (e) => (e.type === 'pack' ? { add: e.isNew.filter(Boolean).length } : null),
    },
    { text: 'Open 2 packs', goal: 2, icon: '🎴', go: 'packs', on: (e) => (e.type === 'pack' ? { add: 1 } : null) },
    {
      text: 'Play 3 solo games',
      goal: 3,
      icon: '🎮',
      go: 'play',
      on: (e) => (e.type === 'game' && e.game in SOLO_NAMES ? { add: 1 } : null),
    },
    { text: 'Play a 2-player game with someone', goal: 1, icon: '👯', go: 'play', on: (e) => (e.type === 'duo' ? { add: 1 } : null) },
    {
      text: 'Get a streak of 8 in Element Dash',
      goal: 8,
      icon: '🔥',
      go: 'play',
      on: (e) => (e.type === 'game' && e.game === 'dash' ? { set: e.streak ?? 0 } : null),
    },
    {
      text: 'Clear 2 boards in one game of Peek Pairs',
      goal: 2,
      icon: '🧠',
      go: 'play',
      on: (e) => (e.type === 'game' && e.game === 'pairs' ? { set: e.boards ?? 0 } : null),
    },
    {
      text: 'Get a ×4 combo in Pencil Case Catch',
      goal: 4,
      icon: '✏️',
      go: 'play',
      on: (e) => (e.type === 'game' && e.game === 'catch' ? { set: e.combo ?? 0 } : null),
    },
  ];
}

/** A small seeded random generator, so every phone picks the same challenge on the same day. */
function seeded(seed: string) {
  let h = 2166136261;
  for (const ch of seed) h = Math.imul(h ^ ch.charCodeAt(0), 16777619);
  return () => {
    h = Math.imul(h ^ (h >>> 15), 2246822507);
    h = Math.imul(h ^ (h >>> 13), 3266489909);
    return ((h ^= h >>> 16) >>> 0) / 4294967296;
  };
}

function pickFor(day: string) {
  const r = seeded('mm-challenge-' + day);
  const p = pool(r);
  return { p, i: Math.floor(r() * p.length) };
}

const dayKey = (d: Date) => `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;

export function challengeFor(day: string): Challenge {
  const { p, i } = pickFor(day);
  // never the same kind of challenge two days running
  const [y, m, d] = day.split('-').map(Number);
  const prev = pickFor(dayKey(new Date(y, m - 1, d - 1))).i;
  return p[i === prev ? (i + 1) % p.length : i];
}

/** Today's challenge and how far you've got. */
export function todaysChallenge() {
  const day = today();
  const c = challengeFor(day);
  const s = getSave().challenge;
  const progress = s.day === day ? Math.min(c.goal, s.progress) : 0;
  return { challenge: c, progress, done: progress >= c.goal, claimed: s.day === day && s.claimed };
}

/** Feeds a game result or pack into today's challenge. Returns true if this event completed it. */
export function reportChallenge(e: ChallengeEvent) {
  const day = today();
  const c = challengeFor(day);
  const s = getSave().challenge;
  const cur = s.day === day ? s.progress : 0;
  if (cur >= c.goal) return false;
  const step = c.on(e);
  if (!step) return false;
  const next = Math.min(c.goal, step.set !== undefined ? Math.max(cur, step.set) : cur + (step.add ?? 0));
  if (next === cur) return false;
  patch(() => ({ challenge: { day, progress: next, claimed: false } }));
  return next >= c.goal;
}

const yesterday = () => {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
};

/** The streak as it stands today (broken if you missed yesterday). */
export function currentStreak() {
  const st = getSave().challengeStreak;
  return st.last === today() || st.last === yesterday() ? st.count : 0;
}

/** Claims the reward. Returns what was paid, or null if there's nothing to claim. */
export function claimChallenge() {
  const t = todaysChallenge();
  if (!t.done || t.claimed) return null;
  const day = today();
  const streak = currentStreak() + 1;
  const pack = streak % STREAK_PACK_EVERY === 0;
  patch((s) => ({ challenge: { ...s.challenge, day, claimed: true }, challengeStreak: { count: streak, last: day } }));
  addTokens(CHALLENGE_TOKENS);
  if (pack) addPacks(1);
  return { tokens: CHALLENGE_TOKENS, pack, streak };
}
