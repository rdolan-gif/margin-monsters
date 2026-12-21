// Friends: set up your friend card (name + favourite monster), scan each other's QR codes to become
// friends, then browse their album and see which spares you can swap.
import { useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import { CARDS, MONSTER, type Card } from '../data/cards';
import { MonsterImg } from '../doodle/render';
import { addFriend, ago, avatarMonster, friendCode, removeFriend, setProfile, sparesINeed, sparesTheyNeed } from '../engine/friends';
import { useSave, type Friend } from '../engine/save';
import { sfx } from '../engine/sfx';
import { goldConfetti } from '../engine/fx';
import { Binder } from './Binder';
import { CardView } from './Card';
import { QrCode, QrScanner } from './Qr';

function Avatar({ num, size = 56 }: { num: number; size?: number }) {
  return (
    <div className="grid flex-none place-items-center overflow-hidden rounded-full border-[3px] border-ink bg-[#fff8e6]" style={{ width: size, height: size }}>
      <MonsterImg id={avatarMonster(num)} className="h-[120%] w-[120%] max-w-none" />
    </div>
  );
}

/** Name + favourite monster. Shown the first time, and when editing. */
export function ProfileSetup({ onDone }: { onDone: () => void }) {
  const save = useSave();
  const [name, setName] = useState(save.profile.name);
  const [avatar, setAvatar] = useState(save.profile.avatar || 1);
  // pick from monsters you own (always including Snatchdaw)
  const choices = useMemo(() => {
    const nums = new Set<number>([1]);
    CARDS.forEach((c) => {
      if (save.cards[c.id] && !c.variant && c.num <= 120) nums.add(c.num);
    });
    return [...nums].sort((a, b) => a - b).slice(0, 40);
  }, [save.cards]);
  return (
    <div>
      <label htmlFor="profile-name" className="text-lg">
        Your name
      </label>
      <input
        id="profile-name"
        value={name}
        maxLength={14}
        onChange={(e) => setName(e.target.value)}
        placeholder="e.g. Maizy"
        className="marker mt-1 w-full rounded-xl border-[3px] border-ink bg-white px-3 py-2"
        style={{ fontSize: 18 }}
      />
      <div className="mt-3 text-lg">Your monster (from your binder)</div>
      <div className="mt-1 flex max-h-[180px] flex-wrap gap-2 overflow-y-auto p-1">
        {choices.map((n) => (
          <button key={n} onClick={() => setAvatar(n)} aria-label={MONSTER[avatarMonster(n)]?.name} className="rounded-full" style={{ outline: avatar === n ? '4px solid #ff5aa8' : undefined, outlineOffset: 1 }}>
            <Avatar num={n} size={50} />
          </button>
        ))}
      </div>
      <button
        className="btn btn-pink mt-4 w-full"
        disabled={!name.trim()}
        onClick={() => {
          setProfile(name, avatar);
          sfx.select();
          onDone();
        }}
      >
        Save my friend card
      </button>
    </div>
  );
}

/** The Friends section at the top of the Swap tab. */
export function FriendsPanel({ onOpen }: { onOpen: (f: Friend) => void }) {
  const save = useSave();
  const [editing, setEditing] = useState(false);
  const [showCard, setShowCard] = useState(false);
  const [scan, setScan] = useState(false);
  const [typing, setTyping] = useState(false);
  const [msg, setMsg] = useState<{ text: string; good: boolean } | null>(null);
  const [typed, setTyped] = useState('');
  const named = !!save.profile.name;

  const add = (code: string) => {
    const r = addFriend(code);
    if (!r.ok) {
      sfx.error();
      setMsg({ text: r.error, good: false });
      return;
    }
    sfx.fanfare();
    goldConfetti(0.5);
    setTyping(false);
    setTyped('');
    setMsg({
      text: r.updated ? `${r.friend.name}'s album is up to date!` : `${r.friend.name} is now your friend! Now let ${r.friend.name} scan YOUR friend card too.`,
      good: true,
    });
  };

  if (!named || editing)
    return (
      <div>
        <p className="mb-2 text-lg leading-snug">{named ? 'Change your friend card:' : 'Make your friend card so you can add friends and look at each other’s albums.'}</p>
        <ProfileSetup onDone={() => setEditing(false)} />
      </div>
    );

  return (
    <div>
      {/* me */}
      <div className="flex items-center gap-3">
        <Avatar num={save.profile.avatar} />
        <div className="min-w-0 flex-1">
          <div className="marker truncate text-xl leading-tight">{save.profile.name}</div>
          <button className="text-sm underline" onClick={() => setEditing(true)}>
            Edit name & monster
          </button>
        </div>
      </div>
      <div className="mt-3 grid grid-cols-2 gap-3">
        <button className="btn btn-yellow flex-col !py-3" onClick={() => (sfx.click(), setShowCard(true))}>
          <span className="text-2xl">📇</span>My friend card
        </button>
        <button className="btn btn-blue flex-col !py-3" onClick={() => (sfx.click(), setScan(true))}>
          <span className="text-2xl">📷</span>Add a friend
        </button>
      </div>
      <button className="mt-2 text-base underline" onClick={() => setTyping(!typing)}>
        No camera? Type their code
      </button>
      {typing && (
        <div className="mt-2 flex gap-2">
          <input
            value={typed}
            onChange={(e) => setTyped(e.target.value.toUpperCase())}
            placeholder="Their friend code"
            autoCapitalize="characters"
            autoComplete="off"
            spellCheck={false}
            className="marker min-w-0 flex-1 rounded-xl border-[3px] border-ink bg-white px-2 py-2"
            style={{ fontSize: 16 }}
          />
          <button className="btn btn-yellow !px-3" disabled={typed.length < 10} onClick={() => add(typed)}>
            Add
          </button>
        </div>
      )}
      {msg && (
        <div className={`mt-3 rounded-xl border-[2.5px] px-3 py-2 text-lg leading-snug ${msg.good ? 'border-[#1f8a3b] bg-[#e3f9de]' : 'border-[#d7263d] bg-[#ffe3e6] text-[#a3112a]'}`}>{msg.text}</div>
      )}

      {/* my friends */}
      <div className="mt-4 flex flex-col gap-2">
        {save.friends.length === 0 && <p className="text-base leading-snug opacity-75">No friends yet. Show each other your friend cards and scan them!</p>}
        {save.friends.map((f) => (
          <FriendRow key={f.id} f={f} onOpen={() => onOpen(f)} />
        ))}
      </div>

      {showCard && <MyCard onClose={() => setShowCard(false)} />}
      {scan &&
        createPortal(
          <QrScanner
            onClose={() => setScan(false)}
            onCode={(t) => {
              setScan(false);
              add(t);
            }}
          />,
          document.body,
        )}
    </div>
  );
}

function FriendRow({ f, onOpen }: { f: Friend; onOpen: () => void }) {
  const need = sparesINeed(f).length;
  const give = sparesTheyNeed(f).length;
  return (
    <button className="flex items-center gap-3 rounded-2xl border-[3px] border-ink bg-white p-2 text-left transition-transform active:translate-y-0.5" style={{ boxShadow: '0 4px 0 #1d1a2b' }} onClick={onOpen}>
      <Avatar num={f.avatar} size={50} />
      <div className="min-w-0 flex-1">
        <div className="marker truncate text-lg leading-tight">{f.name}</div>
        <div className="text-sm leading-tight">
          🎁 {need} spare{need === 1 ? '' : 's'} you need · 🤝 {give} they need
        </div>
        <div className="text-xs opacity-60">Synced {ago(f.at)}</div>
      </div>
      <div className="marker grid h-10 w-10 place-items-center rounded-full border-[3px] border-ink bg-[#ffd84d] text-lg">▶</div>
    </button>
  );
}

function MyCard({ onClose }: { onClose: () => void }) {
  const save = useSave();
  const code = useMemo(() => friendCode(), []); // eslint-disable-line react-hooks/exhaustive-deps
  const [showText, setShowText] = useState(false);
  const owned = CARDS.filter((c) => save.cards[c.id]).length;
  return createPortal(
    <div className="fixed inset-0 z-[80] flex items-center justify-center overflow-y-auto bg-[#1d1a2b]/75 p-4" onClick={onClose}>
      <div className="note w-full max-w-[340px] p-4 text-center" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-center gap-3">
          <Avatar num={save.profile.avatar} size={64} />
          <div className="text-left">
            <div className="marker text-2xl leading-tight">{save.profile.name}</div>
            <div className="text-sm">
              {owned}/{CARDS.length} cards · {Object.values(save.cards).filter((n) => n > 1).length} with spares
            </div>
          </div>
        </div>
        <p className="mt-3 text-base leading-snug">Let your friend scan this in Swap → Add a friend.</p>
        <div className="mt-2 flex justify-center">
          <QrCode text={code} size={Math.min(280, window.innerWidth - 90)} />
        </div>
        <button className="mt-2 text-sm underline" onClick={() => setShowText(!showText)}>
          {showText ? 'Hide' : 'Show'} the code as text
        </button>
        {showText && <div className="marker mt-1 select-all break-all rounded-lg border-2 border-dashed border-ink bg-white p-2 text-xs" style={{ userSelect: 'text', WebkitUserSelect: 'text' }}>{code}</div>}
        <p className="mt-2 text-xs opacity-70">It's a snapshot of your album right now. Show it again after opening packs so their copy stays up to date.</p>
        <button className="btn btn-yellow mt-3 w-full" onClick={onClose}>
          Done
        </button>
      </div>
    </div>,
    document.body,
  );
}

function Strip({ cards, onInspect }: { cards: Card[]; onInspect: (c: Card) => void }) {
  if (!cards.length) return <p className="text-base opacity-70">None right now.</p>;
  return (
    <div className="flex gap-2 overflow-x-auto pb-2">
      {cards.map((c) => (
        <button key={c.id} className="flex-none" style={{ width: 70, height: 98 }} onClick={() => onInspect(c)}>
          <CardView card={c} width={70} />
        </button>
      ))}
    </div>
  );
}

/** A friend's page: what you can swap, and their album as a book. */
export function FriendPage({ friend, onBack, onInspect, onGive }: { friend: Friend; onBack: () => void; onInspect: (c: Card) => void; onGive: (ids: string[]) => void }) {
  useSave(); // refresh when my cards change
  const [confirm, setConfirm] = useState(false);
  const need = sparesINeed(friend);
  const give = sparesTheyNeed(friend);
  return (
    <div className="mx-auto max-w-[460px] pb-8 pt-2">
      <div className="flex items-center gap-2 px-3">
        <button className="btn !px-3 !py-1.5 !text-base" onClick={onBack}>
          ← Back
        </button>
        <Avatar num={friend.avatar} size={44} />
        <div className="marker min-w-0 flex-1 truncate text-2xl">{friend.name}</div>
      </div>

      <div className="mx-3 mt-3 rounded-2xl border-[3px] border-ink bg-[#e3f9de] p-3" style={{ boxShadow: '0 4px 0 #1d1a2b' }}>
        <div className="marker text-lg">🎁 {friend.name}'s spares you need ({need.length})</div>
        <Strip cards={need} onInspect={onInspect} />
        {need.length > 0 && <p className="text-sm leading-snug">Ask {friend.name} to give you these: Swap → Give cards.</p>}
      </div>

      <div className="mx-3 mt-3 rounded-2xl border-[3px] border-ink bg-[#ffe6f2] p-3" style={{ boxShadow: '0 4px 0 #1d1a2b' }}>
        <div className="marker text-lg">🤝 Your spares {friend.name} needs ({give.length})</div>
        <Strip cards={give} onInspect={onInspect} />
        {give.length > 0 && (
          <button className="btn btn-pink mt-1 w-full" onClick={() => onGive(give.slice(0, 12).map((c) => c.id))}>
            Give them to {friend.name} →
          </button>
        )}
      </div>

      <div className="marker mx-3 mt-5 text-xl">📒 {friend.name}'s album</div>
      <p className="mx-3 text-sm opacity-70">Synced {ago(friend.at)}. Scan their friend card again to update it.</p>
      <Binder onInspect={onInspect} friend={friend} />

      <div className="mt-6 text-center">
        {confirm ? (
          <div className="mx-3 rounded-xl border-[2.5px] border-[#d7263d] bg-[#ffe3e6] p-3">
            Remove {friend.name} from your friends?
            <div className="mt-2 flex justify-center gap-2">
              <button className="btn !py-1 !text-base" style={{ background: '#ff9b9b' }} onClick={() => (removeFriend(friend.id), onBack())}>
                Remove
              </button>
              <button className="btn !py-1 !text-base" onClick={() => setConfirm(false)}>
                Keep
              </button>
            </div>
          </div>
        ) : (
          <button className="text-sm underline opacity-70" onClick={() => setConfirm(true)}>
            Remove friend
          </button>
        )}
      </div>
    </div>
  );
}

