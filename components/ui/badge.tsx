import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold transition-colors",
  {
    variants: {
      variant: {
        default: "border-transparent bg-primary/15 text-primary",
        high: "border-emerald-400/30 bg-emerald-400/10 text-emerald-300",
        medium: "border-amber-400/30 bg-amber-400/10 text-amber-300",
        low: "border-sky-400/30 bg-sky-400/10 text-sky-300",
        outline: "border-border text-muted-foreground",
        glow: "border-primary/40 bg-primary/15 text-primary shadow-[0_0_18px_-4px_hsl(var(--primary))]",
      },
    },
    defaultVariants: { variant: "default" },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}

export { Badge, badgeVariants };
