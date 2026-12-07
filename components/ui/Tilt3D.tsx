"use client";

import { useRef } from "react";
import type { ReactNode, PointerEvent as ReactPointerEvent } from "react";
import { cn } from "@/lib/utils";

type Tilt3DProps = {
  children: ReactNode;
  className?: string;
  max?: number;
  glare?: boolean;
};

/**
 * Wraps content in a pointer-driven 3D tilt: rotateX/rotateY follow the
 * cursor within the element, with an optional light glare that tracks the
 * pointer. Transform is written directly to CSS custom properties (no
 * per-frame React state) so it stays smooth under rapid mousemove.
 */
export function Tilt3D({ children, className, max = 8, glare = true }: Tilt3DProps) {
  const ref = useRef<HTMLDivElement>(null);

  function handlePointerMove(e: ReactPointerEvent<HTMLDivElement>) {
    const el = ref.current;
    if (!el || e.pointerType === "touch") return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    el.style.setProperty("--tilt-rx", `${((0.5 - py) * max * 2).toFixed(2)}deg`);
    el.style.setProperty("--tilt-ry", `${((px - 0.5) * max * 2).toFixed(2)}deg`);
    el.style.setProperty("--tilt-mx", `${(px * 100).toFixed(1)}%`);
    el.style.setProperty("--tilt-my", `${(py * 100).toFixed(1)}%`);
  }

  function handlePointerLeave() {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty("--tilt-rx", "0deg");
    el.style.setProperty("--tilt-ry", "0deg");
  }

  return (
    <div
      ref={ref}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={cn("tilt-3d group/tilt", className)}
    >
      <div className="tilt-3d-inner relative h-full w-full">
        {children}
        {glare && (
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover/tilt:opacity-100"
            style={{
              background:
                "radial-gradient(circle at var(--tilt-mx, 50%) var(--tilt-my, 50%), rgba(61,111,180,0.25), transparent 60%)",
            }}
          />
        )}
      </div>
    </div>
  );
}
