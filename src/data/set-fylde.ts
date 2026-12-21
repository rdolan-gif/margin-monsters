// New fylde monsters for milestone 2 (set numbers and rarities assigned in the build brief).
import type { Monster, Rarity } from './cards';

export const FYLDE_MONSTERS: Monster[] = [
  { id: 'oystercatcher', name: 'Shrill Seeker', animal: 'Oystercatcher', region: 'fylde', element: 'zap', flavour: 'Its 5am PEEP-PEEP-PEEP could power the illuminations. Knott End has asked it to stop.' },
  { id: 'eider', name: 'Eider Down', animal: 'Eider Duck', region: 'fylde', element: 'frost', flavour: "Stuffed its duvet with its own feathers. Still freezing. It's Fleetwood in February." },
  { id: 'cockle', name: 'Cockle Doodle', animal: 'Cockle', region: 'fylde', element: 'splash', flavour: 'Squirts you in the eye when you dig it up. Thinks it is a rooster. Nobody has told it.' },
  { id: 'shorecrab', name: 'Pinch Me Quick', animal: 'Shore Crab', region: 'fylde', element: 'blaze', flavour: 'Hat says Kiss Me Quick. Red-hot claws say Pinch Me Quick. Keep your toes in your wellies.' },
  { id: 'mussel', name: 'Mussel Beach', animal: 'Mussel', region: 'fylde', element: 'rock', flavour: 'Does pull-ups on the pier legs all tide long. Has never once let go.' },
  { id: 'lugworm', name: 'Sand Spaghetti', animal: 'Lugworm', region: 'fylde', element: 'sprout', flavour: 'Makes sand spaghetti all day long on the beach. Do NOT ask what the sauce is.' },
  { id: 'harbourseal', name: 'Harbour Boo-y', animal: 'Harbour Seal', region: 'fylde', element: 'spook', flavour: 'Bobs about Fleetwood harbour going BOO. Has been mistaken for a buoy 400 times.' },
  { id: 'turnstone', name: 'Flip Flop', animal: 'Turnstone', region: 'fylde', element: 'gust', flavour: 'Flips every stone on the prom looking for your lost 20p. In flip-flops. In January.' },
  { id: 'sanderling', name: 'Wind-Up Wader', animal: 'Sanderling', region: 'fylde', element: 'gust', flavour: "Runs away from every wave like it's never seen one before. Has seen two million." },
  { id: 'plaice', name: 'Plaice Holder', animal: 'Plaice', region: 'fylde', element: 'splash', flavour: 'Saves your seat at the chippy. Both eyes on one side, so it can watch your chips AND the door.' },
  { id: 'dogfish', name: 'Doggy Paddle', animal: 'Lesser Spotted Dogfish', region: 'fylde', element: 'spook', flavour: "Fetches mermaid's purses like a good dog. They're empty. Something inside goes woof." },
  { id: 'starfish', name: 'Star Turn', animal: 'Starfish', region: 'fylde', element: 'zap', flavour: 'Got switched on with the illuminations in 1999. Nobody can find the off switch.' },
  { id: 'hermitcrab', name: 'Mobile Home', animal: 'Hermit Crab', region: 'fylde', element: 'rock', flavour: 'Moved house 47 times this summer. Currently viewing a bucket in Cleveleys. Sea views.' },
];

/** [monster id, set number, rarity] */
export const FYLDE_CARDS: [string, number, Rarity][] = [
  ['oystercatcher', 88, 'rare'],
  ['eider', 89, 'common'],
  ['cockle', 90, 'common'],
  ['shorecrab', 91, 'uncommon'],
  ['mussel', 92, 'common'],
  ['lugworm', 93, 'common'],
  ['harbourseal', 94, 'rare'],
  ['turnstone', 95, 'common'],
  ['sanderling', 96, 'uncommon'],
  ['plaice', 97, 'common'],
  ['dogfish', 98, 'uncommon'],
  ['starfish', 99, 'common'],
  ['hermitcrab', 100, 'rare'],
];
