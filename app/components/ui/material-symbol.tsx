import { cn } from "cn";
import type * as React from "react";

export interface MaterialSymbolProps extends Omit<React.ComponentProps<"span">, "children"> {
	/** Google Material Symbols Rounded glyph name (e.g. "dashboard", "north_east"). */
	name: string;
	/** Toggle filled optical state (FILL axis: 0 or 1). */
	filled?: boolean;
	/** Optical stroke weight axis (100–700). */
	weight?: 100 | 200 | 300 | 400 | 500 | 600 | 700;
	/** Optional pixel size override (sets both box dimensions and font-size). */
	size?: number;
}

/** Renders a Google Material Symbols Rounded glyph with variable optical axes. */
export function MaterialSymbol({
	name,
	filled = false,
	weight = 400,
	size,
	className,
	style,
	...props
}: MaterialSymbolProps) {
	const mergedStyle: React.CSSProperties = {
		fontVariationSettings: `"FILL" ${filled ? 1 : 0}, "wght" ${weight}, "GRAD" 0, "opsz" ${size ?? 24}`,
		...(size ? { fontSize: `${size}px`, width: `${size}px`, height: `${size}px` } : {}),
		...style,
	};

	return (
		<span
			data-slot="material-symbol"
			data-filled={filled ? "true" : undefined}
			aria-hidden={props["aria-label"] ? undefined : true}
			className={cn("material-symbols-rounded shrink-0 leading-none", className)}
			style={mergedStyle}
			{...props}
		>
			{name}
		</span>
	);
}
