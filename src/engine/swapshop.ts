// The Swap Shop (adapted from PackDraft): hand in spare duplicates for packs with a guarantee.
// Spares are taken commons first, and you always keep at least one of every card.
import { CARD, RARITY, type Rarity } from '../data/cards';
import { bump, getSave, removeCards } from './save';
import type { PackKind } from './packs';

export interface SwapDeal {
  id: string;
  title: string;
  blurb: string;
  cost: number;
  icon: string;
  pack: { hitFloor?: Rarity; shiny?: boolean; kind?: PackKind };
}

export const DEALS: SwapDeal[] = [
  { id: 'booster', title: 'Spare Swap', blurb: 'A Booster pack', cost: 4, icon: '🎴', pack: {} },
  { id: 'holo', title: 'Holo Hunter', blurb: 'A pack with a Holo or better', cost: 12, icon: '✦', pack: { hitFloor: 'holo' } },
  { id: 'shiny', title: 'Shiny Tin', blurb: 'A pack with a guaranteed Shiny', cost: 20, icon: '✨', pack: { shiny: true } },
];

/** Every spare copy, cheapest first (commons, then uncommons...). */
export function spareList(): string[] {
  const out: string[] = [];
  for (const [id, n] of Object.entries(getSave().cards)) for (let i = 1; i < n; i++) out.push(id);
  return out.sort((a, b) => RARITY[CARD[a].rarity].rank - RARITY[CARD[b].rarity].rank || Number(!!CARD[a].shiny) - Number(!!CARD[b].shiny));
}

/** Hands in the spares for a deal. Returns the cards handed in, or null if not enough. */
export function buy(deal: SwapDeal): string[] | null {
  const spares = spareList();
  if (spares.length < deal.cost) return null;
  const paid = spares.slice(0, deal.cost);
  if (!removeCards(paid)) return null;
  bump('swaps');
  return paid;
}
