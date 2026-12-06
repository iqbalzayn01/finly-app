import { cn } from "cn";
import {
	ArrowDownLeftIcon,
	ArrowUpRightIcon,
	DownloadIcon,
	PlusIcon,
	SearchIcon,
} from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { Icon3D } from "~/components/brand";
import { TransactionDetailDrawer } from "~/components/drawers/transaction-detail-drawer";
import { Badge } from "~/components/ui/badge";
import { Button } from "~/components/ui/button";
import { toast } from "~/components/ui/toast";
import { useFinly } from "~/lib/finly-context";
import { formatMoney, type TransactionItem } from "~/lib/finly-data";

export function meta() {
	return [{ title: "Finly — Transactions Ledger" }];
}

type FilterChip = "all" | "income" | "expense" | "bank";

export default function TransactionsPage() {
	const { transactions, activeWorkspace, openQuickEntry } = useFinly();
	const [query, setQuery] = useState("");
	const [filter, setFilter] = useState<FilterChip>("all");
	const [page, setPage] = useState(1);
	const [selectedTx, setSelectedTx] = useState<TransactionItem | null>(null);
	const searchRef = useRef<HTMLInputElement>(null);

	useEffect(() => {
		const onKeyDown = (e: KeyboardEvent) => {
			if (
				e.key === "/" &&
				document.activeElement?.tagName !== "INPUT" &&
				document.activeElement?.tagName !== "TEXTAREA"
			) {
				e.preventDefault();
				searchRef.current?.focus();
			}
		};
		window.addEventListener("keydown", onKeyDown);
		return () => window.removeEventListener("keydown", onKeyDown);
	}, []);

	const filtered = useMemo(() => {
		return transactions.filter((tx) => {
			if (filter === "income" && tx.type !== "income") return false;
			if (filter === "expense" && tx.type !== "expense") return false;
			if (filter === "bank" && tx.method !== "Bank Transfer") return false;
			if (query.trim()) {
				const q = query.toLowerCase();
				return (
					tx.title.toLowerCase().includes(q) ||
					tx.category.toLowerCase().includes(q) ||
					(tx.invoiceId?.toLowerCase().includes(q) ?? false) ||
					tx.method.toLowerCase().includes(q)
				);
			}
			return true;
		});
	}, [transactions, filter, query]);

	const pageSize = 7;
	const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
	const safePage = Math.min(page, totalPages);
	const pageItems = filtered.slice((safePage - 1) * pageSize, safePage * pageSize);

	const totals = useMemo(() => {
		const inflow = transactions
			.filter((t) => t.type === "income")
			.reduce((s, t) => s + t.amount, 0);
		const outflow = transactions
			.filter((t) => t.type === "expense")
			.reduce((s, t) => s + t.amount, 0);
		return {
			inflow,
			outflow,
			net: inflow - outflow,
			incomeCount: transactions.filter((t) => t.type === "income").length,
			expenseCount: transactions.filter((t) => t.type === "expense").length,
		};
	}, [transactions]);

	const handleExportCsv = () => {
		const header = "Date,Title,Category,Method,Type,Amount(USD)\n";
		const rows = filtered
			.map(
				(t) =>
					`"${t.date}","${t.title.replace(/"/g, '""')}","${t.category}","${t.method}",${t.type},${t.type === "income" ? t.amount : -t.amount}`,
			)
			.join("\n");
		const blob = new Blob([header + rows], { type: "text/csv;charset=utf-8;" });
		const url = URL.createObjectURL(blob);
		const a = document.createElement("a");
		a.href = url;
		a.download = "finly-ledger-nov-2026.csv";
		a.click();
		URL.revokeObjectURL(url);
		toast.add({
			title: "CSV exported",
			description: `${filtered.length} ledger rows downloaded.`,
			type: "success",
		});
	};

	return (
		<div className="flex flex-col gap-[var(--gutter-bento)]">
			{/* Header & Ledger Actions */}
			<header className="flex flex-wrap items-center justify-between gap-4">
				<h1 className="type-h1 text-foreground">Transactions</h1>

				<div className="flex flex-wrap items-center gap-2.5">
					<div className="glass-subtle flex h-11 w-full items-center gap-2.5 rounded-full border border-[var(--border-input-default)] px-4 transition-colors focus-within:border-primary sm:w-[300px]">
						<SearchIcon className="size-4 shrink-0 text-muted-foreground" />
						<input
							ref={searchRef}
							type="search"
							value={query}
							onChange={(e) => {
								setQuery(e.target.value);
								setPage(1);
							}}
							placeholder="Search transactions, invoices..."
							className="w-full bg-transparent text-xs text-foreground outline-none placeholder:text-[var(--text-muted)]"
						/>
						<kbd className="hidden rounded-full bg-neutral-glass px-2 py-0.5 text-[11px] font-semibold text-muted-foreground sm:inline-block">
							/
						</kbd>
					</div>

					<Button variant="outline" className="hidden sm:inline-flex" onClick={handleExportCsv}>
						<DownloadIcon data-icon="inline-start" />
						Export CSV
					</Button>
					<Button onClick={() => openQuickEntry()}>
						<PlusIcon strokeWidth={2} data-icon="inline-start" />
						Add Transaction
					</Button>
				</div>
			</header>

			{/* 3D Summary Trio (hidden on mobile matching Mobile 02) */}
			<section className="hidden md:grid grid-cols-1 gap-[var(--gutter-bento)] md:grid-cols-3">
				<div className="glass-surface glass-rim flex items-center justify-between gap-4 rounded-[var(--radius-bento)] p-5">
					<div>
						<p className="text-xs font-medium text-muted-foreground">Total Inflow · Nov</p>
						<p className="mt-1 type-kpi-card text-positive-text">
							{formatMoney(totals.inflow, activeWorkspace.currency, { signed: true })}
						</p>
						<p className="mt-1 text-xs text-muted-foreground">
							{totals.incomeCount} settled client payments
						</p>
					</div>
					<Icon3D name="coin-stack" size={56} />
				</div>

				<div className="glass-surface glass-rim flex items-center justify-between gap-4 rounded-[var(--radius-bento)] p-5">
					<div>
						<p className="text-xs font-medium text-muted-foreground">Total Outflow · Nov</p>
						<p className="mt-1 type-kpi-card text-foreground">
							{formatMoney(-totals.outflow, activeWorkspace.currency, { signed: true })}
						</p>
						<p className="mt-1 text-xs text-muted-foreground">
							{totals.expenseCount} operating expenses logged
						</p>
					</div>
					<Icon3D name="credit-card" size={56} />
				</div>

				<div className="glass-surface glass-rim flex items-center justify-between gap-4 rounded-[var(--radius-bento)] p-5">
					<div>
						<p className="text-xs font-medium text-muted-foreground">Tax &amp; Receipt Vault</p>
						<p className="mt-1 type-kpi-card text-foreground">94% Verified</p>
						<p className="mt-1 text-xs text-muted-foreground">30 of 32 PDF receipts attached</p>
					</div>
					<Icon3D name="wave-receipt" size={56} />
				</div>
			</section>

			{/* Filter Chips */}
			<div className="flex flex-wrap items-center gap-2">
				{(
					[
						{ id: "all", label: `All (${transactions.length})` },
						{ id: "income", label: `+ Income (${totals.incomeCount})` },
						{ id: "expense", label: `- Expenses (${totals.expenseCount})` },
						{ id: "bank", label: "Bank Transfer" },
					] as const
				).map((chip) => {
					const active = filter === chip.id;
					return (
						<button
							key={chip.id}
							type="button"
							onClick={() => {
								setFilter(chip.id);
								setPage(1);
							}}
							className={cn(
								"h-9 rounded-full border px-4 text-xs font-semibold transition-all",
								active
									? "border-primary bg-brand-tint text-brand-link"
									: "glass-subtle border-[var(--border-subtle)] text-muted-foreground hover:text-foreground",
							)}
						>
							{chip.label}
						</button>
					);
				})}
				<span className="glass-subtle inline-flex h-9 items-center rounded-full border border-[var(--border-subtle)] px-4 text-xs font-semibold text-foreground">
					November 2026 ▾
				</span>
			</div>

			{/* Unified Ledger Bento Table */}
			<section className="glass-surface glass-rim flex flex-col gap-3 rounded-[var(--radius-bento)] p-[var(--padding-bento)]">
				<div className="hidden items-center justify-between px-3 pb-1 text-[11px] font-semibold tracking-wider text-[var(--text-muted)] uppercase sm:flex">
					<span>MERCHANT, CATEGORY &amp; DATE</span>
					<span>METHOD · NET AMOUNT ({activeWorkspace.currency})</span>
				</div>

				<div className="flex flex-col gap-2">
					{pageItems.length === 0 ? (
						<div className="glass-subtle rounded-[20px] p-8 text-center text-sm text-muted-foreground">
							No transactions matched &ldquo;{query}&rdquo;.
						</div>
					) : (
						pageItems.map((tx) => (
							<button
								key={tx.id}
								type="button"
								onClick={() => setSelectedTx(tx)}
								className="glass-subtle flex w-full items-center justify-between gap-3 rounded-[20px] border border-[var(--border-subtle)] px-4 py-3.5 text-left transition-colors hover:bg-glass-elevated"
							>
								<div className="flex min-w-0 items-center gap-3.5">
									<span
										className={cn(
											"flex size-10 shrink-0 items-center justify-center rounded-full",
											tx.type === "income"
												? "bg-positive-glass text-positive-text"
												: "bg-neutral-glass text-foreground",
										)}
									>
										{tx.type === "income" ? (
											<ArrowUpRightIcon className="size-4" />
										) : (
											<ArrowDownLeftIcon className="size-4" />
										)}
									</span>
									<div className="min-w-0">
										<p className="truncate text-sm font-semibold text-foreground">{tx.title}</p>
										<p className="truncate text-xs text-muted-foreground">
											{tx.category} · {tx.date}
										</p>
									</div>
								</div>

								<div className="flex shrink-0 items-center gap-3">
									<Badge variant="secondary" className="hidden md:inline-flex">
										{tx.method}
									</Badge>
									<span
										className={cn(
											"type-table-amount",
											tx.type === "income" ? "text-positive-text" : "text-foreground",
										)}
									>
										{formatMoney(
											tx.type === "income" ? tx.amount : -tx.amount,
											activeWorkspace.currency,
											{ signed: true },
										)}
									</span>
								</div>
							</button>
						))
					)}
				</div>

				{/* Footer Pagination */}
				<div className="mt-2 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-subtle)] pt-4">
					<p className="text-xs text-muted-foreground tabular-nums">
						Showing {filtered.length === 0 ? 0 : (safePage - 1) * pageSize + 1}–
						{Math.min(safePage * pageSize, filtered.length)} of {filtered.length} entries · Net
						Monthly Cashflow{" "}
						<strong className="font-semibold text-foreground">
							{formatMoney(totals.net, activeWorkspace.currency, { signed: true })}
						</strong>
					</p>

					<div className="flex items-center gap-1.5">
						<Button
							variant="outline"
							size="xs"
							disabled={safePage <= 1}
							onClick={() => setPage((p) => Math.max(1, p - 1))}
						>
							← Prev
						</Button>
						{Array.from({ length: totalPages }).map((_, idx) => {
							const pNum = idx + 1;
							const active = pNum === safePage;
							return (
								<Button
									key={pNum}
									variant={active ? "default" : "outline"}
									size="icon-xs"
									onClick={() => setPage(pNum)}
								>
									{pNum}
								</Button>
							);
						})}
						<Button
							variant="outline"
							size="xs"
							disabled={safePage >= totalPages}
							onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
						>
							Next →
						</Button>
					</div>
				</div>
			</section>

			<TransactionDetailDrawer
				transaction={selectedTx}
				open={Boolean(selectedTx)}
				onClose={() => setSelectedTx(null)}
			/>
		</div>
	);
}
