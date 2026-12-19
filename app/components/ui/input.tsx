import { Input as InputPrimitive } from "@base-ui/react/input";
import { cn } from "cn";
import * as React from "react";
import { MaterialSymbol } from "~/components/ui/material-symbol";

function setMergedRef<T>(ref: React.Ref<T> | undefined, value: T | null) {
	if (typeof ref === "function") {
		ref(value);
	} else if (ref && typeof ref === "object") {
		(ref as React.MutableRefObject<T | null>).current = value;
	}
}

function stepNumberInput(input: HTMLInputElement | null, direction: "up" | "down") {
	if (!input || input.disabled || input.readOnly) return;
	const prevValue = input.value;
	try {
		if (direction === "up") input.stepUp();
		else input.stepDown();
	} catch {
		return;
	}
	const nextValue = input.value;
	if (nextValue === prevValue) return;

	const nativeSetter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")?.set;
	if (nativeSetter) {
		nativeSetter.call(input, prevValue);
		nativeSetter.call(input, nextValue);
	}
	input.dispatchEvent(new Event("input", { bubbles: true }));
	input.focus();
}

function Input({
	className,
	type,
	ref,
	disabled,
	readOnly,
	...props
}: React.ComponentProps<"input">) {
	const innerRef = React.useRef<HTMLInputElement | null>(null);

	const handleRef = React.useCallback(
		(node: HTMLInputElement | null) => {
			innerRef.current = node;
			setMergedRef(ref, node);
		},
		[ref],
	);

	const baseClasses =
		"glass-subtle h-12 w-full min-w-0 rounded-[var(--radius-input)] border border-[var(--border-input-default)] px-4 py-2 text-sm text-foreground transition-[border-color,background-color] outline-none file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-[var(--text-muted)] hover:border-[var(--border-input-hover)] focus-visible:border-[1.5px] focus-visible:border-primary disabled:pointer-events-none disabled:cursor-not-allowed disabled:border-[var(--border-input-disabled)] disabled:opacity-55 aria-invalid:border-[1.5px] aria-invalid:border-[var(--border-input-error)]";

	if (type !== "number") {
		return (
			<InputPrimitive
				ref={handleRef}
				type={type}
				disabled={disabled}
				readOnly={readOnly}
				data-slot="input"
				className={cn(baseClasses, className)}
				{...props}
			/>
		);
	}

	return (
		<div
			data-slot="number-input"
			className="group/number-input relative flex w-full min-w-0 items-stretch"
		>
			<InputPrimitive
				ref={handleRef}
				type="number"
				disabled={disabled}
				readOnly={readOnly}
				data-slot="input"
				className={cn(baseClasses, "pr-8 tabular-nums", className)}
				{...props}
			/>
			<div
				data-slot="number-input-spinner"
				className="absolute inset-y-px right-px flex w-6 flex-col overflow-hidden rounded-r-[calc(var(--radius-input)-1px)] border-l border-[var(--border-subtle)] bg-glass-subtle/60"
			>
				<button
					type="button"
					tabIndex={-1}
					aria-label="Increase value"
					disabled={disabled || readOnly}
					onMouseDown={(e) => e.preventDefault()}
					onClick={() => stepNumberInput(innerRef.current, "up")}
					className="flex flex-1 items-center justify-center border-b border-[var(--border-subtle)] text-muted-foreground transition-colors hover:bg-brand-tint hover:text-brand-link active:bg-primary active:text-primary-foreground disabled:pointer-events-none disabled:opacity-40"
				>
					<MaterialSymbol name="keyboard_arrow_up" size={14} />
				</button>
				<button
					type="button"
					tabIndex={-1}
					aria-label="Decrease value"
					disabled={disabled || readOnly}
					onMouseDown={(e) => e.preventDefault()}
					onClick={() => stepNumberInput(innerRef.current, "down")}
					className="flex flex-1 items-center justify-center text-muted-foreground transition-colors hover:bg-brand-tint hover:text-brand-link active:bg-primary active:text-primary-foreground disabled:pointer-events-none disabled:opacity-40"
				>
					<MaterialSymbol name="keyboard_arrow_down" size={14} />
				</button>
			</div>
		</div>
	);
}

export { Input };
