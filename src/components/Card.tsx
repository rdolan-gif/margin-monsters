import { memo, useRef, type CSSProperties, type PointerEvent } from 'react';
import './card.css';
import { CARD, MONSTER, RARITY, cardNumber, type Card } from '../data/cards';
import { ELEMENTS, REGIONS, texture } from '../data/elements';
import { MonsterImg, sceneUri } from '../doodle/render';
import { SCENES } from '../doodle/registry';
import { rng } from '../doodle/parts';

// The holo mosaic: an 8×8 grid of glassy tiles with random brightness, behind a moving rainbow.
/** A faint swirly, speckled foil texture laid over every card's body (like a printed shimmer card). */
const GRAIN = (() => {
  const r = rng(7);
  let g = '';
  // painterly swirls
  const swirl = (cx: number, cy: number, rad: number, turn: number) => {
    let d = '';
    for (let t = 0; t <= 1.0001; t += 0.05) {
      const a = turn * t * Math.PI * 2;
      const rr = rad * (1 - t * 0.75);
      d += `${t ? 'L' : 'M'}${(cx + Math.cos(a) * rr).toFixed(1)} ${(cy + Math.sin(a) * rr).toFixed(1)}`;
    }
    return d;
  };
  [[30, 34, 22, 1.4], [92, 26, 18, -1.3], [70, 88, 26, 1.5], [12, 104, 16, -1.2], [118, 76, 14, 1.2]].forEach(([x, y, rad, t], i) => {
    g += `<path d="${swirl(x, y, rad, t)}" fill="none" stroke="${i % 2 ? '#ffffff' : '#1d1a2b'}" stroke-opacity="${i % 2 ? 0.55 : 0.18}" stroke-width="7" stroke-linecap="round"/>`;
  });
  // mosaic speckles
  for (let i = 0; i < 140; i++) {
    const x = r() * 128, y = r() * 128, w = 2 + r() * 3.5;
    const light = r() > 0.45;
    g += `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${(w * (0.7 + r() * 0.6)).toFixed(1)}" transform="rotate(${(r() * 90).toFixed(0)} ${x.toFixed(1)} ${y.toFixed(1)})" fill="${light ? '#ffffff' : '#1d1a2b'}" fill-opacity="${(light ? 0.35 + r() * 0.35 : 0.06 + r() * 0.1).toFixed(2)}"/>`;
  }
  return `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="128" height="128">${g}</svg>`)}")`;
})();

const MOSAIC = (() => {
  const r = rng(42);
  let rects = '';
  for (let y = 0; y < 8; y++)
    for (let x = 0; x < 8; x++) {
      const v = r();
      const c = v > 0.5 ? '#ffffff' : '#7a6fb0';
      const o = (Math.abs(v - 0.5) * 0.9).toFixed(2);
      rects += `<rect x="${x * 10}" y="${y * 10}" width="10" height="10" fill="${c}" fill-opacity="${o}"/>`;
    }
  rects += `<path d="M0 0H80V80" fill="none" stroke="#fff" stroke-opacity=".5"/>`;
  for (let i = 1; i < 8; i++) rects += `<path d="M${i * 10} 0V80M0 ${i * 10}H80" stroke="#ffffff" stroke-opacity=".55" stroke-width=".8"/>`;
  return `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="80" height="80">${rects}</svg>`)}")`;
})();

const SPARKS: [number, number, number][] = [
  [8, 14, 0],
  [82, 22, 0.7],
  [14, 62, 1.3],
  [86, 58, 0.4],
  [50, 10, 1.7],
];

export interface CardViewProps {
  card: Card | string;
  width: number;
  /** Enables pointer tilt + glare (inspect view). */
  interactive?: boolean;
  /** Show the flavour text on the card. */
  flavour?: boolean;
  className?: string;
  style?: CSSProperties;
  onClick?: () => void;
}

/** A card. Memoised: the binder can hold nearly 200 of these. */
export const CardView = memo(function CardView({ card: c, width, interactive, flavour, className = '', style, onClick }: CardViewProps) {
  const card = typeof c === 'string' ? CARD[c] : c;
  const m = MONSTER[card.monster];
  const el = ELEMENTS[m.element];
  const reg = REGIONS[m.region];
  const ref = useRef<HTMLDivElement>(null);
  const r = card.rarity;
  const rareUp = RARITY[r].rank >= 2;
  const scene = card.shiny ? undefined : SCENES[card.id];
  /** Set 1 secrets are redrawn in red pen, Set 2 secrets in blue. */
  const pen = r === 'secret' ? (card.num > 200 ? ('blue' as const) : true) : false;

  const vars = {
    fontSize: width / 25,
    '--bg': el.bg,
    '--deep': el.deep,
    '--tex': texture(el.pattern, el.ink, r === 'fullart' ? 0.3 : 0.22),
    '--mosaic': MOSAIC,
    '--grain': GRAIN,
    ...style,
  } as CSSProperties;

  const move = (e: PointerEvent<HTMLDivElement>) => {
    if (!interactive || !ref.current) return;
    const b = ref.current.getBoundingClientRect();
    const px = (e.clientX - b.left) / b.width;
    const py = (e.clientY - b.top) / b.height;
    tiltTo(ref.current, px, py);
  };
  const leave = () => ref.current && tiltTo(ref.current, 0.5, 0.5, true);

  return (
    <div
      ref={ref}
      className={`mm-card r-${r} ${r === 'legendary' ? 'r-fullart' : ''} ${card.shiny ? 'is-shiny' : ''} ${pen === 'blue' ? 'is-bluepen' : ''} ${className}`}
      style={vars}
      onPointerMove={move}
      onPointerDown={move}
      onPointerLeave={leave}
      onPointerUp={leave}
      onClick={onClick}
    >
      <div className="mm-frame">
        <div className="mm-top">
          <span className="mm-name" style={{ fontSize: `${Math.min(2.15, 19 / (0.6 * m.name.length)).toFixed(2)}em` }}>
            {m.name}
          </span>
          <span className="mm-el" title={el.name}>
            {el.icon}
          </span>
        </div>
        <div className="mm-art">
          {r === 'holo' && <div className="mm-holo" />}
          {!scene && !card.shiny && r !== 'secret' && r !== 'holo' && r !== 'fullart' && SCENES['bg:' + m.element] && (
            <img className="mm-scene mm-bg" src={sceneUri('bg:' + m.element, false, interactive)} alt="" draggable={false} />
          )}
          {scene ? (
            <img className="mm-scene" src={sceneUri(card.id, pen, interactive)} alt={`${m.name}: ${scene.title}`} draggable={false} />
          ) : (
            <MonsterImg id={m.id} redpen={pen} shiny={card.shiny} crisp={interactive} />
          )}
        </div>
        <div className="mm-info">
          <span className="mm-animal">{m.animal}</span>
          <span className="mm-region">
            {m.id === 'tornpage' ? '🗺️ Everywhere' : `${reg.icon} ${reg.short}`}
          </span>
        </div>
        {(flavour ?? width >= 160) && r !== 'fullart' && r !== 'legendary' && <div className="mm-flav">{m.flavour}</div>}
        <div className="mm-foot">
          <span className="mm-num">{cardNumber(card)}</span>
          <span className="mm-rar" title={RARITY[r].name}>
            {RARITY[r].mark}
          </span>
        </div>
      </div>
      {r === 'fullart' && <div className="mm-fa-tag">FULL ART</div>}
      {r === 'legendary' && <div className="mm-fa-tag mm-legend-tag">♛ LEGENDARY</div>}
      {card.shiny && <div className="mm-shiny-tag">✨ SHINY</div>}
      {r === 'secret' && (
        <>
          <div className="mm-goldstar">A+</div>
          {!scene && <div className="mm-tick">✓✓ See me!</div>}
        </>
      )}
      {(r === 'rare' || r === 'holo' || r === 'secret' || r === 'legendary' || card.shiny) &&
        SPARKS.map(([x, y, d], i) => <i key={i} className="mm-spark" style={{ left: `${x}%`, top: `${y}%`, animationDelay: `${d}s` }} />)}
      {(rareUp || card.shiny) && <div className="mm-sheen" />}
      {interactive && <div className="mm-glare" />}
    </div>
  );
});

/** Tilt a card element towards a point (0..1, 0..1). */
export function tiltTo(el: HTMLElement, px: number, py: number, reset = false) {
  const ry = (px - 0.5) * 22;
  const rx = (0.5 - py) * 18;
  el.style.transform = reset ? '' : `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg)`;
  el.style.transition = reset ? 'transform .4s' : 'transform .05s';
  el.style.setProperty('--gx', `${px * 100}%`);
  el.style.setProperty('--gy', `${py * 100}%`);
  el.style.setProperty('--tx', String(((px - 0.5) * 2).toFixed(3)));
  el.style.setProperty('--go', reset ? '0' : '1');
}

export function CardBack({ width, style, className = '' }: { width: number; style?: CSSProperties; className?: string }) {
  return (
    <div className={`mm-back ${className}`} style={{ fontSize: width / 25, ...style }}>
      <div className="mm-back-label">
        <MonsterImg id="jackdaw" />
        <div className="mm-back-title">Margin Monsters</div>
        <div className="mm-back-sub">Name: ____________</div>
      </div>
    </div>
  );
}
