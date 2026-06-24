import * as React from "react";
import { cn } from "@/lib/utils";

const Badge = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement> & {
    variant?: "default" | "secondary" | "outline";
  }
>(({ className, variant = "default", ...props }, ref) => {
  return (
    <div
      ref={ref}
      className={cn(
        "inline-flex items-center rounded-full px-3 py-1 text-xs font-medium transition-colors",
        {
          default: "bg-bronze/15 text-bronze-dark dark:bg-bronze/20 dark:text-bronze",
          secondary:
            "bg-charcoal/8 text-charcoal/70 dark:bg-cream/10 dark:text-cream/70",
          outline:
            "border border-charcoal/15 text-charcoal/70 dark:border-cream/15 dark:text-cream/70",
        }[variant],
        className
      )}
      {...props}
    />
  );
});
Badge.displayName = "Badge";

export { Badge };
