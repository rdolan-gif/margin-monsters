// Every card in the set on one page (open the game with #gallery). Handy for checking the art.
import { CARDS, SHINIES } from './data/cards';
import { CardView } from './components/Card';
import { DiscoveryTell } from './components/Discovery';

export function Gallery() {
  // #gallery?tell=holo previews a discovery moment
  const tell = new URLSearchParams(location.hash.split('?')[1] ?? '').get('tell');
  if (tell)
    return (
      <div className="paper fixed inset-0">
        <DiscoveryTell rarity={tell as 'holo'} />
      </div>
    );
  const only = new URLSearchParams(location.hash.split('?')[1] ?? '').get('ids')?.split(',');
  const list = only ? [...CARDS, ...SHINIES].filter((c) => only.includes(c.id)) : CARDS;
  const w = Number(new URLSearchParams(location.hash.split('?')[1] ?? '').get('w')) || 170;
  return (
    <div className="paper flex min-h-screen flex-wrap content-start justify-center gap-4 p-4">
      {list.map((c) => (
        <CardView key={c.id} card={c} width={w} />
      ))}
    </div>
  );
}
