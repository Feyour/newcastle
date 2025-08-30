// src/components/ui/Button.tsx
"use client";

import * as React from "react";
import { motion, type HTMLMotionProps } from "framer-motion";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
    "inline-flex items-center justify-center rounded-xl font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none",
    {
        variants: {
            variant: {
                default: "bg-black text-white hover:bg-neutral-800",
                outline: "border border-neutral-300 text-neutral-900 hover:bg-neutral-100",
                secondary: "bg-neutral-200 text-neutral-900 hover:bg-neutral-300",
            },
            size: {
                default: "h-10 px-4 text-sm",
                lg: "h-12 px-6 text-base",
                sm: "h-8 px-3 text-xs",
            },
        },
        defaultVariants: {
            variant: "default",
            size: "default",
        },
    }
);

export interface ButtonProps
    extends HTMLMotionProps<"button">,
        VariantProps<typeof buttonVariants> {}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
    ({ className, variant, size, ...props }, ref) => (
        <motion.button
            ref={ref}
            className={cn(buttonVariants({ variant, size }), className)}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            {...props}
        />
    )
);
Button.displayName = "Button";
