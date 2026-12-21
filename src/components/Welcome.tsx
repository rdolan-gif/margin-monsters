// First-run welcome from Snatchdaw, plus a nudge to add the game to the home screen.
import { useState } from 'react';
import { MonsterImg } from '../doodle/render';
import { patch } from '../engine/save';
import { sfx } from '../engine/sfx';

const STEPS: { mon: string; text: string }[] = [
  { mon: 'jackdaw', text: "Oi! I'm Snatchdaw, card No. 001. I live in the margins of your exercise book. Me and 119 mates." },
  { mon: 'bee', text: 'Rip packs to find monsters from Cornwall, Manchester, and Fleetwood & Blackpool. Hunt for Holos, Shinies and secret Red Pen cards!' },
  { mon: 'puffin', text: 'Out of packs? Play the mini-games for tokens. 100 tokens = a pack. And there’s a free pack every day.' },
  { mon: 'magpie', text: 'Got spares? Swap cards with each other in the Swap tab using codes. It works with no signal!' },
];

export function Welcome() {
  const [i, setI] = useState(0);
  const step = STEPS[i];
  const last = i === STEPS.length - 1;
  const done = () => {
    sfx.unlock();
    sfx.fanfare();
    patch(() => ({ seenIntro: true }));
  };
  return (
    <div className="fixed inset-0 z-[85] flex flex-col items-center justify-center bg-[#1d1a2b]/75 px-5 backdrop-blur-sm">
      <MonsterImg key={step.mon} id={step.mon} className="animate-pop w-[min(60vw,240px)]" />
      <div key={i} className="note animate-pop relative -mt-3 w-full max-w-[340px] rotate-1 p-4 text-xl leading-snug">
        <div className="tape -top-3 left-1/2 -translate-x-1/2 -rotate-3" />
        {step.text}
      </div>
      <div className="mt-3 flex gap-2">
        {STEPS.map((_, k) => (
          <span key={k} className={`h-3 w-3 rounded-full border-2 border-white ${k === i ? 'bg-[#fff35c]' : 'bg-transparent'}`} />
        ))}
      </div>
      <div className="mt-4 flex gap-3">
        {!last && (
          <button className="btn !text-base" onClick={done}>
            Skip
          </button>
        )}
        <button
          className="btn btn-yellow btn-big"
          onClick={() => {
            sfx.unlock();
            if (last) return done();
            sfx.boing();
            setI(i + 1);
          }}
        >
          {last ? "Let's go!" : 'Next'}
        </button>
      </div>
    </div>
  );
}

const standalone = () => window.matchMedia?.('(display-mode: standalone)').matches || (navigator as unknown as { standalone?: boolean }).standalone === true;
const isIOS = () => /iphone|ipad|ipod/i.test(navigator.userAgent);

/** "Add me to your home screen" (only in a browser tab, and only until dismissed). */
export function InstallHint() {
  const [hidden, setHidden] = useState(() => {
    try {
      return standalone() || localStorage.getItem('mm-install-hint') === 'no';
    } catch {
      return standalone();
    }
  });
  if (hidden) return null;
  return (
    <div className="note relative mx-auto mt-5 max-w-[330px] -rotate-1 p-3 pr-9 text-base leading-snug">
      📲 <b className="marker">Add me to your home screen</b> so I work like an app, even with no signal:{' '}
      {isIOS() ? 'tap Share, then "Add to Home Screen".' : 'tap the ⋮ menu, then "Add to Home screen" or "Install app".'}
      <button
        aria-label="Hide this tip"
        className="absolute right-2 top-1 text-xl"
        onClick={() => {
          setHidden(true);
          try {
            localStorage.setItem('mm-install-hint', 'no');
          } catch {
            /* ignore */
          }
        }}
      >
        ✕
      </button>
    </div>
  );
}
