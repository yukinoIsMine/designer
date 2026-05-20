import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { designer, heroStats, nav } from "@/lib/data";

export function Hero() {
  return (
    <section className="border-b-2 border-ink">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:py-14">
        {/* Lead headline */}
        <div className="text-center">
          <div className="kicker mb-4 inline-block border-y border-ink px-3 py-1 text-press">
            Special Report · Design Desk
          </div>
          <h2 className="mx-auto max-w-4xl font-display text-4xl font-black leading-[0.95] tracking-tight sm:text-6xl md:text-7xl">
            Award-Winning Designer Turns Overlooked Brands Into Front-Page News
          </h2>
          <p className="mx-auto mt-4 max-w-2xl font-serif text-base italic text-ink-soft sm:text-lg">
            How {designer.name} built a reputation for identities that read
            bold, sell hard, and age gracefully.
          </p>
        </div>

        <div className="mt-10 rule-double" />

        {/* Body: lead column + photo + sidebar */}
        <div className="mt-8 grid gap-8 lg:grid-cols-3">
          {/* Lead story */}
          <article className="lg:col-span-2">
            <div className="kicker mb-2 text-ink-soft">
              By the Editorial Staff · Filed under Branding
            </div>
            <p className="drop-cap font-serif text-[1.05rem] leading-relaxed">
              In an era of templates and look-alike logos, {designer.name} is
              betting on craft. For more than a decade his studio,{" "}
              <span className="font-semibold">The Daily Press</span>, has helped
              founders trade forgettable branding for identities with genuine
              authority — the kind that earns a double-take on the shelf and a
              nod in the boardroom.
            </p>
            <p className="mt-4 font-serif text-[1.05rem] leading-relaxed text-ink-soft">
              From coffee roasters to health-tech startups, clients arrive
              looking for a logo and leave with a complete visual language: type,
              color, illustration and the rules to keep it all sharp. The result
              is design that doesn&apos;t just decorate a business — it tells its
              story.
            </p>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Button
                size="lg"
                nativeButton={false}
                className="h-12 bg-press px-7 font-sans text-sm font-bold uppercase tracking-wider text-press-foreground hover:bg-press/90"
                render={<a href="#contact" />}
              >
                Commission a Project
                <ArrowRight className="size-4" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                nativeButton={false}
                className="h-12 border-2 border-ink px-7 font-sans text-sm font-bold uppercase tracking-wider hover:bg-ink hover:text-newsprint"
                render={<a href="#portfolio" />}
              >
                Read the Portfolio
              </Button>
            </div>

            {/* Stat ledger */}
            <dl className="mt-8 grid grid-cols-2 gap-px overflow-hidden border border-ink bg-ink sm:grid-cols-4">
              {heroStats.map((stat) => (
                <div key={stat.label} className="bg-newsprint px-4 py-4 text-center">
                  <dt className="font-display text-3xl font-black text-press">
                    {stat.value}
                  </dt>
                  <dd className="kicker mt-1 text-ink-soft">{stat.label}</dd>
                </div>
              ))}
            </dl>
          </article>

          {/* Photo + index sidebar */}
          <aside className="lg:col-span-1">
            <figure>
              <div className="halftone flex aspect-[4/5] items-center justify-center border border-ink">
                <span className="font-display text-7xl font-black text-ink/70">
                  MQ
                </span>
              </div>
              <figcaption className="mt-2 border-b border-ink/30 pb-2 font-typewriter text-[0.7rem] uppercase tracking-wide text-ink-soft">
                Fig. 1 — {designer.name}, photographed at the studio desk.
              </figcaption>
            </figure>

            <div className="mt-6 border-2 border-ink">
              <div className="border-b-2 border-ink bg-ink px-3 py-1.5 text-center font-display text-sm font-black uppercase tracking-widest text-newsprint">
                Inside This Edition
              </div>
              <ul className="divide-y divide-ink/20">
                {nav.slice(1).map((item, i) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      className="flex items-center justify-between px-3 py-2 font-serif text-sm transition-colors hover:bg-newsprint-dark"
                    >
                      <span>{item.label}</span>
                      <span className="font-typewriter text-xs text-ink-soft">
                        p. {String((i + 2) * 3).padStart(2, "0")}
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
