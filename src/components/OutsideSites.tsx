import type { OutsideSite } from "../activities";

/** Links to other people's sites, in a new tab so this page stays put. Draws nothing when there are none. */
export default function OutsideSites({ sites }: { sites: readonly OutsideSite[] }) {
  if (sites.length === 0) {
    return null;
  }

  return (
    <section aria-labelledby="outside-sites">
      <div className="flex items-baseline justify-between gap-3 px-1">
        <h2 id="outside-sites" className="text-sm font-bold text-slate-700">
          More practice
        </h2>
        <p className="text-xs text-slate-500">Opens in a new tab</p>
      </div>
      <ul className="mt-2 grid grid-cols-2 gap-2">
        {sites.map((site) => (
          <li key={site.href} className="only:col-span-2">
            <a
              href={site.href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-full min-h-14 items-center justify-between gap-2 rounded-2xl border border-slate-200 bg-white/80 px-4 py-3 text-sm font-semibold leading-snug text-slate-800 transition hover:border-violet-300 hover:bg-white"
            >
              {site.title}
              <svg
                viewBox="0 0 24 24"
                className="h-4 w-4 shrink-0 text-slate-400"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden
              >
                <path d="M7 17L17 7M9 7h8v8" />
              </svg>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
