import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap font-jakarta font-semibold ring-offset-background transition-all duration-normal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "bg-gradient-primary text-primary-foreground hover:scale-105 hover:shadow-glow transform transition-all duration-normal",
        hero: "bg-gradient-primary text-primary-foreground hover:scale-105 hover:shadow-glow transform transition-all duration-normal border border-white/10 backdrop-blur-sm",
        secondary: "bg-gradient-secondary text-secondary-foreground hover:scale-105 hover:shadow-medium transform transition-all duration-normal",
        accent: "bg-gradient-accent text-accent-foreground hover:scale-105 hover:shadow-glow transform transition-all duration-normal",
        outline: "border border-white/20 bg-white/5 text-foreground hover:bg-white/10 hover:border-white/30 backdrop-blur-sm transition-all duration-normal",
        ghost: "text-foreground hover:bg-white/10 hover:text-primary transition-all duration-normal",
        glass: "bg-white/5 border border-white/10 backdrop-blur-glass text-foreground hover:bg-white/10 hover:border-white/20 transition-all duration-normal",
        destructive: "bg-destructive text-destructive-foreground hover:bg-destructive/90",
        link: "text-primary underline-offset-4 hover:underline hover:text-primary/80",
      },
      size: {
        sm: "h-9 rounded-sm px-3 text-sm",
        default: "h-11 rounded-md px-6 text-base",
        lg: "h-13 rounded-lg px-8 text-lg",
        xl: "h-16 rounded-xl px-12 text-xl",
        icon: "h-10 w-10 rounded-md",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button"
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    )
  }
)
Button.displayName = "Button"

export { Button, buttonVariants }
