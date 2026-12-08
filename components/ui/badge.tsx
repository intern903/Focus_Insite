import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold transition-colors",
  {
    variants: {
      variant: {
        default: "border-berry/30 bg-berry/10 text-berry",
        high: "border-berry/40 bg-berry/12 text-berry",
        medium: "border-marigold/60 bg-marigold/20 text-[#8a5a00]",
        low: "border-plum/25 bg-plum/8 text-plum",
        outline: "border-hairline text-muted",
        glow: "border-transparent bg-marigold text-ink shadow-[0_8px_22px_-8px_rgba(246,178,28,0.6)]",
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
