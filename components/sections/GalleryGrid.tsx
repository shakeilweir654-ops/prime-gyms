import { Dumbbell, Target, Users, ShieldCheck, Gauge, Flame, type LucideIcon } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { site } from "@/content/site";

const iconMap: Record<string, LucideIcon> = {
  strength: Dumbbell,
  personal: Target,
  group: Users,
  coaching: ShieldCheck,
  technique: Gauge,
  performance: Flame,
};

export function GalleryGrid() {
  return (
    <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
      {site.gallery.tiles.map((tile, i) => {
        const Icon = iconMap[tile.id] ?? Dumbbell;
        return (
          <Reveal
            key={tile.id}
            delay={i * 0.06}
            className={
              i === 0
                ? "relative col-span-2 aspect-[16/10] overflow-hidden border border-white/10 bg-gradient-to-br from-prime-charcoal-2 via-prime-charcoal to-prime-black sm:aspect-[16/7]"
                : "relative aspect-[4/5] overflow-hidden border border-white/10 bg-gradient-to-br from-prime-charcoal-2 via-prime-charcoal to-prime-black"
            }
          >
            <div className="bg-grain absolute inset-0 opacity-40" />
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
              <Icon size={i === 0 ? 40 : 28} strokeWidth={1.5} className="text-prime-silver/70" />
              <span className="font-heading text-xs font-semibold uppercase tracking-[0.2em] text-prime-white/80">
                {tile.label}
              </span>
            </div>
          </Reveal>
        );
      })}
    </div>
  );
}
