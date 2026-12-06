import { cn } from "cn";
import { PlusIcon, SearchIcon } from "lucide-react";
import { useMemo, useState } from "react";
import { Icon3D } from "~/components/finly/brand";
import { ClientDetailDrawer } from "~/components/finly/overlays";
import { Badge } from "~/components/ui/badge";
import { Button } from "~/components/ui/button";
import {
	Dialog,
	DialogClose,
	DialogContent,
	DialogDescription,
	DialogHeader,
	DialogTitle,
} from "~/components/ui/dialog";
import { Field, FieldGroup, FieldLabel } from "~/components/ui/field";
import { Input } from "~/components/ui/input";
import { toast } from "~/components/ui/toast";
import { useFinly } from "~/lib/finly-context";
import { type ClientItem, formatMoney } from "~/lib/finly-data";
import { InvoicesSubNav } from "~/routes/invoices";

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
	const { clients, activeWorkspace, addClient } = useFinly();
	const [query, setQuery] = useState("");
	const [selectedClient, setSelectedClient] = useState<ClientItem | null>(null);
	const [addOpen, setAddOpen] = useState(false);

	const [newName, setNewName] = useState("");
	const [newEmail, setNewEmail] = useState("");
	const [newCity, setNewCity] = useState("Jakarta");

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

	const handleAddClient = (e: React.FormEvent) => {
		e.preventDefault();
		const cleanName = newName.trim() || "Atelier Nusa";
		const initials = cleanName
			.split(/\s+/)
			.slice(0, 2)
			.map((p) => p[0]?.toUpperCase() ?? "")
			.join("");
		addClient({
			name: cleanName,
			initials: initials || "CL",
			email: newEmail.trim() || "billing@client.co",
			city: newCity.trim() || "Singapore",
			tagLabel: "New Client",
			ltv: 0,
			avgSettlement: "—",
			onTimeRate: "New",
			taxProfile: "11% VAT",
			paymentTerms: "Net 14 · Bank Transfer",
			autoReminders: "3 days before due date",
			badgeLabel: "Active Client",
		});
		setNewName("");
		setNewEmail("");
		setAddOpen(false);
	};

	return (
		<div className="flex flex-col gap-[var(--gutter-bento)]">
			{/* Header */}
			<header className="flex flex-wrap items-center justify-between gap-4">
				<div className="flex flex-col gap-2.5">
					<h1 className="type-h1 text-foreground">Clients &amp; Category Directory</h1>
					<InvoicesSubNav active="clients" />
				</div>

				<div className="flex flex-wrap items-center gap-2.5">
					<div className="glass-subtle flex h-11 w-full items-center gap-2 rounded-full border border-[var(--border-input-default)] px-4 sm:w-64">
						<SearchIcon className="size-4 shrink-0 text-muted-foreground" />
						<input
							type="search"
							value={query}
							onChange={(e) => setQuery(e.target.value)}
							placeholder="Search clients, categories..."
							className="w-full bg-transparent text-xs text-foreground outline-none placeholder:text-[var(--text-muted)]"
						/>
						<kbd className="hidden rounded-full bg-neutral-glass px-2 py-0.5 text-[11px] font-semibold text-muted-foreground sm:inline-block">
							/
						</kbd>
					</div>
					<Button onClick={() => setAddOpen(true)}>
						<PlusIcon strokeWidth={2} data-icon="inline-start" />
						Add Client
					</Button>
				</div>
			</header>

			{/* Split Directory & Categories */}
			<div className="grid grid-cols-1 gap-[var(--gutter-bento)] xl:grid-cols-12">
				{/* Active Clients List */}
				<section className="glass-surface glass-rim flex flex-col gap-4 rounded-[var(--radius-bento)] p-[var(--padding-bento)] xl:col-span-7">
					<div className="flex items-center justify-between">
						<h2 className="type-h3 text-foreground">Active Clients ({filtered.length})</h2>
						<Button
							variant="outline"
							size="xs"
							onClick={() =>
								toast.add({
									title: "Contacts exported",
									description: `${clients.length} client records saved to CSV.`,
									type: "success",
								})
							}
						>
							Export Contacts
						</Button>
					</div>

					{/* 3D Client LTV Banner */}
					<div className="glass-subtle flex items-center justify-between gap-4 rounded-[var(--radius-well)] border border-[var(--border-subtle)] p-4">
						<div className="flex items-center gap-3.5">
							<Icon3D name="client-profile" size={48} />
							<div>
								<p className="font-heading text-lg font-semibold text-foreground tabular-nums">
									{formatMoney(totalLtv, activeWorkspace.currency)} Total Revenue
								</p>
								<p className="text-xs text-muted-foreground">
									98.4% paid on time across {clients.length} clients
								</p>
							</div>
						</div>
					</div>

					{/* Client Rows */}
					<div className="flex flex-col gap-2.5">
						{filtered.map((client) => (
							<button
								key={client.id}
								type="button"
								onClick={() => setSelectedClient(client)}
								className="glass-subtle flex w-full items-center justify-between gap-3 rounded-[20px] border border-[var(--border-subtle)] px-4 py-3 text-left transition-colors hover:bg-glass-elevated"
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
				<section className="glass-surface glass-rim flex flex-col justify-between gap-5 rounded-[var(--radius-bento)] p-[var(--padding-bento)] xl:col-span-5">
					<div className="flex flex-col gap-4">
						<div className="flex items-center justify-between">
							<h2 className="type-h3 text-foreground">Categories</h2>
							<Button
								variant="outline"
								size="xs"
								onClick={() =>
									toast.add({
										title: "Category template ready",
										description: "Auto-tagging applied to new entries.",
										type: "info",
									})
								}
							>
								+ Add Category
							</Button>
						</div>

						<div className="flex flex-wrap gap-2">
							{CATEGORIES.map((cat) => (
								<span
									key={cat.label}
									className={cn(
										"inline-flex items-center rounded-full px-3.5 py-2 text-xs font-semibold",
										cat.positive
											? "bg-positive-glass text-positive-text"
											: "bg-neutral-glass text-foreground",
									)}
								>
									{cat.label}
								</span>
							))}
						</div>
					</div>

					{/* 3D Budget & Tax Rules */}
					<div className="flex flex-col gap-3">
						<div className="glass-subtle flex items-center gap-3.5 rounded-[var(--radius-well)] border border-[var(--border-subtle)] p-4">
							<Icon3D name="profit-pouch" size={44} />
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
							<Icon3D name="attachment-folder" size={44} />
							<div>
								<p className="text-sm font-semibold text-foreground">
									Operating Caps · $6,420 / $8,000
								</p>
								<p className="text-xs text-muted-foreground">80.2% of $8,000 monthly cap used</p>
							</div>
						</div>

						<div className="glass-subtle flex items-center gap-3.5 rounded-[var(--radius-well)] border border-[var(--border-subtle)] p-4">
							<Icon3D name="tax-tag" size={44} />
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
				</section>
			</div>

			{/* Add Client Dialog */}
			<Dialog open={addOpen} onOpenChange={setAddOpen}>
				<DialogContent showCloseButton={false}>
					<DialogHeader className="flex flex-row items-center justify-between">
						<div>
							<DialogTitle className="type-h3">Add New Client</DialogTitle>
							<DialogDescription>
								Add a client to issue branded invoices and track LTV.
							</DialogDescription>
						</div>
						<DialogClose render={<Button variant="secondary" size="xs" />}>Esc</DialogClose>
					</DialogHeader>
					<form onSubmit={handleAddClient} className="flex flex-col gap-4">
						<FieldGroup className="gap-3">
							<Field>
								<FieldLabel htmlFor="cl-name">Client / Company Name</FieldLabel>
								<Input
									id="cl-name"
									value={newName}
									onChange={(e) => setNewName(e.target.value)}
									placeholder="Atelier Nusa"
									required
								/>
							</Field>
							<Field>
								<FieldLabel htmlFor="cl-email">Billing Email</FieldLabel>
								<Input
									id="cl-email"
									type="email"
									value={newEmail}
									onChange={(e) => setNewEmail(e.target.value)}
									placeholder="billing@atelier.co"
									required
								/>
							</Field>
							<Field>
								<FieldLabel htmlFor="cl-city">City</FieldLabel>
								<Input
									id="cl-city"
									value={newCity}
									onChange={(e) => setNewCity(e.target.value)}
									placeholder="Jakarta"
								/>
							</Field>
						</FieldGroup>
						<div className="flex gap-2.5 pt-2">
							<Button
								type="button"
								variant="outline"
								className="flex-1"
								onClick={() => setAddOpen(false)}
							>
								Cancel
							</Button>
							<Button type="submit" className="flex-1">
								Save Client
							</Button>
						</div>
					</form>
				</DialogContent>
			</Dialog>

			<ClientDetailDrawer
				client={selectedClient}
				open={Boolean(selectedClient)}
				onClose={() => setSelectedClient(null)}
			/>
		</div>
	);
}
