import { SectionHeading } from "@/components/newspaper/section-heading";
import { services } from "@/lib/data";

export function Services() {
  return (
    <section id="services" className="border-b-2 border-ink">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:py-20">
        <SectionHeading
          kicker="The Services Section"
          title="What's On Offer"
          sub="Six departments, one designer. Every engagement is set by hand and proofed twice before it goes to press."
        />

        <div className="grid gap-px overflow-hidden border border-ink bg-ink sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <article
              key={service.number}
              className="group bg-newsprint p-6 transition-colors hover:bg-newsprint-dark/50"
            >
              <div className="flex items-baseline justify-between">
                <span className="font-display text-5xl font-black text-ink/15 transition-colors group-hover:text-press/40">
                  {service.number}
                </span>
                <span className="kicker text-ink-soft">Dept.</span>
              </div>
              <h3 className="mt-3 font-display text-xl font-bold leading-tight">
                {service.title}
              </h3>
              <p className="mt-2 font-serif text-sm leading-relaxed text-ink-soft">
                {service.summary}
              </p>
              <ul className="mt-4 space-y-1.5 border-t border-ink/20 pt-3">
                {service.details.map((d) => (
                  <li
                    key={d}
                    className="flex items-center gap-2 font-sans text-xs font-medium uppercase tracking-wide"
                  >
                    <span className="text-press">▸</span>
                    {d}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
