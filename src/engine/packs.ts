import { CARDS, MONSTER, RARITY, shinyOf, type Card, type Rarity } from '../data/cards';

/** 'standard' is the Set 1 Booster; 'set2' is the Set 2 (Evolutions) Booster. */
export type PackKind = 'standard' | 'set2';

export const PACK_KINDS: { kind: PackKind; name: string; blurb: string }[] = [
  { kind: 'standard', name: 'Set 1 Booster', blurb: 'The 120 Set 1 monsters, plus Holos, Full Arts and Red Pens' },
  { kind: 'set2', name: 'Set 2 Booster', blurb: 'Evolutions! Stage 2s, with a chance of a stage 3 or a Holo' },
];
export const isPackKind = (k: unknown): k is PackKind => PACK_KINDS.some((p) => p.kind === k);

const pick = <T,>(a: T[]) => a[Math.floor(Math.random() * a.length)];

/** Hit-slot odds: the fifth card is always Rare or better. */
export const HIT_ODDS: [Rarity, number][] = [
  ['secret', 0.025],
  ['fullart', 0.06],
  ['holo', 0.14],
  ['rare', 1],
];
/** Chance that any card comes out as its Shiny colour variant. */
export const SHINY_ODDS = 0.016;

function rollHit(): Rarity {
  const r = Math.random();
  let acc = 0;
  for (const [rar, p] of HIT_ODDS) {
    acc += p;
    if (r < acc) return rar;
  }
  return 'rare';
}

/** Five cards: three commons (one may upgrade), one uncommon, one hit. The hit always comes last. */
export function makePack(opts: { first?: boolean; kind?: PackKind; hitFloor?: Rarity; shiny?: boolean } = {}): Card[] {
  const kind = opts.kind ?? 'standard';
  if (kind === 'set2' && !opts.first && !opts.hitFloor && !opts.shiny) {
    const set2 = makeSet2Pack();
    if (set2) return set2;
  }
  const out: Card[] = [];
  const pool = (r: Rarity) => {
    return CARDS.filter((c) => c.rarity === r && c.num <= 200); // Set 1 only
  };
  const take = (cards: Card[]) => {
    const fresh = cards.filter((c) => !out.some((o) => o.id === c.id));
    out.push(pick(fresh.length ? fresh : cards));
  };
  for (let i = 0; i < 3; i++) take(pool(Math.random() < 0.18 ? 'uncommon' : 'common'));
  take(pool('uncommon'));
  if (opts.first) out.push(CARDS.find((c) => c.id === 'jackdaw-1')!);
  else {
    let hit = rollHit();
    // Swap Shop guarantees: re-roll until the hit is at least the floor
    if (opts.hitFloor) while (RARITY[hit].rank < RARITY[opts.hitFloor].rank) hit = rollHit();
    take(pool(hit));
  }
  // the rare shiny swap
  const res = out.map((c) => (Math.random() < SHINY_ODDS ? shinyOf(c) ?? c : c));
  if (opts.shiny && !res.some((c) => c.shiny)) {
    const i = Math.floor(Math.random() * 4);
    res[i] = shinyOf(res[i]) ?? res[i];
  }
  return res;
}

const rankOf = (c: Card) => RARITY[c.rarity].rank + (c.shiny ? 0.5 : 0);
export const bestOf = (cards: Card[]) => cards.reduce((b, c) => (rankOf(c) > rankOf(b) ? c : b), cards[0]);

/** Set 2 odds for the last card: the Holo printing of an evolution, else a stage 3, else another stage 2. */
export const SET2_HIT = { secret: 0.025, fullart: 0.06, holo: 0.12, stage3: 0.3 };

/** Four stage 2 evolutions plus a hit. Returns null if Set 2 has no cards yet. */
function makeSet2Pack(): Card[] | null {
  const evo = CARDS.filter((c) => c.num > 200);
  const stage = (c: Card) => MONSTER[c.monster]?.stage ?? 2;
  const two = evo.filter((c) => !c.variant && c.rarity === 'uncommon' && stage(c) === 2);
  const three = evo.filter((c) => !c.variant && c.rarity === 'rare' && stage(c) === 3);
  const fa = evo.filter((c) => c.rarity === 'fullart');
  const sec = evo.filter((c) => c.rarity === 'secret');
  const holos = evo.filter((c) => c.variant === 'holo');
  if (two.length < 5) return null;
  const out: Card[] = [];
  const take = (cards: Card[]) => {
    const fresh = cards.filter((c) => !out.some((o) => o.id === c.id));
    out.push(pick(fresh.length ? fresh : cards));
  };
  for (let i = 0; i < 4; i++) take(two);
  // the hit: Blue Pen, then Full Art, then a Holo printing, then a stage 3, else another stage 2
  let r = Math.random();
  const tiers: [number, Card[]][] = [[SET2_HIT.secret, sec], [SET2_HIT.fullart, fa], [SET2_HIT.holo, holos], [SET2_HIT.stage3, three]];
  for (const [p, pool] of tiers) {
    if (r < p && pool.length) return take(pool), out;
    r -= p;
  }
  take(two);
  return out;
}
