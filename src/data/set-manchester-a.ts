// Set 1 completion (milestone 5): manchester, part a.
import type { Monster, Rarity } from './cards';

export const MANCHESTER_A_MONSTERS: Monster[] = [
  { id: 'canadagoose', name: "Honkin' Gale", animal: 'Canada Goose', region: 'manchester', element: 'gust', flavour: 'One honk across Heaton Park turns every brolly inside out. It honks a lot.' },
  { id: 'coot', name: 'Bald Spot', animal: 'Coot', region: 'manchester', element: 'splash', flavour: 'Rain bounces off its shiny bald patch like a trampoline. Polishes it every morning anyway.' },
  { id: 'moorhen', name: 'Moor or Less', animal: 'Moorhen', region: 'manchester', element: 'sprout', flavour: 'Sat on the canal so long it went green. "It\'s just a bit of duckweed, our kid."' },
  { id: 'kingfisher', name: 'Fish & Sparks', animal: 'Kingfisher', region: 'manchester', element: 'zap', flavour: 'Dives faster than lightning. Fish come out ready cooked. Just add salt and vinegar.' },
  { id: 'greywagtail', name: 'Tailwind', animal: 'Grey Wagtail', region: 'manchester', element: 'gust', flavour: 'Wags so fast it doubles as a desk fan. Manchester has never once needed a desk fan.' },
  { id: 'bluetit', name: 'Feeling Blue', animal: 'Blue Tit', region: 'manchester', element: 'frost', flavour: "Isn't actually a blue bird. It's been waiting at the tram stop since November." },
  { id: 'woodpigeon', name: 'Coo-ble Stone', animal: 'Wood Pigeon', region: 'manchester', element: 'rock', flavour: 'Ate so much birdseed it turned to stone. Now part of a cobbled street in Ancoats.' },
  { id: 'jay', name: 'Jaywalker', animal: 'Jay', region: 'manchester', element: 'spook', flavour: 'Walks through walls, trams and bus stops. Still has no idea where it buried its acorns.' },
  { id: 'goldfinch', name: 'Red in the Face', animal: 'Goldfinch', region: 'manchester', element: 'blaze', flavour: 'Got embarrassed once in 2009. Face still hasn\'t cooled down. Keeps the bird table toasty.' },
  { id: 'housemouse', name: 'Static Squeak', animal: 'House Mouse', region: 'manchester', element: 'zap', flavour: 'Rubbed itself on the carpet for a laugh. Now every sock in the house is stuck to it.' },
];

/** [monster id, set number, rarity] */
export const MANCHESTER_A_CARDS: [string, number, Rarity][] = [
  ['canadagoose', 61, 'common'],
  ['coot', 62, 'common'],
  ['moorhen', 63, 'common'],
  ['kingfisher', 64, 'holo'],
  ['greywagtail', 65, 'uncommon'],
  ['bluetit', 66, 'common'],
  ['woodpigeon', 67, 'common'],
  ['jay', 68, 'uncommon'],
  ['goldfinch', 69, 'common'],
  ['housemouse', 70, 'rare'],
];
