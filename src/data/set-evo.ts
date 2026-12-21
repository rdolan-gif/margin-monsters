// Evolutions (Set 2 pilot): bigger, bolder second and third stages for fan-favourite monsters.
// They aren't in packs (yet): you evolve them in the binder by powering up with same-element spares.
import type { Monster, Rarity } from './cards';

export const EVO_MONSTERS: Monster[] = [
  { id: 'jackdaw2', name: 'Grabdaw', animal: 'Master Thief Jackdaw', region: 'cornwall', element: 'spook', evolvesFrom: 'jackdaw', stage: 2, flavour: "Wears a bandit mask and carries a swag bag. Has stolen every chip in Padstow. Twice." },
  { id: 'jackdaw3', name: 'Chip Tyrant', animal: 'Jackdaw King', region: 'cornwall', element: 'spook', evolvesFrom: 'jackdaw2', stage: 3, flavour: 'Rules the Cornish skies from a throne of stolen chip trays. One flap of its wings empties every beach in Kernow.' },
  { id: 'fox2', name: 'Bin Baron', animal: 'Urban Fox', region: 'manchester', element: 'blaze', evolvesFrom: 'fox', stage: 2, flavour: 'Owns a wheelie bin for every night of the week. Wears the lids as armour. Smells amazing (to foxes).' },
  { id: 'fox3', name: 'Wheelie Warlord', animal: 'Fox of the Flaming Bins', region: 'manchester', element: 'blaze', evolvesFrom: 'fox2', stage: 3, flavour: 'Rides a blazing wheelie bin through Manchester at midnight. The bin men are terrified. So are the bins.' },
  { id: 'pigeon2', name: 'Thunder Coo', animal: 'Storm Pigeon', region: 'manchester', element: 'zap', evolvesFrom: 'pigeon', stage: 2, flavour: 'Surfs the tram wires from Altrincham to Bury in four seconds. Still will not buy a ticket.' },
  { id: 'crab2', name: 'Crabmageddon', animal: 'Titan Spider Crab', region: 'cornwall', element: 'rock', evolvesFrom: 'crab', stage: 2, flavour: 'Its claws are bigger than a fishing boat. Walks sideways straight through harbour walls. Says sorry. Does it again.' },
];

/** [monster id, set number, rarity]. Evolutions are numbered from 201. Stage 2 cards are Uncommon
 *  (drawn on their element backdrop), stage 3 cards are Rare with their own scene. Every evolution
 *  also has a Holo printing that evolving can roll at random (see engine/evolve.ts). */
export const EVO_CARDS: [string, number, Rarity][] = [
  ['jackdaw2', 201, 'uncommon'],
  ['jackdaw3', 202, 'rare'],
  ['fox2', 203, 'uncommon'],
  ['fox3', 204, 'rare'],
  ['pigeon2', 205, 'uncommon'],
  ['crab2', 206, 'uncommon'],
];
