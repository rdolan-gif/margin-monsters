import { memo, useRef, type CSSProperties, type PointerEvent } from 'react';
import './card.css';
import { CARD, MONSTER, RARITY, cardNumber, type Card } from '../data/cards';
import { ELEMENTS, REGIONS, texture } from '../data/elements';
import { MonsterImg, sceneUri } from '../doodle/render';
import { SCENES } from '../doodle/registry';
import { rng } from '../doodle/parts';

// The holo mosaic: an 8×8 grid of glassy tiles with random brightness, behind a moving rainbow.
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

  const vars = {
    fontSize: width / 25,
    '--bg': el.bg,
    '--deep': el.deep,
    '--tex': texture(el.pattern, el.ink, r === 'fullart' ? 0.3 : 0.22),
    '--mosaic': MOSAIC,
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
      className={`mm-card r-${r} ${card.shiny ? 'is-shiny' : ''} ${className}`}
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
          {scene ? (
            <img className="mm-scene" src={sceneUri(card.id, r === 'secret', interactive)} alt={`${m.name}: ${scene.title}`} draggable={false} />
          ) : (
            <MonsterImg id={m.id} redpen={r === 'secret'} shiny={card.shiny} crisp={interactive} />
          )}
        </div>
        <div className="mm-info">
          <span className="mm-animal">{m.animal}</span>
          <span className="mm-region">
            {reg.icon} {reg.short}
          </span>
        </div>
        {(flavour ?? width >= 160) && r !== 'fullart' && <div className="mm-flav">{m.flavour}</div>}
        <div className="mm-foot">
          <span className="mm-num">{cardNumber(card)}</span>
          <span className="mm-rar" title={RARITY[r].name}>
            {RARITY[r].mark}
          </span>
        </div>
      </div>
      {r === 'fullart' && <div className="mm-fa-tag">FULL ART</div>}
      {card.shiny && <div className="mm-shiny-tag">✨ SHINY</div>}
      {r === 'secret' && (
        <>
          <div className="mm-goldstar">A+</div>
          {!scene && <div className="mm-tick">✓✓ See me!</div>}
        </>
      )}
      {(r === 'rare' || r === 'holo' || r === 'secret' || card.shiny) &&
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
