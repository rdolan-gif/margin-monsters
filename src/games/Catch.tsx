// PENCIL CASE CATCH (30 s): monsters tumble down the page; drag the pencil case to catch them.
// Same element in a row builds a combo (up to ×5), golden monsters are worth 5×, ink blots splat you.
import { useEffect, useRef, useState } from 'react';
import { MONSTERS } from '../data/cards';
import { ELEMENTS, type Element } from '../data/elements';
import { monsterUri } from '../doodle/render';
import { sfx } from '../engine/sfx';
import { burstAt, shakeScreen } from '../engine/fx';

const DURATION = 30;

interface Item {
  x: number;
  y: number;
  vy: number;
  rot: number;
  vr: number;
  size: number;
  kind: 'mon' | 'gold' | 'blot';
  id: string;
  el: Element;
}
interface Pop {
  x: number;
  y: number;
  text: string;
  colour: string;
  age: number;
  big?: boolean;
}

const imgs: Record<string, HTMLImageElement> = {};
function img(id: string) {
  if (!imgs[id]) {
    const i = new Image();
    i.src = monsterUri(id);
    imgs[id] = i;
  }
  return imgs[id];
}

export function Catch({ onEnd, onQuit }: { onEnd: (score: number, extra: { bestCombo: number }) => void; onQuit: () => void }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [count, setCount] = useState(3);
  const [hud, setHud] = useState({ score: 0, time: DURATION, combo: 0, el: null as Element | null });
  const [splat, setSplat] = useState(0);
  const target = useRef(0.5);

  useEffect(() => {
    MONSTERS.forEach((m) => img(m.id));
  }, []);

  // countdown
  useEffect(() => {
    if (count <= 0) return;
    sfx.count();
    const t = window.setTimeout(() => {
      if (count === 1) sfx.go();
      setCount((c) => c - 1);
    }, 650);
    return () => clearTimeout(t);
  }, [count]);

  // the game loop
  useEffect(() => {
    if (count > 0) return;
    const cv = canvas.current!;
    const ctx = cv.getContext('2d')!;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    let W = 0, H = 0;
    const resize = () => {
      W = cv.clientWidth;
      H = cv.clientHeight;
      cv.width = W * dpr;
      cv.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    const items: Item[] = [];
    const pops: Pop[] = [];
    let caseX = W / 2;
    let squash = 0;
    let score = 0;
    let combo = 0;
    let bestCombo = 0;
    let lastEl: Element | null = null;
    let spawnIn = 0.3;
    let t = 0;
    let last = performance.now();
    let raf = 0;
    let done = false;
    let hudTimer = 0;

    const caseW = Math.min(130, W * 0.32);
    const caseH = 58;
    const caseY = () => H - caseH - 26;

    const spawn = () => {
      const p = t / DURATION;
      const r = Math.random();
      const blotChance = 0.14 + p * 0.14;
      let kind: Item['kind'] = 'mon';
      if (r < blotChance) kind = 'blot';
      else if (r < blotChance + 0.07) kind = 'gold';
      // monsters lean towards your current combo element, so streaks are catchable
      let pool = MONSTERS;
      if (lastEl && Math.random() < 0.42) pool = MONSTERS.filter((m) => m.element === lastEl);
      const m = pool[Math.floor(Math.random() * pool.length)];
      const size = kind === 'blot' ? 50 + Math.random() * 16 : 74 + Math.random() * 12;
      items.push({
        x: size / 2 + Math.random() * (W - size),
        y: -size,
        vy: (H * (0.34 + p * 0.5)) * (0.85 + Math.random() * 0.3),
        rot: Math.random() * 6,
        vr: (Math.random() - 0.5) * 3,
        size,
        kind,
        id: m.id,
        el: m.element,
      });
      spawnIn = Math.max(0.28, 0.72 - p * 0.42) * (0.7 + Math.random() * 0.6);
    };

    const pushHud = () => setHud({ score, time: Math.max(0, DURATION - t), combo, el: lastEl });

    const catchIt = (it: Item) => {
      const cy = caseY();
      if (it.kind === 'blot') {
        score = Math.max(0, score - 15);
        combo = 0;
        lastEl = null;
        pops.push({ x: it.x, y: cy - 20, text: 'SPLAT! −15', colour: '#3b3848', age: 0, big: true });
        sfx.splat();
        shakeScreen('heavy');
        setSplat(Date.now());
        pushHud();
        return;
      }
      combo = lastEl === it.el ? combo + 1 : 1;
      lastEl = it.el;
      bestCombo = Math.max(bestCombo, combo);
      const mult = Math.min(5, combo);
      const pts = (it.kind === 'gold' ? 50 : 10) * mult;
      score += pts;
      squash = 1;
      const colour = it.kind === 'gold' ? '#ffd23f' : ELEMENTS[it.el].deep;
      pops.push({ x: it.x, y: cy - 16, text: `+${pts}${mult > 1 ? ` ×${mult}` : ''}`, colour, age: 0, big: it.kind === 'gold' || mult >= 3 });
      if (it.kind === 'gold') {
        sfx.gold();
        burstAt(it.x, cy, ['#ffd23f', '#fff3a0', '#ffffff'], 30);
      } else {
        sfx.pop(combo);
        if (mult >= 3) burstAt(it.x, cy, [ELEMENTS[it.el].deep, '#fff'], 14);
      }
      if (combo === 5) {
        pops.push({ x: W / 2, y: H * 0.35, text: 'MEGA COMBO!', colour: '#ff9fd8', age: 0, big: true });
        shakeScreen('micro');
      }
      navigator.vibrate?.(8);
      pushHud();
    };

    const drawCase = () => {
      const x = caseX;
      const y = caseY();
      const sq = squash * 0.12;
      ctx.save();
      ctx.translate(x, y + caseH);
      ctx.scale(1 + sq, 1 - sq);
      ctx.translate(-caseW / 2, -caseH);
      ctx.lineWidth = 4;
      ctx.strokeStyle = '#1d1a2b';
      ctx.lineJoin = 'round';
      // a pencil poking out
      ctx.save();
      ctx.translate(caseW * 0.72, 6);
      ctx.rotate(0.5);
      ctx.fillStyle = '#ffd23f';
      ctx.fillRect(-5, -34, 10, 34);
      ctx.strokeRect(-5, -34, 10, 34);
      ctx.beginPath();
      ctx.moveTo(-5, -34);
      ctx.lineTo(0, -46);
      ctx.lineTo(5, -34);
      ctx.closePath();
      ctx.fillStyle = '#f6d7b0';
      ctx.fill();
      ctx.stroke();
      ctx.restore();
      // body
      const r = 18;
      ctx.beginPath();
      ctx.moveTo(r, 0);
      ctx.lineTo(caseW - r, 0);
      ctx.quadraticCurveTo(caseW, 0, caseW, r);
      ctx.lineTo(caseW, caseH - r);
      ctx.quadraticCurveTo(caseW, caseH, caseW - r, caseH);
      ctx.lineTo(r, caseH);
      ctx.quadraticCurveTo(0, caseH, 0, caseH - r);
      ctx.lineTo(0, r);
      ctx.quadraticCurveTo(0, 0, r, 0);
      ctx.closePath();
      ctx.fillStyle = lastEl ? ELEMENTS[lastEl].deep : '#ff9fd8';
      ctx.fill();
      ctx.stroke();
      // open mouth
      ctx.beginPath();
      ctx.ellipse(caseW / 2, 6, caseW / 2 - 10, 9, 0, 0, Math.PI * 2);
      ctx.fillStyle = '#3b3848';
      ctx.fill();
      ctx.stroke();
      // zip
      ctx.lineWidth = 2;
      ctx.beginPath();
      for (let i = 14; i < caseW - 14; i += 8) {
        ctx.moveTo(i, 18);
        ctx.lineTo(i + 4, 22);
      }
      ctx.stroke();
      // face
      ctx.fillStyle = '#1d1a2b';
      ctx.beginPath();
      ctx.arc(caseW * 0.36, caseH * 0.58, 4, 0, Math.PI * 2);
      ctx.arc(caseW * 0.64, caseH * 0.58, 4, 0, Math.PI * 2);
      ctx.fill();
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(caseW / 2, caseH * 0.66, 7, 0.2, Math.PI - 0.2);
      ctx.stroke();
      ctx.restore();
    };

    const drawBlot = (it: Item) => {
      ctx.save();
      ctx.translate(it.x, it.y);
      ctx.rotate(it.rot);
      ctx.fillStyle = '#1d1a2b';
      ctx.beginPath();
      const n = 9;
      for (let i = 0; i <= n; i++) {
        const a = (i / n) * Math.PI * 2;
        const rr = (it.size / 2) * (i % 2 ? 0.72 : 1);
        const px = Math.cos(a) * rr, py = Math.sin(a) * rr;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.quadraticCurveTo(Math.cos(a - 0.35) * rr * 1.2, Math.sin(a - 0.35) * rr * 1.2, px, py);
      }
      ctx.fill();
      ctx.beginPath();
      ctx.arc(it.size * 0.55, -it.size * 0.2, 5, 0, Math.PI * 2);
      ctx.arc(-it.size * 0.5, it.size * 0.35, 4, 0, Math.PI * 2);
      ctx.fill();
      // angry eyes
      ctx.fillStyle = '#fff';
      ctx.beginPath();
      ctx.arc(-8, -3, 6, 0, Math.PI * 2);
      ctx.arc(8, -3, 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#d7263d';
      ctx.beginPath();
      ctx.arc(-7, -2, 3, 0, Math.PI * 2);
      ctx.arc(7, -2, 3, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    };

    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      t += dt;
      spawnIn -= dt;
      if (spawnIn <= 0 && t < DURATION - 0.4) spawn();

      // ease the case towards the finger
      const tx = Math.max(caseW / 2, Math.min(W - caseW / 2, target.current * W));
      caseX += (tx - caseX) * Math.min(1, dt * 22);
      squash = Math.max(0, squash - dt * 5);

      ctx.clearRect(0, 0, W, H);
      const cy = caseY();
      for (let i = items.length - 1; i >= 0; i--) {
        const it = items[i];
        it.y += it.vy * dt;
        it.rot += it.vr * dt;
        // caught?
        if (it.y > cy - 4 && it.y < cy + 26 && Math.abs(it.x - caseX) < caseW / 2 + it.size * 0.15) {
          items.splice(i, 1);
          catchIt(it);
          continue;
        }
        if (it.y - it.size > H) {
          items.splice(i, 1);
          continue;
        }
        if (it.kind === 'blot') drawBlot(it);
        else {
          ctx.save();
          ctx.translate(it.x, it.y);
          ctx.rotate(Math.sin(it.rot) * 0.35);
          if (it.kind === 'gold') {
            ctx.fillStyle = 'rgba(255, 210, 63, 0.85)';
            ctx.strokeStyle = '#1d1a2b';
            ctx.lineWidth = 3;
            ctx.beginPath();
            for (let k = 0; k < 10; k++) {
              const a = (k / 10) * Math.PI * 2 + t * 2;
              const rr = (it.size / 2 + 6) * (k % 2 ? 0.75 : 1.05);
              ctx.lineTo(Math.cos(a) * rr, Math.sin(a) * rr);
            }
            ctx.closePath();
            ctx.fill();
            ctx.stroke();
          }
          const im = img(it.id);
          if (im.complete) ctx.drawImage(im, -it.size / 2, -it.size / 2, it.size, it.size);
          ctx.restore();
        }
      }
      drawCase();

      // score pops
      for (let i = pops.length - 1; i >= 0; i--) {
        const p = pops[i];
        p.age += dt;
        if (p.age > 0.9) {
          pops.splice(i, 1);
          continue;
        }
        const k = p.age / 0.9;
        ctx.save();
        ctx.globalAlpha = 1 - k * k;
        ctx.translate(p.x, p.y - k * 60);
        const s = (p.big ? 1.3 : 1) * (k < 0.15 ? 0.6 + k * 3 : 1);
        ctx.scale(s, s);
        ctx.font = `${p.big ? 30 : 24}px "Permanent Marker", cursive`;
        ctx.textAlign = 'center';
        ctx.lineWidth = 6;
        ctx.strokeStyle = '#1d1a2b';
        ctx.lineJoin = 'round';
        ctx.strokeText(p.text, 0, 0);
        ctx.fillStyle = p.colour;
        ctx.fillText(p.text, 0, 0);
        ctx.restore();
      }

      hudTimer += dt;
      if (hudTimer > 0.1) {
        hudTimer = 0;
        pushHud();
      }

      if (t >= DURATION) {
        if (!done) {
          done = true;
          sfx.whistle();
          pushHud();
          window.setTimeout(() => onEnd(score, { bestCombo }), 900);
        }
        return;
      }
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
    };
  }, [count]); // eslint-disable-line react-hooks/exhaustive-deps

  const point = (e: React.PointerEvent) => {
    const b = (e.currentTarget as HTMLElement).getBoundingClientRect();
    target.current = (e.clientX - b.left) / b.width;
  };

  const timePct = (hud.time / DURATION) * 100;
  return (
    <div className="paper fixed inset-0 z-50 flex flex-col no-select" data-shake-zone>
      <div className="safe-top relative z-10 flex items-center gap-2 px-3 pt-2">
        <button className="btn px-3 py-1 text-base" onClick={onQuit}>
          ✕
        </button>
        <div className="h-5 flex-1 overflow-hidden rounded-full border-[3px] border-ink bg-white">
          <div className="h-full transition-[width] duration-100" style={{ width: `${timePct}%`, background: hud.time < 6 ? '#ff6b6b' : '#a8f0a0' }} />
        </div>
        <div className="marker min-w-[72px] text-right text-2xl">{hud.score}</div>
      </div>
      <div className="relative z-10 flex h-9 items-center justify-center">
        {hud.combo > 1 && hud.el && (
          <div key={hud.combo} className="marker animate-pop rounded-lg border-[3px] border-ink px-3 pt-1 text-xl" style={{ background: ELEMENTS[hud.el].deep }}>
            {ELEMENTS[hud.el].icon} Combo ×{Math.min(5, hud.combo)}
          </div>
        )}
      </div>
      <div className="relative flex-1 touch-none" onPointerDown={point} onPointerMove={point}>
        <canvas ref={canvas} className="absolute inset-0 h-full w-full" />
        {count > 0 && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-4">
            <div key={count} className="comic-word marker text-8xl" style={{ WebkitTextStroke: '6px #1d1a2b', paintOrder: 'stroke fill', color: '#fff35c' }}>
              {count}
            </div>
            <div className="note max-w-[280px] rotate-1 p-3 text-center text-lg">
              Slide your finger to move the pencil case. Catch the same element in a row for combos. Dodge the ink blots!
            </div>
          </div>
        )}
        {splat > 0 && <InkSplat key={splat} />}
      </div>
    </div>
  );
}

function InkSplat() {
  const [show, setShow] = useState(true);
  useEffect(() => {
    const t = window.setTimeout(() => setShow(false), 700);
    return () => clearTimeout(t);
  }, []);
  if (!show) return null;
  return (
    <div className="pointer-events-none absolute inset-0 flex items-center justify-center" style={{ animation: 'comicfade .7s ease-out both' }}>
      <svg viewBox="0 0 100 100" className="w-[80%] opacity-80">
        <path d="M50 12c8 10 18-6 22 8s16 8 12 20 10 16-2 22-2 18-16 14-12 14-22 6-20 4-20-8-14-10-8-20-6-10 2-20 12-8 16-18 12 6 16-8z" fill="#1d1a2b" />
      </svg>
    </div>
  );
}
