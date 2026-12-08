import { cn } from "cn";
import { OTPInput, OTPInputContext } from "input-otp";
import * as React from "react";
import { MaterialSymbol } from "~/components/ui/material-symbol";

function InputOTP({
	className,
	containerClassName,
	...props
}: React.ComponentProps<typeof OTPInput> & {
	containerClassName?: string;
}) {
	return (
		<OTPInput
			data-slot="input-otp"
			containerClassName={cn(
				"cn-input-otp flex items-center justify-center gap-2.5 has-disabled:opacity-50",
				containerClassName,
			)}
			spellCheck={false}
			className={cn("disabled:cursor-not-allowed", className)}
			{...props}
		/>
	);
}

function InputOTPGroup({ className, ...props }: React.ComponentProps<"div">) {
	return (
		<div
			data-slot="input-otp-group"
			className={cn("flex items-center gap-2.5", className)}
			{...props}
		/>
	);
}

function InputOTPSlot({
	index,
	className,
	...props
}: React.ComponentProps<"div"> & {
	index: number;
}) {
	const inputOTPContext = React.useContext(OTPInputContext);
	const { char, hasFakeCaret, isActive } = inputOTPContext?.slots[index] ?? {};

	return (
		<div
			data-slot="input-otp-slot"
			data-active={isActive}
			className={cn(
				"glass-subtle relative flex h-14 w-12 items-center justify-center rounded-[var(--radius-input)] border border-[var(--border-input-default)] font-heading text-xl font-semibold text-foreground transition-all outline-none aria-invalid:border-[1.5px] aria-invalid:border-[var(--border-input-error)] data-[active=true]:z-10 data-[active=true]:border-[1.5px] data-[active=true]:border-primary",
				className,
			)}
			{...props}
		>
			{char ?? <span className="text-[var(--text-muted)]">–</span>}
			{hasFakeCaret && (
				<div className="pointer-events-none absolute inset-0 flex items-center justify-center">
					<div className="h-5 w-px animate-caret-blink bg-primary duration-1000" />
				</div>
			)}
		</div>
	);
}

function InputOTPSeparator({ ...props }: React.ComponentProps<"div">) {
	return (
		// biome-ignore lint/a11y/useSemanticElements: OTP separator renders a custom icon inside the separator container
		<div
			data-slot="input-otp-separator"
			className="flex items-center text-muted-foreground"
			role="separator"
			{...props}
		>
			<MaterialSymbol name="remove" size={16} />
		</div>
	);
}

export { InputOTP, InputOTPGroup, InputOTPSeparator, InputOTPSlot };
