import { cn } from "cn";
import { lazy, Suspense, useMemo, useState } from "react";
import { Link, Outlet, useLocation, useSearchParams } from "react-router";
import { AmbientBackdrop, FinlyLogoLockup, FinlyLogoMark, Icon3D } from "~/components/brand";
import { prefetchCashflowChart, prefetchReportCharts } from "~/components/charts/prefetch";
import { AccountMenuControl } from "~/components/navigation/account-menu";
import type { NavDestination } from "~/components/navigation/desktop-sidebar-nav";
import { NotificationsControl } from "~/components/navigation/notifications-menu";
import { Badge } from "~/components/ui/badge";
import { Button } from "~/components/ui/button";
import { MaterialSymbol } from "~/components/ui/material-symbol";
import { Separator } from "~/components/ui/separator";
import { type BreadcrumbOverlay, getBreadcrumbs } from "~/lib/breadcrumbs";
import {
	useFinlyActions,
	useFinlyAppMeta,
	useFinlyInvoices,
	useFinlyOverlays,
	useThemeActions,
} from "~/lib/finly-context";

const LazyDesktopSidebarMotionNav = lazy(() =>
	import("~/components/navigation/desktop-sidebar-nav").then((mod) => ({
		default: mod.DesktopSidebarMotionNav,
	})),
);

const prefetchDesktopNav = () => {
	void import("~/components/navigation/desktop-sidebar-nav");
};

const LazyQuickEntryDrawer = lazy(() =>
	import("~/components/drawers/quick-entry-drawer").then((mod) => ({
		default: mod.QuickEntryDrawer,
	})),
);
const LazyUpgradeProModal = lazy(() =>
	import("~/components/modals/upgrade-pro-modal").then((mod) => ({
		default: mod.UpgradeProModal,
	})),
);

const prefetchQuickEntry = () => {
	void import("~/components/drawers/quick-entry-drawer");
};

const prefetchUpgradeModal = () => {
	void import("~/components/modals/upgrade-pro-modal");
};

function InvoiceBreadcrumbLabel({
	targetInvoiceId,
	fallbackLabel,
	isCurrent,
}: {
	targetInvoiceId: string | null;
	fallbackLabel: string;
	isCurrent: boolean;
}) {
	const invoices = useFinlyInvoices();
	const activeInvoiceNum =
		invoices.find((i) => i.id === targetInvoiceId)?.number ?? invoices[0]?.number ?? fallbackLabel;
	return (
		<span
			aria-current={isCurrent ? "page" : undefined}
			className={
				isCurrent
					? "truncate font-bold text-foreground"
					: "truncate font-medium text-muted-foreground"
			}
		>
			{activeInvoiceNum}
		</span>
	);
}

function PlanTierBadge() {
	const { planTier } = useFinlyAppMeta();
	return (
		<Badge variant="neutral" className="h-[22px] px-2.5 text-[10.5px] font-bold tracking-[0.06em]">
			{planTier}
		</Badge>
	);
}

function GlobalOverlayHosts() {
	const { quickEntryOpen, upgradeModalOpen } = useFinlyOverlays();
	const [mountedQuickEntry, setMountedQuickEntry] = useState(quickEntryOpen);
	const [mountedUpgrade, setMountedUpgrade] = useState(upgradeModalOpen);

	if (quickEntryOpen && !mountedQuickEntry) {
		setMountedQuickEntry(true);
	}
	if (upgradeModalOpen && !mountedUpgrade) {
		setMountedUpgrade(true);
	}

	return (
		<>
			{mountedQuickEntry ? (
				<Suspense fallback={null}>
					<LazyQuickEntryDrawer />
				</Suspense>
			) : null}
			{mountedUpgrade ? (
				<Suspense fallback={null}>
					<LazyUpgradeProModal />
				</Suspense>
			) : null}
		</>
	);
}

const PRIMARY_NAV: NavDestination[] = [
	{
		label: "Dashboard",
		shortLabel: "Home",
		to: "/",
		matchPrefixes: ["/", "/empty"],
		iconName: "dashboard",
	},
	{
		label: "Transactions",
		shortLabel: "Ledger",
		to: "/transactions",
		matchPrefixes: ["/transactions"],
		iconName: "swap_vert",
	},
	{
		label: "Invoices",
		shortLabel: "Invoices",
		to: "/invoices",
		matchPrefixes: ["/invoices", "/clients"],
		iconName: "description",
	},
	{
		label: "Reports",
		shortLabel: "Reports",
		to: "/analytics",
		matchPrefixes: ["/analytics"],
		iconName: "bar_chart",
	},
];

function isRouteActive(pathname: string, prefixes: string[]): boolean {
	return prefixes.some((p) => (p === "/" ? pathname === "/" : pathname.startsWith(p)));
}

function TopbarBreadcrumb() {
	const { pathname } = useLocation();
	const [searchParams] = useSearchParams();
	const { quickEntryOpen, upgradeModalOpen } = useFinlyOverlays();

	const targetInvoiceId = searchParams.get("id");
	const overlay: BreadcrumbOverlay = quickEntryOpen
		? "quick-entry"
		: upgradeModalOpen
			? "upgrade-plan"
			: null;

	const crumbs = useMemo(
		() => getBreadcrumbs(pathname, { targetInvoiceId, overlay }),
		[pathname, targetInvoiceId, overlay],
	);

	return (
		<nav aria-label="Breadcrumb" className="min-w-0 text-xs md:text-[13px]">
			<ol className="flex min-w-0 items-center gap-2 truncate">
				{crumbs.map((seg, idx) => {
					const isLast = idx === crumbs.length - 1;
					return (
						<li key={seg.id} className="inline-flex min-w-0 items-center gap-2">
							{idx > 0 && (
								<span aria-hidden="true" className="text-[var(--text-muted)] opacity-60">
									/
								</span>
							)}
							{seg.kind === "invoice" ? (
								<InvoiceBreadcrumbLabel
									targetInvoiceId={seg.invoiceId}
									fallbackLabel={seg.fallbackLabel}
									isCurrent={isLast}
								/>
							) : seg.to && !isLast ? (
								<Link
									to={seg.to}
									prefetch="intent"
									className="font-medium text-muted-foreground transition-colors hover:text-brand-link"
								>
									{seg.label}
								</Link>
							) : (
								<span
									aria-current={isLast ? "page" : undefined}
									className="truncate font-bold text-foreground"
								>
									{seg.label}
								</span>
							)}
						</li>
					);
				})}
			</ol>
		</nav>
	);
}

export default function AppLayout() {
	const { pathname } = useLocation();
	const { toggleTheme } = useThemeActions();
	const { openQuickEntry, setUpgradeModalOpen } = useFinlyActions();
	const [desktopNavAnimated, setDesktopNavAnimated] = useState(false);

	const settingsActive = isRouteActive(pathname, ["/settings", "/sync"]);

	const getNavPrefetchHandler = (to: string) => {
		if (to === "/") return prefetchCashflowChart;
		if (to === "/analytics") return prefetchReportCharts;
		return undefined;
	};

	const staticDesktopNav = (
		<nav
			aria-label="Main navigation"
			onPointerEnter={() => {
				prefetchDesktopNav();
				setDesktopNavAnimated(true);
			}}
			onFocus={() => {
				prefetchDesktopNav();
				setDesktopNavAnimated(true);
			}}
			className="flex flex-col gap-1"
		>
			<span className="px-3.5 pt-2 pb-1 text-[10.5px] font-bold tracking-[0.08em] text-[var(--text-muted)] uppercase">
				WORKSPACE
			</span>
			{PRIMARY_NAV.map((item) => {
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
						{active && <span className="absolute inset-0 rounded-full bg-brand-tint" />}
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
				{settingsActive && <span className="absolute inset-0 rounded-full bg-brand-tint" />}
				<MaterialSymbol name="tune" filled={settingsActive} size={18} className="relative z-10" />
				<span className="relative z-10">Settings</span>
			</Link>
		</nav>
	);

	return (
		<div className="relative min-h-dvh">
			<AmbientBackdrop />

			<div className="mx-auto flex min-h-dvh max-w-[1440px] gap-5 px-5 pt-5 pb-24 md:px-7 md:py-7 lg:gap-6 lg:px-10 lg:py-8">
				{/* Desktop Floating 256px Liquid Glass Sidebar */}
				<aside className="hidden lg:block lg:w-[256px] lg:shrink-0">
					<div className="glass-surface glass-rim sticky top-8 flex h-[calc(100dvh-64px)] max-h-[1008px] flex-col justify-between rounded-[var(--radius-bento)] px-[18px] py-6">
						<div className="flex flex-col gap-4">
							{/* Brand + Plan Tier Badge */}
							<div className="flex items-center justify-between gap-2">
								<Link to="/" prefetch="intent" className="outline-none">
									<FinlyLogoLockup size={40} />
								</Link>
								<PlanTierBadge />
							</div>

							{/* + New Entry CTA */}
							<Button
								className="w-full"
								onPointerEnter={prefetchQuickEntry}
								onFocus={prefetchQuickEntry}
								onClick={() => openQuickEntry()}
							>
								<MaterialSymbol name="add" weight={500} size={18} data-icon="inline-start" />
								New Entry
							</Button>

							{/* Navigation Destinations */}
							{desktopNavAnimated ? (
								<Suspense fallback={staticDesktopNav}>
									<LazyDesktopSidebarMotionNav
										pathname={pathname}
										settingsActive={settingsActive}
										primaryNav={PRIMARY_NAV}
										getNavPrefetchHandler={getNavPrefetchHandler}
									/>
								</Suspense>
							) : (
								staticDesktopNav
							)}
						</div>

						{/* Sidebar Footer: Upgrade Pro + User Switcher */}
						<div className="flex flex-col gap-3">
							<button
								type="button"
								onPointerEnter={prefetchUpgradeModal}
								onFocus={prefetchUpgradeModal}
								onClick={() => setUpgradeModalOpen(true)}
								className="flex w-full flex-col gap-2.5 rounded-[22px] border border-[var(--border-input-hover)] bg-brand-tint p-4 text-left transition-opacity hover:opacity-95"
							>
								<div className="flex w-full items-start justify-between gap-2">
									<div className="flex flex-col gap-1">
										<span className="inline-flex h-5 w-fit items-center rounded-full bg-primary px-2 text-[10px] font-bold tracking-[0.06em] text-primary-foreground">
											PRO
										</span>
										<p className="font-heading text-sm font-bold text-foreground">Upgrade to Pro</p>
									</div>
									<Icon3D name="growth-rocket" size={44} />
								</div>
								<p className="text-xs leading-snug text-muted-foreground">
									Get cashflow forecasts and unlimited bank sync.
								</p>
								<span className="inline-flex h-[34px] w-full items-center justify-center gap-1.5 rounded-full bg-primary px-3 text-[12.5px] font-semibold text-primary-foreground">
									Upgrade Now
									<MaterialSymbol name="north_east" size={14} />
								</span>
							</button>

							<AccountMenuControl variant="sidebar" />
						</div>
					</div>
				</aside>

				{/* Tablet Floating 80px Liquid Glass Mini-Rail (md..lg) */}
				<aside className="hidden md:block lg:hidden md:w-[80px] md:shrink-0">
					<div className="glass-surface glass-rim sticky top-7 flex h-[calc(100dvh-56px)] max-h-[1064px] flex-col items-center justify-between rounded-[var(--radius-bento)] py-5">
						<div className="flex flex-col items-center gap-3.5">
							<Link to="/" prefetch="intent" aria-label="Finly Home">
								<FinlyLogoMark size={36} />
							</Link>

							<Button
								size="icon-lg"
								className="rounded-full"
								aria-label="New Transaction"
								onPointerEnter={prefetchQuickEntry}
								onFocus={prefetchQuickEntry}
								onClick={() => openQuickEntry()}
							>
								<MaterialSymbol name="add" weight={500} size={20} />
							</Button>

							<Separator className="my-1 w-10" />

							<nav aria-label="Tablet navigation" className="flex flex-col items-center gap-2">
								{PRIMARY_NAV.map((item) => {
									const active = isRouteActive(pathname, item.matchPrefixes);
									const onPrefetch = getNavPrefetchHandler(item.to);
									return (
										<Link
											key={item.to}
											to={item.to}
											prefetch="intent"
											onPointerEnter={onPrefetch}
											onFocus={onPrefetch}
											aria-label={item.label}
											title={item.label}
											className={cn(
												"flex size-11 items-center justify-center rounded-full transition-colors",
												active
													? "bg-brand-tint text-brand-link"
													: "text-muted-foreground hover:bg-glass-subtle hover:text-foreground",
											)}
										>
											<MaterialSymbol name={item.iconName} filled={active} size={20} />
										</Link>
									);
								})}

								<Separator className="my-1 w-10" />

								<Link
									to="/settings"
									prefetch="intent"
									aria-label="Settings"
									title="Settings"
									className={cn(
										"flex size-11 items-center justify-center rounded-full transition-colors",
										settingsActive
											? "bg-brand-tint text-brand-link"
											: "text-muted-foreground hover:bg-glass-subtle hover:text-foreground",
									)}
								>
									<MaterialSymbol name="tune" filled={settingsActive} size={20} />
								</Link>
							</nav>
						</div>

						<div className="flex flex-col items-center gap-2.5">
							<AccountMenuControl variant="rail" />
						</div>
					</div>
				</aside>

				{/* Main Editorial Bento Canvas */}
				<div className="flex min-w-0 flex-1 flex-col gap-5">
					{/* Global Fixed Topbar (Breadcrumb + Bell + Theme Toggle across Desktop, Tablet & Mobile) */}
					<header className="glass-elevated glass-rim sticky top-0 z-40 flex h-12 items-center justify-between gap-3 rounded-full py-1.5 pr-2 pl-4 md:h-14 md:pl-[18px] lg:pl-5">
						<TopbarBreadcrumb />

						<div className="flex shrink-0 items-center gap-1.5 md:gap-2">
							<NotificationsControl buttonSize="icon" />
							<Button
								variant="outline"
								size="icon"
								aria-label="Toggle light and dark mode"
								className="size-9 md:size-11"
								onClick={toggleTheme}
							>
								<MaterialSymbol name="contrast" size={18} />
							</Button>
						</div>
					</header>

					<main className="flex-1">
						<Outlet />
					</main>
				</div>
			</div>

			{/* Mobile Floating Liquid Glass Bottom Pill Dock (< md) */}
			<div className="fixed inset-x-0 bottom-5 z-40 flex justify-center px-5 md:hidden">
				<nav
					aria-label="Mobile dock navigation"
					className="glass-elevated glass-rim flex h-16 w-full max-w-[335px] items-center justify-around rounded-full px-3"
				>
					<Link
						to="/"
						prefetch="intent"
						onPointerEnter={prefetchCashflowChart}
						onFocus={prefetchCashflowChart}
						aria-label="Dashboard"
						className={cn(
							"flex size-12 items-center justify-center rounded-full transition-colors",
							isRouteActive(pathname, ["/", "/empty"])
								? "bg-brand-tint text-brand-link"
								: "text-muted-foreground",
						)}
					>
						<MaterialSymbol
							name="dashboard"
							filled={isRouteActive(pathname, ["/", "/empty"])}
							size={20}
						/>
					</Link>
					<Link
						to="/transactions"
						prefetch="intent"
						aria-label="Transactions"
						className={cn(
							"flex size-12 items-center justify-center rounded-full transition-colors",
							isRouteActive(pathname, ["/transactions"])
								? "bg-brand-tint text-brand-link"
								: "text-muted-foreground",
						)}
					>
						<MaterialSymbol
							name="swap_vert"
							filled={isRouteActive(pathname, ["/transactions"])}
							size={20}
						/>
					</Link>

					<Button
						size="icon-lg"
						aria-label="Quick Add Transaction"
						className="size-12 rounded-full shadow-md"
						onPointerEnter={prefetchQuickEntry}
						onFocus={prefetchQuickEntry}
						onClick={() => openQuickEntry()}
					>
						<MaterialSymbol name="add" weight={500} size={22} />
					</Button>

					<Link
						to="/invoices"
						prefetch="intent"
						aria-label="Invoices"
						className={cn(
							"flex size-12 items-center justify-center rounded-full transition-colors",
							isRouteActive(pathname, ["/invoices", "/clients"])
								? "bg-brand-tint text-brand-link"
								: "text-muted-foreground",
						)}
					>
						<MaterialSymbol
							name="description"
							filled={isRouteActive(pathname, ["/invoices", "/clients"])}
							size={20}
						/>
					</Link>
					<Link
						to="/settings"
						prefetch="intent"
						aria-label="Settings"
						className={cn(
							"flex size-12 items-center justify-center rounded-full transition-colors",
							settingsActive ? "bg-brand-tint text-brand-link" : "text-muted-foreground",
						)}
					>
						<MaterialSymbol name="tune" filled={settingsActive} size={20} />
					</Link>
				</nav>
			</div>

			{/* Global Overlays (lazy-loaded on first trigger) */}
			<GlobalOverlayHosts />
		</div>
	);
}
