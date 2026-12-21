// Set 1 completion (milestone 5): cornwall, part b.
import type { Monster, Rarity } from './cards';

export const CORNWALL_B_MONSTERS: Monster[] = [
  { id: 'glowworm', name: 'Bum Torch', animal: 'Glow-worm', region: 'cornwall', element: 'zap', flavour: 'Lights up the cliff path every night. Lost emmets keep following its bum back to the campsite.' },
  { id: 'oilbeetle', name: 'Oil Be Back', animal: 'Oil Beetle', region: 'cornwall', element: 'blaze', flavour: 'Oozes hot oil from its knees when scared. The chippy in St Ives keeps trying to hire it.' },
  { id: 'largeblue', name: 'Out of the Blue', animal: 'Large Blue Butterfly', region: 'cornwall', element: 'sprout', flavour: 'Grew up in an ants\u2019 nest pretending to be an ant. The ants still have not noticed.' },
  { id: 'octopus', name: 'Eight Frights', animal: 'Common Octopus', region: 'cornwall', element: 'spook', flavour: 'Nicks pasties off boats with all eight arms. Leaves a ghost-shaped ink cloud as an alibi.' },
  { id: 'conger', name: 'Conga Eel', animal: 'Conger Eel', region: 'cornwall', element: 'zap', flavour: 'Starts a conga in every shipwreck. Not an electric eel. It just really likes the buzz.' },
  { id: 'wrasse', name: 'Kelp Yourself', animal: 'Ballan Wrasse', region: 'cornwall', element: 'sprout', flavour: 'Grows a seaweed fringe and kisses limpets off rocks. Thinks it looks absolutely fab.' },
  { id: 'seahorse', name: 'Hold Your Horses', animal: 'Seahorse', region: 'cornwall', element: 'splash', flavour: 'The dad carries all the babies. Has 200 of them. Has not had a nap since Easter.' },
  { id: 'sunfish', name: 'Sunny Side Up', animal: 'Ocean Sunfish', region: 'cornwall', element: 'blaze', flavour: 'Flops on its side at the surface to sunbathe. Has never once remembered the suncream.' },
  { id: 'blueshark', name: 'Bit Nippy', animal: 'Blue Shark', region: 'cornwall', element: 'frost', flavour: 'Swims all the way from the Atlantic for a Cornish summer. Still says the sea is a bit nippy.' },
  { id: 'velvetcrab', name: 'Crush Velvet', animal: 'Velvet Swimming Crab', region: 'cornwall', element: 'rock', flavour: 'Red eyes, velvet pyjamas and a very short temper. Lifts granite pebbles to look hard.' },
];

/** [monster id, set number, rarity] */
export const CORNWALL_B_CARDS: [string, number, Rarity][] = [
  ['glowworm', 31, 'common'],
  ['oilbeetle', 32, 'common'],
  ['largeblue', 33, 'uncommon'],
  ['octopus', 34, 'uncommon'],
  ['conger', 35, 'common'],
  ['wrasse', 36, 'common'],
  ['seahorse', 37, 'common'],
  ['sunfish', 38, 'rare'],
  ['blueshark', 39, 'common'],
  ['velvetcrab', 40, 'uncommon'],
];
