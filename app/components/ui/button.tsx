import { Button as ButtonPrimitive } from "@base-ui/react/button";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";

const buttonVariants = cva(
	"group/button inline-flex shrink-0 items-center justify-center gap-2 rounded-full border border-transparent bg-clip-padding type-pill whitespace-nowrap transition-all duration-150 outline-none select-none focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/30 active:scale-[0.985] disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-[var(--border-input-error)] [&_[data-slot=material-symbol]]:pointer-events-none [&_[data-slot=material-symbol]]:shrink-0 [&_[data-slot=material-symbol]:not([class*='size-'])]:size-4 [&_[data-slot=material-symbol]:not([class*='size-'])]:text-[16px] [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
	{
		variants: {
			variant: {
				default:
					"bg-primary text-primary-foreground shadow-[0_8px_20px_var(--shadow-card)] hover:bg-brand-hover",
				outline: "glass-elevated glass-rim text-foreground hover:bg-glass-popover",
				secondary:
					"glass-subtle border-[var(--border-subtle)] text-foreground hover:bg-glass-elevated",
				ghost: "text-muted-foreground hover:bg-accent hover:text-foreground",
				destructive:
					"border-[var(--border-input-error)] bg-neutral-glass text-neutral-text hover:bg-foreground/15",
				link: "text-brand-link underline-offset-4 hover:underline",
			},
			size: {
				default: "h-[42px] px-5 has-data-[icon=inline-end]:pr-4 has-data-[icon=inline-start]:pl-4",
				xs: "h-7 gap-1 px-3 text-xs [&_[data-slot=material-symbol]:not([class*='size-'])]:size-3 [&_[data-slot=material-symbol]:not([class*='size-'])]:text-[12px] [&_svg:not([class*='size-'])]:size-3",
				sm: "h-9 px-4 has-data-[icon=inline-end]:pr-3 has-data-[icon=inline-start]:pl-3",
				lg: "h-12 px-6 text-sm has-data-[icon=inline-end]:pr-5 has-data-[icon=inline-start]:pl-5",
				icon: "size-10",
				"icon-xs":
					"size-7 [&_[data-slot=material-symbol]:not([class*='size-'])]:size-3 [&_[data-slot=material-symbol]:not([class*='size-'])]:text-[12px] [&_svg:not([class*='size-'])]:size-3",
				"icon-sm": "size-9",
				"icon-lg": "size-11",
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
	...props
}: ButtonPrimitive.Props & VariantProps<typeof buttonVariants>) {
	return (
		<ButtonPrimitive
			data-slot="button"
			className={cn(buttonVariants({ variant, size, className }))}
			{...props}
		/>
	);
}

export { Button, buttonVariants };
