// Monsters are rendered once to SVG markup (with their own wobble filter inside) and shown as <img>.
// The browser rasterises each image once, so binders, packs and mini-games stay smooth on phones.
import { renderToStaticMarkup } from 'react-dom/server';
import { CARD, MONSTER } from '../data/cards';

const CARD_RARITY = (id: string) => CARD[id]?.rarity;
import { RECIPES, SCENES } from './registry';
import patrickHand from '@fontsource/patrick-hand/files/patrick-hand-latin-400-normal.woff2?inline';
import permanentMarker from '@fontsource/permanent-marker/files/permanent-marker-latin-400-normal.woff2?inline';

// An <img> SVG can't see the page's web fonts, so any drawing with lettering carries its own copy.
const FONTS = `<style>@font-face{font-family:'Patrick Hand';src:url(${patrickHand}) format('woff2')}@font-face{font-family:'Permanent Marker';src:url(${permanentMarker}) format('woff2')}</style>`;
const withFonts = (svg: string) => (svg.includes('<text') ? svg.replace('<defs>', '<defs>' + FONTS) : svg);
import { BLUE_PEN, PenContext, RED_PEN, SharedDefs } from './parts';

/** false = normal biro, true = the red pen (Set 1 secrets), 'blue' = the blue pen (Set 2 secrets). */
export type PenKind = boolean | 'blue';
const penOf = (p: PenKind) => (p === 'blue' ? BLUE_PEN : p ? RED_PEN : { ink: '#1d1a2b', fill: (c: string) => c, redpen: false });

const SEEDS: Record<string, number> = {};
let n = 0;
const seedFor = (id: string) => (SEEDS[id] ??= 3 + (n++ * 7) % 41);

/**
 * Shiny colour variants. Each monster gets a chosen scheme; the ink always stays dark.
 * - pale: leucistic white (dark birds like the jackdaw turn silvery-white, as real white jackdaws do)
 * - gold / pink / mint: the whole palette tinted from its lightness
 * - sunny: lifted to pale first, then gilded (for dark monsters, which go brown under plain gold)
 * - a number: hue shift in degrees
 */
type ShinyStyle = 'pale' | 'sunny' | 'gold' | 'pink' | 'mint' | number;
const SHINY: Record<string, ShinyStyle> = {
  jackdaw: 'pale', chough: 'pale', fox: 'pale', starling: 'sunny', puffin: 'sunny', pigeon: 'gold', seal: 'pink',
  bee: 190, gull: 'mint', adder: 150, shark: 'pink', peregrine: 'sunny', spider: 'pink', crab: 200, slug: 'mint',
  squirrel: 'gold', donkey: 'mint', toad: 250, shrimp: 180, goose: 'pale', jelly: 'gold',
};
const hash = (id: string) => [...id].reduce((h, ch) => (h * 31 + ch.charCodeAt(0)) >>> 0, 7);
export const shinyStyle = (id: string): ShinyStyle => SHINY[id] ?? (['gold', 'pink', 'mint', 150, 200, 280] as ShinyStyle[])[hash(id) % 6];

/** The SVG filter primitives for a shiny, ending in result "c". */
function shinyFilter(style: ShinyStyle) {
  // luminance-tint matrix: every colour becomes a shade of (r,g,b) by its lightness; black stays black
  const tint = (r: number, g: number, b: number, input?: string) => {
    const row = (k: number) => `${0.3 * k} ${0.59 * k} ${0.11 * k} 0 0`;
    return <feColorMatrix in={input} type="matrix" values={`${row(r)} ${row(g)} ${row(b)} 0 0 0 1 0`} result="c" />;
  };
  const lift = (result: string) => (
    <feComponentTransfer result={result}>
      <feFuncR type="table" tableValues="0 0.16 0.8 0.88 0.93 0.96 0.98 0.99 1" />
      <feFuncG type="table" tableValues="0 0.16 0.8 0.88 0.93 0.96 0.98 0.99 1" />
      <feFuncB type="table" tableValues="0 0.2 0.84 0.92 0.96 0.98 0.99 1 1" />
    </feComponentTransfer>
  );
  if (style === 'sunny')
    return (
      <>
        {lift('p')}
        {tint(1.2, 1.0, 0.55, 'p')}
      </>
    );
  if (typeof style === 'number') return <feColorMatrix type="hueRotate" values={String(style)} result="c" />;
  if (style === 'gold') return tint(1.25, 1.02, 0.5);
  if (style === 'pink') return tint(1.25, 0.82, 1.05);
  if (style === 'mint') return tint(0.8, 1.2, 1.05);
  // pale: lift everything but the ink up to silvery white
  return lift('c');
}

export function monsterSvg(id: string, opts: { redpen?: PenKind; size?: number; shiny?: boolean } = {}) {
  const Recipe = RECIPES[id];
  const seed = seedFor(id);
  const size = opts.size ?? 400;
  const body = renderToStaticMarkup(
    <PenContext.Provider value={penOf(opts.redpen ?? false)}>
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="-6 -6 212 212" width={size} height={size}>
        <defs>
          <filter id="wob" x="-10%" y="-10%" width="120%" height="120%" colorInterpolationFilters="sRGB">
            {opts.shiny ? shinyFilter(shinyStyle(id)) : <feColorMatrix type="hueRotate" values="0" result="c" />}
            <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves={2} seed={seed} result="n" />
            <feDisplacementMap in="c" in2="n" scale={3.2} xChannelSelector="R" yChannelSelector="G" />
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
export function monsterUri(id: string, redpen: PenKind = false, shiny = false, crisp = false) {
  if (!redpen && !shiny && !crisp) {
    const png = baked.get(id);
    if (png) return png;
  }
  return svgUri(id, redpen, shiny);
}

function svgUri(id: string, redpen: PenKind, shiny: boolean) {
  const key = id + (redpen === 'blue' ? ':blue' : redpen ? ':red' : '') + (shiny ? ':shiny' : '');
  let uri = cache.get(key);
  if (!uri) {
    uri = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(monsterSvg(id, { redpen, shiny }));
    cache.set(key, uri);
  }
  return uri;
}

/** `crisp` skips the baked bitmap and uses the vector drawing (for the big close-up view). */
export function MonsterImg({ id, redpen, shiny, crisp, className, style }: { id: string; redpen?: PenKind; shiny?: boolean; crisp?: boolean; className?: string; style?: React.CSSProperties }) {
  const m = MONSTER[id];
  return <img src={monsterUri(id, redpen, shiny, crisp)} alt={m ? `${m.name} the ${m.animal}` : id} className={className} style={style} draggable={false} />;
}

/** Scene art for a special card (see scenes.tsx), as an image. */
export function sceneSvg(cardId: string, redpen: PenKind = false) {
  const scene = SCENES[cardId];
  if (!scene) return '';
  return withFonts(renderToStaticMarkup(
    <PenContext.Provider value={penOf(redpen)}>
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

export function sceneUri(cardId: string, redpen: PenKind = false, crisp = false) {
  const png = crisp ? undefined : baked.get('scene:' + cardId);
  if (png) return png;
  const key = 'scene:' + cardId;
  let uri = cache.get(key);
  if (!uri) {
    uri = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(sceneSvg(cardId, redpen));
    cache.set(key, uri);
  }
  return uri;
}

/** Pre-baked bitmaps of the monster drawings (the SVG wobble filter is costly to redraw at every size). */
const baked = new Map<string, string>();
const BAKE_SIZE = 480;

/** Bake one drawing into a PNG once; afterwards monsterUri/sceneUri hand out the bitmap.
 *  Ids are monster ids, or 'scene:<cardId>' for card scenes. */
function bake(id: string): Promise<void> {
  const scene = id.startsWith('scene:') ? SCENES[id.slice(6)] : null;
  const w = scene ? scene.w * 2.4 : BAKE_SIZE;
  const h = scene ? scene.h * 2.4 : BAKE_SIZE;
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => {
      try {
        const cv = document.createElement('canvas');
        cv.width = w;
        cv.height = h;
        cv.getContext('2d')!.drawImage(img, 0, 0, w, h);
        cv.toBlob((b) => {
          if (b) baked.set(id, URL.createObjectURL(b));
          resolve();
        }, 'image/png');
      } catch {
        resolve();
      }
    };
    img.onerror = () => resolve();
    // the Red Pen scenes are drawn in red ink, the rest normally
    img.src = scene ? sceneUri(id.slice(6), CARD_RARITY(id.slice(6)) === 'secret' ? (CARD[id.slice(6)].num > 200 ? 'blue' : true) : false) : svgUri(id, false, false);
  });
}

/** Quietly bakes every monster in idle moments, so binders and packs never wait on drawing. */
export function warmUp(ids: string[]) {
  const queue = [...ids];
  const idle: (cb: () => void) => void =
    'requestIdleCallback' in window ? (cb) => (window as unknown as { requestIdleCallback: (cb: () => void, o?: object) => void }).requestIdleCallback(cb, { timeout: 3000 }) : (cb) => setTimeout(cb, 80);
  const step = () => {
    const id = queue.shift();
    if (!id) return;
    bake(id).then(() => idle(step));
  };
  idle(step);
}
