import { cn } from "cn";
import { ArrowDownLeftIcon, ArrowUpRightIcon, BellIcon, CheckIcon } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router";
import { Badge } from "~/components/ui/badge";
import { Button } from "~/components/ui/button";
import {
	Drawer,
	DrawerContent,
	DrawerDescription,
	DrawerHeader,
	DrawerTitle,
} from "~/components/ui/drawer";
import { Popover, PopoverContent, PopoverTrigger } from "~/components/ui/popover";
import { Separator } from "~/components/ui/separator";
import { useIsMobile } from "~/hooks/use-mobile";
import { useFinly } from "~/lib/finly-context";

export function NotificationsControl({ buttonSize = "icon" }: { buttonSize?: "icon" | "icon-lg" }) {
	const { notifications, unreadCount, markNotificationRead, markAllNotificationsRead } = useFinly();
	const isMobile = useIsMobile();
	const [open, setOpen] = useState(false);
	const [tab, setTab] = useState<"All" | "Invoices" | "Cashflow">("All");

	const filtered = notifications.filter((n) => (tab === "All" ? true : n.category === tab));

	const body = (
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
			<div className="glass-subtle inline-flex w-full items-center gap-1 rounded-full border border-[var(--border-subtle)] p-1">
				{(["All", "Invoices", "Cashflow"] as const).map((t) => {
					const count =
						t === "All"
							? notifications.length
							: notifications.filter((n) => n.category === t).length;
					const active = tab === t;
					return (
						<button
							key={t}
							type="button"
							onClick={() => setTab(t)}
							className={cn(
								"flex-1 rounded-full px-2.5 py-1 text-xs font-semibold transition-colors",
								active
									? "glass-elevated text-foreground"
									: "text-muted-foreground hover:text-foreground",
							)}
						>
							{t} ({count})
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
						className="glass-subtle flex w-full items-start justify-between gap-3 rounded-[18px] border border-[var(--border-subtle)] p-3 text-left transition-colors hover:bg-glass-elevated"
					>
						<div className="flex min-w-0 items-start gap-2.5">
							<span
								className={cn(
									"mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-full",
									item.kind === "inflow"
										? "bg-positive-glass text-positive-text"
										: "bg-neutral-glass text-foreground",
								)}
							>
								{item.kind === "inflow" ? (
									<ArrowUpRightIcon className="size-4" />
								) : item.kind === "alert" ? (
									<ArrowDownLeftIcon className="size-4" />
								) : (
									<CheckIcon className="size-4" />
								)}
							</span>
							<div className="min-w-0">
								<p className="text-xs font-semibold text-foreground">{item.title}</p>
								<p className="mt-0.5 text-[11px] text-muted-foreground">{item.description}</p>
								<p className="mt-1 text-[11px] text-[var(--text-muted)]">{item.meta}</p>
							</div>
						</div>
						{item.unread && <span className="mt-1.5 size-2 shrink-0 rounded-full bg-primary" />}
					</button>
				))}
			</div>

			<Separator />

			<div className="flex items-center justify-between text-xs">
				<Link
					to="/settings"
					onClick={() => setOpen(false)}
					className="font-medium text-muted-foreground hover:text-foreground"
				>
					Notification rules
				</Link>
				<Link
					to="/transactions"
					onClick={() => setOpen(false)}
					className="font-semibold text-brand-link hover:underline"
				>
					View all activity →
				</Link>
			</div>
		</div>
	);

	const triggerButton = (
		<Button
			variant="outline"
			size={buttonSize}
			aria-label="Open notifications"
			className="relative rounded-full"
			onClick={isMobile ? () => setOpen(true) : undefined}
		>
			<BellIcon />
			{unreadCount > 0 && (
				<span
					aria-hidden="true"
					className="absolute top-2 right-2 size-2 rounded-full bg-primary ring-2 ring-background"
				/>
			)}
		</Button>
	);

	if (isMobile) {
		return (
			<>
				{triggerButton}
				<Drawer open={open} onOpenChange={setOpen} showSwipeHandle>
					<DrawerContent className="px-5 pt-2 pb-6">
						<DrawerHeader className="sr-only">
							<DrawerTitle>Notifications</DrawerTitle>
							<DrawerDescription>Recent invoice and cashflow alerts</DrawerDescription>
						</DrawerHeader>
						{body}
					</DrawerContent>
				</Drawer>
			</>
		);
	}

	return (
		<Popover open={open} onOpenChange={setOpen}>
			<PopoverTrigger render={triggerButton} />
			<PopoverContent align="end" sideOffset={10} className="w-[370px] p-4">
				{body}
			</PopoverContent>
		</Popover>
	);
}
