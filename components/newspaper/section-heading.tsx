import { cn } from "@/lib/utils";

export function SectionHeading({
  kicker,
  title,
  sub,
  align = "center",
  className,
}: {
  kicker?: string;
  title: string;
  sub?: string;
  align?: "center" | "left";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "mb-10",
        align === "center" ? "text-center" : "text-left",
        className,
      )}
    >
      {kicker ? (
        <div
          className={cn(
            "kicker text-press mb-3",
            align === "center" && "flex items-center justify-center gap-3",
          )}
        >
          {align === "center" && (
            <span className="h-px w-8 bg-press" aria-hidden />
          )}
          {kicker}
          {align === "center" && (
            <span className="h-px w-8 bg-press" aria-hidden />
          )}
        </div>
      ) : null}
      <h2 className="font-display text-4xl font-black tracking-tight sm:text-5xl">
        {title}
      </h2>
      {sub ? (
        <p
          className={cn(
            "mt-3 font-serif text-base text-ink-soft sm:text-lg",
            align === "center" && "mx-auto max-w-2xl",
          )}
        >
          {sub}
        </p>
      ) : null}
      <div
        className={cn(
          "mt-5 rule-double",
          align === "center" ? "mx-auto w-28" : "w-28",
        )}
      />
    </div>
  );
}
