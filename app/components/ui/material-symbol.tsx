import { cn } from "cn";
import type * as React from "react";
import {
	MATERIAL_SYMBOL_FILLED_PATHS,
	MATERIAL_SYMBOL_PATHS,
	MATERIAL_SYMBOL_WEIGHT_PATHS,
	type MaterialSymbolName,
} from "~/components/ui/material-symbol-paths";

export type { MaterialSymbolName };

export interface MaterialSymbolProps
	extends Omit<React.ComponentProps<"svg">, "children" | "name"> {
	/** Google Material Symbols Rounded glyph name (e.g. "dashboard", "north_east"). */
	name: MaterialSymbolName | (string & {});
	/** Toggle filled optical state (FILL axis: 0 or 1). */
	filled?: boolean;
	/** Optical stroke weight axis (100–700). */
	weight?: 100 | 200 | 300 | 400 | 500 | 600 | 700;
	/** Optional pixel size override (sets both box dimensions). */
	size?: number;
}

/** Renders a Google Material Symbols Rounded vector glyph with exact optical paths and zero font download. */
export function MaterialSymbol({
	name,
	filled = false,
	weight = 400,
	size,
	className,
	style,
	...props
}: MaterialSymbolProps) {
	const key = name as MaterialSymbolName;
	const weightedKey = `${name}:${weight}`;
	const pathData =
		(filled ? MATERIAL_SYMBOL_FILLED_PATHS[key] : undefined) ??
		MATERIAL_SYMBOL_WEIGHT_PATHS[weightedKey] ??
		MATERIAL_SYMBOL_PATHS[key];

	const mergedStyle: React.CSSProperties | undefined = size
		? { width: `${size}px`, height: `${size}px`, ...style }
		: style;

	return (
		// biome-ignore lint/a11y/noSvgWithoutTitle: Decorative icons are aria-hidden; labeled icons render aria-label and <title>
		<svg
			viewBox="0 -960 960 960"
			fill="currentColor"
			role={props["aria-label"] ? "img" : undefined}
			data-slot="material-symbol"
			data-name={name}
			data-filled={filled ? "true" : undefined}
			aria-hidden={props["aria-label"] ? undefined : true}
			className={cn("material-symbols-rounded shrink-0", className)}
			style={mergedStyle}
			{...props}
		>
			{props["aria-label"] ? <title>{props["aria-label"]}</title> : null}
			{pathData ? <path d={pathData} /> : null}
		</svg>
	);
}
