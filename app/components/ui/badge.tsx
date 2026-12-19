import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";

const badgeVariants = cva(
	"group/badge inline-flex h-[26px] w-fit shrink-0 items-center justify-center gap-1.5 overflow-hidden rounded-full border border-transparent px-3 py-0.5 text-xs font-semibold whitespace-nowrap transition-all focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/30 has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2 [&>[data-slot=material-symbol]]:pointer-events-none [&>[data-slot=material-symbol]]:size-3! [&>[data-slot=material-symbol]]:text-[12px]! [&>svg]:pointer-events-none [&>svg]:size-3!",
	{
		variants: {
			variant: {
				default: "bg-primary text-primary-foreground",
				positive: "bg-positive-glass text-positive-text",
				neutral: "bg-neutral-glass text-neutral-text",
				secondary: "glass-subtle border-[var(--border-subtle)] text-foreground",
				destructive: "border-[var(--border-input-error)] bg-neutral-glass text-neutral-text",
				outline: "border-[1.5px] border-foreground bg-neutral-glass text-neutral-text",
				ghost: "text-muted-foreground hover:bg-accent hover:text-foreground",
				link: "text-brand-link underline-offset-4 hover:underline",
			},
		},
		defaultVariants: {
			variant: "default",
		},
	},
);

function Badge({
	className,
	variant = "default",
	render,
	...props
}: useRender.ComponentProps<"span"> & VariantProps<typeof badgeVariants>) {
	return useRender({
		defaultTagName: "span",
		props: mergeProps<"span">(
			{
				className: cn(badgeVariants({ variant }), className),
			},
			props,
		),
		render,
		state: {
			slot: "badge",
			variant,
		},
	});
}

export { Badge, badgeVariants };
