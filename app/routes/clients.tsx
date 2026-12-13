import { lazy, Suspense, useDeferredValue, useEffect, useMemo, useRef, useState } from "react";
import { Icon3D, type Icon3DName } from "~/components/brand";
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
	return [{ title: "Finly — Clients" }];
}

export default function ClientsPage() {
	const clients = useFinlyClients();
	const { activeWorkspace } = useFinlyWorkspace();
	const [query, setQuery] = useState("");
	const deferredQuery = useDeferredValue(query);
	const [selectedClient, setSelectedClient] = useState<ClientItem | null>(null);
	const [hasOpenedDrawer, setHasOpenedDrawer] = useState(false);
	const searchRef = useRef<HTMLInputElement>(null);

	const handleSelectClient = (client: ClientItem) => {
		setHasOpenedDrawer(true);
		setSelectedClient(client);
	};

	useEffect(() => {
		const onKeyDown = (e: KeyboardEvent) => {
			const target = document.activeElement;
			if (
				e.key === "/" &&
				!(target instanceof HTMLElement && target.isContentEditable) &&
				target?.tagName !== "INPUT" &&
				target?.tagName !== "TEXTAREA" &&
				target?.tagName !== "SELECT"
			) {
				e.preventDefault();
				searchRef.current?.focus();
			}
		};
		window.addEventListener("keydown", onKeyDown);
		return () => window.removeEventListener("keydown", onKeyDown);
	}, []);

	const filtered = useMemo(() => {
		if (!deferredQuery.trim()) return clients;
		const q = deferredQuery.toLowerCase();
		return clients.filter(
			(c) =>
				c.name.toLowerCase().includes(q) ||
				c.email.toLowerCase().includes(q) ||
				c.city.toLowerCase().includes(q),
		);
	}, [clients, deferredQuery]);

	const totalLtv = useMemo(() => clients.reduce((sum, c) => sum + c.ltv, 0), [clients]);

	return (
		<div className="flex flex-col gap-[var(--gutter-bento)]">
			{/* Header */}
			<header className="flex flex-wrap items-center justify-between gap-4">
				<h1 className="type-h1 text-foreground">Clients</h1>

				<div className="flex flex-wrap items-center gap-2.5">
					<div className="glass-subtle hidden lg:flex h-11 w-[320px] items-center gap-2 rounded-full border border-[var(--border-input-default)] px-4">
						<MaterialSymbol name="search" size={18} className="text-muted-foreground" />
						<input
							ref={searchRef}
							type="search"
							value={query}
							onChange={(e) => setQuery(e.target.value)}
							placeholder="Search clients..."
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
						<span className="hidden sm:inline">Add Client</span>
						<span className="sm:hidden">Add</span>
					</Button>
				</div>
			</header>

			{/* Full-Width Single-Column Active Client Directory */}
			<section className="glass-surface glass-rim flex flex-col gap-4 rounded-[var(--radius-bento)] p-[var(--padding-bento)]">
				<h2 className="type-h3 text-foreground">Active Clients ({filtered.length})</h2>

				{/* 3D Client LTV Banner */}
				<div className="glass-subtle flex flex-wrap items-center justify-between gap-4 rounded-[var(--radius-well)] border border-[var(--border-subtle)] p-4">
					<div className="flex items-center gap-3.5">
						<Icon3D name="client-profile" size={52} priority />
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
						className="hidden sm:inline-flex"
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
							onClick={() => handleSelectClient(client)}
							className="glass-subtle finly-list-item flex w-full items-center justify-between gap-3 rounded-[20px] border border-[var(--border-subtle)] px-4 py-3 text-left transition-colors hover:bg-glass-elevated"
						>
							<div className="flex min-w-0 items-center gap-3">
								{client.icon3d ? (
									<Icon3D name={client.icon3d as Icon3DName} size={40} />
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
