import { cn } from "cn";
import type * as React from "react";
import { Badge } from "~/components/ui/badge";

export type Icon3DName =
	| "glass-wallet"
	| "coin-stack"
	| "credit-card"
	| "piggy-vault"
	| "safe-vault"
	| "profit-pouch"
	| "tax-tag"
	| "paid-invoice"
	| "wave-receipt"
	| "overdue-invoice"
	| "digital-contract"
	| "attachment-folder"
	| "approved-stamp"
	| "sent-envelope"
	| "export-pdf-badge"
	| "bar-chart"
	| "trend-ribbon"
	| "savings-target"
	| "umkm-storefront"
	| "remote-laptop"
	| "security-shield"
	| "client-profile"
	| "settings-gear"
	| "growth-rocket";

export function FinlyLogoMark({
	size = 40,
	className,
}: {
	size?: 32 | 36 | 40;
	className?: string;
}) {
	const radiusClass =
		size === 32 ? "rounded-[10px]" : size === 36 ? "rounded-[11px]" : "rounded-[12px]";
	return (
		<svg
			width={size}
			height={size}
			viewBox="0 0 40 40"
			fill="none"
			xmlns="http://www.w3.org/2000/svg"
			className={cn("shrink-0", radiusClass, className)}
		>
			<title>Finly</title>
			<rect width="40" height="40" rx="12" fill="#8BB8A5" />
			<rect
				x="0.5"
				y="0.5"
				width="39"
				height="39"
				rx="11.5"
				stroke="white"
				strokeOpacity="0.301961"
			/>
			<path
				d="M12 10H28V14.7059H17.7143V18.2353H25.7143V22.9412H17.7143V30H12V10ZM22.2857 24.1176H28V30H22.2857V24.1176Z"
				fill="#18201D"
			/>
		</svg>
	);
}

export function FinlyLogoLockup({
	size = 40,
	className,
}: {
	size?: 32 | 36 | 40;
	className?: string;
}) {
	return (
		<span className={cn("inline-flex items-center gap-3.5 select-none", className)}>
			<FinlyLogoMark size={size} />
			<span className="type-wordmark text-foreground">Finly</span>
		</span>
	);
}

export function Icon3D({
	name,
	alt,
	size = 56,
	priority = false,
	className,
}: {
	name: Icon3DName;
	alt?: string;
	size?: number;
	priority?: boolean;
	className?: string;
}) {
	return (
		<img
			src={`/icons/3d/${name}.png`}
			alt={alt ?? ""}
			aria-hidden={alt ? undefined : true}
			width={size}
			height={size}
			loading={priority ? "eager" : "lazy"}
			fetchPriority={priority ? "high" : undefined}
			decoding={priority ? "sync" : "async"}
			style={{ width: size, height: size }}
			className={cn("shrink-0 object-contain select-none pointer-events-none", className)}
		/>
	);
}

export function AmbientBackdrop() {
	return (
		<div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
			<div
				className="absolute -top-24 right-[-6%] size-[520px] rounded-full blur-[140px]"
				style={{ backgroundColor: "var(--bg-canvas-glow)" }}
			/>
			<div
				className="absolute top-[24%] left-[28%] size-[560px] rounded-full blur-[150px]"
				style={{ backgroundColor: "var(--bg-canvas-glow-slate)" }}
			/>
			<div
				className="absolute bottom-[-14%] left-[8%] size-[480px] rounded-full blur-[140px]"
				style={{ backgroundColor: "var(--bg-canvas-glow)" }}
			/>
		</div>
	);
}

export function StatusPill({
	tone = "positive",
	dot = false,
	children,
	className,
}: {
	tone?: "positive" | "neutral" | "outline";
	dot?: boolean;
	children: React.ReactNode;
	className?: string;
}) {
	const variant = tone === "positive" ? "positive" : tone === "outline" ? "outline" : "neutral";
	return (
		<Badge variant={variant} className={className}>
			{dot && (
				<span
					aria-hidden="true"
					className={cn(
						"size-1.5 rounded-full",
						tone === "positive" ? "bg-positive-text" : "bg-neutral-text",
					)}
				/>
			)}
			{children}
		</Badge>
	);
}
