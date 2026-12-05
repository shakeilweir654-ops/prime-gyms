import { Reveal } from "@/components/ui/Reveal";

export function NumberedFeature({
  index,
  title,
  description,
  delay = 0,
}: {
  index: string;
  title: string;
  description: string;
  delay?: number;
}) {
  return (
    <Reveal delay={delay} className="group relative border-t border-white/10 pt-6">
      <div className="flex items-start gap-4">
        <span className="font-heading text-sm font-semibold tracking-[0.2em] text-prime-silver/70">
          {index}
        </span>
        <div>
          <h3 className="font-heading text-lg font-semibold uppercase tracking-wide text-prime-white">
            {title}
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-prime-grey">{description}</p>
        </div>
      </div>
      <span className="absolute left-0 top-0 h-px w-0 bg-prime-silver transition-all duration-500 group-hover:w-full" />
    </Reveal>
  );
}
