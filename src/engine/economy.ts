// Pack-token payouts for every mini-game, in one place so they're easy to tune.
// 100 tokens = 1 pack. Target: an ordinary round pays about half a pack, a great round about a
// whole pack, and every round pays something.
/** Tokens for each scratch-card panel revealed. */
export const TOKENS_PER_PANEL = 10;

export const PAYOUT = {
  /** typical score ~300 → 46, great ~700 → 94 */
  catch: (score: number) => Math.round(10 + score * 0.12),
  /** typical ~250 (one board and a bit) → 50, great ~550 → 98 */
  pairs: (score: number) => Math.min(120, Math.round(10 + score * 0.16)),
  /** typical ~250 (12 right) → 55, great ~550 → 109 */
  dash: (score: number) => Math.round(10 + score * 0.18),
  /** one phone, so it all goes to this phone's binder; a win for the phone's owner (player 1) pays more */
  duo: (p1Won: boolean) => (p1Won ? 75 : 50),
  /** every panel pays; a match-3 also wins a whole pack */
  scratch: (panels: number) => panels * TOKENS_PER_PANEL,
};

/** A little label for the reward screen. */
export const verdict = (tokens: number) => (tokens >= 90 ? 'Amazing round!' : tokens >= 60 ? 'Great round!' : tokens >= 35 ? 'Nice one!' : 'Every round counts!');
