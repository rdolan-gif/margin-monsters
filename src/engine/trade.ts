// Offline trading between two phones, no server:
//  1. The giver picks cards → an OFFER code. Those cards leave the giver's binder and go "on hold".
//  2. The receiver types (or scans) the offer → gets the cards, and is shown a CONFIRM code.
//  3. The giver types the confirm code → the trade is done and the hold is cleared.
// A code can only be redeemed once per phone, and a giver can cancel an unconfirmed offer to get
// their cards back (only do that if the other phone never took them!).
// Binder compare: a code holding a bitset of everything you own, to see who has what.
import { CARD, MONSTER, type Card } from '../data/cards';
import { ALL_ORDERED, SET_STAMP, cardByKey, cardKey, decode, encode, randomBytes, sameSet } from './codes';
import { addCards, bump, getSave, patch, removeCards } from './save';

const OFFER = 1;
const CONFIRM = 2;
const BINDER = 3;
export const MAX_TRADE = 12;

const hex = (b: number[]) => b.map((x) => x.toString(16).padStart(2, '0')).join('');

// ───────────────────────── giving

export function makeOffer(ids: string[]): { ok: true; code: string; id: string } | { ok: false; error: string } {
  if (!ids.length) return { ok: false, error: 'Pick at least one card to give.' };
  if (ids.length > MAX_TRADE) return { ok: false, error: `Up to ${MAX_TRADE} cards per trade.` };
  if (!removeCards(ids)) return { ok: false, error: "You don't have all of those cards any more." };
  const tid = randomBytes(4);
  const bytes = [OFFER, ...tid, ids.length];
  for (const id of ids) {
    const k = cardKey(CARD[id]);
    bytes.push(k >> 8, k & 0xff);
  }
  const code = encode(bytes);
  const id = hex(tid);
  patch((s) => ({ outbox: [...s.outbox, { id, code, cards: ids, at: Date.now() }] }));
  return { ok: true, code, id };
}

/** The giver types the receiver's confirm code. */
export function confirmOffer(code: string): { ok: true; cards: string[] } | { ok: false; error: string } {
  const b = decode(code);
  if (!b || b[0] !== CONFIRM || b.length !== 5) return { ok: false, error: "That confirm code doesn't look right. Check each letter?" };
  const id = hex(b.slice(1, 5));
  const offer = getSave().outbox.find((o) => o.id === id);
  if (!offer) return { ok: false, error: "That confirm code isn't for any of your trades on this phone." };
  patch((s) => ({ outbox: s.outbox.filter((o) => o.id !== id) }));
  bump('trades');
  return { ok: true, cards: offer.cards };
}

/** Give the cards back to the giver. Only safe if the other phone never redeemed the code. */
export function cancelOffer(id: string) {
  const offer = getSave().outbox.find((o) => o.id === id);
  if (!offer) return;
  patch((s) => ({ outbox: s.outbox.filter((o) => o.id !== id) }));
  addCards(offer.cards);
}

// ───────────────────────── receiving

export type Redeemed = { ok: true; cards: Card[]; isNew: boolean[]; confirm: string } | { ok: false; error: string };

export function redeemOffer(code: string): Redeemed {
  const b = decode(code);
  if (!b) return { ok: false, error: "That code doesn't look right. Check each letter and try again." };
  if (b[0] === CONFIRM) return { ok: false, error: "That's a confirm code. Type it on the phone that gave the cards." };
  if (b[0] === BINDER) return { ok: false, error: "That's a binder code. Use it in Compare binders." };
  if (b[0] !== OFFER) return { ok: false, error: "That isn't a trade code." };
  const tid = b.slice(1, 5);
  const id = hex(tid);
  const confirm = encode([CONFIRM, ...tid]);
  const save = getSave();
  if (save.outbox.some((o) => o.id === id)) return { ok: false, error: "That's your own trade code! Give it to the other phone." };
  if (save.redeemed.includes(id)) return { ok: false, error: `You already got these cards. Their confirm code is ${confirm}.` };
  const n = b[5];
  const cards: Card[] = [];
  for (let i = 0; i < n; i++) {
    const c = cardByKey((b[6 + i * 2] << 8) | b[7 + i * 2]);
    if (!c) return { ok: false, error: 'This code has a card this phone doesn’t know yet. Update the game on both phones.' };
    cards.push(c);
  }
  const isNew = addCards(cards.map((c) => c.id));
  patch((s) => ({ redeemed: [...s.redeemed, id] }));
  bump('trades');
  return { ok: true, cards, isNew, confirm };
}

// ───────────────────────── binder compare

export function binderCode() {
  const owned = getSave().cards;
  const bits = new Array(Math.ceil(ALL_ORDERED.length / 8)).fill(0);
  ALL_ORDERED.forEach((c, i) => {
    if (owned[c.id]) bits[i >> 3] |= 1 << (i & 7);
  });
  return encode([BINDER, ...SET_STAMP, ...bits]);
}

export type Compared = { ok: true; theyHave: Card[]; youHave: Card[]; both: number } | { ok: false; error: string };

export function compareBinder(code: string): Compared {
  const b = decode(code);
  if (!b) return { ok: false, error: "That code doesn't look right. Check each letter and try again." };
  if (b[0] !== BINDER) return { ok: false, error: b[0] === OFFER ? "That's a trade code. Use it in Receive cards." : "That isn't a binder code." };
  if (!sameSet(b, 1)) return { ok: false, error: 'Your games are different versions. Update the game on both phones (open it with signal).' };
  const theirs = new Set<string>();
  ALL_ORDERED.forEach((c, i) => {
    if (b[3 + (i >> 3)] & (1 << (i & 7))) theirs.add(c.id);
  });
  const mine = getSave().cards;
  const byNum = (a: Card, c: Card) => a.num - c.num || Number(!!a.shiny) - Number(!!c.shiny);
  return {
    ok: true,
    theyHave: ALL_ORDERED.filter((c) => theirs.has(c.id) && !mine[c.id]).sort(byNum),
    youHave: ALL_ORDERED.filter((c) => mine[c.id] && !theirs.has(c.id)).sort(byNum),
    both: ALL_ORDERED.filter((c) => mine[c.id] && theirs.has(c.id)).length,
  };
}

/** Spares: copies beyond the first, handy for picking what to give away. */
export const sparesOf = (cards: Record<string, number>) => Object.entries(cards).reduce((a, [, n]) => a + Math.max(0, n - 1), 0);
export const nameOf = (c: Card) => MONSTER[c.monster].name;
