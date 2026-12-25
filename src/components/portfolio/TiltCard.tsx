import type { ReactNode } from "react";

import { useTilt } from "@/hooks/use-tilt";
import { cn } from "@/lib/utils";

export function TiltCard({
  children,
  className,
  max = 6,
}: {
  children: ReactNode;
  className?: string;
  max?: number;
}) {
  const { ref, handlers, style } = useTilt(max);

  return (
    <div className="[perspective:1200px]">
      <div
        ref={ref}
        {...handlers}
        style={style}
        className={cn("tilt-card spotlight relative", className)}
      >
        {children}
      </div>
    </div>
  );
}
