// Evolving: power a monster up into its next stage by handing in spare cards of the same element.
// You keep the monster you evolved from (the binder needs it), and get the evolved card on top.
import { CARD, CARDS, EVOLUTIONS, MONSTER, type Card } from '../data/cards';
import { ELEMENTS } from '../data/elements';
import { addCards, bump, getSave, removeCards } from './save';
import { spareList } from './swapshop';

/** Same-element spares needed to reach each stage. */
export const EVOLVE_COST: Record<2 | 3, number> = { 2: 5, 3: 8 };
/** Chance that evolving gives the Holo printing instead of the normal one. */
export const HOLO_EVOLVE_ODDS: Record<2 | 3, number> = { 2: 0.15, 3: 0.3 };

const holoOf = (c: Card) => CARD[`${c.monster}-holo`];

/** The main card for a monster: its normal printing (not the holo variant, a shiny or a special). */
export const mainCard = (monster: string) => CARDS.find((c) => c.monster === monster && !c.variant && (c.num <= 120 || c.num > 200));

/** What this card can evolve into, if anything. Only a monster's main card evolves. */
export function evolutionFor(card: Card) {
  // a monster's main card evolves; so does the Holo printing of an evolution
  if (card.shiny) return null;
  if (card.variant && !(card.num > 200)) return null;
  if (!card.variant && mainCard(card.monster)?.id !== card.id) return null;
  const next = EVOLUTIONS.find((m) => m.evolvesFrom === card.monster);
  if (!next) return null;
  const target = mainCard(next.id)!;
  return { target, monster: next, cost: EVOLVE_COST[next.stage ?? 2] };
}

/** Spare copies of this element, cheapest first. */
export const elementSpares = (element: string) => spareList().filter((id) => MONSTER[CARD[id].monster].element === element);

export function evolveStatus(card: Card) {
  const evo = evolutionFor(card);
  if (!evo) return null;
  const save = getSave();
  const el = MONSTER[card.monster].element;
  const have = elementSpares(el).length;
  const holo = holoOf(evo.target);
  const already = !!save.cards[evo.target.id] || !!(holo && save.cards[holo.id]);
  return { ...evo, element: ELEMENTS[el], have, owned: !!save.cards[card.id], already, ready: !!save.cards[card.id] && have >= evo.cost };
}

/** Does it. Returns the evolved card, or null if you can't yet. */
export function evolve(card: Card): Card | null {
  const st = evolveStatus(card);
  if (!st?.ready) return null;
  const paid = elementSpares(MONSTER[card.monster].element).slice(0, st.cost);
  if (!removeCards(paid)) return null;
  const holo = holoOf(st.target);
  const got = holo && Math.random() < HOLO_EVOLVE_ODDS[st.monster.stage ?? 2] ? holo : st.target;
  addCards([got.id]);
  bump('evolves');
  return got;
}
