import { cn } from "cn";
import { MoonIcon, SunIcon } from "lucide-react";
import { MotionConfig } from "motion/react";
import type * as React from "react";
import { Link } from "react-router";
import { AmbientBackdrop, FinlyLogoLockup, Icon3D } from "~/components/finly/brand";
import { Button } from "~/components/ui/button";
import { useTheme } from "~/lib/finly-context";

export function AuthFloatingControls() {
	const { resolvedTheme, toggleTheme } = useTheme();
	return (
		<div className="fixed top-5 right-5 z-30 flex items-center gap-2">
			<Button variant="outline" size="sm" render={<Link to="/" />} nativeButton={false}>
				Back to App
			</Button>
			<Button
				variant="outline"
				size="icon"
				aria-label="Toggle Light/Dark theme"
				onClick={toggleTheme}
			>
				{resolvedTheme === "dark" ? <SunIcon /> : <MoonIcon />}
			</Button>
		</div>
	);
}

export function PasswordStrengthMeter({ password }: { password: string }) {
	const hasLen = password.length >= 8;
	const hasUpper = /[A-Z]/.test(password);
	const hasNum = /\d/.test(password);
	const hasSym = /[^A-Za-z0-9]/.test(password);

	const score = [hasLen, hasUpper, hasNum, hasSym].filter(Boolean).length;
	const label =
		score <= 1
			? "Weak · Use 8+ chars and uppercase"
			: score === 2
				? "Fair · Add numbers & a symbol"
				: score === 3
					? "Good · Add a symbol for Strong"
					: "Strong · Password meets all checks";

	return (
		<div className="flex flex-col gap-1.5">
			<div className="grid grid-cols-4 gap-1.5">
				{[1, 2, 3, 4].map((idx) => (
					<span
						key={idx}
						className={cn(
							"h-1.5 rounded-full transition-colors",
							idx <= score ? "bg-primary" : "bg-neutral-glass",
						)}
					/>
				))}
			</div>
			<p className="text-xs font-medium text-positive-text">{label}</p>
		</div>
	);
}

export function AuthCenteredShell({
	children,
	trustText,
	maxWidthClass = "max-w-[480px]",
}: {
	children: React.ReactNode;
	trustText?: string;
	maxWidthClass?: string;
}) {
	return (
		<MotionConfig reducedMotion="user">
			<div className="relative flex min-h-dvh flex-col items-center justify-center px-5 py-16">
				<AmbientBackdrop />
				<AuthFloatingControls />

				<div
					className={cn(
						"glass-elevated glass-rim w-full rounded-[var(--radius-bento-lg)] p-6 sm:p-9",
						maxWidthClass,
					)}
				>
					<Link to="/" className="inline-block">
						<FinlyLogoLockup size={40} />
					</Link>
					<div className="mt-6">{children}</div>
				</div>

				{trustText && (
					<div className="glass-subtle mt-5 inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] px-4 py-2 text-xs text-muted-foreground">
						<Icon3D name="security-shield" size={18} />
						<span>{trustText}</span>
					</div>
				)}
			</div>
		</MotionConfig>
	);
}

export function AuthSplitShell({ left, right }: { left: React.ReactNode; right: React.ReactNode }) {
	return (
		<MotionConfig reducedMotion="user">
			<div className="relative min-h-dvh px-5 py-10 lg:px-8 lg:py-8">
				<AmbientBackdrop />
				<AuthFloatingControls />

				<div className="mx-auto grid min-h-[calc(100dvh-64px)] max-w-[1376px] grid-cols-1 items-center gap-8 lg:grid-cols-12">
					{/* Left 45% Auth Form Pane */}
					<div className="flex flex-col items-center justify-center lg:col-span-5">
						<div className="glass-elevated glass-rim w-full max-w-[440px] rounded-[var(--radius-bento-lg)] p-6 sm:p-9 lg:border-0 lg:bg-transparent lg:p-4 lg:shadow-none lg:backdrop-blur-none lg:before:hidden">
							<Link to="/" className="inline-block">
								<FinlyLogoLockup size={40} />
							</Link>
							<div className="mt-7">{left}</div>
						</div>
					</div>

					{/* Right 55% Liquid Glass Showcase Bento */}
					<div className="hidden lg:col-span-7 lg:flex lg:h-full lg:items-center">
						<div className="glass-surface glass-rim flex w-full flex-col justify-between gap-6 rounded-[32px] p-8 xl:p-10">
							{right}
						</div>
					</div>
				</div>
			</div>
		</MotionConfig>
	);
}
