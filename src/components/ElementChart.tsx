// The element chart: what each element beats, and why. Shown in Element Dash, Element Showdown,
// on the Games screen and when you inspect a card.
import { CHART, ELEMENTS, WHEEL, beaters, strongAgainst, type Element } from '../data/elements';

/** The whole chart. `compact` is the small icons-only version for game intros. */
export function ElementChart({ compact }: { compact?: boolean }) {
  if (compact)
    return (
      <div className="mt-2 grid grid-cols-2 gap-x-3 gap-y-0.5 text-left text-xl">
        {WHEEL.map((e) => (
          <div key={e} className="whitespace-nowrap">
            {ELEMENTS[e].icon}
            <span className="mx-1 text-sm">beats</span>
            {strongAgainst(e).map((t) => ELEMENTS[t].icon).join(' ')}
          </div>
        ))}
      </div>
    );
  return (
    <div className="flex flex-col gap-1.5">
      {WHEEL.map((e) => (
        <div key={e} className="flex items-center gap-2 rounded-xl border-[2.5px] border-ink px-2 py-1" style={{ background: ELEMENTS[e].bg }}>
          <div className="marker w-[86px] flex-none text-lg leading-tight">
            {ELEMENTS[e].icon} {ELEMENTS[e].name}
          </div>
          <div className="text-[15px] leading-tight">
            {CHART[e].map(([t, verb], i) => (
              <span key={t}>
                {i > 0 && ', '}
                {verb} <b>{ELEMENTS[t].icon} {ELEMENTS[t].name}</b>
              </span>
            ))}
          </div>
        </div>
      ))}
      <p className="mt-1 text-sm leading-snug opacity-75">👻 Spook beats Spook: it takes a ghost to catch a ghost!</p>
    </div>
  );
}

/** One element's matchups, for the Inspect panel. */
export function Matchups({ e }: { e: Element }) {
  const icons = (l: Element[]) => l.map((x) => `${ELEMENTS[x].icon} ${ELEMENTS[x].name}`).join(', ');
  return (
    <div className="mt-2 flex flex-col text-base leading-snug">
      <span>
        💪 <b>Strong vs</b> {icons(strongAgainst(e))}
      </span>
      <span>
        😬 <b>Weak vs</b> {icons(beaters(e))}
      </span>
    </div>
  );
}
