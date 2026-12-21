export type Element = 'blaze' | 'splash' | 'sprout' | 'zap' | 'frost' | 'rock' | 'gust' | 'spook';
export type Region = 'cornwall' | 'manchester' | 'fylde';

export const ELEMENTS: Record<Element, { name: string; icon: string; bg: string; deep: string; ink: string; pattern: string }> = {
  blaze: { name: 'Blaze', icon: '🔥', bg: '#ffc9a8', deep: '#ff8c5a', ink: '#9a3b12', pattern: 'flames' },
  splash: { name: 'Splash', icon: '💧', bg: '#bfe4ff', deep: '#6cb8f0', ink: '#1d5d8f', pattern: 'waves' },
  sprout: { name: 'Sprout', icon: '🌱', bg: '#cdf2b8', deep: '#86d46b', ink: '#2f6b1d', pattern: 'leaves' },
  zap: { name: 'Zap', icon: '⚡', bg: '#fff3a6', deep: '#ffd93b', ink: '#7a6200', pattern: 'zigzag' },
  frost: { name: 'Frost', icon: '❄️', bg: '#dcf6fb', deep: '#93dbea', ink: '#24707f', pattern: 'flakes' },
  rock: { name: 'Rock', icon: '🪨', bg: '#e6dccb', deep: '#c2ad8c', ink: '#5d4a2c', pattern: 'pebbles' },
  gust: { name: 'Gust', icon: '🌀', bg: '#d9f0e8', deep: '#9bd9c4', ink: '#2b6b58', pattern: 'swirls' },
  spook: { name: 'Spook', icon: '👻', bg: '#e3d6ff', deep: '#b39cf2', ink: '#4b2f8f', pattern: 'stars' },
};

export const REGIONS: Record<Region, { name: string; short: string; icon: string; colour: string; blurb: string }> = {
  cornwall: { name: 'Cornwall', short: 'Cornwall', icon: '🌊', colour: '#5fb3d9', blurb: 'Coast, cliffs, moors and harbours' },
  manchester: { name: 'Manchester', short: 'Manc', icon: '🐝', colour: '#e8b923', blurb: 'City, canals, rain and parks' },
  fylde: { name: 'Fleetwood & Blackpool', short: 'Fylde', icon: '🎢', colour: '#ef6f9b', blurb: 'Promenade, piers, sands and the Fylde' },
};

/** Little doodled texture tiles for card backgrounds, as SVG data URIs. */
const TEX: Record<string, string> = {
  flames: '<path d="M12 26c-5-3-5-9 0-14 0 4 3 5 4 3 1 4-1 9-4 11zM40 50c-4-2-4-7 0-11 0 3 2 4 3 2 1 3-1 7-3 9z"/>',
  waves: '<path d="M2 14q6-6 12 0t12 0 12 0M22 42q6-6 12 0t12 0 12 0" fill="none"/>',
  leaves: '<path d="M8 20q6-12 16-10-2 10-16 10zM36 50q6-12 16-10-2 10-16 10z"/>',
  zigzag: '<path d="M4 14l6-6 6 6 6-6 6 6M30 44l6-6 6 6 6-6 6 6" fill="none"/>',
  flakes: '<path d="M14 6v16M7 10l14 8M7 18l14-8M44 36v14M38 39l12 8M38 47l12-8" fill="none"/>',
  pebbles: '<ellipse cx="12" cy="14" rx="5" ry="3.5"/><ellipse cx="42" cy="44" rx="4" ry="3"/><circle cx="48" cy="12" r="2"/><circle cx="16" cy="48" r="2"/>',
  swirls: '<path d="M14 16a4 4 0 1 1 4 4h10M40 46a4 4 0 1 1 4 4h10" fill="none"/>',
  stars: '<path d="M14 8l2 5 5 1-4 3 1 5-4-3-4 3 1-5-4-3 5-1zM44 38l1.5 4 4 .8-3 2.4.8 4-3.3-2.2-3.3 2.2.8-4-3-2.4 4-.8z"/>',
};

export function texture(pattern: string, colour: string, opacity = 0.35) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="60" height="60" viewBox="0 0 60 60"><g fill="${colour}" stroke="${colour}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" opacity="${opacity}">${TEX[pattern]}</g></svg>`;
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
}

/** All eight elements, in the order the chart is shown. */
export const WHEEL: Element[] = ['blaze', 'splash', 'sprout', 'rock', 'zap', 'gust', 'frost', 'spook'];

/**
 * The element chart: common-sense matchups (water puts out fire, fire burns plants...).
 * Every element beats exactly two and is beaten by exactly two. Spook beats Spook: it takes a
 * ghost to catch a ghost.
 */
export const CHART: Record<Element, [Element, string][]> = {
  blaze: [['sprout', 'burns'], ['frost', 'melts']],
  splash: [['blaze', 'puts out'], ['rock', 'wears down']],
  sprout: [['splash', 'drinks up'], ['rock', 'cracks']],
  rock: [['zap', 'grounds'], ['frost', 'smashes']],
  zap: [['splash', 'shocks'], ['gust', 'strikes']],
  gust: [['blaze', 'blows out'], ['spook', 'blows away']],
  frost: [['sprout', 'nips'], ['gust', 'freezes']],
  spook: [['spook', 'scares'], ['zap', 'haunts']],
};
/** The two elements that `e` beats. */
export const strongAgainst = (e: Element): Element[] => CHART[e].map(([t]) => t);
/** The elements that beat `e`. */
export const beaters = (e: Element): Element[] => WHEEL.filter((a) => strongAgainst(a).includes(e));
export const beats = (a: Element, b: Element) => strongAgainst(a).includes(b);
/** "Splash puts out Blaze" */
export const beatLine = (a: Element, b: Element) => `${ELEMENTS[a].name} ${CHART[a].find(([t]) => t === b)?.[1] ?? 'beats'} ${ELEMENTS[b].name}`;
