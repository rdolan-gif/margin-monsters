// Trophies (adapted from PackDraft's achievements): each one pays packs and puts a sticker on the
// binder cover. Some also unlock a title for the cover.
import { CARDS, MONSTER, SHINIES } from '../data/cards';
import type { Region } from '../data/elements';
import { addPacks, addTokens, getSave, patch, type Save } from './save';

export interface Trophy {
  id: string;
  title: string;
  desc: string;
  /** Sticker: a monster id (drawn as its doodle) or an emoji. */
  sticker: string;
  /** Whole packs paid (only for big achievements). */
  reward: number;
  /** Tokens paid instead, for the easy ones, so the pack count doesn't keep jumping back up. */
  tokens?: number;
  /** Cover title this unlocks. */
  unlocks?: string;
  /** [current, target] for a progress bar. */
  progress: (s: Save) => [number, number];
}

const owned = (s: Save) => CARDS.filter((c) => s.cards[c.id]);
const has = (s: Save, test: (id: string) => boolean) => Object.keys(s.cards).some(test);
const regionDone = (s: Save, r: Region): [number, number] => {
  const list = CARDS.filter((c) => !c.variant && c.num <= 120 && MONSTER[c.monster].region === r);
  return [list.filter((c) => s.cards[c.id]).length, list.length];
};
const flag = (b: boolean): [number, number] => [b ? 1 : 0, 1];
const stat = (s: Save, k: string, target: number): [number, number] => [Math.min(target, s.stats[k] ?? 0), target];

export const TROPHIES: Trophy[] = [
  { id: 'first-pack', title: 'Rip It!', desc: 'Open your first pack', sticker: '🎴', reward: 0, tokens: 25, progress: (s) => flag(s.opened > 0) },
  { id: 'jackdaw', title: 'Chip Thief', desc: 'Find Snatchdaw, card No. 001', sticker: 'jackdaw', reward: 0, tokens: 30, progress: (s) => flag(has(s, (id) => id.startsWith('jackdaw-'))) },
  { id: 'holo', title: 'Ooh, Shiny Mosaic', desc: 'Pull a Holo Rare', sticker: '✦', reward: 0, tokens: 40, progress: (s) => flag(owned(s).some((c) => c.rarity === 'holo')) },
  { id: 'fullart', title: 'Off the Page', desc: 'Pull a Full Art', sticker: 'puffin', reward: 0, tokens: 50, progress: (s) => flag(owned(s).some((c) => c.rarity === 'fullart')) },
  { id: 'shiny', title: 'Colour Me Lucky', desc: 'Find a Shiny colour variant', sticker: '✨', reward: 0, tokens: 60, progress: (s) => flag(SHINIES.some((c) => s.cards[c.id])) },
  { id: 'redpen', title: 'See Me After Class', desc: 'Find a Red Pen secret', sticker: '🖍️', reward: 0, tokens: 60, progress: (s) => flag(owned(s).some((c) => c.rarity === 'secret' && c.num <= 200)) },
  {
    id: 'all-redpen',
    title: "Teacher's Pet",
    desc: 'Collect every Red Pen secret',
    sticker: '🍎',
    reward: 3,
    unlocks: "Teacher's Pet",
    progress: (s) => {
      const all = CARDS.filter((c) => c.rarity === 'secret' && c.num <= 200);
      return [all.filter((c) => s.cards[c.id]).length, all.length];
    },
  },
  { id: 'ten', title: 'Getting Started', desc: 'Collect 10 different cards', sticker: 'puffin', reward: 0, tokens: 30, progress: (s) => [Math.min(10, owned(s).length), 10] },
  { id: 'thirty', title: 'Proper Collector', desc: 'Collect 30 different cards', sticker: 'seal', reward: 1, unlocks: 'Proper Collector', progress: (s) => [Math.min(30, owned(s).length), 30] },
  { id: 'sixty', title: 'Binder Boss', desc: 'Collect 60 different cards', sticker: 'starling', reward: 2, unlocks: 'Binder Boss', progress: (s) => [Math.min(60, owned(s).length), 60] },
  {
    id: 'set1',
    title: 'Margin Master',
    desc: 'Complete Set 1: all 120 monsters',
    sticker: '👑',
    reward: 5,
    unlocks: 'Margin Master',
    progress: (s) => {
      const base = CARDS.filter((c) => !c.variant && c.num <= 120);
      return [base.filter((c) => s.cards[c.id]).length, base.length];
    },
  },
  { id: 'cornwall', title: 'Cornish Legend', desc: 'Complete the Cornwall section', sticker: 'chough', reward: 3, unlocks: 'Cornish Legend', progress: (s) => regionDone(s, 'cornwall') },
  { id: 'manchester', title: 'Proper Mancunian', desc: 'Complete the Manchester section', sticker: 'bee', reward: 3, unlocks: 'Proper Mancunian', progress: (s) => regionDone(s, 'manchester') },
  { id: 'fylde', title: 'Prom Royalty', desc: 'Complete the Fleetwood & Blackpool section', sticker: 'gull', reward: 3, unlocks: 'Prom Royalty', progress: (s) => regionDone(s, 'fylde') },
  { id: 'trade', title: 'Got Got, Need', desc: 'Make your first trade', sticker: '🤝', reward: 0, tokens: 40, progress: (s) => stat(s, 'trades', 1) },
  { id: 'trade5', title: 'Swapsies Champ', desc: 'Make 5 trades', sticker: 'magpie', reward: 1, unlocks: 'Swapsies Champ', progress: (s) => stat(s, 'trades', 5) },
  { id: 'swap', title: 'Shopkeeper', desc: 'Use the Swap Shop', sticker: '🏪', reward: 0, tokens: 25, progress: (s) => stat(s, 'swaps', 1) },
  { id: 'packs25', title: 'Pack Rat', desc: 'Open 25 packs', sticker: 'rat', reward: 1, progress: (s) => [Math.min(25, s.opened), 25] },
  { id: 'catch', title: 'Mega Combo', desc: 'Hit a ×5 combo in Pencil Case Catch', sticker: '✏️', reward: 0, tokens: 40, progress: (s) => stat(s, 'catchCombo', 5) },
  { id: 'dash', title: 'Element Expert', desc: 'Get a 10 streak in Element Dash', sticker: '⚡', reward: 0, tokens: 40, unlocks: 'Element Expert', progress: (s) => stat(s, 'dashStreak', 10) },
  { id: 'pairs', title: 'Sharp Memory', desc: 'Score 300 in Peek Pairs', sticker: '🧠', reward: 0, tokens: 40, progress: (s) => [Math.min(300, s.best.pairs ?? 0), 300] },
  { id: 'duo', title: 'Sibling Rivalry', desc: 'Play a 2-player game', sticker: 'pigeon', reward: 0, tokens: 40, progress: (s) => stat(s, 'duoGames', 1) },
  { id: 'scratch', title: 'Jackpot!', desc: 'Win a pack on the Daily Scratch Card', sticker: '🎟️', reward: 0, tokens: 30, progress: (s) => stat(s, 'scratchWins', 1) },
];

export const isDone = (t: Trophy, s: Save) => {
  const [a, b] = t.progress(s);
  return a >= b;
};

/** Trophies that are complete but not yet awarded. */
export const newlyEarned = (s: Save) => TROPHIES.filter((t) => !s.trophies.includes(t.id) && isDone(t, s));

/** Titles the cover can show. */
export const titlesFor = (s: Save) => ['', 'Monster Spotter', ...TROPHIES.filter((t) => t.unlocks && s.trophies.includes(t.id)).map((t) => t.unlocks!)];


/** Awards every newly completed trophy exactly once (packs included) and returns them. */
export function awardTrophies(): Trophy[] {
  const fresh = newlyEarned(getSave());
  if (!fresh.length) return [];
  patch((s) => ({ trophies: [...s.trophies, ...fresh.map((t) => t.id)] }));
  addPacks(fresh.reduce((a, t) => a + t.reward, 0));
  addTokens(fresh.reduce((a, t) => a + (t.tokens ?? 0), 0));
  return fresh;
}

/** "+40 tokens" or "+2 packs" */
export const rewardLabel = (t: Trophy) => (t.reward ? `+${t.reward} pack${t.reward > 1 ? 's' : ''}` : `+${t.tokens} tokens`);
