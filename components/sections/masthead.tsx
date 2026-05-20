import { paper, nav } from "@/lib/data";

const today = new Date("2026-05-20T09:00:00").toLocaleDateString("en-US", {
  weekday: "long",
  year: "numeric",
  month: "long",
  day: "numeric",
});

export function Masthead() {
  return (
    <header id="top" className="border-b-2 border-ink bg-newsprint">
      {/* Dateline strip */}
      <div className="border-b border-ink/30">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-4 py-1.5 font-typewriter text-[0.62rem] uppercase tracking-wider text-ink-soft sm:text-xs">
          <span className="hidden sm:inline">
            {paper.volume} · {paper.issue}
          </span>
          <span className="truncate text-center">{today}</span>
          <span className="hidden sm:inline">{paper.price}</span>
        </div>
      </div>

      {/* Masthead title */}
      <div className="mx-auto max-w-6xl px-4 py-6 text-center sm:py-8">
        <div className="kicker mb-2 text-ink-soft">{paper.established}</div>
        <h1 className="font-display text-5xl font-black leading-none tracking-tight sm:text-7xl md:text-8xl">
          {paper.name}
        </h1>
        <p className="mt-3 font-serif text-sm italic text-ink-soft sm:text-base">
          “{paper.tagline}”
        </p>
      </div>

      {/* Sticky nav bar */}
      <nav className="sticky top-0 z-50 border-y-2 border-ink bg-newsprint/95 backdrop-blur supports-[backdrop-filter]:bg-newsprint/80">
        <div className="mx-auto max-w-6xl px-2">
          <ul className="flex items-center justify-start gap-1 overflow-x-auto py-2 sm:justify-center sm:gap-2 [&::-webkit-scrollbar]:hidden">
            {nav.map((item) => (
              <li key={item.href} className="shrink-0">
                <a
                  href={item.href}
                  className="kicker block px-3 py-1.5 text-ink transition-colors hover:text-press"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </header>
  );
}
