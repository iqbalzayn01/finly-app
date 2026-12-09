import { cn } from "cn";
import { useState } from "react";
import { FinlyLogoLockup, Icon3D } from "~/components/brand";
import { Button } from "~/components/ui/button";
import { Field, FieldGroup, FieldLabel } from "~/components/ui/field";
import { Input } from "~/components/ui/input";
import { toast } from "~/components/ui/toast";
import { useFinlyActions, useFinlyAppMeta, useFinlyWorkspace, useTheme } from "~/lib/finly-context";
import { CURRENCY_OPTIONS, type CurrencyCode, type WorkspaceRole } from "~/lib/finly-data";

export function meta() {
	return [{ title: "Finly — Settings & Workspaces" }];
}

const ROLE_PRESETS: {
	role: WorkspaceRole;
	title: string;
	meta: string;
	icon: "glass-wallet" | "remote-laptop" | "umkm-storefront";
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
		role: "Studio / UMKM",
		title: "Studio / UMKM",
		meta: "Active preset",
		icon: "umkm-storefront",
	},
];

export default function SettingsPage() {
	const { activeWorkspace } = useFinlyWorkspace();
	const { settingsFlags } = useFinlyAppMeta();
	const { updateActiveWorkspace, toggleSettingFlag } = useFinlyActions();
	const { theme, resolvedTheme, setTheme } = useTheme();

	const [wsName, setWsName] = useState(`${activeWorkspace.name} (Business)`);
	const [ownerEmail, setOwnerEmail] = useState(activeWorkspace.ownerEmail);
	const [taxPrefix, setTaxPrefix] = useState(activeWorkspace.taxRateLabel);
	const [currency, setCurrency] = useState<CurrencyCode>(activeWorkspace.currency);
	const [rolePreset, setRolePreset] = useState<WorkspaceRole>(activeWorkspace.role);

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
				<h1 className="type-h1 text-foreground">Settings &amp; Workspaces</h1>
				<Button type="submit">Save Changes</Button>
			</header>

			<div className="grid grid-cols-1 gap-[var(--gutter-bento)] xl:grid-cols-2">
				{/* Left Bento: Workspace & Tax Presets */}
				<section className="glass-surface glass-rim flex flex-col gap-5 rounded-[var(--radius-bento)] p-[var(--padding-bento)]">
					<h2 className="type-h3 text-foreground">Workspace &amp; Tax Presets</h2>

					<FieldGroup className="gap-4">
						<Field>
							<FieldLabel htmlFor="st-name">Workspace / Studio Name</FieldLabel>
							<Input id="st-name" value={wsName} onChange={(e) => setWsName(e.target.value)} />
						</Field>
						<Field>
							<FieldLabel htmlFor="st-email">Owner Email</FieldLabel>
							<Input
								id="st-email"
								type="email"
								value={ownerEmail}
								onChange={(e) => setOwnerEmail(e.target.value)}
							/>
						</Field>
						<Field>
							<FieldLabel htmlFor="st-tax">Default Tax Rate &amp; Invoice Prefix</FieldLabel>
							<Input id="st-tax" value={taxPrefix} onChange={(e) => setTaxPrefix(e.target.value)} />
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

					{/* Workspace Role Preset 3 Cards */}
					<div className="flex flex-col gap-2">
						<span className="text-xs font-medium text-muted-foreground">Workspace Role Preset</span>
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
					<div className="glass-subtle flex items-center justify-between gap-3 rounded-[var(--radius-well)] border border-[var(--border-subtle)] px-4 py-3.5">
						<div className="flex items-center gap-3">
							<Icon3D name="tax-tag" size={44} />
							<div>
								<p className="text-sm font-semibold text-foreground">Auto-Reserve 11% VAT Vault</p>
								<p className="text-xs text-muted-foreground">
									Fiscal Jan–Dec · Auto-tag deductible spend
								</p>
							</div>
						</div>
						<button
							type="button"
							onClick={() => toggleSettingFlag("autoReserveVat")}
							className={cn(
								"h-9 rounded-full border px-3.5 text-xs font-semibold transition-colors",
								settingsFlags.autoReserveVat
									? "border-primary bg-brand-tint text-brand-link"
									: "glass-subtle border-[var(--border-subtle)] text-muted-foreground",
							)}
						>
							{settingsFlags.autoReserveVat ? "Enabled" : "Paused"}
						</button>
					</div>

					{/* Multi-Currency FX Auto-Rate */}
					<div className="glass-subtle flex items-center justify-between gap-3 rounded-[var(--radius-well)] border border-[var(--border-subtle)] px-4 py-3.5">
						<div className="flex items-center gap-3">
							<Icon3D name="coin-stack" size={44} />
							<div>
								<p className="text-sm font-semibold text-foreground">Auto Currency Conversion</p>
								<p className="text-xs text-muted-foreground">
									1 USD = 15,840 IDR · Locked on invoice issue
								</p>
							</div>
						</div>
						<span className="inline-flex h-9 items-center rounded-full border border-primary bg-brand-tint px-3.5 text-xs font-semibold text-brand-link">
							Live FX
						</span>
					</div>
				</section>

				{/* Right Bento: Invoice Branding, Theme & Security */}
				<section className="glass-surface glass-rim flex flex-col gap-5 rounded-[var(--radius-bento)] p-[var(--padding-bento)]">
					<h2 className="type-h3 text-foreground">Invoice Branding &amp; Theme</h2>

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

					{/* Two-Factor Auth */}
					<div className="glass-subtle rounded-[var(--radius-well)] border border-[var(--border-subtle)] px-4 py-3.5">
						<p className="text-sm font-semibold text-foreground">Two-Factor Login (Active)</p>
						<p className="mt-0.5 text-xs text-muted-foreground">
							Email code required for exports and payouts.
						</p>
					</div>

					{/* Appearance */}
					<div className="flex flex-col gap-3">
						<div className="flex items-center justify-between">
							<span className="text-xs font-medium text-muted-foreground">Appearance</span>
							<button
								type="button"
								onClick={() => setTheme("system")}
								className={cn(
									"h-[30px] rounded-full border px-3 text-xs font-semibold transition-colors",
									theme === "system"
										? "border-primary bg-brand-tint text-brand-link"
										: "glass-subtle border-[var(--border-subtle)] text-muted-foreground hover:text-foreground",
								)}
							>
								Auto-Sync OS
							</button>
						</div>

						<div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
							<button
								type="button"
								onClick={() => setTheme("light")}
								className={cn(
									"flex items-center gap-3 rounded-[20px] border p-4 text-left transition-all",
									resolvedTheme === "light" && theme !== "system"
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
									resolvedTheme === "dark" && theme !== "system"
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

					{/* Passkey & Touch ID */}
					<div className="glass-subtle flex items-center justify-between gap-3 rounded-[var(--radius-well)] border border-[var(--border-subtle)] px-4 py-3.5">
						<div className="flex items-center gap-3">
							<Icon3D name="security-shield" size={44} />
							<div>
								<p className="text-sm font-semibold text-foreground">Passkey &amp; Touch ID</p>
								<p className="text-xs text-muted-foreground">MacBook Touch ID · Verified 14m ago</p>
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

					{/* Auto-Post Paid Invoices */}
					<div className="glass-subtle flex items-center justify-between gap-3 rounded-[var(--radius-well)] border border-[var(--border-subtle)] px-4 py-3.5">
						<div className="flex items-center gap-3">
							<Icon3D name="paid-invoice" size={44} />
							<div>
								<p className="text-sm font-semibold text-foreground">
									Auto-Post Paid Invoices to Ledger
								</p>
								<p className="text-xs text-muted-foreground">Instant income entry + PDF archive</p>
							</div>
						</div>
						<button
							type="button"
							onClick={() => toggleSettingFlag("autoPostPaidInvoices")}
							className={cn(
								"h-9 rounded-full border px-3.5 text-xs font-semibold transition-colors",
								settingsFlags.autoPostPaidInvoices
									? "border-primary bg-brand-tint text-brand-link"
									: "glass-subtle border-[var(--border-subtle)] text-muted-foreground",
							)}
						>
							{settingsFlags.autoPostPaidInvoices ? "Enabled" : "Paused"}
						</button>
					</div>

					{/* Bookkeeper Portal */}
					<div className="glass-subtle flex items-center justify-between gap-3 rounded-[var(--radius-well)] border border-[var(--border-subtle)] px-4 py-3.5">
						<div className="flex items-center gap-3">
							<Icon3D name="export-pdf-badge" size={44} />
							<div>
								<p className="text-sm font-semibold text-foreground">Read-Only Bookkeeper Portal</p>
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
		</form>
	);
}
