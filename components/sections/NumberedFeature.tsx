import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

export function NumberedFeature({
  index,
  title,
  description,
  delay = 0,
  tone = "dark",
}: {
  index: string;
  title: string;
  description: string;
  delay?: number;
  tone?: "dark" | "light";
}) {
  const isLight = tone === "light";

  return (
    <Reveal
      delay={delay}
      className={cn(
        "group relative border-t pt-6",
        isLight ? "border-black/10" : "border-white/10"
      )}
    >
      <div className="flex items-start gap-4">
        <span
          className={cn(
            "font-heading text-sm font-semibold tracking-[0.2em]",
            isLight ? "text-prime-charcoal-2/50" : "text-prime-silver/70"
          )}
        >
          {index}
        </span>
        <div>
          <h3
            className={cn(
              "font-heading text-lg font-semibold uppercase tracking-wide",
              isLight ? "text-prime-black" : "text-prime-white"
            )}
          >
            {title}
          </h3>
          <p
            className={cn(
              "mt-3 text-sm leading-relaxed",
              isLight ? "text-prime-ink-muted" : "text-prime-grey"
            )}
          >
            {description}
          </p>
        </div>
      </div>
      <span
        className={cn(
          "absolute left-0 top-0 h-px w-0 transition-all duration-500 group-hover:w-full",
          isLight ? "bg-prime-black" : "bg-prime-silver"
        )}
      />
    </Reveal>
  );
}
