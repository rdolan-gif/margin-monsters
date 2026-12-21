// New manchester monsters for milestone 2 (set numbers and rarities assigned in the build brief).
import type { Monster, Rarity } from './cards';

export const MANCHESTER_MONSTERS: Monster[] = [
  { id: 'heron', name: 'Frozen Stiff', animal: 'Canal Heron', region: 'manchester', element: 'frost', flavour: 'Stood dead still by the canal waiting for a fish since Tuesday. Has frozen solid. Still waiting.' },
  { id: 'magpie', name: 'One for Sorrow', animal: 'Magpie', region: 'manchester', element: 'spook', flavour: 'Needs a mate to make it "two for joy". Has made one up. He is called Kevin. He is a ghost.' },
  { id: 'mallard', name: 'Puddle Jumper', animal: 'Mallard', region: 'manchester', element: 'splash', flavour: 'Rain? In Manchester? Best day EVER! Says that every single day.' },
  { id: 'crow', name: 'Caw Blimey', animal: 'Carrion Crow', region: 'manchester', element: 'gust', flavour: 'Leans into the wind in Piccadilly Gardens. Has lost eleven flat caps this way.' },
  { id: 'rat', name: 'Rattery Pack', animal: 'Brown Rat', region: 'manchester', element: 'zap', flavour: 'Chewed the Northern Quarter wiring. Now powers three disco lights and a kettle.' },
  { id: 'canalcat', name: 'Soggy Moggy', animal: 'Canal-boat Cat', region: 'manchester', element: 'splash', flavour: 'Lives on a narrowboat. Hates water. Has had a lot of time to think about this.' },
  { id: 'bat', name: 'Pip Squeak', animal: 'Pipistrelle Bat', region: 'manchester', element: 'zap', flavour: 'Squeaks so high only dogs and the tram wires can hear it. The wires squeak back.' },
  { id: 'moth', name: 'Lightheaded', animal: 'Moth', region: 'manchester', element: 'blaze', flavour: 'Has loved the same street lamp for nine years. The lamp has not noticed.' },
  { id: 'ladybird', name: 'Spot On', animal: 'Ladybird', region: 'manchester', element: 'sprout', flavour: 'Grows a tiny allotment on its back. Its prize marrow is the size of a pea.' },
  { id: 'hedgehog', name: 'Pebbledash', animal: 'Hedgehog', region: 'manchester', element: 'rock', flavour: 'Spines like the front of every semi in Stockport. Sleeps all winter. And most of summer.' },
  { id: 'swan', name: 'Cold Shoulder', animal: 'Mute Swan', region: 'manchester', element: 'frost', flavour: "Won't say a word to you. Doesn't need to. You know what you did with that bread." },
  { id: 'robin', name: 'Robin Hot', animal: 'Robin', region: 'manchester', element: 'blaze', flavour: 'Its chest glows like a two-bar fire. Toasts a crumpet on it every morning.' },
  { id: 'sparrow', name: 'Puffed Up', animal: 'House Sparrow', region: 'manchester', element: 'gust', flavour: 'Puffs itself up to look hard. One breeze later it is halfway to Stockport.' },
];

/** [monster id, set number, rarity] */
export const MANCHESTER_CARDS: [string, number, Rarity][] = [
  ['heron', 48, 'common'],
  ['magpie', 49, 'rare'],
  ['mallard', 50, 'common'],
  ['crow', 51, 'common'],
  ['rat', 52, 'uncommon'],
  ['canalcat', 53, 'rare'],
  ['bat', 54, 'common'],
  ['moth', 55, 'common'],
  ['ladybird', 56, 'common'],
  ['hedgehog', 57, 'uncommon'],
  ['swan', 58, 'uncommon'],
  ['robin', 59, 'common'],
  ['sparrow', 60, 'common'],
];
