// Friends, with no server: each player has a friend card (a QR code) holding their name, favourite
// monster, and a snapshot of their album (what they own, and what they have spares of). Scanning a
// friend's card adds them, or refreshes their snapshot if they're already a friend.
import { CARD, CARDS, MONSTER, type Card } from '../data/cards';
import { ALL_ORDERED, SET_STAMP, decode, encode, randomBytes, sameSet } from './codes';
import { getSave, patch, type Friend } from './save';

const FRIEND = 4;
const MAX_NAME = 14;

const hex = (b: number[]) => b.map((x) => x.toString(16).padStart(2, '0')).join('');

/** Makes sure this phone has a player id (created the first time it's needed). */
export function ensureProfile() {
  const p = getSave().profile;
  if (!p.id) patch((s) => ({ profile: { ...s.profile, id: hex(randomBytes(4)) } }));
  return getSave().profile;
}

export function setProfile(name: string, avatar: number) {
  ensureProfile();
  patch((s) => ({ profile: { ...s.profile, name: name.trim().slice(0, MAX_NAME), avatar } }));
}

/** Base card for a set number (for avatars). */
export const cardByNum = (num: number) => CARDS.find((c) => c.num === num && !c.variant);
export const avatarMonster = (num: number) => cardByNum(num)?.monster ?? 'jackdaw';

/** Shrinks mostly-empty bitsets: a mask saying which bytes are non-zero, then just those bytes. */
function squash(bytes: number[]) {
  const mask = new Array(Math.ceil(bytes.length / 8)).fill(0);
  const out: number[] = [];
  bytes.forEach((b, i) => {
    if (b) (mask[i >> 3] |= 1 << (i & 7)), out.push(b);
  });
  return [...mask, ...out];
}
function unsquash(data: number[], len: number) {
  const ml = Math.ceil(len / 8);
  let j = ml;
  return Array.from({ length: len }, (_, i) => (data[i >> 3] & (1 << (i & 7)) ? data[j++] ?? 0 : 0));
}

/** My friend card as a code: id, name, avatar, then my album as two bitsets (owned, spares). */
export function friendCode() {
  const p = ensureProfile();
  const save = getSave();
  const name = [...new TextEncoder().encode(p.name || 'Explorer')].slice(0, 28);
  const n = ALL_ORDERED.length;
  const owned = new Array(Math.ceil(n / 8)).fill(0);
  const spares = new Array(Math.ceil(n / 8)).fill(0);
  ALL_ORDERED.forEach((c, i) => {
    const k = save.cards[c.id] ?? 0;
    if (k > 0) owned[i >> 3] |= 1 << (i & 7);
    if (k > 1) spares[i >> 3] |= 1 << (i & 7);
  });
  const id = p.id.match(/../g)!.map((h) => parseInt(h, 16));
  return encode([FRIEND, ...SET_STAMP, ...id, p.avatar, name.length, ...name, ...squash([...owned, ...spares])]);
}

export type Added = { ok: true; friend: Friend; updated: boolean } | { ok: false; error: string };

/** Adds (or refreshes) a friend from their friend card code. */
export function addFriend(code: string): Added {
  const b = decode(code);
  if (!b) return { ok: false, error: "That code doesn't look right. Try scanning the QR code instead." };
  if (b[0] !== FRIEND) return { ok: false, error: "That's not a friend card. Ask them to show their friend card (Swap → Friends)." };
  if (!sameSet(b, 1)) return { ok: false, error: 'Your games are different versions. Open the game on both phones with signal so they update, then try again.' };
  const id = hex(b.slice(3, 7));
  if (id === ensureProfile().id) return { ok: false, error: "That's your own friend card! Scan theirs instead." };
  const avatar = b[7];
  const nl = b[8];
  const name = new TextDecoder().decode(new Uint8Array(b.slice(9, 9 + nl))) || 'Friend';
  const bytes = Math.ceil(ALL_ORDERED.length / 8);
  const bits = unsquash(b.slice(9 + nl), bytes * 2);
  const ownedBits = bits.slice(0, bytes);
  const spareBits = bits.slice(bytes);
  const owned: string[] = [];
  const spares: string[] = [];
  ALL_ORDERED.forEach((c, i) => {
    if (ownedBits[i >> 3] & (1 << (i & 7))) owned.push(c.id);
    if (spareBits[i >> 3] & (1 << (i & 7))) spares.push(c.id);
  });
  const friend: Friend = { id, name, avatar, owned, spares, at: Date.now() };
  const updated = getSave().friends.some((f) => f.id === id);
  patch((s) => ({ friends: [...s.friends.filter((f) => f.id !== id), friend] }));
  return { ok: true, friend, updated };
}

export function removeFriend(id: string) {
  patch((s) => ({ friends: s.friends.filter((f) => f.id !== id) }));
}

const byNum = (a: Card, b: Card) => a.num - b.num || Number(!!a.shiny) - Number(!!b.shiny);

/** Their spares that I don't have yet. */
export function sparesINeed(f: Friend): Card[] {
  const mine = getSave().cards;
  return f.spares.filter((id) => !mine[id] && CARD[id]).map((id) => CARD[id]).sort(byNum);
}

/** My spares that they don't have yet. */
export function sparesTheyNeed(f: Friend): Card[] {
  const mine = getSave().cards;
  const theirs = new Set(f.owned);
  return Object.entries(mine)
    .filter(([id, n]) => n > 1 && !theirs.has(id) && CARD[id])
    .map(([id]) => CARD[id])
    .sort(byNum);
}

/** Owned map for browsing a friend's album (spares shown as ×2). */
export const friendCards = (f: Friend) => Object.fromEntries(f.owned.map((id) => [id, f.spares.includes(id) ? 2 : 1]));

/** Friends who have a spare of this card. */
export const friendsWithSpare = (cardId: string) => getSave().friends.filter((f) => f.spares.includes(cardId));

export function ago(t: number) {
  const m = Math.round((Date.now() - t) / 60000);
  if (m < 1) return 'just now';
  if (m < 60) return `${m} min ago`;
  const h = Math.round(m / 60);
  if (h < 24) return `${h} hour${h > 1 ? 's' : ''} ago`;
  const d = Math.round(h / 24);
  return `${d} day${d > 1 ? 's' : ''} ago`;
}

export const monsterName = (num: number) => MONSTER[avatarMonster(num)]?.name ?? 'Snatchdaw';
