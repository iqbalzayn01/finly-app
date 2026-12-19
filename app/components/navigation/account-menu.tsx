import { lazy, Suspense, useState } from "react";
import { MaterialSymbol } from "~/components/ui/material-symbol";
import { useFinlyAppMeta, useFinlyWorkspace } from "~/lib/finly-context";

const LazyAccountMenuPopover = lazy(() =>
	import("~/components/navigation/account-menu-popover").then((mod) => ({
		default: mod.AccountMenuPopover,
	})),
);

const prefetchAccountPopover = () => {
	void import("~/components/navigation/account-menu-popover");
};

/**
 * 01E Account Menu Popover anchored 10px above the sidebar profile pill (or rail avatar on tablet).
 * Enforces two mutually exclusive states: Logged In vs. Logged Out.
 */
export function AccountMenuControl({ variant = "sidebar" }: { variant?: "sidebar" | "rail" }) {
	const { activeWorkspace } = useFinlyWorkspace();
	const { isAuthenticated } = useFinlyAppMeta();
	const [open, setOpen] = useState(false);
	const [popoverMounted, setPopoverMounted] = useState(false);

	const renderTrigger = (interactiveHandlers: boolean) => {
		const handlers = interactiveHandlers
			? {
					onPointerEnter: () => {
						prefetchAccountPopover();
						setPopoverMounted(true);
					},
					onFocus: () => {
						prefetchAccountPopover();
						setPopoverMounted(true);
					},
					onClick: () => {
						setPopoverMounted(true);
						setOpen(true);
					},
				}
			: {};

		if (variant === "rail") {
			return (
				<button
					type="button"
					aria-label={
						isAuthenticated ? "Account menu (Clara Bennett)" : "Account menu (Guest Session)"
					}
					className="flex size-10 items-center justify-center rounded-full bg-brand-tint text-xs font-bold text-primary transition-colors hover:bg-brand-tint/80"
					{...handlers}
				>
					{isAuthenticated ? "CB" : "GS"}
				</button>
			);
		}

		return (
			<button
				type="button"
				aria-label={
					isAuthenticated ? "Account menu (Clara Bennett)" : "Account menu (Guest Session)"
				}
				className="glass-subtle flex min-h-[54px] w-full items-center justify-between gap-2.5 rounded-[20px] border border-[var(--border-subtle)] px-3 py-2 text-left transition-colors hover:bg-glass-elevated"
				{...handlers}
			>
				<div className="flex min-w-0 items-center gap-2.5">
					<span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-brand-tint text-xs font-bold text-primary">
						{isAuthenticated ? "CB" : "GS"}
					</span>
					<div className="min-w-0">
						<p className="truncate text-[13px] font-semibold text-foreground">
							{isAuthenticated ? "Clara Bennett" : "Guest Session"}
						</p>
						<p className="truncate text-[11.5px] text-muted-foreground">
							{isAuthenticated ? activeWorkspace.name : "Not signed in"}
						</p>
					</div>
				</div>
				<MaterialSymbol
					name={open ? "keyboard_arrow_up" : "keyboard_arrow_down"}
					size={16}
					className="text-muted-foreground"
				/>
			</button>
		);
	};

	const plainTrigger = renderTrigger(false);

	if (popoverMounted) {
		return (
			<Suspense fallback={plainTrigger}>
				<LazyAccountMenuPopover
					variant={variant}
					open={open}
					onOpenChange={setOpen}
					trigger={plainTrigger}
				/>
			</Suspense>
		);
	}

	return renderTrigger(true);
}
