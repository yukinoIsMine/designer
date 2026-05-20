import { about, designer } from "@/lib/data";

export function About() {
  return (
    <section id="about" className="border-b-2 border-ink bg-newsprint-dark/40">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:py-20">
        <div className="grid gap-10 lg:grid-cols-[1fr_2fr]">
          {/* Editor portrait + signature */}
          <div>
            <div className="kicker mb-3 text-press">{about.byline}</div>
            <h2 className="font-display text-4xl font-black leading-none tracking-tight sm:text-5xl">
              The Man Behind the Masthead
            </h2>
            <div className="mt-6 halftone flex aspect-square w-full max-w-xs items-center justify-center border border-ink">
              <span className="font-display text-6xl font-black text-ink/70">
                MQ
              </span>
            </div>
            <p className="mt-4 font-display text-2xl italic">— {designer.name}</p>
            <p className="font-typewriter text-xs uppercase tracking-wide text-ink-soft">
              {designer.role}
            </p>
          </div>

          {/* Story columns */}
          <div>
            <div className="font-serif text-[1.05rem] leading-relaxed sm:columns-2 sm:gap-8 [&>p]:mb-4">
              <p className="drop-cap">{about.paragraphs[0]}</p>
              {about.paragraphs.slice(1).map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>

            <blockquote className="mt-6 border-l-4 border-press pl-5">
              <p className="font-display text-2xl font-bold leading-snug sm:text-3xl">
                “Good design shouldn&apos;t shout. It should walk into the room
                already respected.”
              </p>
            </blockquote>
          </div>
        </div>
      </div>
    </section>
  );
}
