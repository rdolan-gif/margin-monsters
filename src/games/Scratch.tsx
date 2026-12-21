// SCRATCH CARD (10 s, once a day): scratch three panels with your finger. Three the same wins a
// pack; every panel scratched pays some tokens. A quick daily hit.
import { useEffect, useMemo, useRef, useState } from 'react';
import { MONSTER } from '../data/cards';
import { MonsterImg } from '../doodle/render';
import { sfx } from '../engine/sfx';
import { goldConfetti, shakeScreen } from '../engine/fx';
import { TOKENS_PER_PANEL } from '../engine/economy';

const DURATION = 10;
const WIN_CHANCE = 0.32;
const FACES = ['jackdaw', 'bee', 'starling', 'puffin'];


function deal(): string[] {
  const pick = () => FACES[Math.floor(Math.random() * FACES.length)];
  if (Math.random() < WIN_CHANCE) {
    const f = pick();
    return [f, f, f];
  }
  // a near miss is more exciting: usually two match
  const a = pick();
  let b = pick();
  while (b === a) b = pick();
  const twoMatch = Math.random() < 0.6;
  let c = twoMatch ? a : pick();
  if (!twoMatch) while (c === a || c === b) c = pick();
  return [a, b, c].sort(() => Math.random() - 0.5);
}

function Panel({ face, onRevealed, done }: { face: string; onRevealed: () => void; done: boolean }) {
  const cv = useRef<HTMLCanvasElement>(null);
  const revealed = useRef(false);
  const [gone, setGone] = useState(false);
  const last = useRef<[number, number] | null>(null);
  const tick = useRef(0);

  useEffect(() => {
    const c = cv.current!;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    c.width = c.clientWidth * dpr;
    c.height = c.clientHeight * dpr;
    const ctx = c.getContext('2d')!;
    ctx.scale(dpr, dpr);
    const w = c.clientWidth;
    const h = c.clientHeight;
    // silver foil with doodled question marks
    const g = ctx.createLinearGradient(0, 0, w, h);
    g.addColorStop(0, '#d9dce6');
    g.addColorStop(0.5, '#f4f5fa');
    g.addColorStop(1, '#b9bdcc');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = 'rgba(29,26,43,0.25)';
    ctx.font = '22px "Permanent Marker", cursive';
    ctx.textAlign = 'center';
    for (let y = 26; y < h + 20; y += 34) for (let x = (y / 34) % 2 ? 18 : 36; x < w + 20; x += 40) ctx.fillText('?', x, y);
    ctx.globalCompositeOperation = 'destination-out';
  }, []);

  const reveal = () => {
    if (revealed.current) return;
    revealed.current = true;
    setGone(true);
    onRevealed();
  };
  useEffect(() => {
    if (done) reveal();
  }, [done]); // eslint-disable-line react-hooks/exhaustive-deps

  const cleared = () => {
    const c = cv.current!;
    const ctx = c.getContext('2d')!;
    const d = ctx.getImageData(0, 0, c.width, c.height).data;
    let clear = 0;
    let n = 0;
    for (let i = 3; i < d.length; i += 4 * 16) {
      n++;
      if (d[i] < 40) clear++;
    }
    return clear / n;
  };

  const scratch = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (revealed.current || (e.pointerType === 'mouse' && e.buttons === 0)) return;
    const c = cv.current!;
    const b = c.getBoundingClientRect();
    const x = e.clientX - b.left;
    const y = e.clientY - b.top;
    const ctx = c.getContext('2d')!;
    ctx.lineWidth = 34;
    ctx.lineCap = 'round';
    ctx.beginPath();
    const [lx, ly] = last.current ?? [x, y];
    ctx.moveTo(lx, ly);
    ctx.lineTo(x, y);
    ctx.stroke();
    last.current = [x, y];
    const now = performance.now();
    if (now - tick.current > 70) {
      tick.current = now;
      sfx.tearTick();
      if (cleared() > 0.5) reveal();
    }
  };

  return (
    <div className="relative aspect-square w-full overflow-hidden rounded-xl border-[3px] border-ink bg-[#fffdf6]">
      <MonsterImg id={face} className="absolute inset-[4%] h-[92%] w-[92%]" />
      <canvas
        ref={cv}
        className="absolute inset-0 h-full w-full touch-none transition-opacity duration-300"
        style={{ opacity: gone ? 0 : 1, pointerEvents: gone ? 'none' : 'auto' }}
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture?.(e.pointerId);
          last.current = null;
          scratch(e);
        }}
        onPointerMove={scratch}
        onPointerUp={() => (last.current = null)}
      />
    </div>
  );
}

export function Scratch({ onEnd, onQuit }: { onEnd: (won: boolean, panels: number, face: string) => void; onQuit: () => void }) {
  const faces = useMemo(deal, []);
  const [revealed, setRevealed] = useState(0);
  const [time, setTime] = useState(DURATION);
  const [timeUp, setTimeUp] = useState(false);
  const ended = useRef(false);
  const won = faces.every((f) => f === faces[0]);

  useEffect(() => {
    const t0 = performance.now();
    const iv = window.setInterval(() => {
      const left = DURATION - (performance.now() - t0) / 1000;
      setTime(Math.max(0, left));
      if (left <= 0) {
        clearInterval(iv);
        setTimeUp(true);
      }
    }, 100);
    return () => clearInterval(iv);
  }, []);

  useEffect(() => {
    if (revealed < 3 || ended.current) return;
    ended.current = true;
    if (won) {
      sfx.stinger('holo');
      goldConfetti(1);
      shakeScreen('heavy');
    } else sfx.sad();
    window.setTimeout(() => onEnd(won, 3, faces[0]), won ? 2200 : 1600);
  }, [revealed]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div className="paper fixed inset-0 z-50 flex flex-col items-center no-select" data-shake-zone>
      <div className="safe-top flex w-full items-center gap-2 px-3 pt-2">
        <button className="btn px-3 py-1 text-base" onClick={onQuit}>
          ✕
        </button>
        <div className="h-5 flex-1 overflow-hidden rounded-full border-[3px] border-ink bg-white">
          <div className="h-full" style={{ width: `${(time / DURATION) * 100}%`, background: time < 3 ? '#ff6b6b' : '#a8f0a0' }} />
        </div>
      </div>
      <div className="mt-6 w-full max-w-[380px] px-4">
        <div className="relative -rotate-1 rounded-2xl border-[3px] border-ink bg-[#fff3a6] p-4" style={{ boxShadow: '5px 6px 0 #1d1a2b' }}>
          <div className="tape -top-3 left-1/2 -translate-x-1/2 rotate-2" />
          <div className="marker text-center text-3xl leading-none">Daily Scratch</div>
          <div className="mt-1 text-center text-lg">Match 3 monsters to win a pack!</div>
          <div className="mt-4 grid grid-cols-3 gap-3">
            {faces.map((f, i) => (
              <Panel
                key={i}
                face={f}
                done={timeUp}
                onRevealed={() => {
                  sfx.coin(i * 4);
                  setRevealed((n) => n + 1);
                }}
              />
            ))}
          </div>
          <div className="mt-3 text-center text-base opacity-80">Every panel you scratch pays {TOKENS_PER_PANEL} tokens</div>
        </div>
      </div>
      <div className="mt-6 h-24 text-center">
        {revealed === 3 ? (
          won ? (
            <div className="marker animate-pop text-4xl text-[#d7263d]">
              3 × {MONSTER[faces[0]].name}!<br />
              <span className="hilite">YOU WIN A PACK!</span>
            </div>
          ) : (
            <div className="marker animate-pop text-3xl">So close! Back tomorrow</div>
          )
        ) : (
          <div className="marker text-2xl opacity-80">{revealed === 0 ? '👆 Scratch with your finger!' : `${3 - revealed} to go…`}</div>
        )}
      </div>
    </div>
  );
}
