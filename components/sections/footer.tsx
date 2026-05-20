import { designer, nav, paper } from "@/lib/data";

export function Footer() {
  return (
    <footer className="bg-newsprint">
      <div className="mx-auto max-w-6xl px-4 py-12">
        <div className="grid gap-8 md:grid-cols-[2fr_1fr_1fr]">
          {/* Masthead repeat */}
          <div>
            <div className="font-display text-3xl font-black tracking-tight">
              {paper.name}
            </div>
            <p className="mt-2 font-serif text-sm italic text-ink-soft">
              {paper.tagline}
            </p>
            <p className="mt-4 font-typewriter text-xs uppercase tracking-wide text-ink-soft">
              {paper.established} · {paper.city}
            </p>
          </div>

          {/* Sections */}
          <div>
            <div className="kicker mb-3 border-b border-ink pb-2 text-ink">
              Sections
            </div>
            <ul className="space-y-1.5">
              {nav.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="font-serif text-sm text-ink-soft transition-colors hover:text-press"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Desk / socials */}
          <div>
            <div className="kicker mb-3 border-b border-ink pb-2 text-ink">
              The Desk
            </div>
            <ul className="space-y-1.5">
              <li className="font-serif text-sm text-ink-soft">
                {designer.email}
              </li>
              <li className="font-serif text-sm text-ink-soft">
                {designer.phone}
              </li>
              {designer.socials.map((s) => (
                <li key={s.label}>
                  <a
                    href="#"
                    className="font-serif text-sm text-ink-soft transition-colors hover:text-press"
                  >
                    {s.label}: {s.handle}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 rule-double" />
        <div className="mt-4 flex flex-col items-center justify-between gap-2 font-typewriter text-[0.7rem] uppercase tracking-wide text-ink-soft sm:flex-row">
          <span>
            © {new Date("2026-05-20").getFullYear()} {paper.name}. All rights
            reserved.
          </span>
          <span>Set in Playfair Display &amp; Source Serif · Printed on the web</span>
        </div>
      </div>
    </footer>
  );
}
