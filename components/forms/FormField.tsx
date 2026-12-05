import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

const fieldClass =
  "w-full border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-prime-white placeholder:text-prime-grey/60 outline-none transition-colors focus:border-prime-silver/60 focus:bg-white/[0.06]";

const labelClass =
  "mb-2 block font-heading text-xs font-semibold uppercase tracking-[0.2em] text-prime-grey";

export function Label({
  htmlFor,
  children,
  required,
}: {
  htmlFor: string;
  children: React.ReactNode;
  required?: boolean;
}) {
  return (
    <label htmlFor={htmlFor} className={labelClass}>
      {children}
      {required && <span className="ml-1 text-prime-silver">*</span>}
    </label>
  );
}

export function Input({
  className,
  ...props
}: React.InputHTMLAttributes<HTMLInputElement>) {
  return <input className={cn(fieldClass, className)} {...props} />;
}

export function Textarea({
  className,
  ...props
}: React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return <textarea className={cn(fieldClass, "resize-none", className)} {...props} />;
}

export function Select({
  className,
  children,
  ...props
}: React.SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <div className="relative">
      <select
        className={cn(
          fieldClass,
          "appearance-none bg-prime-charcoal pr-10 text-prime-white",
          className
        )}
        {...props}
      >
        {children}
      </select>
      <ChevronDown
        size={16}
        className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-prime-grey"
      />
    </div>
  );
}

export function FieldRow({ children }: { children: React.ReactNode }) {
  return <div className="grid gap-6 sm:grid-cols-2">{children}</div>;
}

export function RadioPillGroup({
  name,
  options,
  value,
  onChange,
}: {
  name: string;
  options: { value: string; label: string }[];
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <div className="flex flex-wrap gap-3">
      {options.map((opt) => {
        const active = value === opt.value;
        return (
          <button
            key={opt.value}
            type="button"
            onClick={() => onChange(opt.value)}
            className={cn(
              "border px-4 py-2 text-xs font-semibold uppercase tracking-[0.15em] transition-all",
              active
                ? "border-prime-silver bg-prime-silver-light text-prime-black"
                : "border-white/15 text-prime-grey hover:border-prime-silver/50 hover:text-prime-white"
            )}
          >
            {opt.label}
          </button>
        );
      })}
      <input type="hidden" name={name} value={value} />
    </div>
  );
}
