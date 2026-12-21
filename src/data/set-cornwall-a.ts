// Set 1 completion (milestone 5): cornwall, part a.
import type { Monster, Rarity } from './cards';

export const CORNWALL_A_MONSTERS: Monster[] = [
  { id: 'fulmar', name: 'Snotsicle', animal: 'Fulmar', region: 'cornwall', element: 'frost', flavour: 'Its tube nose drips icy fish oil. Get too near its cliff ledge and it spits. Bless you.' },
  { id: 'guillemot', name: 'Ledge End', animal: 'Guillemot', region: 'cornwall', element: 'splash', flavour: 'Shares one cliff ledge with 3,000 neighbours. Lays pointy eggs so they roll in circles, not off.' },
  { id: 'razorbill', name: 'Close Shave', animal: 'Razorbill', region: 'cornwall', element: 'gust', flavour: 'Beak like a razor, breath like a hairdryer. Offers the puffins a free trim. They say no.' },
  { id: 'kittiwake', name: 'Kitti-Wakey', animal: 'Kittiwake', region: 'cornwall', element: 'gust', flavour: 'Yells its own name off the harbour wall at 5am. WAKEY WAKEY, EMMETS!' },
  { id: 'raven', name: 'Raven Mad', animal: 'Raven', region: 'cornwall', element: 'spook', flavour: 'Tells ghost stories on the moor at midnight. Every single one ends with somebody losing a pasty.' },
  { id: 'buzzard', name: 'Buzz Off', animal: 'Buzzard', region: 'cornwall', element: 'gust', flavour: 'Circles the moor on warm air for three hours. Lands. Eats one worm. Calls it a big day.' },
  { id: 'skylark', name: 'Lark About', animal: 'Skylark', region: 'cornwall', element: 'sprout', flavour: "Sings from so high up you can't even see it. You can hear it though. All. Day. Long." },
  { id: 'stonechat', name: 'Stone Me!', animal: 'Stonechat', region: 'cornwall', element: 'rock', flavour: 'Its call sounds just like two pebbles being clacked together. Because it is. It carries them.' },
  { id: 'otter', name: 'Otterly Stuffed', animal: 'Otter', region: 'cornwall', element: 'splash', flavour: 'Floats on its back and uses its tummy as a plate. Pasty, crab, pasty, nap. More pasty dreckly.' },
  { id: 'dormouse', name: 'Snooze Control', animal: 'Hazel Dormouse', region: 'cornwall', element: 'frost', flavour: 'Sleeps from October to May under a duvet of frost. Wakes up. Yawns. Goes back to bed.' },
];

/** [monster id, set number, rarity] */
export const CORNWALL_A_CARDS: [string, number, Rarity][] = [
  ['fulmar', 21, 'common'],
  ['guillemot', 22, 'common'],
  ['razorbill', 23, 'common'],
  ['kittiwake', 24, 'uncommon'],
  ['raven', 25, 'rare'],
  ['buzzard', 26, 'common'],
  ['skylark', 27, 'common'],
  ['stonechat', 28, 'common'],
  ['otter', 29, 'holo'],
  ['dormouse', 30, 'uncommon'],
];
