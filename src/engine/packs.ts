import { CARDS, RARITY, type Card, type Rarity } from '../data/cards';

const byRarity = (r: Rarity) => CARDS.filter((c) => c.rarity === r);
const pick = <T,>(a: T[]) => a[Math.floor(Math.random() * a.length)];

/** Hit-slot odds: the fifth card is always Rare or better. */
export const HIT_ODDS: [Rarity, number][] = [
  ['secret', 0.025],
  ['fullart', 0.06],
  ['holo', 0.14],
  ['rare', 1],
];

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
export function makePack(opts: { first?: boolean } = {}): Card[] {
  const out: Card[] = [];
  const take = (pool: Card[]) => {
    const fresh = pool.filter((c) => !out.some((o) => o.id === c.id));
    const c = pick(fresh.length ? fresh : pool);
    out.push(c);
  };
  for (let i = 0; i < 3; i++) take(byRarity(Math.random() < 0.18 ? 'uncommon' : 'common'));
  take(byRarity('uncommon'));
  if (opts.first) out.push(CARDS.find((c) => c.id === 'jackdaw-1')!);
  else take(byRarity(rollHit()));
  return out;
}

export const bestOf = (cards: Card[]) => cards.reduce((b, c) => (RARITY[c.rarity].rank > RARITY[b.rarity].rank ? c : b), cards[0]);
