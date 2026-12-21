// Short typeable codes for trading between phones with no server. Bytes → Crockford base32
// (no I, L, O or U, so nothing is mistaken for 1 or 0), grouped in fours, with a 2-byte checksum
// so a typo is caught instead of trading the wrong card.
import { CARD, CARDS, SHINIES, type Card } from '../data/cards';

const ALPHABET = '0123456789ABCDEFGHJKMNPQRSTVWXYZ';

function checksum(bytes: number[]) {
  let a = 0x1234;
  for (const b of bytes) a = ((a * 31) ^ b) & 0xffff;
  return [a >> 8, a & 0xff];
}

export function encode(bytes: number[]) {
  const all = [...bytes, ...checksum(bytes)];
  let bits = 0;
  let value = 0;
  let out = '';
  for (const b of all) {
    value = (value << 8) | b;
    bits += 8;
    while (bits >= 5) {
      out += ALPHABET[(value >> (bits - 5)) & 31];
      bits -= 5;
    }
  }
  if (bits > 0) out += ALPHABET[(value << (5 - bits)) & 31];
  return out.match(/.{1,4}/g)!.join('-');
}

/** Returns the bytes, or null if the code is mistyped. */
export function decode(code: string): number[] | null {
  const clean = code
    .toUpperCase()
    .replace(/[O]/g, '0')
    .replace(/[IL]/g, '1')
    .replace(/[^0-9A-Z]/g, '');
  let bits = 0;
  let value = 0;
  const out: number[] = [];
  for (const ch of clean) {
    const v = ALPHABET.indexOf(ch);
    if (v < 0) return null;
    value = ((value << 5) | v) & 0xffff;
    bits += 5;
    if (bits >= 8) {
      out.push((value >> (bits - 8)) & 0xff);
      bits -= 8;
    }
  }
  if (out.length < 3) return null;
  const body = out.slice(0, -2);
  const [c1, c2] = checksum(body);
  if (out[out.length - 2] !== c1 || out[out.length - 1] !== c2) return null;
  return body;
}

// ── stable card keys: the set number plus holo/shiny flags, so codes survive set updates
export const cardKey = (c: Card) => c.num * 4 + (c.variant === 'holo' ? 1 : 0) + (c.shiny ? 2 : 0);
const BY_KEY = new Map<number, Card>([...CARDS, ...SHINIES].map((c) => [cardKey(c), c]));
export const cardByKey = (k: number) => BY_KEY.get(k);

/** Every collectable card in a fixed order, for binder bitsets. */
export const ALL_ORDERED = [...CARDS, ...SHINIES].sort((a, b) => cardKey(a) - cardKey(b));
/** Two bytes that change whenever the card list changes, so codes from different game versions are spotted. */
export const SET_STAMP: [number, number] = (() => {
  let a = 0x2468;
  for (const c of ALL_ORDERED) for (const ch of c.id) a = ((a * 33) ^ ch.charCodeAt(0)) & 0xffff;
  return [a >> 8, a & 0xff];
})();
export const sameSet = (b: number[], at: number) => b[at] === SET_STAMP[0] && b[at + 1] === SET_STAMP[1];
export const cardIdsToKeys = (ids: string[]) => ids.map((id) => cardKey(CARD[id]));

export function randomBytes(n: number) {
  const a = new Uint8Array(n);
  crypto.getRandomValues(a);
  return [...a];
}
