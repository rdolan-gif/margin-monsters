// The Swap tab: trade cards between two phones with codes (no signal needed), compare binders,
// and hand spare duplicates in at the Swap Shop.
import { useMemo, useState, type ReactNode } from 'react';
import { CARD, CARDS, RARITY, SHINIES, type Card } from '../data/cards';
import { getSave, useSave } from '../engine/save';
import { MAX_TRADE, binderCode, cancelOffer, compareBinder, confirmOffer, makeOffer, redeemOffer, type Compared, type Redeemed } from '../engine/trade';
import { DEALS, buy, spareList, type SwapDeal } from '../engine/swapshop';
import { sfx } from '../engine/sfx';
import { goldConfetti, rainbowConfetti } from '../engine/fx';
import { CardView } from './Card';
import { QrCode, QrScanner } from './Qr';
import { FriendPage, FriendsPanel } from './Friends';
import type { Friend } from '../engine/save';

type View = 'menu' | 'give' | 'offer' | 'receive' | 'compare' | 'friend';

const ORDER = [...CARDS, ...SHINIES];

function Section({ title, children, colour = '#fffdf6', rot = -0.6 }: { title: string; children: ReactNode; colour?: string; rot?: number }) {
  return (
    <section className="relative mb-6 rounded-2xl border-[3px] border-ink p-4" style={{ background: colour, boxShadow: '4px 5px 0 rgba(29,26,43,.25)', transform: `rotate(${rot}deg)` }}>
      <h2 className="marker mb-2 text-2xl">{title}</h2>
      {children}
    </section>
  );
}

function BigCode({ code }: { code: string }) {
  return (
    <div className="marker select-all break-all rounded-lg border-[3px] border-dashed border-ink bg-white px-3 py-2 text-center text-2xl tracking-wider" style={{ userSelect: 'text', WebkitUserSelect: 'text' }}>
      {code}
    </div>
  );
}

function CodeInput({ label, onSubmit, button = 'Go' }: { label: string; onSubmit: (code: string) => void; button?: string }) {
  const [v, setV] = useState('');
  const [scan, setScan] = useState(false);
  return (
    <div>
      <label className="text-lg" htmlFor={`code-${label}`}>
        {label}
      </label>
      <div className="mt-1 flex gap-2">
        <input
          id={`code-${label}`}
          value={v}
          onChange={(e) => setV(e.target.value.toUpperCase())}
          placeholder="XXXX-XXXX-…"
          autoCapitalize="characters"
          autoComplete="off"
          spellCheck={false}
          className="marker min-w-0 flex-1 rounded-lg border-[3px] border-ink bg-white px-2 py-2 text-lg tracking-wider"
          style={{ fontSize: 18 }}
        />
        <button className="btn btn-yellow !px-3" disabled={v.replace(/[^0-9A-Z]/gi, '').length < 4} onClick={() => onSubmit(v)}>
          {button}
        </button>
      </div>
      <button className="mt-2 text-lg underline decoration-wavy" onClick={() => setScan(true)}>
        📷 or scan their QR code
      </button>
      {scan && (
        <QrScanner
          onClose={() => setScan(false)}
          onCode={(t) => {
            setScan(false);
            setV(t.toUpperCase());
            onSubmit(t);
          }}
        />
      )}
    </div>
  );
}

function Err({ text }: { text: string }) {
  return text ? <div className="mt-2 rounded-lg border-[2.5px] border-[#d7263d] bg-[#ffe3e6] px-3 py-2 text-lg text-[#a3112a]">{text}</div> : null;
}

function MiniCards({ cards, w = 74, onInspect }: { cards: Card[]; w?: number; onInspect?: (c: Card) => void }) {
  return (
    <div className="flex flex-wrap gap-2">
      {cards.map((c, i) => (
        <button key={c.id + i} onClick={() => onInspect?.(c)} style={{ width: w, height: (w * 35) / 25 }}>
          <CardView card={c} width={w} />
        </button>
      ))}
    </div>
  );
}

export function Swap({ onInspect, onSwapPack }: { onInspect: (c: Card) => void; onSwapPack: (deal: SwapDeal) => void }) {
  const save = useSave();
  const [view, setView] = useState<View>('menu');
  const [offer, setOffer] = useState<{ id: string; code: string } | null>(null);
  const [friendId, setFriendId] = useState('');
  const [giveTo, setGiveTo] = useState<{ ids: string[]; back: View } | null>(null);
  const friend = save.friends.find((f) => f.id === friendId);
  const openFriend = (f: Friend) => (sfx.click(), setFriendId(f.id), setView('friend'), window.scrollTo(0, 0));

  if (view === 'friend' && friend)
    return (
      <FriendPage
        friend={friend}
        onBack={() => setView('menu')}
        onInspect={onInspect}
        onGive={(ids) => (setGiveTo({ ids, back: 'friend' }), setView('give'), window.scrollTo(0, 0))}
      />
    );
  if (view === 'give')
    return (
      <Give
        initial={giveTo?.ids}
        onBack={() => (setView(giveTo?.back ?? 'menu'), setGiveTo(null))}
        onMade={(o) => (setGiveTo(null), setOffer(o), setView('offer'))}
      />
    );
  if (view === 'offer' && offer) return <OfferView offer={offer} onDone={() => setView('menu')} />;
  if (view === 'receive') return <Receive onBack={() => setView('menu')} onInspect={onInspect} />;
  if (view === 'compare') return <Compare onBack={() => setView('menu')} onInspect={onInspect} />;

  const spares = spareList().length;
  return (
    <div className="mx-auto max-w-[440px] px-4 pb-32 pt-3">
      <h1 className="marker ml-6 -rotate-1 text-4xl">Swapsies</h1>
      <p className="mb-4 ml-6 text-lg leading-snug">Trade cards between your phones with a code. Works with no signal!</p>

      <Section title="👯 Friends" colour="#d9f7c8" rot={0.4}>
        <FriendsPanel onOpen={openFriend} />
      </Section>

      <Section title="🤝 Trade cards" colour="#ffd0e6">
        <div className="grid grid-cols-2 gap-3">
          <button className="btn btn-pink flex-col !py-4" onClick={() => (sfx.click(), setView('give'))}>
            <span className="text-3xl">🎁</span>Give cards
          </button>
          <button className="btn btn-blue flex-col !py-4" onClick={() => (sfx.click(), setView('receive'))}>
            <span className="text-3xl">📥</span>Get cards
          </button>
        </div>
        {save.outbox.length > 0 && <Pending />}
      </Section>

      <Section title="🔍 Compare binders" colour="#bfe4ff" rot={0.6}>
        <p className="mb-3 text-lg leading-snug">See what they've got that you haven't, and the other way round.</p>
        <button className="btn btn-yellow w-full" onClick={() => (sfx.click(), setView('compare'))}>
          Compare
        </button>
      </Section>

      <Section title="🏪 Swap Shop" colour="#fff3a6">
        <p className="mb-3 text-lg leading-snug">
          Hand in spare duplicates for packs. You've got <b className="marker text-xl">{spares}</b> spare{spares === 1 ? '' : 's'}. You always keep one of every card.
        </p>
        <div className="flex flex-col gap-3">
          {DEALS.map((d) => (
            <button
              key={d.id}
              className="flex items-center gap-3 rounded-xl border-[3px] border-ink bg-white p-2 text-left disabled:opacity-50"
              style={{ boxShadow: '3px 3px 0 #1d1a2b' }}
              disabled={spares < d.cost}
              onClick={() => {
                if (!buy(d)) return;
                sfx.fanfare();
                onSwapPack(d);
              }}
            >
              <div className="grid h-12 w-12 flex-none place-items-center rounded-lg border-[2.5px] border-ink bg-[#ffd0e6] text-2xl">{d.icon}</div>
              <div className="flex-1">
                <div className="marker text-lg leading-tight">{d.title}</div>
                <div className="text-base leading-tight">{d.blurb}</div>
              </div>
              <div className="marker whitespace-nowrap text-lg">{d.cost} spares</div>
            </button>
          ))}
        </div>
      </Section>
    </div>
  );
}

// ───────────────────────── giving

function Give({ onBack, onMade, initial }: { onBack: () => void; onMade: (o: { id: string; code: string }) => void; initial?: string[] }) {
  const save = useSave();
  const [picked, setPicked] = useState<Record<string, number>>(() => Object.fromEntries((initial ?? []).slice(0, MAX_TRADE).map((id) => [id, 1])));
  const [sparesOnly, setSparesOnly] = useState(true);
  const [error, setError] = useState('');
  const [sure, setSure] = useState(false);
  const list = ORDER.filter((c) => (save.cards[c.id] ?? 0) > (sparesOnly ? 1 : 0));
  const total = Object.values(picked).reduce((a, b) => a + b, 0);
  const w = Math.min(96, Math.floor((Math.min(window.innerWidth, 440) - 56) / 4));
  const lastCopy = Object.entries(picked).some(([id, n]) => n >= (save.cards[id] ?? 0));

  const tap = (c: Card) => {
    sfx.click();
    setSure(false);
    setPicked((p) => {
      const n = p[c.id] ?? 0;
      const max = save.cards[c.id] ?? 0;
      if (n >= max || total >= MAX_TRADE) {
        const { [c.id]: _, ...rest } = p;
        void _;
        return rest;
      }
      return { ...p, [c.id]: n + 1 };
    });
  };

  const make = () => {
    const ids = Object.entries(picked).flatMap(([id, n]) => Array(n).fill(id) as string[]);
    const r = makeOffer(ids);
    if (!r.ok) return setError(r.error);
    sfx.select();
    onMade({ id: r.id, code: r.code });
  };

  return (
    <div className="mx-auto max-w-[440px] px-3 pb-40 pt-3">
      <button className="btn mb-3 !py-1 text-base" onClick={onBack}>
        ← Back
      </button>
      <h1 className="marker ml-4 text-3xl">Give cards</h1>
      <p className="ml-4 text-lg leading-snug">Tap cards to give them (tap again for another copy). Up to {MAX_TRADE}.</p>
      <label className="ml-4 mt-2 flex items-center gap-2 text-lg">
        <input type="checkbox" className="h-5 w-5" checked={sparesOnly} onChange={(e) => setSparesOnly(e.target.checked)} /> Only show spares
      </label>
      {list.length === 0 ? (
        <div className="note m-4 p-4 text-center text-lg">{sparesOnly ? 'No spares yet! Untick "Only show spares" to give any card.' : 'Your binder is empty! Rip some packs first.'}</div>
      ) : (
        <div className="mt-3 grid grid-cols-4 justify-items-center gap-2">
          {list.map((c) => {
            const n = picked[c.id] ?? 0;
            return (
              <button key={c.id} className="relative" style={{ width: w, height: (w * 35) / 25 }} onClick={() => tap(c)}>
                <CardView card={c} width={w} style={{ opacity: n ? 1 : 0.85 }} />
                <span className="absolute -right-1 -top-2 z-10 rounded-full border-2 border-ink bg-white px-1 text-xs leading-4">×{save.cards[c.id]}</span>
                {n > 0 && (
                  <div className="absolute inset-0 z-10 grid place-items-center rounded-xl border-[4px] border-[#ff5aa8] bg-[#ff5aa8]/25">
                    <span className="marker rounded-full border-[2.5px] border-ink bg-[#ff5aa8] px-2 text-lg text-white">GIVE {n}</span>
                  </div>
                )}
              </button>
            );
          })}
        </div>
      )}
      <div className="fixed inset-x-0 bottom-[78px] z-30 px-4">
        <div className="mx-auto max-w-[420px] rounded-2xl border-[3px] border-ink bg-[#fff7a8] p-3" style={{ boxShadow: '3px 4px 0 #1d1a2b' }}>
          {sure ? (
            <>
              <div className="text-lg leading-snug">
                These {total} card{total > 1 ? 's' : ''} leave your binder now and go on hold until they confirm. {lastCopy && <b className="text-[#d7263d]">Includes your last copy of something!</b>}
              </div>
              <div className="mt-2 flex gap-2">
                <button className="btn btn-pink flex-1" onClick={make}>
                  Make the code
                </button>
                <button className="btn" onClick={() => setSure(false)}>
                  Wait
                </button>
              </div>
            </>
          ) : (
            <button className="btn btn-pink w-full" disabled={!total} onClick={() => setSure(true)}>
              Give {total || ''} card{total === 1 ? '' : 's'} →
            </button>
          )}
          <Err text={error} />
        </div>
      </div>
    </div>
  );
}

function OfferView({ offer, onDone }: { offer: { id: string; code: string }; onDone: () => void }) {
  const [error, setError] = useState('');
  const [done, setDone] = useState(false);
  const pending = useSave().outbox.find((o) => o.id === offer.id);
  return (
    <div className="mx-auto max-w-[440px] px-4 pb-32 pt-3">
      <Section title={done ? '🎉 Trade done!' : '1. Give them this code'} colour="#ffd0e6">
        {done ? (
          <>
            <p className="text-lg">The swap's complete. Enjoy!</p>
            <button className="btn btn-yellow mt-3 w-full" onClick={onDone}>
              Back to Swapsies
            </button>
          </>
        ) : (
          <>
            <p className="mb-2 text-lg leading-snug">On the other phone: Swap → Get cards, then type this code or scan the QR.</p>
            <div className="flex justify-center">
              <QrCode text={offer.code} size={190} />
            </div>
            <div className="mt-3">
              <BigCode code={offer.code} />
            </div>
            {pending && <MiniCards cards={pending.cards.map((id) => CARD[id])} w={58} />}
          </>
        )}
      </Section>
      {!done && (
        <Section title="2. Type their confirm code" colour="#fff3a6" rot={0.6}>
          <p className="mb-2 text-lg leading-snug">Their phone shows a confirm code once they've got the cards. Type it here to finish.</p>
          <CodeInput
            label="Confirm code"
            button="Done"
            onSubmit={(c) => {
              const r = confirmOffer(c);
              if (!r.ok) return setError(r.error);
              setError('');
              sfx.fanfare();
              goldConfetti(0.8);
              setDone(true);
            }}
          />
          <Err text={error} />
          <button className="mt-4 text-base underline" onClick={onDone}>
            Finish later (it stays in Pending trades)
          </button>
        </Section>
      )}
    </div>
  );
}

function Pending() {
  const save = useSave();
  const [open, setOpen] = useState<string | null>(null);
  const [cancel, setCancel] = useState<string | null>(null);
  const [error, setError] = useState('');
  return (
    <div className="mt-4 border-t-[2.5px] border-dashed border-ink pt-3">
      <div className="marker text-lg">Pending trades ({save.outbox.length})</div>
      {save.outbox.map((o) => (
        <div key={o.id} className="mt-2 rounded-xl border-[2.5px] border-ink bg-white p-2">
          <button className="flex w-full items-center justify-between text-left text-lg" onClick={() => setOpen(open === o.id ? null : o.id)}>
            <span>
              {o.cards.length} card{o.cards.length > 1 ? 's' : ''} on hold
            </span>
            <span className="marker text-base">{open === o.id ? 'Hide' : 'Show'}</span>
          </button>
          {open === o.id && (
            <div className="mt-2">
              <MiniCards cards={o.cards.map((id) => CARD[id])} w={52} />
              <div className="mt-2 text-base">Their code:</div>
              <BigCode code={o.code} />
              <div className="mt-3">
                <CodeInput
                  label="Their confirm code"
                  button="Done"
                  onSubmit={(c) => {
                    const r = confirmOffer(c);
                    if (!r.ok) return setError(r.error);
                    setError('');
                    sfx.fanfare();
                    goldConfetti(0.8);
                  }}
                />
                <Err text={error} />
              </div>
              {cancel === o.id ? (
                <div className="mt-3 rounded-lg border-[2.5px] border-[#d7263d] bg-[#ffe3e6] p-2 text-base">
                  Only cancel if the other phone never typed the code, or you'll both have the cards!
                  <div className="mt-2 flex gap-2">
                    <button className="btn !py-1 text-base" style={{ background: '#ff9b9b' }} onClick={() => (cancelOffer(o.id), setCancel(null))}>
                      Cancel trade
                    </button>
                    <button className="btn !py-1 text-base" onClick={() => setCancel(null)}>
                      Keep it
                    </button>
                  </div>
                </div>
              ) : (
                <button className="mt-3 text-base underline" onClick={() => setCancel(o.id)}>
                  Cancel this trade and get the cards back
                </button>
              )}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

// ───────────────────────── receiving

function Receive({ onBack, onInspect }: { onBack: () => void; onInspect: (c: Card) => void }) {
  const [res, setRes] = useState<Redeemed | null>(null);
  const w = Math.min(104, Math.floor((Math.min(window.innerWidth, 440) - 64) / 3));
  return (
    <div className="mx-auto max-w-[440px] px-4 pb-32 pt-3">
      <button className="btn mb-3 !py-1 text-base" onClick={onBack}>
        ← Back
      </button>
      {res?.ok ? (
        <>
          <Section title="📥 You got…" colour="#bfe4ff">
            <div className="flex flex-wrap justify-center gap-3">
              {res.cards.map((c, i) => (
                <button key={i} className="deal relative" style={{ width: w, height: (w * 35) / 25, animationDelay: `${i * 120}ms` }} onClick={() => onInspect(c)}>
                  <CardView card={c} width={w} />
                  <span className={`tag-new ${res.isNew[i] ? '' : 'tag-got'}`}>{res.isNew[i] ? 'NEW!' : 'got got'}</span>
                </button>
              ))}
            </div>
          </Section>
          <Section title="Now show them this" colour="#fff3a6" rot={0.6}>
            <p className="mb-2 text-lg leading-snug">Their phone needs this confirm code to finish the swap. Read it out, or let them scan it.</p>
            <div className="flex justify-center">
              <QrCode text={res.confirm} size={170} />
            </div>
            <div className="mt-3">
              <BigCode code={res.confirm} />
            </div>
            <button className="btn btn-yellow mt-4 w-full" onClick={onBack}>
              All done
            </button>
          </Section>
        </>
      ) : (
        <Section title="📥 Get cards" colour="#bfe4ff">
          <p className="mb-3 text-lg leading-snug">On the giving phone, tap Swap → Give cards. Then type or scan the code it shows.</p>
          <CodeInput
            label="Trade code"
            button="Get!"
            onSubmit={(c) => {
              const r = redeemOffer(c);
              setRes(r);
              if (r.ok) {
                sfx.stinger(r.cards.some((x) => RARITY[x.rarity].rank >= 3 || x.shiny) ? 'holo' : 'rare');
                rainbowConfetti(900);
              } else sfx.error();
            }}
          />
          {res && !res.ok && <Err text={res.error} />}
        </Section>
      )}
    </div>
  );
}

// ───────────────────────── compare

function Compare({ onBack, onInspect }: { onBack: () => void; onInspect: (c: Card) => void }) {
  const code = useMemo(() => binderCode(), []);
  const [res, setRes] = useState<Compared | null>(null);
  const [mine, setMine] = useState(false);
  return (
    <div className="mx-auto max-w-[440px] px-4 pb-32 pt-3">
      <button className="btn mb-3 !py-1 text-base" onClick={onBack}>
        ← Back
      </button>
      <Section title="🔍 Compare binders" colour="#bfe4ff">
        <p className="mb-3 text-lg leading-snug">One phone shows its binder code, the other types or scans it.</p>
        {mine ? (
          <>
            <div className="flex justify-center">
              <QrCode text={code} size={200} />
            </div>
            <div className="mt-3">
              <BigCode code={code} />
            </div>
            <button className="mt-2 text-base underline" onClick={() => setMine(false)}>
              Hide my code
            </button>
          </>
        ) : (
          <button className="btn btn-yellow w-full" onClick={() => setMine(true)}>
            Show my binder code
          </button>
        )}
        <div className="my-4 border-t-[2.5px] border-dashed border-ink" />
        <CodeInput
          label="Their binder code"
          button="Compare"
          onSubmit={(c) => {
            setRes(compareBinder(c));
            sfx.select();
          }}
        />
        {res && !res.ok && <Err text={res.error} />}
      </Section>
      {res?.ok && (
        <>
          <Section title={`They've got, you need (${res.theyHave.length})`} colour="#ffd0e6" rot={0.5}>
            {res.theyHave.length ? <MiniCards cards={res.theyHave} onInspect={onInspect} /> : <p className="text-lg">Nothing! You've got everything they have.</p>}
          </Section>
          <Section title={`You've got, they need (${res.youHave.length})`} colour="#cdf2b8">
            {res.youHave.length ? <MiniCards cards={res.youHave} onInspect={onInspect} /> : <p className="text-lg">Nothing they haven't got already.</p>}
            {res.youHave.some((c) => (getSave().cards[c.id] ?? 0) > 1) && <p className="mt-2 text-base">Tip: some of these are spares, so you could give them away and keep yours.</p>}
          </Section>
          <p className="text-center text-lg">You've both got {res.both} of the same cards.</p>
        </>
      )}
    </div>
  );
}
