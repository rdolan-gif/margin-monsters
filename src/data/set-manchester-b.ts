// Set 1 completion (milestone 5): manchester, part b.
import type { Monster, Rarity } from './cards';

export const MANCHESTER_B_MONSTERS: Monster[] = [
  { id: 'mole', name: 'Hole-y Moley', animal: 'Mole', region: 'manchester', element: 'rock', flavour: 'Dug all the way to Salford for a brew. Came up in somebody\'s allotment. Again.' },
  { id: 'commonfrog', name: 'Leap Forecast', animal: 'Common Frog', region: 'manchester', element: 'splash', flavour: 'Forecast for Manchester: rain. Forecast for this frog: buzzin\'. Same thing really.' },
  { id: 'newt', name: 'Brew Newt', animal: 'Smooth Newt', region: 'manchester', element: 'blaze', flavour: 'Boils the kettle on its own back. Makes 400 brews a day. Has never once been offered one.' },
  { id: 'earthworm', name: 'Worm Welcome', animal: 'Earthworm', region: 'manchester', element: 'sprout', flavour: 'Digs the whole allotment for free. Only asks for a nice wet day. Gets one every day.' },
  { id: 'woodlouse', name: "Rock 'n' Roll", animal: 'Woodlouse', region: 'manchester', element: 'rock', flavour: 'Rolls into a stone ball when it gets scared. Scared of everything. Has rolled to Bury and back.' },
  { id: 'wasp', name: 'Proper Mither', animal: 'Wasp', region: 'manchester', element: 'zap', flavour: 'Buzzes like a tram wire. Mithers your ice lolly until you give up and go home.' },
  { id: 'dragonfly', name: 'Dragon Fry', animal: 'Dragonfly', region: 'manchester', element: 'blaze', flavour: 'Breathes fire on the chippy fryer when it is slow. Chippy teas done in four seconds flat.' },
  { id: 'pondskater', name: 'Rink-a-Dink', animal: 'Pond Skater', region: 'manchester', element: 'frost', flavour: 'Freezes the canal one foot at a time. Did a triple spin past a very confused duck.' },
  { id: 'gardensnail', name: 'Shell Suit', animal: 'Garden Snail', region: 'manchester', element: 'sprout', flavour: 'Wears a shell suit with a whole garden growing on it. Takes three days to get to the shops.' },
  { id: 'cranefly', name: 'Daddy Wrong Legs', animal: 'Crane Fly', region: 'manchester', element: 'spook', flavour: 'Haunts your bathroom every September. Keeps losing legs. Carries a spare, just in case.' },
];

/** [monster id, set number, rarity] */
export const MANCHESTER_B_CARDS: [string, number, Rarity][] = [
  ['mole', 71, 'common'],
  ['commonfrog', 72, 'common'],
  ['newt', 73, 'uncommon'],
  ['earthworm', 74, 'common'],
  ['woodlouse', 75, 'common'],
  ['wasp', 76, 'uncommon'],
  ['dragonfly', 77, 'rare'],
  ['pondskater', 78, 'common'],
  ['gardensnail', 79, 'common'],
  ['cranefly', 80, 'uncommon'],
  ['fox', 126, 'fullart'],
];
