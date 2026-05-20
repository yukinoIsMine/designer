import { ArrowRight, Mail, MapPin, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { closing, designer } from "@/lib/data";

export function Contact() {
  return (
    <section id="contact" className="border-b-2 border-ink bg-ink text-newsprint">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:py-24">
        <div className="text-center">
          <div className="kicker mb-4 inline-block border-y border-newsprint/50 px-3 py-1 text-newsprint">
            Stop the Presses
          </div>
          <h2 className="mx-auto max-w-3xl font-display text-4xl font-black leading-[0.95] tracking-tight text-newsprint sm:text-6xl">
            {closing.headline}
          </h2>
          <p className="mx-auto mt-5 max-w-2xl font-serif text-lg leading-relaxed text-newsprint/80">
            {closing.body}
          </p>

          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Button
              size="lg"
              nativeButton={false}
              className="h-12 bg-press px-7 font-sans text-sm font-bold uppercase tracking-wider text-press-foreground hover:bg-press/90"
              render={<a href={`mailto:${designer.email}`} />}
            >
              {closing.primaryCta}
              <ArrowRight className="size-4" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              nativeButton={false}
              className="h-12 border-2 border-newsprint bg-transparent px-7 font-sans text-sm font-bold uppercase tracking-wider text-newsprint hover:bg-newsprint hover:text-ink"
              render={<a href={`tel:${designer.phone.replace(/[^\d+]/g, "")}`} />}
            >
              {closing.secondaryCta}
            </Button>
          </div>
        </div>

        {/* Contact ledger */}
        <dl className="mx-auto mt-12 grid max-w-3xl gap-px overflow-hidden border border-newsprint/30 bg-newsprint/30 sm:grid-cols-3">
          <div className="flex flex-col items-center gap-2 bg-ink px-4 py-6 text-center">
            <Mail className="size-5 text-press" />
            <dt className="kicker text-newsprint/60">By Post</dt>
            <dd className="font-serif text-sm">{designer.email}</dd>
          </div>
          <div className="flex flex-col items-center gap-2 bg-ink px-4 py-6 text-center">
            <Phone className="size-5 text-press" />
            <dt className="kicker text-newsprint/60">By Wire</dt>
            <dd className="font-serif text-sm">{designer.phone}</dd>
          </div>
          <div className="flex flex-col items-center gap-2 bg-ink px-4 py-6 text-center">
            <MapPin className="size-5 text-press" />
            <dt className="kicker text-newsprint/60">The Bureau</dt>
            <dd className="font-serif text-sm">{designer.location}</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
