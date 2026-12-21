// Monsters are rendered once to SVG markup (with their own wobble filter inside) and shown as <img>.
// The browser rasterises each image once, so binders, packs and mini-games stay smooth on phones.
import { renderToStaticMarkup } from 'react-dom/server';
import { MONSTER } from '../data/cards';
import { RECIPES } from './monsters';
import { PenContext, RED_PEN, SharedDefs } from './parts';

const SEEDS: Record<string, number> = {};
let n = 0;
const seedFor = (id: string) => (SEEDS[id] ??= 3 + (n++ * 7) % 41);

export function monsterSvg(id: string, opts: { redpen?: boolean; size?: number } = {}) {
  const Recipe = RECIPES[id];
  const seed = seedFor(id);
  const size = opts.size ?? 400;
  const body = renderToStaticMarkup(
    <PenContext.Provider value={opts.redpen ? RED_PEN : { ink: '#1d1a2b', fill: (c) => c, redpen: false }}>
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="-6 -6 212 212" width={size} height={size}>
        <defs>
          <filter id="wob" x="-10%" y="-10%" width="120%" height="120%">
            <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves={2} seed={seed} result="n" />
            <feDisplacementMap in="SourceGraphic" in2="n" scale={3.2} xChannelSelector="R" yChannelSelector="G" />
          </filter>
          <SharedDefs />
        </defs>
        <g filter="url(#wob)">{Recipe ? <Recipe /> : null}</g>
      </svg>
    </PenContext.Provider>,
  );
  return body;
}

const cache = new Map<string, string>();
export function monsterUri(id: string, redpen = false) {
  const key = id + (redpen ? ':red' : '');
  let uri = cache.get(key);
  if (!uri) {
    uri = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(monsterSvg(id, { redpen }));
    cache.set(key, uri);
  }
  return uri;
}

export function MonsterImg({ id, redpen, className, style }: { id: string; redpen?: boolean; className?: string; style?: React.CSSProperties }) {
  const m = MONSTER[id];
  return <img src={monsterUri(id, redpen)} alt={m ? `${m.name} the ${m.animal}` : id} className={className} style={style} draggable={false} />;
}
