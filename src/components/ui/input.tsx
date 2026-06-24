import * as React from "react";
import { cn } from "@/lib/utils";

const Input = React.forwardRef<
  HTMLInputElement,
  React.InputHTMLAttributes<HTMLInputElement>
>(({ className, type, ...props }, ref) => {
  return (
    <input
      type={type}
      className={cn(
        "flex h-12 w-full rounded-md border border-charcoal/15 bg-cream px-4 py-2 text-sm text-charcoal transition-colors placeholder:text-charcoal/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bronze focus-visible:ring-offset-1 disabled:cursor-not-allowed disabled:opacity-50 dark:border-cream/15 dark:bg-charcoal-light dark:text-cream dark:placeholder:text-cream/40 dark:focus-visible:ring-offset-charcoal",
        className
      )}
      ref={ref}
      {...props}
    />
  );
});
Input.displayName = "Input";

export { Input };
