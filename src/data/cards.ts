import type { Element, Region } from './elements';
import { CORNWALL_CARDS, CORNWALL_MONSTERS } from './set-cornwall';
import { MANCHESTER_CARDS, MANCHESTER_MONSTERS } from './set-manchester';
import { FYLDE_CARDS, FYLDE_MONSTERS } from './set-fylde';
import { CORNWALL_A_CARDS, CORNWALL_A_MONSTERS } from './set-cornwall-a';
import { CORNWALL_B_CARDS, CORNWALL_B_MONSTERS } from './set-cornwall-b';
import { MANCHESTER_A_CARDS, MANCHESTER_A_MONSTERS } from './set-manchester-a';
import { MANCHESTER_B_CARDS, MANCHESTER_B_MONSTERS } from './set-manchester-b';
import { FYLDE_A_CARDS, FYLDE_A_MONSTERS } from './set-fylde-a';
import { FYLDE_B_CARDS, FYLDE_B_MONSTERS } from './set-fylde-b';
import { FULLART_CARDS } from './set-fullarts';
import { EVO_CARDS, EVO_MONSTERS, SET2_SPECIALS } from './set-evo';
import { LEGEND_CARDS, LEGEND_MONSTERS } from './set-legend';

export const GAME_NAME = 'Margin Monsters';
export const SET_SIZE = 120;

export type Rarity = 'common' | 'uncommon' | 'rare' | 'holo' | 'fullart' | 'secret' | 'legendary';

export interface Monster {
  id: string;
  name: string;
  animal: string;
  region: Region;
  element: Element;
  flavour: string;
  /** Evolutions: the monster this one evolves from, and its stage (2 or 3). */
  evolvesFrom?: string;
  stage?: 2 | 3;
}

export interface Card {
  id: string;
  monster: string;
  rarity: Rarity;
  /** Set number, e.g. 1 → "001/120". Secrets and full arts are numbered beyond the set. */
  num: number;
  /** Special printings (holo variants) show a suffix instead of a new number. */
  variant?: 'holo';
  /** Alternate-palette printing, pulled at very low odds. Has its own binder slot. */
  shiny?: boolean;
}

export const RARITY: Record<Rarity, { name: string; mark: string; rank: number }> = {
  common: { name: 'Common', mark: '●', rank: 0 },
  uncommon: { name: 'Uncommon', mark: '◆', rank: 1 },
  rare: { name: 'Rare', mark: '★', rank: 2 },
  holo: { name: 'Holo Rare', mark: '✦', rank: 3 },
  fullart: { name: 'Full Art', mark: '✪', rank: 4 },
  secret: { name: 'Secret', mark: 'A+', rank: 5 },
  legendary: { name: 'Legendary', mark: '♛', rank: 6 },
};

export const MONSTERS: Monster[] = [
  // 🌊 Cornwall
  { id: 'jackdaw', name: 'Snatchdaw', animal: 'Jackdaw', region: 'cornwall', element: 'spook', flavour: 'Has nicked 4,000 chips, three ice creams and one set of car keys. Regrets nothing.' },
  { id: 'chough', name: 'Chough Drop', animal: 'Chough', region: 'cornwall', element: 'blaze', flavour: 'Its beak is red hot. Literally. Do not boop the beak.' },
  { id: 'puffin', name: "Huff 'n' Puffin", animal: 'Puffin', region: 'cornwall', element: 'gust', flavour: 'Can blow your windbreak down. Does it on purpose.' },
  { id: 'seal', name: 'Seal of Approval', animal: 'Grey Seal', region: 'cornwall', element: 'frost', flavour: 'Gives everything a big thumbs up. Has no thumbs.' },
  { id: 'shark', name: 'Gobsmack', animal: 'Basking Shark', region: 'cornwall', element: 'splash', flavour: "Mouth open since 2009. Only eats plankton. And, once, a lilo." },
  { id: 'crab', name: 'Pinchy McCrabface', animal: 'Spider Crab', region: 'cornwall', element: 'rock', flavour: 'All legs, no plan. Walks sideways into every rockpool argument.' },
  { id: 'adder', name: 'Hissy Fit', animal: 'Adder', region: 'cornwall', element: 'zap', flavour: 'Sunbathes on the coast path. Gets VERY cross if you block the sun.' },
  // 🐝 Manchester
  { id: 'bee', name: 'The Grafter', animal: 'Worker Bee', region: 'manchester', element: 'sprout', flavour: 'Works nine to five, five to nine, and straight through the rain. Our kid never stops.' },
  { id: 'pigeon', name: 'Sparky Coo', animal: 'Feral Pigeon', region: 'manchester', element: 'zap', flavour: 'Rides the tram roof to Piccadilly. Never pays. Never gets caught.' },
  { id: 'slug', name: 'Drizzlord', animal: 'Garden Slug', region: 'manchester', element: 'frost', flavour: 'Only comes out in drizzle. So: always.' },
  { id: 'fox', name: 'Bin Raider', animal: 'Urban Fox', region: 'manchester', element: 'blaze', flavour: 'Screamed outside your window at 3am. Ate your kebab at 3:01.' },
  { id: 'squirrel', name: 'Conker Bonker', animal: 'Grey Squirrel', region: 'manchester', element: 'sprout', flavour: 'Buried 300 nuts in Heaton Park. Remembers where two of them are.' },
  { id: 'peregrine', name: 'Mill Diver', animal: 'Peregrine Falcon', region: 'manchester', element: 'rock', flavour: 'Fastest thing in Manchester. Still somehow late for the tram.' },
  { id: 'spider', name: 'Plughole Pete', animal: 'Bath Spider', region: 'manchester', element: 'spook', flavour: "Lives in the bath. Was here first. Won't be moving out, ta." },
  // 🎢 Fleetwood & Blackpool
  { id: 'starling', name: 'Swirly Shirley', animal: 'Starling', region: 'fylde', element: 'gust', flavour: 'Is 10,000 starlings in a trench coat. Will neither confirm nor deny.' },
  { id: 'gull', name: 'Deep Fry Guy', animal: 'Herring Gull', region: 'fylde', element: 'blaze', flavour: 'Stole a whole cod off the prom. Went back for the mushy peas.' },
  { id: 'donkey', name: 'Hee-Haw Haw', animal: 'Beach Donkey', region: 'fylde', element: 'rock', flavour: 'Made of Blackpool rock. Says "Blackpool" all the way through.' },
  { id: 'toad', name: 'Natterbox', animal: 'Natterjack Toad', region: 'fylde', element: 'splash', flavour: 'Croaks so loud you can hear it in Fleetwood. From Lytham.' },
  { id: 'shrimp', name: 'Potty Shrimp', animal: 'Brown Shrimp', region: 'fylde', element: 'frost', flavour: 'Chilling in a pot of butter. Living its best life. Slightly worried.' },
  { id: 'goose', name: 'Honk If Ur Pink', animal: 'Pink-footed Goose', region: 'fylde', element: 'sprout', flavour: 'Flies in with 40,000 mates every winter. All of them honking.' },
  { id: 'jelly', name: 'Over the Moon', animal: 'Moon Jellyfish', region: 'fylde', element: 'spook', flavour: 'Washed up when the tide went out. Is still waiting for it to come back. Miles away.' },
];

MONSTERS.push(...CORNWALL_MONSTERS, ...MANCHESTER_MONSTERS, ...FYLDE_MONSTERS, ...CORNWALL_A_MONSTERS, ...CORNWALL_B_MONSTERS, ...MANCHESTER_A_MONSTERS, ...MANCHESTER_B_MONSTERS, ...FYLDE_A_MONSTERS, ...FYLDE_B_MONSTERS);

/** Evolved monsters live apart from MONSTERS (the 120 Set 1 base monsters the games pick from). */
export const EVOLUTIONS: Monster[] = EVO_MONSTERS;
export const MONSTER: Record<string, Monster> = Object.fromEntries([...MONSTERS, ...EVO_MONSTERS, ...LEGEND_MONSTERS].map((m) => [m.id, m]));

const BASE: [string, number, Rarity][] = [
  ['jackdaw', 1, 'rare'],
  ['chough', 2, 'uncommon'],
  ['puffin', 3, 'common'],
  ['seal', 4, 'common'],
  ['shark', 5, 'rare'],
  ['crab', 6, 'common'],
  ['adder', 7, 'common'],
  ['bee', 41, 'holo'],
  ['pigeon', 42, 'common'],
  ['slug', 43, 'common'],
  ['fox', 44, 'uncommon'],
  ['squirrel', 45, 'common'],
  ['peregrine', 46, 'rare'],
  ['spider', 47, 'uncommon'],
  ['starling', 81, 'holo'],
  ['gull', 82, 'uncommon'],
  ['donkey', 83, 'common'],
  ['toad', 84, 'common'],
  ['shrimp', 85, 'common'],
  ['goose', 86, 'common'],
  ['jelly', 87, 'uncommon'],
  ...CORNWALL_CARDS,
  ...MANCHESTER_CARDS,
  ...FYLDE_CARDS,
  ...CORNWALL_A_CARDS,
  ...CORNWALL_B_CARDS,
  ...MANCHESTER_A_CARDS,
  ...MANCHESTER_B_CARDS,
  ...FYLDE_A_CARDS,
  ...FYLDE_B_CARDS,
  ...FULLART_CARDS,
  ...EVO_CARDS,
];

export const CARDS: Card[] = [
  ...BASE.map(([monster, num, rarity]) => ({ id: `${monster}-${num}`, monster, num, rarity })),
  // Specials: the flagship Jackdaw holo, the Red Pen secret and the full arts.
  { id: 'jackdaw-holo', monster: 'jackdaw', num: 1, rarity: 'holo', variant: 'holo' },
  { id: 'jackdaw-121', monster: 'jackdaw', num: 121, rarity: 'secret' },
  { id: 'puffin-122', monster: 'puffin', num: 122, rarity: 'fullart' },
  { id: 'gull-123', monster: 'gull', num: 123, rarity: 'fullart' },
  { id: 'bee-124', monster: 'bee', num: 124, rarity: 'secret' },
  { id: 'starling-125', monster: 'starling', num: 125, rarity: 'secret' },
  // every evolution also comes as a Holo printing
  ...EVO_CARDS.map(([monster, num]) => ({ id: `${monster}-holo`, monster, num, rarity: 'holo' as Rarity, variant: 'holo' as const })),
  // Set 2 Full Arts and Blue Pen secrets
  ...SET2_SPECIALS.map(([monster, num, rarity]) => ({ id: `${monster}-${num}`, monster, num, rarity })),
  // the Legends (earned in Legendary Encounters, never in packs)
  ...LEGEND_CARDS.map(([monster, num, rarity]) => ({ id: `${monster}-${num}`, monster, num, rarity })),
];

/** Every main-set card (001–120, not the specials) also exists as a Shiny. */
export const isBaseCard = (c: Card) => !c.variant && !c.shiny && c.num <= SET_SIZE;
export const SHINIES: Card[] = CARDS.filter(isBaseCard).map((c) => ({ ...c, id: `${c.id}-shiny`, shiny: true }));
export const shinyOf = (c: Card) => SHINIES.find((s) => s.id === `${c.id}-shiny`);

export const CARD: Record<string, Card> = Object.fromEntries([...CARDS, ...SHINIES].map((c) => [c.id, c]));

export const cardNumber = (c: Card) =>
  c.num > 403 ? 'THE TORN PAGE' : c.num > 400 ? `LEGEND ${c.num - 400}/3` : c.num > 200 ? `EVO ${String(c.num - 200).padStart(2, '0')}${c.variant ? '★' : ''}` : c.variant === 'holo' ? `${String(c.num).padStart(3, '0')}★` : `${String(c.num).padStart(3, '0')}/${SET_SIZE}${c.shiny ? ' ✨' : ''}`;
