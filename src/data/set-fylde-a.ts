// Set 1 completion (milestone 5): fylde, part a.
import type { Monster, Rarity } from './cards';

export const FYLDE_A_MONSTERS: Monster[] = [
  { id: 'knot', name: 'Tied in Knots', animal: 'Knot', region: 'fylde', element: 'gust', flavour: 'Flies with 50,000 mates over Morecambe Bay. After the 300th twirl, it always ends up in knots.' },
  { id: 'dunlin', name: 'Done & Dunlin', animal: 'Dunlin', region: 'fylde', element: 'frost', flavour: 'Prods the frozen mud with its icicle beak. Every worm gets brain freeze. Job done and dunlin.' },
  { id: 'curlew', name: 'Curl-BOO', animal: 'Curlew', region: 'fylde', element: 'spook', flavour: 'Its bubbly cry drifts over the marsh at dusk. Ferry passengers pretend they never heard it.' },
  { id: 'redshank', name: 'Red Alert', animal: 'Redshank', region: 'fylde', element: 'zap', flavour: 'Warden of the marsh. Sounds the alarm if anyone sneezes. Its red legs flash like a siren.' },
  { id: 'littleegret', name: 'No Egrets', animal: 'Little Egret', region: 'fylde', element: 'frost', flavour: 'Paddles in the freezing tide all winter in bright yellow slippers. Cold toes? No egrets.' },
  { id: 'shelduck', name: 'Shell-ebrity', animal: 'Shelduck', region: 'fylde', element: 'splash', flavour: 'Dresses like a pop star in green, white and conker. Splashes anyone who asks for a selfie.' },
  { id: 'brentgoose', name: 'Brent Force', animal: 'Brent Goose', region: 'fylde', element: 'gust', flavour: 'Flies in from the Arctic on a force 9 gale. Its suitcase is still somewhere over Norway.' },
  { id: 'porpoise', name: 'On Porpoise', animal: 'Harbour Porpoise', region: 'fylde', element: 'splash', flavour: 'Soaks the Knott End ferry every crossing. Says it was an accident. It was totally on porpoise.' },
  { id: 'cod', name: 'Codsicle', animal: 'Cod', region: 'fylde', element: 'frost', flavour: 'Chills on the ice at Fleetwood fish dock with its nose in the air. Won’t even look at the haddock.' },
  { id: 'thornbackray', name: 'Ray of Fright', animal: 'Thornback Ray', region: 'fylde', element: 'spook', flavour: 'Haunts the water under the pier like a flying bedsheet. Its back is all thorns, so no hugs.' },
];

/** [monster id, set number, rarity] */
export const FYLDE_A_CARDS: [string, number, Rarity][] = [
  ['knot', 101, 'common'],
  ['dunlin', 102, 'common'],
  ['curlew', 103, 'uncommon'],
  ['redshank', 104, 'common'],
  ['littleegret', 105, 'uncommon'],
  ['shelduck', 106, 'common'],
  ['brentgoose', 107, 'common'],
  ['porpoise', 108, 'holo'],
  ['cod', 109, 'common'],
  ['thornbackray', 110, 'rare'],
];
