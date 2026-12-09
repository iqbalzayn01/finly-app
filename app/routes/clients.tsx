import { lazy, Suspense, useEffect, useMemo, useState } from "react";
import { Icon3D } from "~/components/brand";
import { Badge } from "~/components/ui/badge";
import { Button } from "~/components/ui/button";
import { MaterialSymbol } from "~/components/ui/material-symbol";
import { toast } from "~/components/ui/toast";
import { useFinlyClients, useFinlyWorkspace } from "~/lib/finly-context";
import { type ClientItem, formatMoney } from "~/lib/finly-data";

const LazyClientDetailDrawer = lazy(() =>
	import("~/components/drawers/client-detail-drawer").then((mod) => ({
		default: mod.ClientDetailDrawer,
	})),
);

const prefetchClientDrawer = () => {
	void import("~/components/drawers/client-detail-drawer");
};

export function meta() {
	return [{ title: "Finly — Clients & Category Directory" }];
}

const CATEGORIES = [
	{ label: "+ Client Retainers · 14 entries", positive: true },
	{ label: "+ Product Sales · 8 entries", positive: true },
	{ label: "- Studio & Operations · 6 entries", positive: false },
	{ label: "- Software & Cloud · 9 entries", positive: false },
	{ label: "- Contractors & Legal · 3 entries", positive: false },
];

export default function ClientsPage() {
	const clients = useFinlyClients();
	const { activeWorkspace } = useFinlyWorkspace();
	const [query, setQuery] = useState("");
	const [selectedClient, setSelectedClient] = useState<ClientItem | null>(null);
	const [hasOpenedDrawer, setHasOpenedDrawer] = useState(false);

	useEffect(() => {
		if (selectedClient) setHasOpenedDrawer(true);
	}, [selectedClient]);

	const filtered = useMemo(() => {
		if (!query.trim()) return clients;
		const q = query.toLowerCase();
		return clients.filter(
			(c) =>
				c.name.toLowerCase().includes(q) ||
				c.email.toLowerCase().includes(q) ||
				c.city.toLowerCase().includes(q),
		);
	}, [clients, query]);

	const totalLtv = useMemo(() => clients.reduce((sum, c) => sum + c.ltv, 0), [clients]);

	return (
		<div className="flex flex-col gap-[var(--gutter-bento)]">
			{/* Header */}
			<header className="flex flex-wrap items-center justify-between gap-4">
				<h1 className="type-h1 text-foreground">Clients &amp; Category Directory</h1>

				<div className="flex flex-wrap items-center gap-2.5">
					<div className="glass-subtle hidden sm:flex h-11 w-[300px] items-center gap-2 rounded-full border border-[var(--border-input-default)] px-4">
						<MaterialSymbol name="search" size={18} className="text-muted-foreground" />
						<input
							type="search"
							value={query}
							onChange={(e) => setQuery(e.target.value)}
							placeholder="Search clients, categories..."
							className="w-full bg-transparent text-xs text-foreground outline-none placeholder:text-[var(--text-muted)]"
						/>
						<kbd className="rounded-full bg-neutral-glass px-2 py-0.5 text-[11px] font-semibold text-muted-foreground">
							/
						</kbd>
					</div>
					<Button
						onClick={() =>
							toast.add({
								title: "Client creation ready",
								description: "Add client metadata or import contacts via CSV.",
								type: "info",
							})
						}
					>
						<MaterialSymbol name="add" weight={500} size={18} data-icon="inline-start" />
						Add Client
					</Button>
				</div>
			</header>

			{/* Split Directory & Categories */}
			<div className="grid grid-cols-1 gap-[var(--gutter-bento)] xl:grid-cols-[644fr_428fr]">
				{/* Active Clients List */}
				<section className="glass-surface glass-rim flex flex-col gap-4 rounded-[var(--radius-bento)] p-[var(--padding-bento)]">
					<h2 className="type-h3 text-foreground">Active Clients ({filtered.length})</h2>

					{/* 3D Client LTV Banner */}
					<div className="glass-subtle flex flex-wrap items-center justify-between gap-4 rounded-[var(--radius-well)] border border-[var(--border-subtle)] p-4">
						<div className="flex items-center gap-3.5">
							<Icon3D name="client-profile" size={44} priority />
							<div>
								<p className="font-heading text-lg font-semibold text-foreground tabular-nums">
									{formatMoney(totalLtv, activeWorkspace.currency)} Total Revenue
								</p>
								<p className="text-xs text-muted-foreground">
									98.4% paid on time across {clients.length} clients
								</p>
							</div>
						</div>
						<Button
							variant="outline"
							size="sm"
							onClick={() =>
								toast.add({
									title: "Exported 6 active client contacts",
									description: `${clients.length} client records saved to CSV.`,
									type: "success",
								})
							}
						>
							Export Contacts
						</Button>
					</div>

					{/* Client Rows */}
					<div className="flex flex-col gap-2.5">
						{filtered.map((client) => (
							<button
								key={client.id}
								type="button"
								onPointerEnter={prefetchClientDrawer}
								onFocus={prefetchClientDrawer}
								onClick={() => setSelectedClient(client)}
								className="glass-subtle finly-list-item flex w-full items-center justify-between gap-3 rounded-[20px] border border-[var(--border-subtle)] px-4 py-3 text-left transition-colors hover:bg-glass-elevated"
							>
								<div className="flex min-w-0 items-center gap-3">
									{client.icon3d ? (
										<Icon3D name={client.icon3d as "umkm-storefront" | "remote-laptop"} size={40} />
									) : (
										<span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-brand-tint text-xs font-semibold text-brand-link">
											{client.initials}
										</span>
									)}
									<div className="min-w-0">
										<p className="truncate text-sm font-semibold text-foreground">{client.name}</p>
										<p className="truncate text-xs text-muted-foreground">
											{client.email} · {client.city}
										</p>
									</div>
								</div>

								<div className="flex shrink-0 items-center gap-3">
									<Badge variant="secondary" className="hidden sm:inline-flex">
										{client.tagLabel}
									</Badge>
									<span className="type-table-amount text-foreground">
										{formatMoney(client.ltv, activeWorkspace.currency, { decimals: 0 })} LTV
									</span>
								</div>
							</button>
						))}
					</div>
				</section>

				{/* Categories & 3D Budget Rules */}
				<section className="glass-surface glass-rim flex flex-col justify-between gap-5 rounded-[var(--radius-bento)] p-[var(--padding-bento)]">
					<div className="flex flex-col gap-4">
						<h2 className="type-h3 text-foreground">Categories</h2>

						<div className="flex flex-wrap gap-2">
							{CATEGORIES.map((cat) => (
								<span
									key={cat.label}
									className="inline-flex h-8 items-center rounded-full bg-positive-glass px-3.5 text-xs font-semibold text-foreground"
								>
									{cat.label}
								</span>
							))}
						</div>
					</div>

					{/* 3D Budget & Tax Rules */}
					<div className="flex flex-col gap-3">
						<div className="glass-subtle flex items-center gap-3.5 rounded-[var(--radius-well)] border border-[var(--border-subtle)] p-4">
							<Icon3D name="profit-pouch" size={40} />
							<div>
								<p className="text-sm font-semibold text-foreground">
									Inflow Streams · +{formatMoney(14820, activeWorkspace.currency, { decimals: 0 })}
									/mo
								</p>
								<p className="text-xs text-muted-foreground">
									22 entries · Synced to Paid Invoices
								</p>
							</div>
						</div>

						<div className="glass-subtle flex items-center gap-3.5 rounded-[var(--radius-well)] border border-[var(--border-subtle)] p-4">
							<Icon3D name="credit-card" size={40} />
							<div>
								<p className="text-sm font-semibold text-foreground">
									Operating Caps · $6,420 / $8,000
								</p>
								<p className="text-xs text-muted-foreground">80.2% of $8,000 monthly cap used</p>
							</div>
						</div>

						<div className="glass-subtle flex items-center gap-3.5 rounded-[var(--radius-well)] border border-[var(--border-subtle)] p-4">
							<Icon3D name="tax-tag" size={40} />
							<div>
								<p className="text-sm font-semibold text-foreground">
									Tax-Deductible Tagging (11%)
								</p>
								<p className="text-xs text-muted-foreground">
									Software &amp; Legal auto-tagged (11%)
								</p>
							</div>
						</div>
					</div>

					<Button
						variant="outline"
						className="w-full"
						onClick={() =>
							toast.add({
								title: "Category preset ready",
								description: "Auto-tagging applied to new entries.",
								type: "info",
							})
						}
					>
						+ Add Category
					</Button>
				</section>
			</div>

			{hasOpenedDrawer ? (
				<Suspense fallback={null}>
					<LazyClientDetailDrawer
						client={selectedClient}
						open={Boolean(selectedClient)}
						onClose={() => setSelectedClient(null)}
					/>
				</Suspense>
			) : null}
		</div>
	);
}
