import { cn } from "cn";
import { LazyMotion, MotionConfig } from "motion/react";
import * as m from "motion/react-m";
import { Link } from "react-router";
import { MaterialSymbol } from "~/components/ui/material-symbol";
import { Separator } from "~/components/ui/separator";
import { loadMotionFeatures } from "~/lib/motion-features";

export interface NavDestination {
	label: string;
	shortLabel: string;
	to: string;
	matchPrefixes: string[];
	iconName: string;
}

function isRouteActive(pathname: string, prefixes: string[]): boolean {
	return prefixes.some((p) => (p === "/" ? pathname === "/" : pathname.startsWith(p)));
}

export function DesktopSidebarMotionNav({
	pathname,
	settingsActive,
	primaryNav,
	getNavPrefetchHandler,
}: {
	pathname: string;
	settingsActive: boolean;
	primaryNav: readonly NavDestination[];
	getNavPrefetchHandler: (to: string) => (() => void) | undefined;
}) {
	return (
		<LazyMotion features={loadMotionFeatures} strict>
			<MotionConfig reducedMotion="user">
				<nav aria-label="Main navigation" className="flex flex-col gap-1">
					<span className="px-3.5 pt-2 pb-1 text-[10.5px] font-bold tracking-[0.08em] text-[var(--text-muted)] uppercase">
						WORKSPACE
					</span>
					{primaryNav.map((item) => {
						const active = isRouteActive(pathname, item.matchPrefixes);
						const onPrefetch = getNavPrefetchHandler(item.to);
						return (
							<Link
								key={item.to}
								to={item.to}
								prefetch="intent"
								onPointerEnter={onPrefetch}
								onFocus={onPrefetch}
								className={cn(
									"relative flex items-center gap-3 rounded-full px-3.5 py-2.5 text-[13px] font-semibold transition-colors",
									active
										? "text-brand-link"
										: "text-muted-foreground hover:bg-glass-subtle hover:text-foreground",
								)}
							>
								{active && (
									<m.span
										layoutId="desktop-nav-active"
										className="absolute inset-0 rounded-full bg-brand-tint"
										transition={{
											type: "spring",
											stiffness: 450,
											damping: 34,
										}}
									/>
								)}
								<MaterialSymbol
									name={item.iconName}
									filled={active}
									size={18}
									className="relative z-10"
								/>
								<span className="relative z-10 truncate">{item.label}</span>
							</Link>
						);
					})}

					<Separator className="my-2" />

					<Link
						to="/settings"
						prefetch="intent"
						className={cn(
							"relative flex items-center gap-3 rounded-full px-3.5 py-2.5 text-[13px] font-semibold transition-colors",
							settingsActive
								? "text-brand-link"
								: "text-muted-foreground hover:bg-glass-subtle hover:text-foreground",
						)}
					>
						{settingsActive && (
							<m.span
								layoutId="desktop-nav-active"
								className="absolute inset-0 rounded-full bg-brand-tint"
								transition={{
									type: "spring",
									stiffness: 450,
									damping: 34,
								}}
							/>
						)}
						<MaterialSymbol
							name="tune"
							filled={settingsActive}
							size={18}
							className="relative z-10"
						/>
						<span className="relative z-10">Settings</span>
					</Link>
				</nav>
			</MotionConfig>
		</LazyMotion>
	);
}
