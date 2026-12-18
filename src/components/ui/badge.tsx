import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center rounded-[2px] border px-2.5 py-0.5 text-[11px] font-semibold transition-colors whitespace-nowrap",
  {
    variants: {
      variant: {
        default: "border-emerald-brand/30 bg-emerald-brand/10 text-emerald-deep",
        champagne: "border-champagne bg-champagne/20 text-emerald-deep",
        secondary: "border-warm-border bg-cream text-stone-muted",
        destructive: "border-red-200 bg-red-50 text-red-800",
        outline: "border-warm-border bg-ivory text-charcoal",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />;
}

export { Badge, badgeVariants };
