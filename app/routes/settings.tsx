import { cn } from "cn";
import { useEffect, useState } from "react";
import { FinlyLogoLockup, Icon3D, StatusPill } from "~/components/brand";
import { WorkspaceSwitcherControl } from "~/components/navigation/workspace-switcher";
import { Button } from "~/components/ui/button";
import { Field, FieldGroup, FieldLabel } from "~/components/ui/field";
import { Input } from "~/components/ui/input";
import { toast } from "~/components/ui/toast";
import { useFinlyActions, useFinlyAppMeta, useFinlyWorkspace, useTheme } from "~/lib/finly-context";
import { CURRENCY_OPTIONS, type CurrencyCode, type WorkspaceRole } from "~/lib/finly-data";

export function meta() {
	return [{ title: "Finly — Settings" }];
}

const ROLE_PRESETS: {
	role: WorkspaceRole;
	title: string;
	meta: string;
	icon: "glass-wallet" | "remote-laptop" | "msme-storefront";
}[] = [
	{
		role: "Personal",
		title: "Personal",
		meta: "Cashflow & goals",
		icon: "glass-wallet",
	},
	{
		role: "Freelancer",
		title: "Freelancer",
		meta: "Clients & retainers",
		icon: "remote-laptop",
	},
	{
		role: "MSME",
		title: "MSME",
		meta: "Active preset",
		icon: "msme-storefront",
	},
];

interface CategoryTag {
	id: string;
	label: string;
	tone: "positive" | "neutral";
}

const INITIAL_SPENDING_CATEGORIES: CategoryTag[] = [
	{ id: "retainers", label: "+ Client Retainers", tone: "positive" },
	{ id: "ops", label: "Studio & Ops · Cap $8k", tone: "neutral" },
	{ id: "software", label: "Software · 11% VAT", tone: "neutral" },
	{ id: "contractors", label: "Contractors & Legal · 11%", tone: "neutral" },
];

export default function SettingsPage() {
	const { activeWorkspace } = useFinlyWorkspace();
	const { settingsFlags } = useFinlyAppMeta();
	const { updateActiveWorkspace, toggleSettingFlag } = useFinlyActions();
	const { resolvedTheme, setTheme } = useTheme();

	const [wsName, setWsName] = useState(`${activeWorkspace.name} (Business)`);
	const [ownerEmail, setOwnerEmail] = useState(activeWorkspace.ownerEmail);
	const [taxPrefix, setTaxPrefix] = useState(activeWorkspace.taxRateLabel);
	const [currency, setCurrency] = useState<CurrencyCode>(activeWorkspace.currency);
	const [rolePreset, setRolePreset] = useState<WorkspaceRole>(activeWorkspace.role);
	const [categories, setCategories] = useState<CategoryTag[]>(INITIAL_SPENDING_CATEGORIES);
	const [addingCategory, setAddingCategory] = useState(false);
	const [newCategoryName, setNewCategoryName] = useState("");

	useEffect(() => {
		setWsName(`${activeWorkspace.name} (Business)`);
		setOwnerEmail(activeWorkspace.ownerEmail);
		setTaxPrefix(activeWorkspace.taxRateLabel);
		setCurrency(activeWorkspace.currency);
		setRolePreset(activeWorkspace.role);
	}, [activeWorkspace]);

	const handleAddCategory = () => {
		const trimmed = newCategoryName.trim();
		if (!trimmed) {
			setAddingCategory(false);
			return;
		}
		setCategories((prev) => [
			...prev,
			{ id: `cat-${Date.now()}`, label: trimmed, tone: "neutral" },
		]);
		setNewCategoryName("");
		setAddingCategory(false);
		toast.add({
			title: "Category rule added",
			description: `${trimmed} added to 11% tax tagging.`,
			type: "success",
		});
	};

	const handleSave = (e: React.FormEvent) => {
		e.preventDefault();
		const cleanName = wsName.replace(" (Business)", "").trim() || activeWorkspace.name;
		updateActiveWorkspace({
			name: cleanName,
			ownerEmail,
			taxRateLabel: taxPrefix,
			currency,
			role: rolePreset,
			subtitle: `${cleanName} · ${rolePreset}`,
		});
		toast.add({
			title: "Workspace settings saved",
			description: `${cleanName} (${currency}) updated.`,
			type: "success",
		});
	};

	return (
		<form onSubmit={handleSave} className="flex flex-col gap-[var(--gutter-bento)]">
			{/* Header */}
			<header className="flex flex-wrap items-center justify-between gap-4">
				<h1 className="type-h1 text-foreground">Settings</h1>
				<Button type="submit">
					<span className="hidden md:inline">Save Changes</span>
					<span className="md:hidden">Save Settings</span>
				</Button>
			</header>

			{/* Mobile Workspace Switcher */}
			<div className="md:hidden">
				<WorkspaceSwitcherControl />
			</div>

			<div className="grid grid-cols-1 items-start gap-[var(--gutter-bento)] xl:grid-cols-2">
				{/* Column / Workspaces */}
				<div className="flex flex-col gap-[var(--gutter-bento)]">
					{/* Card 1 Left Top: Workspace Profile & Currency */}
					<section className="glass-surface glass-rim flex flex-col gap-5 rounded-[var(--radius-bento)] p-[var(--padding-bento)]">
						<h2 className="type-h3 text-foreground">Workspace Profile &amp; Currency</h2>

						<FieldGroup className="gap-4">
							<Field>
								<FieldLabel htmlFor="st-name">
									<span className="hidden md:inline">Workspace / Studio Name</span>
									<span className="md:hidden">Workspace Name</span>
								</FieldLabel>
								<Input id="st-name" value={wsName} onChange={(e) => setWsName(e.target.value)} />
							</Field>
							<Field className="hidden md:flex">
								<FieldLabel htmlFor="st-email">Owner Email</FieldLabel>
								<Input
									id="st-email"
									type="email"
									value={ownerEmail}
									onChange={(e) => setOwnerEmail(e.target.value)}
								/>
							</Field>
							<Field>
								<FieldLabel htmlFor="st-tax">
									<span className="hidden md:inline">Default Tax Rate &amp; Invoice Prefix</span>
									<span className="md:hidden">Tax &amp; Invoice Prefix</span>
								</FieldLabel>
								<Input
									id="st-tax"
									value={taxPrefix}
									onChange={(e) => setTaxPrefix(e.target.value)}
								/>
							</Field>
						</FieldGroup>

						{/* Primary Currency Pills */}
						<div className="flex flex-wrap gap-2">
							{CURRENCY_OPTIONS.map((c) => {
								const active = currency === c.code;
								return (
									<button
										key={c.code}
										type="button"
										onClick={() => {
											setCurrency(c.code);
											updateActiveWorkspace({ currency: c.code });
										}}
										className={cn(
											"h-9 rounded-full border px-4 text-xs font-semibold transition-all",
											active
												? "border-primary bg-brand-tint text-brand-link"
												: "glass-subtle border-[var(--border-subtle)] text-muted-foreground hover:text-foreground",
										)}
									>
										{c.label}
									</button>
								);
							})}
						</div>
					</section>

					{/* Card 2 Left Bottom: Role & Cashflow Automation */}
					<section className="glass-surface glass-rim flex flex-col gap-5 rounded-[var(--radius-bento)] p-[var(--padding-bento)]">
						<h2 className="hidden md:block type-h3 text-foreground">
							Role &amp; Cashflow Automation
						</h2>

						{/* Workspace Role Preset 3 Cards */}
						<div className="hidden md:flex flex-col gap-2">
							<span className="text-xs font-medium text-muted-foreground">
								Workspace Role Preset
							</span>
							<div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
								{ROLE_PRESETS.map((preset) => {
									const active = rolePreset === preset.role;
									return (
										<button
											key={preset.role}
											type="button"
											onClick={() => setRolePreset(preset.role)}
											className={cn(
												"flex flex-col items-start gap-2 rounded-[20px] border p-3.5 text-left transition-all",
												active
													? "border-primary bg-brand-tint"
													: "glass-subtle border-[var(--border-subtle)] hover:bg-glass-elevated",
											)}
										>
											<Icon3D name={preset.icon} size={40} />
											<div>
												<p className="text-xs font-semibold text-foreground">{preset.title}</p>
												<p className="text-[11px] text-muted-foreground">{preset.meta}</p>
											</div>
										</button>
									);
								})}
							</div>
						</div>

						{/* Auto-Reserve 11% VAT Vault */}
						<div className="glass-subtle hidden md:flex items-center justify-between gap-3 rounded-[var(--radius-well)] border border-[var(--border-subtle)] px-4 py-3.5">
							<div className="flex items-center gap-3">
								<Icon3D name="tax-tag" size={44} />
								<div>
									<p className="text-sm font-semibold text-foreground">
										Auto-Reserve 11% VAT Vault
									</p>
									<p className="text-xs text-muted-foreground">
										Fiscal Jan–Dec · Auto-tag deductible spend
									</p>
								</div>
							</div>
							<button
								type="button"
								onClick={() => toggleSettingFlag("autoReserveVat")}
								className={cn(
									"h-9 shrink-0 rounded-full border px-3.5 text-xs font-semibold transition-colors",
									settingsFlags.autoReserveVat
										? "border-primary bg-brand-tint text-brand-link"
										: "glass-subtle border-[var(--border-subtle)] text-muted-foreground",
								)}
							>
								{settingsFlags.autoReserveVat ? "Enabled" : "Disabled"}
							</button>
						</div>

						{/* Auto Currency Conversion */}
						<div className="glass-subtle hidden md:flex items-center justify-between gap-3 rounded-[var(--radius-well)] border border-[var(--border-subtle)] px-4 py-3.5">
							<div className="flex items-center gap-3">
								<Icon3D name="coin-stack" size={44} />
								<div>
									<p className="text-sm font-semibold text-foreground">Auto Currency Conversion</p>
									<p className="text-xs text-muted-foreground">
										1 USD = 15,840 IDR · 0% Finly FX fee · Rate locked
									</p>
								</div>
							</div>
							<StatusPill tone="positive" dot className="shrink-0">
								Live FX
							</StatusPill>
						</div>

						{/* Spending Categories · 11% Tax Rules */}
						<div className="flex flex-col gap-3 md:border-t md:border-[var(--border-subtle)] md:pt-4">
							<div className="flex items-center justify-between gap-2">
								<h3 className="text-xs font-semibold text-foreground">
									<span className="hidden md:inline">Spending Categories · 11% Tax Rules</span>
									<span className="md:hidden">Spending Categories</span>
								</h3>
								<button
									type="button"
									onClick={() => setAddingCategory((prev) => !prev)}
									className="glass-subtle h-8 rounded-full border border-[var(--border-subtle)] px-3 text-xs font-semibold text-brand-link transition-colors hover:bg-brand-tint"
								>
									<span className="hidden md:inline">+ Add Category</span>
									<span className="md:hidden">+ Add</span>
								</button>
							</div>

							<div className="flex flex-wrap gap-2">
								{categories.map((cat) => (
									<span
										key={cat.id}
										className={cn(
											"inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-medium",
											cat.tone === "positive"
												? "border-primary/35 bg-positive-glass text-brand-link"
												: "glass-subtle border-[var(--border-subtle)] text-foreground",
										)}
									>
										<span
											className={cn(
												"size-1.5 rounded-full",
												cat.tone === "positive" ? "bg-primary" : "bg-muted-foreground",
											)}
										/>
										{cat.label}
									</span>
								))}
							</div>

							{addingCategory && (
								<div className="flex items-center gap-2 pt-1">
									<Input
										value={newCategoryName}
										onChange={(e) => setNewCategoryName(e.target.value)}
										onKeyDown={(e) => {
											if (e.key === "Enter") {
												e.preventDefault();
												handleAddCategory();
											}
										}}
										placeholder="Category rule (e.g. Cloud · 11% VAT)"
										className="h-9 text-xs"
									/>
									<Button type="button" size="sm" onClick={handleAddCategory}>
										Save
									</Button>
								</div>
							)}
						</div>
					</section>
				</div>

				{/* Column / Settings */}
				<div className="flex flex-col gap-[var(--gutter-bento)]">
					{/* Card 3 Right Top: Branding & Appearance */}
					<section className="glass-surface glass-rim flex flex-col gap-5 rounded-[var(--radius-bento)] p-[var(--padding-bento)]">
						<h2 className="type-h3 text-foreground">Branding &amp; Appearance</h2>

						{/* Active Brand Mark */}
						<div className="glass-subtle flex items-center justify-between gap-3 rounded-[var(--radius-well)] border border-[var(--border-subtle)] px-4 py-3.5">
							<FinlyLogoLockup size={40} />
							<Button
								type="button"
								variant="outline"
								size="sm"
								onClick={() =>
									toast.add({
										title: "Studio logo updated",
										description: "Finly 40×40px SVG mark applied to PDF invoices.",
										type: "info",
									})
								}
							>
								Replace Logo
							</Button>
						</div>

						{/* Appearance */}
						<div className="flex flex-col gap-3">
							<div className="flex items-center justify-between">
								<span className="text-xs font-medium text-muted-foreground">Appearance</span>
								<StatusPill tone="positive" dot>
									Auto-Sync OS
								</StatusPill>
							</div>

							<div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
								<button
									type="button"
									onClick={() => setTheme("light")}
									className={cn(
										"flex items-center gap-3 rounded-[20px] border p-4 text-left transition-all",
										resolvedTheme === "light"
											? "border-primary bg-brand-tint"
											: "glass-subtle border-[var(--border-subtle)] hover:bg-glass-elevated",
									)}
								>
									<Icon3D name="settings-gear" size={40} />
									<div>
										<p className="text-sm font-semibold text-foreground">Light</p>
										<p className="text-xs text-muted-foreground">Bright &amp; clean</p>
									</div>
								</button>

								<button
									type="button"
									onClick={() => setTheme("dark")}
									className={cn(
										"flex items-center gap-3 rounded-[20px] border p-4 text-left transition-all",
										resolvedTheme === "dark"
											? "border-primary bg-brand-tint"
											: "glass-subtle border-[var(--border-subtle)] hover:bg-glass-elevated",
									)}
								>
									<Icon3D name="safe-vault" size={40} />
									<div>
										<p className="text-sm font-semibold text-foreground">Dark</p>
										<p className="text-xs text-muted-foreground">Low-light mode</p>
									</div>
								</button>
							</div>
						</div>
					</section>

					{/* Card 4 Right Bottom: Security & Access */}
					<section className="glass-surface glass-rim flex flex-col gap-4 rounded-[var(--radius-bento)] p-[var(--padding-bento)]">
						<h2 className="type-h3 text-foreground">Security &amp; Access</h2>

						{/* 1. Two-Factor Login */}
						<div className="glass-subtle flex items-center justify-between gap-3 rounded-[24px] border border-[var(--border-subtle)] px-4 py-3.5">
							<div className="flex items-center gap-3">
								<Icon3D name="approved-stamp" size={44} />
								<div>
									<p className="text-sm font-semibold text-foreground">Two-Factor Login</p>
									<p className="text-xs text-muted-foreground">
										Email code required for exports and payouts.
									</p>
								</div>
							</div>
							<StatusPill tone="positive" dot className="shrink-0">
								Active
							</StatusPill>
						</div>

						{/* 2. Passkey & Touch ID */}
						<div className="glass-subtle flex items-center justify-between gap-3 rounded-[24px] border border-[var(--border-subtle)] px-4 py-3.5">
							<div className="flex items-center gap-3">
								<Icon3D name="security-shield" size={44} />
								<div>
									<p className="text-sm font-semibold text-foreground">Passkey &amp; Touch ID</p>
									<p className="text-xs text-muted-foreground">
										MacBook Touch ID · Verified 14m ago
									</p>
								</div>
							</div>
							<Button
								type="button"
								variant="outline"
								size="sm"
								onClick={() =>
									toast.add({
										title: "Touch ID passkey active",
										description: "Biometric session active on this device.",
										type: "success",
									})
								}
							>
								Manage
							</Button>
						</div>

						{/* 3. Auto-Post Paid Invoices to Ledger */}
						<div className="glass-subtle flex items-center justify-between gap-3 rounded-[24px] border border-[var(--border-subtle)] px-4 py-3.5">
							<div className="flex items-center gap-3">
								<Icon3D name="paid-invoice" size={44} />
								<div>
									<p className="text-sm font-semibold text-foreground">
										Auto-Post Paid Invoices to Ledger
									</p>
									<p className="text-xs text-muted-foreground">
										Instant income entry + PDF archive
									</p>
								</div>
							</div>
							<button
								type="button"
								onClick={() => toggleSettingFlag("autoPostPaidInvoices")}
								className={cn(
									"h-9 shrink-0 rounded-full border px-3.5 text-xs font-semibold transition-colors",
									settingsFlags.autoPostPaidInvoices
										? "border-primary bg-brand-tint text-brand-link"
										: "glass-subtle border-[var(--border-subtle)] text-muted-foreground",
								)}
							>
								{settingsFlags.autoPostPaidInvoices ? "Enabled" : "Disabled"}
							</button>
						</div>

						{/* 4. Read-Only Bookkeeper Portal */}
						<div className="glass-subtle flex items-center justify-between gap-3 rounded-[24px] border border-[var(--border-subtle)] px-4 py-3.5">
							<div className="flex items-center gap-3">
								<Icon3D name="export-pdf-badge" size={44} />
								<div>
									<p className="text-sm font-semibold text-foreground">
										Read-Only Bookkeeper Portal
									</p>
									<p className="text-xs text-muted-foreground">
										1 collaborator invited · Audit log active
									</p>
								</div>
							</div>
							<Button
								type="button"
								variant="outline"
								size="sm"
								onClick={() =>
									toast.add({
										title: "Read-only bookkeeper invite sent",
										description: "Read-only portal access link ready to share.",
										type: "success",
									})
								}
							>
								Invite →
							</Button>
						</div>
					</section>
				</div>
			</div>
		</form>
	);
}
