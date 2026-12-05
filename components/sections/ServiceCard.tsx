import { Target, Dumbbell, HeartPulse, Gauge, type LucideIcon } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import type { TrainingService } from "@/content/site";

const iconMap: Record<string, LucideIcon> = {
  "personal-training": Target,
  "strength-training": Dumbbell,
  conditioning: HeartPulse,
  "body-composition": Gauge,
};

export function ServiceCard({
  service,
  delay = 0,
  showCta = true,
}: {
  service: TrainingService;
  delay?: number;
  showCta?: boolean;
}) {
  const Icon = iconMap[service.id] ?? Target;

  return (
    <Reveal
      delay={delay}
      className="group flex flex-col justify-between border border-white/10 p-8 transition-colors duration-300 hover:border-prime-silver/40"
    >
      <div>
        <span className="flex h-12 w-12 items-center justify-center border border-prime-silver/30 text-prime-silver">
          <Icon size={20} />
        </span>
        <h3 className="mt-6 font-heading text-xl font-semibold uppercase tracking-wide text-prime-white">
          {service.title}
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-prime-grey">{service.description}</p>
      </div>
      {showCta && (
        <Button href="/membership" variant="ghost" size="md" className="mt-8 self-start !px-0">
          Enquire About This →
        </Button>
      )}
    </Reveal>
  );
}
