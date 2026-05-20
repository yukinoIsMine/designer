import { SectionHeading } from "@/components/newspaper/section-heading";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { faqs } from "@/lib/data";

export function Faq() {
  return (
    <section id="faq" className="border-b-2 border-ink">
      <div className="mx-auto max-w-3xl px-4 py-14 sm:py-20">
        <SectionHeading
          kicker="Q & A Column"
          title="Questions from Readers"
          sub="The fine print, answered plainly."
        />

        <Accordion
          multiple={false}
          defaultValue={["0"]}
          className="border-t-2 border-ink"
        >
          {faqs.map((faq, i) => (
            <AccordionItem
              key={faq.q}
              value={String(i)}
              className="border-b-2 border-ink"
            >
              <AccordionTrigger className="py-5 font-display text-lg font-bold hover:no-underline">
                <span className="flex items-start gap-3">
                  <span className="font-typewriter text-sm text-press">
                    Q{String(i + 1).padStart(2, "0")}.
                  </span>
                  {faq.q}
                </span>
              </AccordionTrigger>
              <AccordionContent className="font-serif text-base leading-relaxed text-ink-soft">
                <span className="font-typewriter text-sm font-bold text-press">
                  A.{" "}
                </span>
                {faq.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
