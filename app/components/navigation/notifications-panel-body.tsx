import { cn } from "cn";
import { useMemo, useState } from "react";
import { Link } from "react-router";
import { Badge } from "~/components/ui/badge";
import { MaterialSymbol } from "~/components/ui/material-symbol";
import { Separator } from "~/components/ui/separator";
import { useFinlyActions, useFinlyNotifications } from "~/lib/finly-context";

export function NotificationsPanelBody({ onClose }: { onClose: () => void }) {
	const { notifications, unreadCount } = useFinlyNotifications();
	const { markNotificationRead, markAllNotificationsRead } = useFinlyActions();
	const [tab, setTab] = useState<"All" | "Invoices" | "Cashflow">("All");

	const { counts, filtered } = useMemo(() => {
		let invoiceCount = 0;
		let cashflowCount = 0;
		for (const item of notifications) {
			if (item.category === "Invoices") invoiceCount += 1;
			else if (item.category === "Cashflow") cashflowCount += 1;
		}
		return {
			counts: {
				All: notifications.length,
				Invoices: invoiceCount,
				Cashflow: cashflowCount,
			},
			filtered:
				tab === "All" ? notifications : notifications.filter((item) => item.category === tab),
		};
	}, [notifications, tab]);

	return (
		<div className="flex flex-col gap-3">
			<div className="flex items-center justify-between gap-2">
				<div className="flex items-center gap-2">
					<h3 className="font-heading text-sm font-semibold text-foreground">Notifications</h3>
					{unreadCount > 0 && <Badge variant="positive">{unreadCount} New</Badge>}
				</div>
				<button
					type="button"
					onClick={markAllNotificationsRead}
					className="text-xs font-semibold text-brand-link hover:underline"
				>
					Mark all read
				</button>
			</div>

			{/* Filter Tabs */}
			<div className="flex items-center gap-2">
				{(["All", "Invoices", "Cashflow"] as const).map((t) => {
					const active = tab === t;
					return (
						<button
							key={t}
							type="button"
							onClick={() => setTab(t)}
							className={cn(
								"h-7 rounded-full px-3 text-xs font-semibold transition-colors",
								active
									? "bg-primary text-primary-foreground"
									: "glass-subtle border border-[var(--border-subtle)] text-muted-foreground hover:text-foreground",
							)}
						>
							{t} ({counts[t]})
						</button>
					);
				})}
			</div>

			{/* Notification Items */}
			<div className="flex flex-col gap-2">
				{filtered.map((item) => (
					<button
						key={item.id}
						type="button"
						onClick={() => markNotificationRead(item.id)}
						className={cn(
							"flex w-full items-start justify-between gap-3 rounded-[18px] border p-3 text-left transition-colors",
							item.kind === "inflow" && item.unread
								? "border-[var(--border-input-hover)] bg-brand-tint hover:bg-brand-tint/85"
								: "glass-subtle border-[var(--border-subtle)] hover:bg-glass-elevated",
						)}
					>
						<div className="flex min-w-0 items-start gap-2.5">
							<span
								className={cn(
									"mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-full",
									item.kind === "inflow" || item.kind === "check"
										? "bg-positive-glass text-positive-text"
										: "bg-neutral-glass text-foreground",
								)}
							>
								{item.kind === "inflow" ? (
									<MaterialSymbol name="north_east" size={18} />
								) : item.kind === "alert" ? (
									<MaterialSymbol name="error" size={18} />
								) : (
									<MaterialSymbol name="check" size={18} />
								)}
							</span>
							<div className="min-w-0">
								<p className="text-xs font-semibold text-foreground">{item.title}</p>
								<p className="mt-0.5 text-[11px] text-muted-foreground">{item.description}</p>
								<p className="mt-1 text-[11px] text-[var(--text-muted)]">{item.meta}</p>
							</div>
						</div>
						{item.unread && <span className="mt-1.5 size-[7px] shrink-0 rounded-full bg-primary" />}
					</button>
				))}
			</div>

			<Separator />

			<div className="flex items-center justify-between text-xs">
				<Link
					to="/settings"
					onClick={onClose}
					className="font-medium text-muted-foreground hover:text-foreground"
				>
					Notification rules
				</Link>
				<Link
					to="/transactions"
					onClick={onClose}
					className="font-semibold text-brand-link hover:underline"
				>
					View all activity →
				</Link>
			</div>
		</div>
	);
}
