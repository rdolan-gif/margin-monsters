// Local, versioned save. No accounts, no server: everything lives in this phone's localStorage.
import { useSyncExternalStore } from 'react';

export const TOKENS_PER_PACK = 100;
const KEY = 'margin-monsters-save';

export interface Save {
  v: 1;
  cards: Record<string, number>;
  packs: number;
  tokens: number;
  opened: number;
  best: Record<string, number>;
  lastDaily: string;
  /** Day the scratch card was last played (once a day). */
  lastScratch: string;
  /** Cards pulled for the first time but not yet looked at in the binder. */
  fresh: string[];
  /** Counters for trophies: trades, swaps, scratchWins, duoGames, dashStreak... */
  stats: Record<string, number>;
  /** Unlocked trophy ids. */
  trophies: string[];
  /** Cards on hold in trades we've offered but not yet had confirmed. */
  outbox: Offer[];
  /** Trade ids we've already received, so a code can't be used twice. */
  redeemed: string[];
  /** Binder cover look. */
  cover: { colour: string; title: string };
  /** Has seen Snatchdaw's welcome. */
  seenIntro: boolean;
  /** Who you are on your friend card. */
  profile: { id: string; name: string; avatar: number };
  /** Friends added by scanning their friend card (a snapshot of their album at that moment). */
  friends: Friend[];
  /** Today's daily challenge progress (the challenge itself comes from the date). */
  challenge: { day: string; progress: number; claimed: boolean };
  /** Days in a row with the daily challenge done. */
  challengeStreak: { count: number; last: string };
}

export interface Friend {
  /** The player id from their friend card, so re-scanning updates them instead of adding twice. */
  id: string;
  name: string;
  /** Set number of their favourite monster. */
  avatar: number;
  /** Cards they own, and cards they have spares of (more than one), as of `at`. */
  owned: string[];
  spares: string[];
  at: number;
}

export interface Offer {
  id: string;
  code: string;
  cards: string[];
  at: number;
}

const fresh = (): Save => ({
  v: 1,
  cards: {},
  packs: 3,
  tokens: 0,
  opened: 0,
  best: {},
  lastDaily: '',
  lastScratch: '',
  fresh: [],
  stats: {},
  trophies: [],
  outbox: [],
  redeemed: [],
  cover: { colour: '#5b7fe0', title: '' },
  seenIntro: false,
  profile: { id: '', name: '', avatar: 1 },
  friends: [],
  challenge: { day: '', progress: 0, claimed: false },
  challengeStreak: { count: 0, last: '' },
});

function load(): Save {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return fresh();
    const s = JSON.parse(raw);
    // older saves predate the welcome, so don't show it to players who've already started
    if (s?.v === 1) return { ...fresh(), seenIntro: (s.opened ?? 0) > 0, ...s };
  } catch {
    /* corrupted or blocked storage: start fresh */
  }
  return fresh();
}

let state: Save = load();
const subs = new Set<() => void>();

function commit(next: Save) {
  state = next;
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    /* private mode */
  }
  subs.forEach((f) => f());
}

export const getSave = () => state;
export function useSave() {
  return useSyncExternalStore(
    (f) => {
      subs.add(f);
      return () => subs.delete(f);
    },
    () => state,
  );
}

export const today = () => {
  const d = new Date();
  return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
};

/** Adds tokens and converts every full 100 into a pack. Returns the number of packs earned. */
export function addTokens(n: number) {
  const total = state.tokens + n;
  const packs = Math.floor(total / TOKENS_PER_PACK);
  commit({ ...state, tokens: total % TOKENS_PER_PACK, packs: state.packs + packs });
  return packs;
}

export function addPacks(n: number) {
  commit({ ...state, packs: state.packs + n });
}

export function claimDaily() {
  if (state.lastDaily === today()) return false;
  commit({ ...state, lastDaily: today(), packs: state.packs + 1 });
  return true;
}

/** Spends a pack and adds its cards. Returns which cards were new. */
export function openPack(ids: string[]) {
  const cards = { ...state.cards };
  const isNew: boolean[] = [];
  const fr = new Set(state.fresh);
  for (const id of ids) {
    isNew.push(!cards[id]);
    if (!cards[id]) fr.add(id);
    cards[id] = (cards[id] ?? 0) + 1;
  }
  commit({ ...state, cards, packs: Math.max(0, state.packs - 1), opened: state.opened + 1, fresh: [...fr] });
  return isNew;
}

export function markSeen() {
  if (state.fresh.length) commit({ ...state, fresh: [] });
}

export function setBest(game: string, score: number) {
  const prev = state.best[game] ?? 0;
  if (score > prev) commit({ ...state, best: { ...state.best, [game]: score } });
  return score > prev;
}

export function spendScratch() {
  if (state.lastScratch === today()) return false;
  commit({ ...state, lastScratch: today() });
  return true;
}

/** Low-level update for the engine modules (trades, trophies, swap shop). */
export function patch(fn: (s: Save) => Partial<Save>) {
  commit({ ...state, ...fn(state) });
}

export function bump(stat: string, n = 1) {
  patch((s) => ({ stats: { ...s.stats, [stat]: (s.stats[stat] ?? 0) + n } }));
}

/** Record a stat only if it beats the previous value (e.g. best streak). */
export function bumpMax(stat: string, value: number) {
  if (value > (state.stats[stat] ?? 0)) patch((s) => ({ stats: { ...s.stats, [stat]: value } }));
}

/** Adds cards (e.g. from a trade), marking first-time ones as fresh. */
export function addCards(ids: string[]) {
  const cards = { ...state.cards };
  const fr = new Set(state.fresh);
  const isNew = ids.map((id) => {
    const n = !cards[id];
    if (n) fr.add(id);
    cards[id] = (cards[id] ?? 0) + 1;
    return n;
  });
  commit({ ...state, cards, fresh: [...fr] });
  return isNew;
}

/** Removes cards if they're all owned. Returns false (and changes nothing) otherwise. */
export function removeCards(ids: string[]) {
  const cards = { ...state.cards };
  for (const id of ids) {
    if (!cards[id]) return false;
    cards[id] -= 1;
    if (!cards[id]) delete cards[id];
  }
  commit({ ...state, cards });
  return true;
}
