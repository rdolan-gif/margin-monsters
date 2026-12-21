// New cornwall monsters for milestone 2 (set numbers and rarities assigned in the build brief).
import type { Monster, Rarity } from './cards';

export const CORNWALL_MONSTERS: Monster[] = [
  { id: 'gannet', name: 'Gannet Wait', animal: 'Gannet', region: 'cornwall', element: 'zap', flavour: 'Hits the sea at 60mph with a crackle and a SPLOOSH. Has eaten 14 mackerel. Wants 15.' },
  { id: 'cormorant', name: 'Count Dripula', animal: 'Cormorant', region: 'cornwall', element: 'spook', flavour: 'Hangs its wings out to dry on the harbour wall. Has been damp since 1847.' },
  { id: 'dolphin', name: 'Wave Show-Off', animal: 'Common Dolphin', region: 'cornwall', element: 'splash', flavour: "Rides your boat's bow wave all the way to Padstow. Expects a round of applause." },
  { id: 'mackerel', name: 'Mack Frost', animal: 'Mackerel', region: 'cornwall', element: 'frost', flavour: 'Nibbles your toes when you paddle. That is why the Cornish sea is SO cold.' },
  { id: 'pilchard', name: 'Stargazy Guy', animal: 'Pilchard', region: 'cornwall', element: 'blaze', flavour: 'Pokes its head out of a hot pie to look at the stars. Says the view is worth the burnt bum.' },
  { id: 'cuttlefish', name: 'Cuddlefish', animal: 'Cuttlefish', region: 'cornwall', element: 'zap', flavour: 'Loves a big cuddle. Gives you an electric shock every time. Has not worked out why.' },
  { id: 'lobster', name: 'Clawnwall', animal: 'Lobster', region: 'cornwall', element: 'rock', flavour: 'Its claws are solid Cornish granite. It cannot lift them. It just sits there, looking hard.' },
  { id: 'anemone', name: 'Sea Salad', animal: 'Rockpool Anemone', region: 'cornwall', element: 'sprout', flavour: 'Looks like a salad. Is not a salad. Ask the last crab who tried a nibble.' },
  { id: 'compassjelly', name: 'North-ish', animal: 'Compass Jellyfish', region: 'cornwall', element: 'splash', flavour: 'Has a compass on its head. Still ends up in Newquay every single time.' },
  { id: 'slowworm', name: 'Mr Dreckly', animal: 'Slow Worm', region: 'cornwall', element: 'blaze', flavour: "Will get round to it dreckly. Warming up on a hot rock first. Then a nap. Then dreckly." },
  { id: 'badger', name: 'Sett in Stone', animal: 'Badger', region: 'cornwall', element: 'rock', flavour: 'Dug a tunnel to the next village. Then the next. Now owns half a tin mine.' },
  { id: 'pony', name: 'Bad Hair Neigh', animal: 'Moor Pony', region: 'cornwall', element: 'gust', flavour: 'Lives up on the windy moor. Has not had a good hair day since 1992.' },
  { id: 'rabbit', name: 'Jam First', animal: 'Cliff Rabbit', region: 'cornwall', element: 'sprout', flavour: 'Nibbles sea pinks on the clifftop. Will argue about scones all day. (It is jam first.)' },
];

/** [monster id, set number, rarity] */
export const CORNWALL_CARDS: [string, number, Rarity][] = [
  ['gannet', 8, 'common'],
  ['cormorant', 9, 'uncommon'],
  ['dolphin', 10, 'rare'],
  ['mackerel', 11, 'common'],
  ['pilchard', 12, 'common'],
  ['cuttlefish', 13, 'uncommon'],
  ['lobster', 14, 'uncommon'],
  ['anemone', 15, 'common'],
  ['compassjelly', 16, 'common'],
  ['slowworm', 17, 'common'],
  ['badger', 18, 'common'],
  ['pony', 19, 'uncommon'],
  ['rabbit', 20, 'common'],
];
