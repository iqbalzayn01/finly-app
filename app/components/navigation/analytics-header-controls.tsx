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

const ACCOUNT_FILTERS = [
	{ label: "All Accounts", value: "all" },
	{ label: "Wise USD (···· 9104)", value: "wise" },
	{ label: "BCA Business Checking (···· 4821)", value: "bca" },
];

const FISCAL_PERIODS = [
	{ label: "FY 2026 · YTD", value: "ytd-2026" },
	{ label: "Q4 2026", value: "q4-2026" },
	{ label: "Full Year 2025", value: "fy-2025" },
];

export function AnalyticsHeaderControls({
	accountFilter,
	onAccountFilterChange,
	fiscalPeriod,
	onFiscalPeriodChange,
}: {
	accountFilter: string;
	onAccountFilterChange: (value: string) => void;
	fiscalPeriod: string;
	onFiscalPeriodChange: (value: string) => void;
}) {
	return (
		<>
			<Select
				items={ACCOUNT_FILTERS}
				value={accountFilter}
				onValueChange={(v) => v && onAccountFilterChange(v)}
			>
				<SelectTrigger className="h-[42px] rounded-full px-4">
					<SelectValue />
				</SelectTrigger>
				<SelectContent>
					<SelectGroup>
						{ACCOUNT_FILTERS.map((item) => (
							<SelectItem key={item.value} value={item.value}>
								{item.label}
							</SelectItem>
						))}
					</SelectGroup>
				</SelectContent>
			</Select>

			<Select
				items={FISCAL_PERIODS}
				value={fiscalPeriod}
				onValueChange={(v) => v && onFiscalPeriodChange(v)}
			>
				<SelectTrigger className="h-[42px] rounded-full px-4">
					<MaterialSymbol name="calendar_today" size={15} className="text-muted-foreground" />
					<SelectValue />
				</SelectTrigger>
				<SelectContent>
					<SelectGroup>
						{FISCAL_PERIODS.map((item) => (
							<SelectItem key={item.value} value={item.value}>
								{item.label}
							</SelectItem>
						))}
					</SelectGroup>
				</SelectContent>
			</Select>

			<Button
				variant="outline"
				onClick={() =>
					toast.add({
						title: "Financial report exported",
						description: `${fiscalPeriod.toUpperCase()} PDF & CSV bundle downloaded.`,
						type: "success",
					})
				}
			>
				<MaterialSymbol name="download" size={18} data-icon="inline-start" />
				Export PDF / CSV ↓
			</Button>
		</>
	);
}
