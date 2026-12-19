export interface CashflowBarPoint {
	label: string;
	income: number;
	expense: number;
	fullLabel: string;
}

export type CashflowTimeframe = "1W" | "1M" | "3M" | "6M" | "1Y";

export interface CapsuleTimeframeSeries {
	subtitle: string;
	defaultLabel: string;
	data: CashflowBarPoint[];
}

export const DASHBOARD_CASHFLOW_12M: CashflowBarPoint[] = [
	{ label: "Jan", fullLabel: "Jan 2026", income: 7800, expense: 9800 },
	{ label: "Feb", fullLabel: "Feb 2026", income: 6700, expense: 8100 },
	{ label: "Mar", fullLabel: "Mar 2026", income: 11300, expense: 6000 },
	{ label: "Apr", fullLabel: "Apr 2026", income: 7400, expense: 9100 },
	{ label: "May", fullLabel: "May 2026", income: 4600, expense: 7000 },
	{ label: "Jun", fullLabel: "Jun 2026", income: 3900, expense: 5600 },
	{ label: "Jul", fullLabel: "Jul 2026", income: 4950, expense: 8400 },
	{ label: "Aug", fullLabel: "Aug 2026", income: 4250, expense: 10500 },
	{ label: "Sep", fullLabel: "Sep 2026", income: 10200, expense: 7750 },
	{ label: "Oct", fullLabel: "Oct 2026", income: 14820, expense: 6420 },
	{ label: "Nov", fullLabel: "Nov 2026", income: 9500, expense: 6300 },
	{ label: "Dec", fullLabel: "Dec 2026", income: 12000, expense: 8100 },
];

export const CAPSULE_SERIES: Record<CashflowTimeframe, CapsuleTimeframeSeries> = {
	"1W": {
		subtitle: "7-day cashflow · Peak Fri",
		defaultLabel: "Fri",
		data: [
			{ label: "Mon", fullLabel: "Mon, Nov 23", income: 1800, expense: 620 },
			{ label: "Tue", fullLabel: "Tue, Nov 24", income: 4800, expense: 1240 },
			{ label: "Wed", fullLabel: "Wed, Nov 25", income: 1100, expense: 410 },
			{ label: "Thu", fullLabel: "Thu, Nov 26", income: 2400, expense: 890 },
			{ label: "Fri", fullLabel: "Fri, Nov 27", income: 5200, expense: 960 },
			{ label: "Sat", fullLabel: "Sat, Nov 28", income: 900, expense: 320 },
			{ label: "Sun", fullLabel: "Sun, Nov 29", income: 1420, expense: 280 },
		],
	},
	"1M": {
		subtitle: "30-day cashflow · Peak Week 3",
		defaultLabel: "Week 3",
		data: [
			{ label: "Week 1", fullLabel: "Nov · Week 1", income: 6400, expense: 2900 },
			{ label: "Week 2", fullLabel: "Nov · Week 2", income: 8200, expense: 3600 },
			{ label: "Week 3", fullLabel: "Nov · Week 3", income: 13200, expense: 3400 },
			{ label: "Week 4", fullLabel: "Nov · Week 4", income: 9500, expense: 2800 },
		],
	},
	"3M": {
		subtitle: "Quarter cashflow · Peak Oct 2026",
		defaultLabel: "Oct",
		data: [
			{ label: "Sep", fullLabel: "Sep 2026", income: 10200, expense: 7750 },
			{ label: "Oct", fullLabel: "Oct 2026", income: 14820, expense: 6420 },
			{ label: "Nov", fullLabel: "Nov 2026", income: 9500, expense: 6300 },
		],
	},
	"6M": {
		subtitle: "6-month cashflow · Peak Oct 2026",
		defaultLabel: "Oct",
		data: [
			{ label: "Jul", fullLabel: "Jul 2026", income: 4950, expense: 8400 },
			{ label: "Aug", fullLabel: "Aug 2026", income: 4250, expense: 10500 },
			{ label: "Sep", fullLabel: "Sep 2026", income: 10200, expense: 7750 },
			{ label: "Oct", fullLabel: "Oct 2026", income: 14820, expense: 6420 },
			{ label: "Nov", fullLabel: "Nov 2026", income: 9500, expense: 6300 },
			{ label: "Dec", fullLabel: "Dec 2026", income: 12000, expense: 8100 },
		],
	},
	"1Y": {
		subtitle: "12-month cashflow · Peak Oct 2026",
		defaultLabel: "Oct",
		data: DASHBOARD_CASHFLOW_12M,
	},
};

export const REPORTS_CASHFLOW_12M: CashflowBarPoint[] = [
	{ label: "Jan", fullLabel: "Jan 2026", income: 18900, expense: 26400 },
	{ label: "Feb", fullLabel: "Feb 2026", income: 16100, expense: 21200 },
	{ label: "Mar", fullLabel: "Mar 2026", income: 27500, expense: 15500 },
	{ label: "Apr", fullLabel: "Apr 2026", income: 20100, expense: 24700 },
	{ label: "May", fullLabel: "May 2026", income: 33800, expense: 32600 },
	{ label: "Jun", fullLabel: "Jun 2026", income: 21200, expense: 14300 },
	{ label: "Jul", fullLabel: "Jul 2026", income: 24100, expense: 22400 },
	{ label: "Aug", fullLabel: "Aug 2026", income: 19500, expense: 30400 },
	{ label: "Sep", fullLabel: "Sep 2026", income: 26400, expense: 17800 },
	{ label: "Oct", fullLabel: "Oct 2026", income: 18350, expense: 27500 },
	{ label: "Nov", fullLabel: "Nov 2026", income: 22900, expense: 13800 },
	{ label: "Dec", fullLabel: "Dec 2026", income: 29200, expense: 18900 },
];

export const REPORTS_CAPSULE_SERIES: Record<CashflowTimeframe, CapsuleTimeframeSeries> = {
	"1W": {
		subtitle: "7-day income vs. expenses · Peak Thu",
		defaultLabel: "Thu",
		data: [
			{ label: "Mon", fullLabel: "Mon · Nov 23", income: 9400, expense: 6200 },
			{ label: "Tue", fullLabel: "Tue · Nov 24", income: 16800, expense: 8900 },
			{ label: "Wed", fullLabel: "Wed · Nov 25", income: 7200, expense: 5400 },
			{ label: "Thu", fullLabel: "Thu · Nov 26", income: 24800, expense: 11400 },
			{ label: "Fri", fullLabel: "Fri · Nov 27", income: 18500, expense: 7600 },
			{ label: "Sat", fullLabel: "Sat · Nov 28", income: 5800, expense: 3100 },
			{ label: "Sun", fullLabel: "Sun · Nov 29", income: 8200, expense: 2900 },
		],
	},
	"1M": {
		subtitle: "30-day income vs. expenses · Peak Week 3",
		defaultLabel: "Week 3",
		data: [
			{ label: "Week 1", fullLabel: "Nov · Week 1", income: 18400, expense: 11200 },
			{ label: "Week 2", fullLabel: "Nov · Week 2", income: 22100, expense: 14600 },
			{ label: "Week 3", fullLabel: "Nov · Week 3", income: 31400, expense: 12800 },
			{ label: "Week 4", fullLabel: "Nov · Week 4", income: 24600, expense: 9800 },
		],
	},
	"3M": {
		subtitle: "3-month income vs. expenses · Peak Dec 2026",
		defaultLabel: "Dec",
		data: REPORTS_CASHFLOW_12M.slice(-3),
	},
	"6M": {
		subtitle: "6-month income vs. expenses · Peak Dec 2026",
		defaultLabel: "Dec",
		data: REPORTS_CASHFLOW_12M.slice(-6),
	},
	"1Y": {
		subtitle: "12-month income vs. expenses · Peak May 2026",
		defaultLabel: "May",
		data: REPORTS_CASHFLOW_12M,
	},
};

export const EXPENSE_BREAKDOWN_ITEMS = [
	{
		label: "Studio & Operations",
		amount: 2696,
		percent: 42,
		filledTicks: 5,
		tone: "sage-solid" as const,
	},
	{
		label: "Software & Cloud",
		amount: 1669,
		percent: 26,
		filledTicks: 3,
		tone: "sage-soft" as const,
	},
	{
		label: "Contractors & Legal",
		amount: 1220,
		percent: 19,
		filledTicks: 2,
		tone: "slate-solid" as const,
	},
	{
		label: "Travel & Client Meals",
		amount: 835,
		percent: 13,
		filledTicks: 2,
		tone: "slate-soft" as const,
	},
];

export const REPORT_ALLOCATION_ITEMS = [
	{ label: "Housing / Ops", amount: 11800, percent: 42, tone: "var(--chart-category-1)" },
	{ label: "Software & Tools", amount: 7300, percent: 26, tone: "var(--chart-category-2)" },
	{ label: "Savings Buffer", amount: 5300, percent: 19, tone: "var(--chart-category-3)" },
	{ label: "Contractors", amount: 3700, percent: 13, tone: "var(--chart-category-4)" },
];

export const FORECAST_RUNWAY_POINTS = [
	{ month: "Dec", income: 14800, expense: 8200 },
	{ month: "Jan", income: 15900, expense: 8400 },
	{ month: "Feb", income: 17100, expense: 8100 },
	{ month: "Mar", income: 18400, expense: 8600 },
	{ month: "Apr", income: 20200, expense: 8900 },
	{ month: "May", income: 21400, expense: 9100 },
];
