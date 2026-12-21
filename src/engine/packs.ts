import { CARDS, MONSTER, RARITY, shinyOf, type Card, type Rarity } from '../data/cards';
import type { Region } from '../data/elements';

export type PackKind = 'standard' | Region;

export const PACK_KINDS: { kind: PackKind; name: string; blurb: string }[] = [
  { kind: 'standard', name: 'Booster', blurb: 'Monsters from everywhere' },
  { kind: 'cornwall', name: 'Cornwall', blurb: 'Mostly Cornish monsters' },
  { kind: 'manchester', name: 'Manchester', blurb: 'Mostly Manc monsters' },
  { kind: 'fylde', name: 'Fleetwood & Blackpool', blurb: 'Mostly Fylde monsters' },
];

const pick = <T,>(a: T[]) => a[Math.floor(Math.random() * a.length)];
const regionOf = (c: Card) => MONSTER[c.monster]?.region;

/** Hit-slot odds: the fifth card is always Rare or better. */
export const HIT_ODDS: [Rarity, number][] = [
  ['secret', 0.025],
  ['fullart', 0.06],
  ['holo', 0.14],
  ['rare', 1],
];
/** Chance that any card comes out as its Shiny colour variant. */
export const SHINY_ODDS = 0.016;
/** In a region pack, how often each card comes from that region. */
const REGION_BIAS = 0.85;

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
  const out: Card[] = [];
  const pool = (r: Rarity) => {
    const all = CARDS.filter((c) => c.rarity === r && c.num <= 200); // evolutions come from evolving, not packs
    if (kind === 'standard' || Math.random() > REGION_BIAS) return all;
    const local = all.filter((c) => regionOf(c) === kind);
    return local.length ? local : all;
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
