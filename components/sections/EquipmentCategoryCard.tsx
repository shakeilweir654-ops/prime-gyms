import { Dumbbell, Cable, Activity, Layers, type LucideIcon } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import type { EquipmentCategory } from "@/content/site";

const iconMap: Record<string, LucideIcon> = {
  strength: Layers,
  "free-weight": Dumbbell,
  cable: Cable,
  cardio: Activity,
};

export function EquipmentCategoryCard({
  category,
  delay = 0,
}: {
  category: EquipmentCategory;
  delay?: number;
}) {
  const Icon = iconMap[category.id] ?? Layers;

  return (
    <Reveal
      delay={delay}
      className="group relative flex flex-col border border-white/10 bg-gradient-to-b from-white/[0.04] to-transparent p-7 transition-colors duration-300 hover:border-prime-silver/40"
    >
      <span className="flex h-12 w-12 items-center justify-center border border-prime-silver/30 text-prime-silver transition-colors group-hover:border-prime-silver group-hover:text-prime-white">
        <Icon size={20} />
      </span>
      <h3 className="mt-6 font-heading text-xl font-semibold uppercase tracking-wide text-prime-white">
        {category.title}
      </h3>
      <p className="mt-3 text-sm leading-relaxed text-prime-grey">{category.description}</p>
      <ul className="mt-6 space-y-2 border-t border-white/10 pt-5">
        {category.items.map((item) => (
          <li key={item} className="flex items-center gap-2 text-sm text-prime-grey/90">
            <span className="h-1 w-1 rotate-45 bg-prime-silver/60" />
            {item}
          </li>
        ))}
      </ul>
    </Reveal>
  );
}
