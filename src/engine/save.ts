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
}

const fresh = (): Save => ({ v: 1, cards: {}, packs: 3, tokens: 0, opened: 0, best: {}, lastDaily: '', lastScratch: '', fresh: [] });

function load(): Save {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return fresh();
    const s = JSON.parse(raw);
    if (s?.v === 1) return { ...fresh(), ...s };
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
