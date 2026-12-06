import { Input as InputPrimitive } from "@base-ui/react/input";
import { cn } from "cn";
import type * as React from "react";

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
	return (
		<InputPrimitive
			type={type}
			data-slot="input"
			className={cn(
				"glass-subtle h-12 w-full min-w-0 rounded-[var(--radius-input)] border border-[var(--border-input-default)] px-4 py-2 text-sm text-foreground transition-[border-color,background-color] outline-none file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-[var(--text-muted)] hover:border-[var(--border-input-hover)] focus-visible:border-[1.5px] focus-visible:border-primary disabled:pointer-events-none disabled:cursor-not-allowed disabled:border-[var(--border-input-disabled)] disabled:opacity-55 aria-invalid:border-[1.5px] aria-invalid:border-[var(--border-input-error)]",
				className,
			)}
			{...props}
		/>
	);
}

export { Input };
