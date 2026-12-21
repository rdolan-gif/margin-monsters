// Monsters are rendered once to SVG markup (with their own wobble filter inside) and shown as <img>.
// The browser rasterises each image once, so binders, packs and mini-games stay smooth on phones.
import { renderToStaticMarkup } from 'react-dom/server';
import { MONSTER } from '../data/cards';
import { RECIPES } from './monsters';
import { SCENES } from './scenes';
import patrickHand from '@fontsource/patrick-hand/files/patrick-hand-latin-400-normal.woff2?inline';
import permanentMarker from '@fontsource/permanent-marker/files/permanent-marker-latin-400-normal.woff2?inline';

// An <img> SVG can't see the page's web fonts, so any drawing with lettering carries its own copy.
const FONTS = `<style>@font-face{font-family:'Patrick Hand';src:url(${patrickHand}) format('woff2')}@font-face{font-family:'Permanent Marker';src:url(${permanentMarker}) format('woff2')}</style>`;
const withFonts = (svg: string) => (svg.includes('<text') ? svg.replace('<defs>', '<defs>' + FONTS) : svg);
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
  return withFonts(body);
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

/** Scene art for a special card (see scenes.tsx), as an image. */
export function sceneSvg(cardId: string, redpen = false) {
  const scene = SCENES[cardId];
  if (!scene) return '';
  return withFonts(renderToStaticMarkup(
    <PenContext.Provider value={redpen ? RED_PEN : { ink: '#1d1a2b', fill: (c) => c, redpen: false }}>
      <svg xmlns="http://www.w3.org/2000/svg" viewBox={`0 0 ${scene.w} ${scene.h}`} width={scene.w * 2} height={scene.h * 2} preserveAspectRatio="xMidYMid slice">
        <defs>
          <filter id="wob" x="-5%" y="-5%" width="110%" height="110%">
            <feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves={2} seed={7} result="n" />
            <feDisplacementMap in="SourceGraphic" in2="n" scale={2.4} xChannelSelector="R" yChannelSelector="G" />
          </filter>
          <SharedDefs />
        </defs>
        <g filter="url(#wob)">
          <scene.draw />
        </g>
      </svg>
    </PenContext.Provider>,
  ));
}

export function sceneUri(cardId: string, redpen = false) {
  const key = 'scene:' + cardId;
  let uri = cache.get(key);
  if (!uri) {
    uri = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(sceneSvg(cardId, redpen));
    cache.set(key, uri);
  }
  return uri;
}
