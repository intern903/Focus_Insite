import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "group relative inline-flex items-center justify-center gap-2 overflow-hidden whitespace-nowrap rounded-full font-medium transition-[box-shadow,background-color,color,border-color,transform] duration-300 ease-out-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage focus-visible:ring-offset-2 focus-visible:ring-offset-cream disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 active:scale-[0.97]",
  {
    variants: {
      variant: {
        // primary: the marigold pill with ink text (the brand's clickable shape)
        default:
          "bg-marigold text-ink shadow-coral hover:brightness-[1.04] hover:shadow-[0_16px_40px_-10px_rgba(246,178,28,0.6)] hover:-translate-y-0.5",
        gradient:
          "bg-marigold text-ink shadow-coral hover:brightness-[1.04] hover:shadow-[0_16px_40px_-10px_rgba(246,178,28,0.6)] hover:-translate-y-0.5",
        outline:
          "border border-ink/25 text-ink hover:border-ink hover:bg-marigold-tint/60",
        secondary:
          "border border-ink/25 text-ink hover:border-ink hover:bg-marigold-tint/60",
        ghost: "text-ink hover:text-berry",
      },
      size: {
        default: "px-6 py-3 text-[0.95rem]",
        sm: "px-5 py-2.5 text-sm",
        lg: "px-8 py-4 text-base",
        icon: "h-11 w-11",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
