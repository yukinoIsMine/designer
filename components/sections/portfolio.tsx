import { SectionHeading } from "@/components/newspaper/section-heading";
import { portfolio } from "@/lib/data";
import { cn } from "@/lib/utils";

const spanClass: Record<string, string> = {
  wide: "sm:col-span-2",
  tall: "sm:row-span-2",
  normal: "",
};

const aspectClass: Record<string, string> = {
  wide: "aspect-[16/9]",
  tall: "aspect-[3/4] sm:h-full",
  normal: "aspect-[4/3]",
};

export function Portfolio() {
  return (
    <section id="portfolio" className="border-b-2 border-ink">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:py-20">
        <SectionHeading
          kicker="The Arts & Culture Spread"
          title="Featured Work"
          sub="A selection of recent assignments, pulled from the archive. Names changed, results real."
        />

        <div className="grid auto-rows-min gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {portfolio.map((work, i) => (
            <figure
              key={work.title}
              className={cn(
                "group flex flex-col border border-ink bg-newsprint",
                spanClass[work.span],
              )}
            >
              <div
                className={cn(
                  "halftone relative flex items-center justify-center overflow-hidden border-b border-ink",
                  aspectClass[work.span],
                )}
              >
                <span className="absolute left-0 top-0 bg-ink px-2 py-1 font-typewriter text-[0.6rem] uppercase tracking-wider text-newsprint">
                  {work.category}
                </span>
                <span className="font-display text-5xl font-black text-ink/30 transition-colors group-hover:text-press/50">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>
              <figcaption className="flex flex-1 flex-col p-4">
                <div className="kicker text-ink-soft">{work.client}</div>
                <h3 className="mt-1 font-display text-xl font-bold leading-tight">
                  {work.title}
                </h3>
                <p className="mt-2 font-serif text-sm leading-relaxed text-ink-soft">
                  {work.caption}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
