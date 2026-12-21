// Set 1 completion (milestone 5): fylde, part b.
import type { Monster, Rarity } from './cards';

export const FYLDE_B_MONSTERS: Monster[] = [
  { id: 'sandeel', name: 'Eel-luminations', animal: 'Sand Eel', region: 'fylde', element: 'zap', flavour: 'Dives into the sand at 40mph. Plug its tail in on the prom and it lights up the whole Golden Mile.' },
  { id: 'weever', name: 'Toe Roaster', animal: 'Lesser Weever Fish', region: 'fylde', element: 'blaze', flavour: 'Hides in the shallows with its spiky fin up. Tread on it and you do the hot-foot hop all down the prom.' },
  { id: 'seapotato', name: 'Couch Potato', animal: 'Sea Potato', region: 'fylde', element: 'sprout', flavour: 'Washes up on Cleveleys beach looking like a spud. Just wants a lie-in and a bit of salt and vinegar.' },
  { id: 'razorclam', name: 'Sharp Dresser', animal: 'Razor Clam', region: 'fylde', element: 'rock', flavour: 'Stands up straight in its best stripy suit. Spot it and it digs to Lytham in one second flat.' },
  { id: 'whelk', name: 'Whelk Come', animal: 'Whelk', region: 'fylde', element: 'rock', flavour: "Fleetwood's official greeter. Carries its house about and brings its own doormat everywhere it goes." },
  { id: 'sandhopper', name: 'Hopscotch', animal: 'Sand Hopper', region: 'fylde', element: 'gust', flavour: 'Lift its seaweed and it pings ten feet in the air. A good gust carries it halfway to the Isle of Man.' },
  { id: 'barnacle', name: 'Boo-nacle', animal: 'Barnacle', region: 'fylde', element: 'spook', flavour: 'Stuck itself to North Pier in 1863 and never left. Haunts it now, waving at you with its feet.' },
  { id: 'seagooseberry', name: 'Ghooseberry', animal: 'Sea Gooseberry', region: 'fylde', element: 'spook', flavour: 'Glows every colour of the illuminations at once. Is 99% water and 1% showing off.' },
  { id: 'sandlizard', name: 'Lounge Lizard', animal: 'Sand Lizard', region: 'fylde', element: 'blaze', flavour: 'Sunbathes in the St Annes dunes all day long. Factor 50? Never heard of it.' },
  { id: 'cinnabarmoth', name: 'Wasp Wannabe', animal: 'Cinnabar Moth', region: 'fylde', element: 'sprout', flavour: "Dresses like a wasp so nothing eats it. Can't sting. Can't fly yet. Can eat a whole ragwort, though." },
];

/** [monster id, set number, rarity] */
export const FYLDE_B_CARDS: [string, number, Rarity][] = [
  ['sandeel', 111, 'common'],
  ['weever', 112, 'uncommon'],
  ['seapotato', 113, 'common'],
  ['razorclam', 114, 'uncommon'],
  ['whelk', 115, 'common'],
  ['sandhopper', 116, 'common'],
  ['barnacle', 117, 'common'],
  ['seagooseberry', 118, 'rare'],
  ['sandlizard', 119, 'common'],
  ['cinnabarmoth', 120, 'uncommon'],
];
