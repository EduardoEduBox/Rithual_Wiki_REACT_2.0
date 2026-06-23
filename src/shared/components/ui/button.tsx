import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { Slot } from "radix-ui";

import { cn } from "../../../lib/utils";

const buttonVariants = cva(
  "inline-flex shrink-0 items-center justify-center gap-2 rounded-md text-sm font-medium whitespace-nowrap transition-all outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default:
          "bg-gradient-to-r from-pink-600 to-purple-500 text-white shadow-lg shadow-pink-500/20 hover:shadow-pink-500/40 hover:from-purple-600 hover:to-pink-500 hover:scale-110 focus-visible:ring-pink-500/20 dark:shadow-pink-500/10 dark:focus-visible:ring-pink-500/40",
        destructive:
          "bg-gradient-to-r from-destructive to-destructive/80 text-white hover:from-destructive/90 hover:to-destructive/70 shadow-lg shadow-destructive/20 focus-visible:ring-destructive/20 dark:shadow-destructive/10 dark:focus-visible:ring-destructive/40",
        outline: `
          relative overflow-hidden
          bg-black/50 text-white
          before:absolute before:inset-0
          before:bg-pink-600
          before:origin-left
          before:scale-x-0
          before:transition-transform
          before:duration-200
          before:ease-in-out
          hover:before:scale-x-[1]
          active:before:scale-x-[1]
          hover:drop-shadow-[0_0_15px_#ff009d]
          active:drop-shadow-[0_0_15px_#ff009d]
          [&>*]:relative [&>*]:z-10
        `,
        secondary:
          "bg-secondary text-secondary-foreground hover:bg-secondary/80",
        ghost:
          "hover:bg-accent hover:text-accent-foreground dark:hover:bg-accent/50",
        link: "text-primary underline-offset-4 hover:underline",
      },
      size: {
        default: "h-9 px-4 py-2 has-[>svg]:px-3",
        xs: "h-6 gap-1 rounded-md px-2 text-xs has-[>svg]:px-1.5 [&_svg:not([class*='size-'])]:size-3",
        sm: "h-8 gap-1.5 rounded-md px-3 has-[>svg]:px-2.5",
        lg: "h-10 rounded-sm px-6 has-[>svg]:px-4",
        xl: "h-12 rounded-md px-8 has-[>svg]:px-5 text-md",
        icon: "size-9",
        "icon-xs": "size-6 rounded-md [&_svg:not([class*='size-'])]:size-3",
        "icon-sm": "size-8",
        "icon-lg": "size-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

function Button({
  className,
  variant = "default",
  size = "default",
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean;
  }) {
  const Comp = asChild ? Slot.Root : "button";

  return (
    <Comp
      data-slot="button"
      data-variant={variant}
      data-size={size}
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    >
      <span className="relative z-10">{props.children}</span>
    </Comp>
  );
}

export { Button, buttonVariants };
