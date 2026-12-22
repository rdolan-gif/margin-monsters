// The Legends: "The Torn Page". Long ago the first kid ever to doodle in an exercise book drew one
// enormous monster across a whole page. The teacher tore it into three and threw the pieces out of
// the window; the wind carried one to each region, where each came to life. Earned, never pulled.
import type { Monster, Rarity } from './cards';

export const LEGEND_MONSTERS: Monster[] = [
  { id: 'kernowyrm', name: 'Kernowyrm', animal: 'Legendary Tin Dragon', region: 'cornwall', element: 'rock', flavour: 'Sleeps in the drowned tin mines under the cliffs, holding the head of the Torn Page. When thunder rolls in from the east, it feels it in its tail.' },
  { id: 'millstorm', name: 'Millstorm', animal: 'Legendary Storm Titan', region: 'manchester', element: 'zap', flavour: 'Made of rain cloud and mill cogs, it keeps the heart of the Torn Page beating and the rain falling. It dreams of a dragon in the west and a light by the sea.' },
  { id: 'lumenwing', name: 'Lumenwing', animal: 'Legendary Bird of Light', region: 'fylde', element: 'gust', flavour: 'Born from the illuminations and the sea wind, it carries the wings of the Torn Page. Every autumn it flies south-west, looking for the rest of itself.' },
  { id: 'tornpage', name: 'The First Doodle', animal: 'The Torn Page, Reunited', region: 'manchester', element: 'spook', flavour: 'Head, heart and wings, back on one page at last. The very first margin monster, drawn by the very first kid who should have been listening.' },
];

/** [monster id, set number, rarity]. Legends are numbered from 401. */
export const LEGEND_CARDS: [string, number, Rarity][] = [
  ['kernowyrm', 401, 'legendary'],
  ['millstorm', 402, 'legendary'],
  ['lumenwing', 403, 'legendary'],
  ['tornpage', 404, 'legendary'],
];
