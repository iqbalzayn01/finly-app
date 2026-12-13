import { WorkspaceSwitcherControl } from "~/components/navigation/workspace-switcher";
import {
	Select,
	SelectContent,
	SelectGroup,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "~/components/ui/select";

const PERIOD_ITEMS = [
	{ label: "This Month", value: "this-month" },
	{ label: "Last 30 Days", value: "last-30" },
	{ label: "Q4 2026", value: "q4-2026" },
];

export function DashboardHeaderControls({
	period,
	onPeriodChange,
}: {
	period: string;
	onPeriodChange: (period: string) => void;
}) {
	return (
		<div className="flex items-center gap-2.5">
			<div className="hidden lg:block">
				<Select
					items={PERIOD_ITEMS}
					value={period}
					onValueChange={(val) => val && onPeriodChange(val)}
				>
					<SelectTrigger
						size="sm"
						className="h-9 rounded-full border-primary bg-brand-tint px-4 text-xs font-semibold text-brand-link"
					>
						<SelectValue />
					</SelectTrigger>
					<SelectContent>
						<SelectGroup>
							{PERIOD_ITEMS.map((item) => (
								<SelectItem key={item.value} value={item.value}>
									{item.label}
								</SelectItem>
							))}
						</SelectGroup>
					</SelectContent>
				</Select>
			</div>

			<WorkspaceSwitcherControl />
		</div>
	);
}
