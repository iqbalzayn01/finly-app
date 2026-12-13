import { cn } from "cn";
import { memo, type ReactNode } from "react";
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
	| "msme-storefront"
	| "umkm-storefront"
	| "remote-laptop"
	| "security-shield"
	| "client-profile"
	| "settings-gear"
	| "growth-rocket";

export const FinlyLogoMark = memo(function FinlyLogoMark({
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
});

export const FinlyLogoLockup = memo(function FinlyLogoLockup({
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
});

const iconModules = import.meta.glob<string>("../assets/icons/3d/*.webp", {
	eager: true,
	import: "default",
	query: "?url",
});

const ICON_3D_URLS: Record<string, string> = {};
for (const [path, url] of Object.entries(iconModules)) {
	const match = path.match(/\/([^/]+)\.webp$/);
	if (match?.[1]) {
		ICON_3D_URLS[match[1]] = url;
	}
}

export const Icon3D = memo(function Icon3D({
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
	const fileName = name === "msme-storefront" ? "umkm-storefront" : name;
	const src = ICON_3D_URLS[fileName] ?? `/icons/3d/${fileName}.png`;
	return (
		<img
			src={src}
			alt={alt ?? ""}
			aria-hidden={alt ? undefined : true}
			width={size}
			height={size}
			loading={priority ? "eager" : "lazy"}
			fetchPriority={priority ? "high" : undefined}
			decoding="async"
			style={{ width: size, height: size }}
			className={cn("shrink-0 object-contain select-none pointer-events-none", className)}
		/>
	);
});

export const AmbientBackdrop = memo(function AmbientBackdrop() {
	return (
		<div
			aria-hidden="true"
			className="pointer-events-none fixed inset-0 -z-10 overflow-hidden [contain:strict]"
		>
			<div
				className="absolute -top-44 right-[-12%] size-[760px] rounded-full"
				style={{
					background: "radial-gradient(circle, var(--bg-canvas-glow) 0%, transparent 68%)",
				}}
			/>
			<div
				className="absolute top-[14%] left-[22%] size-[820px] rounded-full"
				style={{
					background: "radial-gradient(circle, var(--bg-canvas-glow-slate) 0%, transparent 68%)",
				}}
			/>
			<div
				className="absolute bottom-[-22%] left-[2%] size-[720px] rounded-full"
				style={{
					background: "radial-gradient(circle, var(--bg-canvas-glow) 0%, transparent 68%)",
				}}
			/>
		</div>
	);
});

export const StatusPill = memo(function StatusPill({
	tone = "positive",
	dot = false,
	children,
	className,
}: {
	tone?: "positive" | "neutral" | "outline";
	dot?: boolean;
	children: ReactNode;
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
});
