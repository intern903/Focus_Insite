import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold transition-colors",
  {
    variants: {
      variant: {
        default: "border-coral/30 bg-coral/12 text-[#c85a4f]",
        high: "border-sage/40 bg-sage/15 text-[#4d6b62]",
        medium: "border-amber/50 bg-amber/20 text-[#976a12]",
        low: "border-blush/60 bg-blush/40 text-[#b06a5a]",
        outline: "border-hairline text-clay",
        glow: "border-transparent bg-brand-gradient text-ink shadow-[0_8px_22px_-8px_rgba(242,132,130,0.6)]",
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
