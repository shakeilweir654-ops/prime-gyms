import { Check } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { site, whatsappLink, type Plan } from "@/content/site";
import { cn } from "@/lib/utils";

const whatsappMessage: Record<Plan["id"], string> = {
  regular: site.whatsapp.regularMessage,
  private: site.whatsapp.privateMessage,
};

export function PricingCard({ plan, delay = 0 }: { plan: Plan; delay?: number }) {
  return (
    <Reveal
      delay={delay}
      className={cn(
        "relative flex flex-col p-8 sm:p-10",
        plan.featured
          ? "border border-prime-silver/50 bg-gradient-to-b from-prime-charcoal-2 to-prime-black shadow-[0_0_60px_-20px_rgba(201,204,209,0.25)]"
          : "border border-white/10 bg-white/[0.02]"
      )}
    >
      {plan.featured && (
        <span className="absolute -top-3 left-8 bg-prime-silver-light px-3 py-1 font-heading text-[10px] font-semibold uppercase tracking-[0.2em] text-prime-black">
          Dedicated Coaching
        </span>
      )}

      <p className="font-heading text-xs font-semibold uppercase tracking-[0.3em] text-prime-silver">
        {plan.name}
      </p>

      <div className="mt-5 flex items-baseline gap-2">
        <span className="font-heading text-4xl font-bold text-prime-white sm:text-5xl">
          {plan.price}
        </span>
        <span className="text-sm text-prime-grey">{plan.period}</span>
      </div>

      <h3 className="mt-6 font-heading text-xl font-semibold uppercase leading-snug tracking-wide text-prime-white">
        {plan.headline}
      </h3>

      <p className="mt-4 text-sm leading-relaxed text-prime-grey">{plan.description}</p>

      <div className="mt-7 grid grid-cols-2 gap-3">
        {plan.highlights.map((highlight) => (
          <div
            key={highlight}
            className="border border-white/10 bg-white/[0.03] px-3 py-2.5 text-center font-heading text-[11px] font-semibold uppercase leading-tight tracking-wide text-prime-white"
          >
            {highlight}
          </div>
        ))}
      </div>

      <ul className="mt-7 space-y-3 border-t border-white/10 pt-7">
        {plan.includes.map((item) => (
          <li key={item} className="flex items-start gap-2.5 text-sm text-prime-grey">
            <Check size={16} className="mt-0.5 shrink-0 text-prime-silver" />
            {item}
          </li>
        ))}
      </ul>

      <Button
        href={whatsappLink(whatsappMessage[plan.id])}
        target="_blank"
        rel="noopener noreferrer"
        variant={plan.featured ? "primary" : "secondary"}
        size="lg"
        className="mt-9 w-full"
      >
        {plan.ctaLabel}
      </Button>
    </Reveal>
  );
}
