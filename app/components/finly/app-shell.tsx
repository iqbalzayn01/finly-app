import { cn } from "cn";
import {
	ArrowLeftRightIcon,
	ArrowUpRightIcon,
	BarChart3Icon,
	FileTextIcon,
	LayoutGridIcon,
	MoonIcon,
	PlusIcon,
	SlidersHorizontalIcon,
	SunIcon,
} from "lucide-react";
import { MotionConfig, motion } from "motion/react";
import { Link, Outlet, useLocation } from "react-router";
import { AmbientBackdrop, FinlyLogoLockup, FinlyLogoMark, Icon3D } from "~/components/finly/brand";
import {
	NotificationsControl,
	QuickDemoStateMenu,
	QuickEntryDrawer,
	UpgradeProModal,
	WorkspaceSwitcherControl,
} from "~/components/finly/overlays";
import { Badge } from "~/components/ui/badge";
import { Button } from "~/components/ui/button";
import { Separator } from "~/components/ui/separator";
import { useFinly, useTheme } from "~/lib/finly-context";

interface NavDestination {
	label: string;
	shortLabel: string;
	to: string;
	matchPrefixes: string[];
	icon: typeof LayoutGridIcon;
}

const PRIMARY_NAV: NavDestination[] = [
	{
		label: "Dashboard",
		shortLabel: "Home",
		to: "/",
		matchPrefixes: ["/", "/empty"],
		icon: LayoutGridIcon,
	},
	{
		label: "Transactions",
		shortLabel: "Ledger",
		to: "/transactions",
		matchPrefixes: ["/transactions"],
		icon: ArrowLeftRightIcon,
	},
	{
		label: "Invoices & Clients",
		shortLabel: "Invoices",
		to: "/invoices",
		matchPrefixes: ["/invoices", "/clients"],
		icon: FileTextIcon,
	},
	{
		label: "Analytics & Reports",
		shortLabel: "Reports",
		to: "/analytics",
		matchPrefixes: ["/analytics"],
		icon: BarChart3Icon,
	},
];

function isRouteActive(pathname: string, prefixes: string[]): boolean {
	return prefixes.some((p) => (p === "/" ? pathname === "/" : pathname.startsWith(p)));
}

export default function AppShell() {
	const { pathname } = useLocation();
	const { resolvedTheme, toggleTheme } = useTheme();
	const { openQuickEntry, setUpgradeModalOpen } = useFinly();

	const settingsActive = isRouteActive(pathname, ["/settings", "/sync"]);

	return (
		<MotionConfig reducedMotion="user">
			<div className="relative min-h-dvh">
				<AmbientBackdrop />

				<div className="mx-auto flex min-h-dvh max-w-[1440px] gap-6 px-[var(--margin-canvas)] pt-5 pb-28 md:py-7 lg:py-8">
					{/* Desktop Floating 256px Liquid Glass Sidebar */}
					<aside className="hidden lg:block lg:w-[256px] lg:shrink-0">
						<div className="glass-surface glass-rim sticky top-8 flex h-[calc(100dvh-64px)] max-h-[1008px] flex-col justify-between rounded-[var(--radius-bento)] p-5">
							<div className="flex flex-col gap-5">
								{/* Brand + Starter Badge */}
								<div className="flex items-center justify-between gap-2">
									<Link to="/" className="outline-none">
										<FinlyLogoLockup size={40} />
									</Link>
									<Badge variant="neutral" className="px-2.5 text-[11px] tracking-wider">
										STARTER
									</Badge>
								</div>

								{/* + New Entry CTA */}
								<Button className="w-full" onClick={() => openQuickEntry()}>
									<PlusIcon strokeWidth={2} data-icon="inline-start" />
									New Entry
								</Button>

								{/* Navigation Destinations */}
								<nav aria-label="Main navigation" className="flex flex-col gap-1.5">
									<span className="px-3 pb-1 text-[11px] font-semibold tracking-wider text-[var(--text-muted)] uppercase">
										WORKSPACE
									</span>
									{PRIMARY_NAV.map((item) => {
										const Icon = item.icon;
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
														transition={{ type: "spring", stiffness: 450, damping: 34 }}
													/>
												)}
												<Icon className="relative z-10 size-4 shrink-0" strokeWidth={1.75} />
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
												transition={{ type: "spring", stiffness: 450, damping: 34 }}
											/>
										)}
										<SlidersHorizontalIcon
											className="relative z-10 size-4 shrink-0"
											strokeWidth={1.75}
										/>
										<span className="relative z-10">Settings</span>
									</Link>
								</nav>
							</div>

							{/* Sidebar Footer: Upgrade Pro + User Switcher */}
							<div className="flex flex-col gap-3">
								<div className="glass-subtle rounded-[20px] border border-[var(--border-subtle)] p-4">
									<div className="flex items-start justify-between gap-2">
										<div>
											<Badge variant="positive" className="h-5 px-2 text-[11px]">
												PRO
											</Badge>
											<p className="mt-1.5 font-heading text-sm font-semibold text-foreground">
												Upgrade to Pro
											</p>
										</div>
										<Icon3D name="growth-rocket" size={40} />
									</div>
									<p className="mt-1 text-xs text-muted-foreground">
										Get cashflow forecasts and unlimited bank sync.
									</p>
									<Button
										variant="outline"
										size="sm"
										className="mt-3 w-full justify-between"
										onClick={() => setUpgradeModalOpen(true)}
									>
										<span>Upgrade Now</span>
										<ArrowUpRightIcon data-icon="inline-end" />
									</Button>
								</div>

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
									<PlusIcon strokeWidth={2} />
								</Button>

								<Separator className="my-1 w-10" />

								<nav aria-label="Tablet navigation" className="flex flex-col items-center gap-2">
									{PRIMARY_NAV.map((item) => {
										const Icon = item.icon;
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
												<Icon className="size-5" strokeWidth={1.75} />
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
										<SlidersHorizontalIcon className="size-5" strokeWidth={1.75} />
									</Link>
								</nav>
							</div>

							<div className="flex flex-col items-center gap-2.5">
								<Button
									variant="outline"
									size="icon"
									aria-label="Toggle Light/Dark theme"
									onClick={toggleTheme}
								>
									{resolvedTheme === "dark" ? <SunIcon /> : <MoonIcon />}
								</Button>
								<Link
									to="/settings"
									aria-label="Workspace settings"
									className="flex size-10 items-center justify-center rounded-full bg-brand-tint text-xs font-semibold text-brand-link"
								>
									NP
								</Link>
							</div>
						</div>
					</aside>

					{/* Main Editorial Bento Canvas */}
					<div className="flex min-w-0 flex-1 flex-col gap-6">
						{/* Mobile Top Bar (< md) */}
						<div className="flex items-center justify-between gap-3 md:hidden">
							<Link to="/" className="flex items-center gap-2.5">
								<FinlyLogoMark size={32} />
								<span className="font-heading text-lg font-semibold text-foreground">
									Hi, Nadia
								</span>
							</Link>
							<div className="flex items-center gap-2">
								<QuickDemoStateMenu />
								<Button
									variant="outline"
									size="icon"
									aria-label="Toggle Light/Dark theme"
									onClick={toggleTheme}
								>
									{resolvedTheme === "dark" ? <SunIcon /> : <MoonIcon />}
								</Button>
								<NotificationsControl buttonSize="icon" />
							</div>
						</div>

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
							<LayoutGridIcon className="size-5" strokeWidth={1.75} />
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
							<ArrowLeftRightIcon className="size-5" strokeWidth={1.75} />
						</Link>

						<Button
							size="icon-lg"
							aria-label="Quick Add Transaction"
							className="size-12 rounded-full shadow-md"
							onClick={() => openQuickEntry()}
						>
							<PlusIcon strokeWidth={2} />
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
							<FileTextIcon className="size-5" strokeWidth={1.75} />
						</Link>
						<Link
							to="/settings"
							aria-label="Settings"
							className={cn(
								"flex size-12 items-center justify-center rounded-full transition-colors",
								settingsActive ? "bg-brand-tint text-brand-link" : "text-muted-foreground",
							)}
						>
							<SlidersHorizontalIcon className="size-5" strokeWidth={1.75} />
						</Link>
					</nav>
				</div>

				{/* Global Overlays */}
				<QuickEntryDrawer />
				<UpgradeProModal />
			</div>
		</MotionConfig>
	);
}
