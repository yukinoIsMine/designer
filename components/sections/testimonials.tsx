import { SectionHeading } from "@/components/newspaper/section-heading";
import { testimonials } from "@/lib/data";

export function Testimonials() {
  return (
    <section id="testimonials" className="border-b-2 border-ink bg-newsprint-dark/40">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:py-20">
        <SectionHeading
          kicker="Op-Ed"
          title="Letters to the Editor"
          sub="Unedited dispatches from clients who took the leap."
        />

        <div className="grid gap-6 md:grid-cols-2">
          {testimonials.map((t) => (
            <figure
              key={t.author}
              className="flex flex-col border border-ink bg-newsprint p-6"
            >
              <div
                className="mb-3 font-display text-5xl font-black leading-none text-press"
                aria-hidden
              >
                &ldquo;
              </div>
              <blockquote className="flex-1 font-serif text-lg leading-relaxed">
                {t.quote}
              </blockquote>
              <figcaption className="mt-5 border-t border-ink/30 pt-3">
                <div className="font-display text-base font-bold">
                  {t.author}
                </div>
                <div className="font-typewriter text-xs uppercase tracking-wide text-ink-soft">
                  {t.title} — {t.location}
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
