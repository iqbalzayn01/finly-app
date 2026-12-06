import { cn } from "cn";
import { CheckIcon } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router";
import { FinlyLogoLockup, Icon3D, StatusPill } from "~/components/finly/brand";
import { Badge } from "~/components/ui/badge";
import { Button } from "~/components/ui/button";
import { Field, FieldGroup, FieldLabel } from "~/components/ui/field";
import { Input } from "~/components/ui/input";
import { Switch } from "~/components/ui/switch";
import { toast } from "~/components/ui/toast";
import { useFinly, useTheme } from "~/lib/finly-context";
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
	const { activeWorkspace, updateActiveWorkspace, settingsFlags, toggleSettingFlag, setEmptyMode } =
		useFinly();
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
				<div>
					<h1 className="type-h1 text-foreground">Settings &amp; Workspaces</h1>
					<p className="type-body-sm text-muted-foreground">
						Configure tax presets, default currency, appearance, and team access
					</p>
				</div>
				<div className="flex items-center gap-2.5">
					<Button variant="outline" render={<Link to="/sync" />} nativeButton={false}>
						Sync Status
					</Button>
					<Button type="submit">Save Changes</Button>
				</div>
			</header>

			<div className="grid grid-cols-1 gap-[var(--gutter-bento)] xl:grid-cols-12">
				{/* Left Bento: Workspace & Tax Presets */}
				<section className="glass-surface glass-rim flex flex-col gap-5 rounded-[var(--radius-bento)] p-[var(--padding-bento)] xl:col-span-6">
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
					<div className="flex flex-col gap-2">
						<span className="text-xs font-medium text-muted-foreground">Primary Currency</span>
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
											"flex flex-col items-start gap-2 rounded-[20px] border p-4 text-left transition-all",
											active
												? "border-primary bg-brand-tint"
												: "glass-subtle border-[var(--border-subtle)] hover:bg-glass-elevated",
										)}
									>
										<div className="flex w-full items-center justify-between">
											<Icon3D name={preset.icon} size={36} />
											{active && <CheckIcon className="size-4 text-brand-link" />}
										</div>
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
					<div className="glass-subtle flex items-center justify-between gap-3 rounded-[var(--radius-well)] border border-[var(--border-subtle)] p-4">
						<div className="flex items-center gap-3">
							<Icon3D name="tax-tag" size={40} />
							<div>
								<p className="text-sm font-semibold text-foreground">Auto-Reserve 11% VAT Vault</p>
								<p className="text-xs text-muted-foreground">
									Fiscal Jan–Dec · Auto-tag deductible spend
								</p>
							</div>
						</div>
						<div className="flex items-center gap-2.5">
							<StatusPill tone={settingsFlags.autoReserveVat ? "positive" : "neutral"}>
								{settingsFlags.autoReserveVat ? "Enabled" : "Paused"}
							</StatusPill>
							<Switch
								checked={settingsFlags.autoReserveVat}
								onCheckedChange={() => toggleSettingFlag("autoReserveVat")}
								aria-label="Toggle Auto-Reserve 11% VAT Vault"
							/>
						</div>
					</div>

					{/* Multi-Currency FX Auto-Rate */}
					<div className="glass-subtle flex items-center justify-between gap-3 rounded-[var(--radius-well)] border border-[var(--border-subtle)] p-4">
						<div className="flex items-center gap-3">
							<Icon3D name="coin-stack" size={40} />
							<div>
								<p className="text-sm font-semibold text-foreground">Auto Currency Conversion</p>
								<p className="text-xs text-muted-foreground">
									1 USD = 15,840 IDR · Locked on invoice issue
								</p>
							</div>
						</div>
						<div className="flex items-center gap-2.5">
							<StatusPill tone="positive">Live FX</StatusPill>
							<Switch
								checked={settingsFlags.autoCurrencyConversion}
								onCheckedChange={() => toggleSettingFlag("autoCurrencyConversion")}
								aria-label="Toggle Auto Currency Conversion"
							/>
						</div>
					</div>
				</section>

				{/* Right Bento: Invoice Branding, Theme & Security */}
				<section className="glass-surface glass-rim flex flex-col gap-5 rounded-[var(--radius-bento)] p-[var(--padding-bento)] xl:col-span-6">
					<h2 className="type-h3 text-foreground">Invoice Branding &amp; Theme</h2>

					{/* Active Brand Mark */}
					<div className="glass-subtle flex items-center justify-between gap-3 rounded-[var(--radius-well)] border border-[var(--border-subtle)] p-4">
						<FinlyLogoLockup size={40} />
						<Button
							type="button"
							variant="outline"
							size="sm"
							onClick={() =>
								toast.add({
									title: "Brand mark verified",
									description: "Finly 40×40px SVG mark applied to PDF invoices.",
									type: "info",
								})
							}
						>
							Replace Logo
						</Button>
					</div>

					{/* Two-Factor Auth */}
					<div className="glass-subtle flex items-center justify-between gap-3 rounded-[var(--radius-well)] border border-[var(--border-subtle)] p-4">
						<div>
							<p className="text-sm font-semibold text-foreground">Two-Factor Login (Active)</p>
							<p className="text-xs text-muted-foreground">
								Email code required for exports and payouts.
							</p>
						</div>
						<Switch
							checked={settingsFlags.twoFactorEnabled}
							onCheckedChange={() => toggleSettingFlag("twoFactorEnabled")}
							aria-label="Toggle Two-Factor Login"
						/>
					</div>

					{/* Appearance */}
					<div className="flex flex-col gap-3">
						<div className="flex items-center justify-between">
							<span className="text-xs font-medium text-muted-foreground">Appearance</span>
							<button
								type="button"
								onClick={() => setTheme("system")}
								className={cn(
									"rounded-full px-3 py-1 text-xs font-semibold transition-colors",
									theme === "system"
										? "bg-brand-tint text-brand-link"
										: "glass-subtle text-muted-foreground hover:text-foreground",
								)}
							>
								Auto-Sync OS
							</button>
						</div>

						<div className="grid grid-cols-2 gap-3">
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
					<div className="glass-subtle flex items-center justify-between gap-3 rounded-[var(--radius-well)] border border-[var(--border-subtle)] p-4">
						<div className="flex items-center gap-3">
							<Icon3D name="security-shield" size={40} />
							<div>
								<p className="text-sm font-semibold text-foreground">Passkey &amp; Touch ID</p>
								<p className="text-xs text-muted-foreground">MacBook Touch ID · Verified 14m ago</p>
							</div>
						</div>
						<Button
							type="button"
							variant="outline"
							size="xs"
							onClick={() =>
								toast.add({
									title: "Passkey verified",
									description: "Biometric session active on this device.",
									type: "success",
								})
							}
						>
							Manage
						</Button>
					</div>

					{/* Auto-Post Paid Invoices */}
					<div className="glass-subtle flex items-center justify-between gap-3 rounded-[var(--radius-well)] border border-[var(--border-subtle)] p-4">
						<div className="flex items-center gap-3">
							<Icon3D name="paid-invoice" size={40} />
							<div>
								<p className="text-sm font-semibold text-foreground">
									Auto-Post Paid Invoices to Ledger
								</p>
								<p className="text-xs text-muted-foreground">Instant income entry + PDF archive</p>
							</div>
						</div>
						<div className="flex items-center gap-2.5">
							<Badge variant="positive">
								{settingsFlags.autoPostPaidInvoices ? "Enabled" : "Manual"}
							</Badge>
							<Switch
								checked={settingsFlags.autoPostPaidInvoices}
								onCheckedChange={() => toggleSettingFlag("autoPostPaidInvoices")}
								aria-label="Toggle Auto-Post Paid Invoices"
							/>
						</div>
					</div>

					{/* Bookkeeper Portal */}
					<div className="glass-subtle flex items-center justify-between gap-3 rounded-[var(--radius-well)] border border-[var(--border-subtle)] p-4">
						<div className="flex items-center gap-3">
							<Icon3D name="export-pdf-badge" size={40} />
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
							size="xs"
							onClick={() =>
								toast.add({
									title: "Bookkeeper invite link copied",
									description: "Read-only portal access link ready to share.",
									type: "success",
								})
							}
						>
							Invite →
						</Button>
					</div>

					<div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-subtle)] pt-3 text-xs">
						<Link
							to="/empty"
							onClick={() => setEmptyMode(true)}
							className="font-semibold text-brand-link hover:underline"
						>
							Preview First-Time Empty State →
						</Link>
						<Link
							to="/auth/sign-in"
							className="font-semibold text-muted-foreground hover:text-foreground"
						>
							Sign Out to Auth Flow →
						</Link>
					</div>
				</section>
			</div>
		</form>
	);
}
