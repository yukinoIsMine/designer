import { Check } from "lucide-react";
import { SectionHeading } from "@/components/newspaper/section-heading";
import { Button } from "@/components/ui/button";
import { packages } from "@/lib/data";
import { cn } from "@/lib/utils";

export function Packages() {
  return (
    <section id="packages" className="border-b-2 border-ink bg-newsprint-dark/40">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:py-20">
        <SectionHeading
          kicker="Classified · Subscription Plans"
          title="Pick Your Edition"
          sub="Transparent, fixed-scope packages. No surprise invoices, no mystery hourly rates — just the deal in black and white."
        />

        <div className="grid gap-6 lg:grid-cols-3">
          {packages.map((pkg) => (
            <div
              key={pkg.name}
              className={cn(
                "relative flex flex-col border-2 border-ink bg-newsprint",
                pkg.featured && "shadow-[8px_8px_0_0_var(--ink)] lg:-mt-4 lg:mb-4",
              )}
            >
              {/* Classified stamp */}
              <div
                className={cn(
                  "border-b-2 border-ink px-5 py-2 text-center font-typewriter text-xs uppercase tracking-[0.2em]",
                  pkg.featured
                    ? "bg-press text-press-foreground"
                    : "bg-ink text-newsprint",
                )}
              >
                {pkg.classified}
              </div>

              <div className="flex flex-1 flex-col p-6">
                <h3 className="font-display text-3xl font-black tracking-tight">
                  {pkg.name}
                </h3>
                <p className="mt-2 min-h-12 font-serif text-sm italic text-ink-soft">
                  {pkg.blurb}
                </p>

                <div className="mt-4 flex items-baseline gap-2 border-y-2 border-ink py-4">
                  <span className="font-display text-4xl font-black">
                    {pkg.price}
                  </span>
                  <span className="font-typewriter text-xs uppercase text-ink-soft">
                    / {pkg.cadence}
                  </span>
                </div>

                <ul className="mt-5 flex-1 space-y-2.5">
                  {pkg.features.map((f) => (
                    <li
                      key={f}
                      className="flex items-start gap-2 font-serif text-sm leading-snug"
                    >
                      <Check className="mt-0.5 size-4 shrink-0 text-press" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>

                <Button
                  size="lg"
                  nativeButton={false}
                  className={cn(
                    "mt-6 h-12 w-full font-sans text-sm font-bold uppercase tracking-wider",
                    pkg.featured
                      ? "bg-press text-press-foreground hover:bg-press/90"
                      : "bg-ink text-newsprint hover:bg-ink/85",
                  )}
                  render={<a href="#contact" />}
                >
                  Reserve {pkg.name}
                </Button>
              </div>
            </div>
          ))}
        </div>

        <p className="mt-8 text-center font-typewriter text-xs uppercase tracking-wide text-ink-soft">
          Need something bespoke? Custom retainers available on request — write to the desk.
        </p>
      </div>
    </section>
  );
}
