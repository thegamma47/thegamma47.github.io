import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap font-mono text-xs tracking-wide transition-colors disabled:pointer-events-none disabled:opacity-45 cursor-pointer outline-none focus-visible:ring-1 focus-visible:ring-[#ff5a1f]",
  {
    variants: {
      variant: {
        default:
          "rounded-full bg-[#ece9e3] text-[#0b0b0c] hover:bg-white px-5 py-2.5 font-semibold",
        outline:
          "rounded-full border border-current/25 px-5 py-2.5 hover:border-current/60",
        accent:
          "rounded-full bg-[#ff5a1f] text-[#0b0b0c] hover:bg-[#ff6d38] px-5 py-2.5 font-semibold",
        ghost: "hover:opacity-75 px-3 py-1.5",
      },
      size: {
        default: "h-9",
        sm: "h-8 px-3.5 text-[11px]",
        lg: "h-10 px-6",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

function Button({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean;
  }) {
  const Comp = asChild ? Slot : "button";
  return (
    <Comp
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  );
}

export { Button, buttonVariants };
