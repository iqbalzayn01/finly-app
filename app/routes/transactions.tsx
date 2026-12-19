import { cn } from "cn";
import { lazy, Suspense, useDeferredValue, useEffect, useMemo, useRef, useState } from "react";
import { Icon3D } from "~/components/brand";
import { Badge } from "~/components/ui/badge";
import { Button } from "~/components/ui/button";
import { MaterialSymbol } from "~/components/ui/material-symbol";
import {
	Select,
	SelectContent,
	SelectGroup,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "~/components/ui/select";
import { toast } from "~/components/ui/toast";
import { useFinlyActions, useFinlyTransactions, useFinlyWorkspace } from "~/lib/finly-context";
import { formatMoney, type TransactionItem } from "~/lib/finly-data";

const LazyTransactionDetailDrawer = lazy(() =>
	import("~/components/drawers/transaction-detail-drawer").then((mod) => ({
		default: mod.TransactionDetailDrawer,
	})),
);

const prefetchTxDrawer = () => {
	void import("~/components/drawers/transaction-detail-drawer");
};

import {
	appendCursorBatch,
	type CursorPage,
	DEFAULT_LEDGER_BATCH_SIZE,
	exportTransactionsToCsv,
	filterAndSortTransactions,
	type LedgerFilterChip,
	type LedgerPeriodScope,
	queryLedgerCursorPage,
	reconcileLedgerWindow,
} from "~/lib/workflows/ledger-pagination";

export function meta() {
	return [{ title: "Finly — Transactions Ledger" }];
}

const PERIOD_SCOPES: { label: string; value: LedgerPeriodScope }[] = [
	{ label: "November 2026", value: "nov-2026" },
	{ label: "FY 2026 · YTD", value: "ytd-2026" },
];

export default function TransactionsPage() {
	const transactions = useFinlyTransactions();
	const { activeWorkspace } = useFinlyWorkspace();
	const { openQuickEntry } = useFinlyActions();
	const [query, setQuery] = useState("");
	const deferredQuery = useDeferredValue(query);
	const [filter, setFilter] = useState<LedgerFilterChip>("all");
	const [period, setPeriod] = useState<LedgerPeriodScope>("nov-2026");
	const [selectedTx, setSelectedTx] = useState<TransactionItem | null>(null);
	const [hasOpenedDrawer, setHasOpenedDrawer] = useState(false);
	const searchRef = useRef<HTMLInputElement>(null);

	const handleSelectTx = (tx: TransactionItem) => {
		setHasOpenedDrawer(true);
		setSelectedTx(tx);
	};

	const filterKey = `${activeWorkspace.id}|${filter}|${period}|${deferredQuery.trim().toLowerCase()}`;
	const [cursorWindow, setCursorWindow] = useState<{
		filterKey: string;
		page: CursorPage<TransactionItem>;
	}>(() => ({
		filterKey,
		page: queryLedgerCursorPage(transactions, {
			filter,
			period,
			query: deferredQuery,
			limit: DEFAULT_LEDGER_BATCH_SIZE,
		}),
	}));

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

	const filteredSorted = useMemo(
		() => filterAndSortTransactions(transactions, { filter, period, query: deferredQuery }),
		[transactions, filter, period, deferredQuery],
	);

	const effectivePage = useMemo(() => {
		if (cursorWindow.filterKey !== filterKey) {
			const items = filteredSorted.slice(0, DEFAULT_LEDGER_BATCH_SIZE);
			const hasMore = filteredSorted.length > DEFAULT_LEDGER_BATCH_SIZE;
			const tail = items[items.length - 1];
			return {
				items,
				nextCursor: hasMore && tail ? { createdAt: tail.createdAt, id: tail.id } : null,
				hasMore,
			};
		}
		return reconcileLedgerWindow(
			filteredSorted,
			cursorWindow.page.items,
			cursorWindow.page.nextCursor,
			{
				filter,
				period,
				query: deferredQuery,
				limit: DEFAULT_LEDGER_BATCH_SIZE,
			},
		);
	}, [cursorWindow, filterKey, filteredSorted, filter, period, deferredQuery]);

	const pageItems = effectivePage.items;
	const totalMatching = filteredSorted.length;

	const resetToFirstCursorPage = (
		nextFilter: LedgerFilterChip,
		nextPeriod: LedgerPeriodScope,
		nextQuery: string,
	) => {
		const nextKey = `${activeWorkspace.id}|${nextFilter}|${nextPeriod}|${nextQuery.trim().toLowerCase()}`;
		setCursorWindow({
			filterKey: nextKey,
			page: queryLedgerCursorPage(transactions, {
				filter: nextFilter,
				period: nextPeriod,
				query: nextQuery,
				limit: DEFAULT_LEDGER_BATCH_SIZE,
			}),
		});
	};

	const handleLoadMore = () => {
		if (!effectivePage.hasMore || !effectivePage.nextCursor) return;
		const nextBatch = queryLedgerCursorPage(filteredSorted, {
			filter,
			period,
			query: deferredQuery,
			cursor: effectivePage.nextCursor,
			limit: DEFAULT_LEDGER_BATCH_SIZE,
		});
		setCursorWindow({
			filterKey,
			page: {
				items: appendCursorBatch(effectivePage.items, nextBatch.items),
				nextCursor: nextBatch.nextCursor,
				hasMore: nextBatch.hasMore,
			},
		});
	};

	const totals = useMemo(() => {
		let inflow = 0;
		let outflow = 0;
		let incomeCount = 0;
		let expenseCount = 0;
		for (const t of transactions) {
			if (t.type === "income") {
				inflow += t.amount;
				incomeCount += 1;
			} else {
				outflow += t.amount;
				expenseCount += 1;
			}
		}
		return {
			inflow,
			outflow,
			net: inflow - outflow,
			incomeCount,
			expenseCount,
		};
	}, [transactions]);

	const handleExportCsv = () => {
		const matchingRows =
			query === deferredQuery
				? filteredSorted
				: filterAndSortTransactions(transactions, { filter, period, query });
		const csvContent = exportTransactionsToCsv(matchingRows);
		const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
		const url = URL.createObjectURL(blob);
		const a = document.createElement("a");
		a.href = url;
		a.download = "finly-ledger-nov-2026.csv";
		a.click();
		URL.revokeObjectURL(url);
		toast.add({
			title: "CSV exported",
			description: `${matchingRows.length} ledger rows downloaded.`,
			type: "success",
		});
	};

	return (
		<div className="flex flex-col gap-[var(--gutter-bento)]">
			<header className="flex flex-wrap items-center justify-between gap-4">
				<h1 className="type-h1 text-foreground">Transactions</h1>

				<div className="flex flex-wrap items-center gap-2.5">
					<div className="glass-subtle flex h-11 w-full items-center gap-2.5 rounded-full border border-[var(--border-input-default)] px-4 transition-colors focus-within:border-primary sm:w-[300px]">
						<MaterialSymbol name="search" size={18} className="text-muted-foreground" />
						<input
							ref={searchRef}
							type="search"
							value={query}
							onChange={(e) => setQuery(e.target.value)}
							placeholder="Search transactions, invoices..."
							className="w-full bg-transparent text-xs text-foreground outline-none placeholder:text-[var(--text-muted)]"
						/>
						<kbd className="hidden rounded-full bg-neutral-glass px-2 py-0.5 text-[11px] font-semibold text-muted-foreground sm:inline-block">
							/
						</kbd>
					</div>

					<Button variant="outline" className="hidden sm:inline-flex" onClick={handleExportCsv}>
						<MaterialSymbol name="download" size={18} data-icon="inline-start" />
						Export CSV
					</Button>
					<Button onClick={() => openQuickEntry()}>
						<MaterialSymbol name="add" weight={500} size={18} data-icon="inline-start" />
						Add Transaction
					</Button>
				</div>
			</header>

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
						<p className="text-xs font-medium text-muted-foreground">Receipt Vault</p>
						<p className="mt-1 type-kpi-card text-foreground">94% Verified</p>
						<p className="mt-1 text-xs text-muted-foreground">30 of 32 PDF receipts attached</p>
					</div>
					<Icon3D name="wave-receipt" size={56} />
				</div>
			</section>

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
								resetToFirstCursorPage(chip.id, period, deferredQuery);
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
				<Select
					items={PERIOD_SCOPES}
					value={period}
					onValueChange={(next) => {
						if (!next) return;
						const nextPeriod = next as LedgerPeriodScope;
						setPeriod(nextPeriod);
						resetToFirstCursorPage(filter, nextPeriod, deferredQuery);
					}}
				>
					<SelectTrigger size="sm" aria-label="Fiscal period scope" className="h-9 px-4 text-xs">
						<SelectValue />
					</SelectTrigger>
					<SelectContent>
						<SelectGroup>
							{PERIOD_SCOPES.map((item) => (
								<SelectItem key={item.value} value={item.value}>
									{item.label}
								</SelectItem>
							))}
						</SelectGroup>
					</SelectContent>
				</Select>
			</div>

			<section className="glass-surface glass-rim flex flex-col gap-3 rounded-[var(--radius-bento)] p-[var(--padding-bento)]">
				<div className="hidden items-center justify-between px-3 pb-1 text-[11px] font-semibold tracking-wider text-[var(--text-muted)] uppercase sm:flex">
					<span>MERCHANT, CATEGORY &amp; DATE</span>
					<span>METHOD · NET AMOUNT ({activeWorkspace.currency})</span>
				</div>

				<div className="flex flex-col gap-2">
					{pageItems.length === 0 ? (
						<div className="glass-subtle flex flex-col items-center justify-center gap-3 rounded-[20px] p-8 text-center">
							<p className="text-sm font-semibold text-foreground">No matching entries</p>
							<p className="text-xs text-muted-foreground">
								{query.trim()
									? `No transactions matched "${query.trim()}" in the current filter.`
									: "No transactions matched the active filter criteria."}
							</p>
							<Button
								variant="outline"
								size="sm"
								onClick={() => {
									setQuery("");
									setFilter("all");
									setPeriod("nov-2026");
									resetToFirstCursorPage("all", "nov-2026", "");
								}}
							>
								Reset Filters
							</Button>
						</div>
					) : (
						pageItems.map((tx) => (
							<button
								key={tx.id}
								type="button"
								onPointerEnter={prefetchTxDrawer}
								onFocus={prefetchTxDrawer}
								onClick={() => handleSelectTx(tx)}
								className="glass-subtle finly-list-item flex w-full items-center justify-between gap-3 rounded-[20px] border border-[var(--border-subtle)] px-4 py-3.5 text-left transition-colors hover:bg-glass-elevated"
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
											<MaterialSymbol name="north_east" size={18} />
										) : (
											<MaterialSymbol name="south_west" size={18} />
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

				<div className="mt-2 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-subtle)] pt-4">
					<p className="text-xs text-muted-foreground tabular-nums">
						Showing {pageItems.length} of {totalMatching} entries · Net Monthly Cashflow{" "}
						<strong className="font-semibold text-foreground">
							{formatMoney(totals.net, activeWorkspace.currency, { signed: true })}
						</strong>
					</p>

					{effectivePage.hasMore ? (
						<Button variant="outline" size="sm" onClick={handleLoadMore}>
							<span>Load More Transactions</span>
							<MaterialSymbol name="keyboard_arrow_down" size={16} data-icon="inline-end" />
						</Button>
					) : pageItems.length > 0 ? (
						<span className="glass-subtle inline-flex h-9 items-center rounded-full border border-[var(--border-subtle)] px-4 text-xs font-semibold text-muted-foreground">
							All transactions loaded
						</span>
					) : null}
				</div>
			</section>

			{hasOpenedDrawer ? (
				<Suspense fallback={null}>
					<LazyTransactionDetailDrawer
						transaction={selectedTx}
						open={Boolean(selectedTx)}
						onClose={() => setSelectedTx(null)}
					/>
				</Suspense>
			) : null}
		</div>
	);
}
