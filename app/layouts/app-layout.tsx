import { cn } from "cn";
import { MotionConfig, motion } from "motion/react";
import { lazy, Suspense, useEffect, useState } from "react";
import { Link, Outlet, useLocation, useSearchParams } from "react-router";
import { AmbientBackdrop, FinlyLogoLockup, FinlyLogoMark, Icon3D } from "~/components/brand";
import { NotificationsControl } from "~/components/navigation/notifications-menu";
import { WorkspaceSwitcherControl } from "~/components/navigation/workspace-switcher";
import { Badge } from "~/components/ui/badge";
import { Button } from "~/components/ui/button";
import { MaterialSymbol } from "~/components/ui/material-symbol";
import { Separator } from "~/components/ui/separator";
import {
	useFinlyActions,
	useFinlyAppMeta,
	useFinlyInvoices,
	useFinlyOverlays,
	useTheme,
} from "~/lib/finly-context";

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

function InvoiceBreadcrumbLabel({ targetInvoiceId }: { targetInvoiceId: string | null }) {
	const invoices = useFinlyInvoices();
	const activeInvoiceNum =
		invoices.find((i) => i.id === targetInvoiceId)?.number ??
		invoices[0]?.number ??
		"#FNL-2026-084";
	return <span className="truncate font-bold text-foreground">{activeInvoiceNum}</span>;
}

function GlobalOverlayHosts() {
	const { quickEntryOpen, upgradeModalOpen } = useFinlyOverlays();
	const [mountedQuickEntry, setMountedQuickEntry] = useState(quickEntryOpen);
	const [mountedUpgrade, setMountedUpgrade] = useState(upgradeModalOpen);

	useEffect(() => {
		if (quickEntryOpen) setMountedQuickEntry(true);
	}, [quickEntryOpen]);

	useEffect(() => {
		if (upgradeModalOpen) setMountedUpgrade(true);
	}, [upgradeModalOpen]);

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

interface NavDestination {
	label: string;
	shortLabel: string;
	to: string;
	matchPrefixes: string[];
	iconName: string;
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
		label: "Invoices & Clients",
		shortLabel: "Invoices",
		to: "/invoices",
		matchPrefixes: ["/invoices", "/clients"],
		iconName: "description",
	},
	{
		label: "Analytics & Reports",
		shortLabel: "Reports",
		to: "/analytics",
		matchPrefixes: ["/analytics"],
		iconName: "bar_chart",
	},
];

function isRouteActive(pathname: string, prefixes: string[]): boolean {
	return prefixes.some((p) => (p === "/" ? pathname === "/" : pathname.startsWith(p)));
}

interface CrumbSegment {
	label: string;
	to?: string;
	invoiceTargetId?: string | null;
}

function getBreadcrumbs(pathname: string, targetInvoiceId: string | null): CrumbSegment[] {
	if (pathname === "/") {
		return [{ label: "Finly", to: "/" }, { label: "Overview" }];
	}
	if (pathname.startsWith("/transactions")) {
		return [{ label: "Finly", to: "/" }, { label: "Transactions" }];
	}
	if (pathname.startsWith("/invoices/builder")) {
		return [
			{ label: "Finly", to: "/" },
			{ label: "Invoices", to: "/invoices" },
			{ label: "#FNL-2026-084", invoiceTargetId: targetInvoiceId },
		];
	}
	if (pathname.startsWith("/invoices")) {
		return [{ label: "Finly", to: "/" }, { label: "Invoices" }];
	}
	if (pathname.startsWith("/clients")) {
		return [
			{ label: "Finly", to: "/" },
			{ label: "Invoices", to: "/invoices" },
			{ label: "Clients & Categories" },
		];
	}
	if (pathname.startsWith("/analytics")) {
		return [{ label: "Finly", to: "/" }, { label: "Reports & Analytics" }];
	}
	if (pathname.startsWith("/settings")) {
		return [{ label: "Finly", to: "/" }, { label: "Settings" }];
	}
	if (pathname.startsWith("/empty")) {
		return [{ label: "Finly", to: "/" }, { label: "Welcome" }];
	}
	if (pathname.startsWith("/sync")) {
		return [
			{ label: "Finly", to: "/" },
			{ label: "Settings", to: "/settings" },
			{ label: "Sync Status" },
		];
	}
	return [{ label: "Finly", to: "/" }, { label: "Overview" }];
}

export default function AppLayout() {
	const { pathname } = useLocation();
	const [searchParams] = useSearchParams();
	const { toggleTheme } = useTheme();
	const { openQuickEntry, setUpgradeModalOpen } = useFinlyActions();
	const { planTier, emptyMode } = useFinlyAppMeta();

	const targetInvoiceId = pathname.startsWith("/invoices/builder") ? searchParams.get("id") : null;

	const crumbs =
		pathname === "/" && emptyMode
			? [{ label: "Finly", to: "/" }, { label: "Welcome" }]
			: getBreadcrumbs(pathname, targetInvoiceId);

	const settingsActive = isRouteActive(pathname, ["/settings", "/sync"]);

	return (
		<MotionConfig reducedMotion="user">
			<div className="relative min-h-dvh">
				<AmbientBackdrop />

				<div className="mx-auto flex min-h-dvh max-w-[1440px] gap-5 px-5 pt-5 pb-24 md:px-7 md:py-7 lg:gap-6 lg:px-10 lg:py-8">
					{/* Desktop Floating 256px Liquid Glass Sidebar */}
					<aside className="hidden lg:block lg:w-[256px] lg:shrink-0">
						<div className="glass-surface glass-rim sticky top-8 flex h-[calc(100dvh-64px)] max-h-[1008px] flex-col justify-between rounded-[var(--radius-bento)] px-[18px] py-6">
							<div className="flex flex-col gap-4">
								{/* Brand + Plan Tier Badge */}
								<div className="flex items-center justify-between gap-2">
									<Link to="/" className="outline-none">
										<FinlyLogoLockup size={40} />
									</Link>
									<Badge
										variant="neutral"
										className="h-[22px] px-2.5 text-[10.5px] font-bold tracking-[0.06em]"
									>
										{planTier}
									</Badge>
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
								<nav aria-label="Main navigation" className="flex flex-col gap-1">
									<span className="px-3.5 pt-2 pb-1 text-[10.5px] font-bold tracking-[0.08em] text-[var(--text-muted)] uppercase">
										WORKSPACE
									</span>
									{PRIMARY_NAV.map((item) => {
										const active = isRouteActive(pathname, item.matchPrefixes);
										return (
											<Link
												key={item.to}
												to={item.to}
												className={cn(
													"relative flex items-center gap-3 rounded-full px-3.5 py-2.5 text-[13px] font-semibold transition-colors",
													active
														? "text-brand-link"
														: "text-muted-foreground hover:bg-glass-subtle hover:text-foreground",
												)}
											>
												{active && (
													<motion.span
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
										className={cn(
											"relative flex items-center gap-3 rounded-full px-3.5 py-2.5 text-[13px] font-semibold transition-colors",
											settingsActive
												? "text-brand-link"
												: "text-muted-foreground hover:bg-glass-subtle hover:text-foreground",
										)}
									>
										{settingsActive && (
											<motion.span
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
											<p className="font-heading text-sm font-bold text-foreground">
												Upgrade to Pro
											</p>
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

								<WorkspaceSwitcherControl variant="sidebar" />
							</div>
						</div>
					</aside>

					{/* Tablet Floating 80px Liquid Glass Mini-Rail (md..lg) */}
					<aside className="hidden md:block lg:hidden md:w-[80px] md:shrink-0">
						<div className="glass-surface glass-rim sticky top-7 flex h-[calc(100dvh-56px)] max-h-[1064px] flex-col items-center justify-between rounded-[var(--radius-bento)] py-5">
							<div className="flex flex-col items-center gap-3.5">
								<Link to="/" aria-label="Finly Home">
									<FinlyLogoMark size={36} />
								</Link>

								<Button
									size="icon-lg"
									className="rounded-full"
									aria-label="New Transaction"
									onClick={() => openQuickEntry()}
								>
									<MaterialSymbol name="add" weight={500} size={20} />
								</Button>

								<Separator className="my-1 w-10" />

								<nav aria-label="Tablet navigation" className="flex flex-col items-center gap-2">
									{PRIMARY_NAV.map((item) => {
										const active = isRouteActive(pathname, item.matchPrefixes);
										return (
											<Link
												key={item.to}
												to={item.to}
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
								<Link
									to="/settings"
									aria-label="Workspace settings"
									className="flex size-10 items-center justify-center rounded-full bg-brand-tint text-xs font-bold text-primary"
								>
									NP
								</Link>
							</div>
						</div>
					</aside>

					{/* Main Editorial Bento Canvas */}
					<div className="flex min-w-0 flex-1 flex-col gap-5">
						{/* Global Fixed Topbar (Breadcrumb + Bell + Theme Toggle across Desktop, Tablet & Mobile) */}
						<header className="glass-elevated glass-rim sticky top-3 z-30 flex h-12 items-center justify-between gap-3 rounded-full px-2 pl-4 md:top-4 md:h-14 md:pl-[22px]">
							<nav
								aria-label="Breadcrumb"
								className="flex min-w-0 items-center gap-2 truncate text-xs md:text-[13px]"
							>
								{crumbs.map((seg, idx) => {
									const isLast = idx === crumbs.length - 1;
									return (
										<span key={seg.label} className="inline-flex min-w-0 items-center gap-2">
											{idx > 0 && <span className="text-[var(--text-muted)] opacity-60">/</span>}
											{seg.to && !isLast ? (
												<Link
													to={seg.to}
													className="font-medium text-muted-foreground transition-colors hover:text-brand-link"
												>
													{seg.label}
												</Link>
											) : seg.invoiceTargetId !== undefined ? (
												<InvoiceBreadcrumbLabel targetInvoiceId={seg.invoiceTargetId} />
											) : (
												<span className="truncate font-bold text-foreground">{seg.label}</span>
											)}
										</span>
									);
								})}
							</nav>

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
							onClick={() => openQuickEntry()}
						>
							<MaterialSymbol name="add" weight={500} size={22} />
						</Button>

						<Link
							to="/invoices"
							aria-label="Invoices & Clients"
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
		</MotionConfig>
	);
}
