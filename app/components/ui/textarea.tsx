import { cn } from "cn";
import type * as React from "react";

function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
	return (
		<textarea
			data-slot="textarea"
			className={cn(
				"glass-subtle flex field-sizing-content min-h-20 w-full rounded-[var(--radius-input)] border border-[var(--border-input-default)] px-4 py-3 text-sm text-foreground transition-[border-color,background-color] outline-none placeholder:text-[var(--text-muted)] hover:border-[var(--border-input-hover)] focus-visible:border-[1.5px] focus-visible:border-primary disabled:cursor-not-allowed disabled:border-[var(--border-input-disabled)] disabled:opacity-55 aria-invalid:border-[1.5px] aria-invalid:border-[var(--border-input-error)]",
				className,
			)}
			{...props}
		/>
	);
}

export { Textarea };
