// The Legends: one per region, earned (never pulled). Own enough of a region's Set 1 cards to unlock
// its Legendary Encounter; win it to get the legendary. Holding all three reunites the Torn Page.
import { CARDS, MONSTER } from '../data/cards';
import type { Element, Region } from '../data/elements';
import { addCards, getSave } from './save';

export const LEGEND_NEED = 25;

export interface Legend {
  region: Region;
  cardId: string;
  /** What it attacks with in the encounter (its own element shows up most). */
  attacks: Element[];
}

export const LEGENDS: Legend[] = [
  { region: 'cornwall', cardId: 'kernowyrm-401', attacks: ['rock', 'rock', 'splash', 'frost', 'blaze'] },
  { region: 'manchester', cardId: 'millstorm-402', attacks: ['zap', 'zap', 'splash', 'gust', 'frost'] },
  { region: 'fylde', cardId: 'lumenwing-403', attacks: ['gust', 'gust', 'blaze', 'zap', 'spook'] },
];
export const TORN_PAGE = 'tornpage-404';

/** Set 1 cards you own from a region (the normal printing of each of its 40 monsters). */
export function regionOwned(region: Region) {
  const cards = getSave().cards;
  return CARDS.filter((c) => c.num <= 120 && !c.variant && MONSTER[c.monster].region === region && cards[c.id]).length;
}

export function legendStatus(l: Legend) {
  const have = regionOwned(l.region);
  const caught = !!getSave().cards[l.cardId];
  return { have, need: LEGEND_NEED, unlocked: have >= LEGEND_NEED, caught };
}

/** Gives the legendary. Returns true if that completed the set and the Torn Page was reunited too. */
export function catchLegend(l: Legend) {
  const cards = getSave().cards;
  if (!cards[l.cardId]) addCards([l.cardId]);
  const all = LEGENDS.every((x) => getSave().cards[x.cardId]);
  if (all && !getSave().cards[TORN_PAGE]) {
    addCards([TORN_PAGE]);
    return true;
  }
  return false;
}

/** Snatchdaw's hints on the Home Screen: cryptic, never naming them. */
export function legendHint(): string | null {
  const s = LEGENDS.map(legendStatus);
  const caught = s.filter((x) => x.caught).length;
  if (getSave().cards[TORN_PAGE]) return 'The Torn Page is whole again. I can sleep at night now. Mostly.';
  if (s.some((x) => x.unlocked && !x.caught)) return 'Something old is stirring… Check the Legends in Play. Bring your best elements.';
  if (caught > 0) return `You found a piece of the Torn Page. ${3 - caught} more ${3 - caught === 1 ? 'is' : 'are'} out there, waiting…`;
  const best = Math.max(...s.map((x) => x.have));
  const hints = [
    'Legend says a page was torn in three and thrown to the wind. I saw where one piece landed. Not telling.',
    'Ever heard rumbling under the Cornish cliffs at night? Me neither. Definitely not. Collect more cards.',
    'They say when it rains in Manchester, something up there is keeping a heart beating. Spooky.',
    'On windy nights the Blackpool lights flicker in the shape of wings. I just keep my head down.',
    best >= LEGEND_NEED - 8 ? `Fill a region of your binder (${LEGEND_NEED} cards) and you might wake something up…` : 'Collect enough cards from one place and something ancient might notice you…',
  ];
  return hints[new Date().getDate() % hints.length];
}
