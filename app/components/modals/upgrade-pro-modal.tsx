import { cn } from "cn";
import { useState } from "react";
import { Icon3D } from "~/components/brand";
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
import { MaterialSymbol } from "~/components/ui/material-symbol";
import { toast } from "~/components/ui/toast";
import { useFinlyActions, useFinlyAppMeta, useFinlyOverlays } from "~/lib/finly-context";

export function UpgradeProModal() {
	const { upgradeModalOpen } = useFinlyOverlays();
	const { planTier } = useFinlyAppMeta();
	const { setUpgradeModalOpen, setPlanTier } = useFinlyActions();
	const [yearly, setYearly] = useState(true);

	const proPrice = yearly ? "$19" : "$24";
	const teamPrice = yearly ? "$39" : "$49";

	return (
		<Dialog open={upgradeModalOpen} onOpenChange={setUpgradeModalOpen}>
			<DialogContent
				showCloseButton={false}
				className="flex max-h-[90dvh] flex-col gap-0 overflow-hidden p-0 sm:max-w-[820px]"
			>
				<DialogHeader className="flex shrink-0 flex-row items-start justify-between gap-4 px-7 pt-7 pb-4">
					<div>
						<Badge variant="positive">PRO PLAN</Badge>
						<DialogTitle className="mt-2 type-h2 text-foreground">
							Upgrade your Finly workspace
						</DialogTitle>
						<DialogDescription className="mt-1">
							Get cashflow forecasts, unlimited bank sync, and automatic tax reserves.
						</DialogDescription>
					</div>
					<DialogClose render={<Button variant="secondary" size="xs" />}>Esc</DialogClose>
				</DialogHeader>

				<div className="finly-scrollbar mr-2 flex min-h-0 flex-1 flex-col gap-5 overflow-y-auto pt-1 pr-[14px] pb-7 pl-7">
					{/* Cadence Toggle */}
					<div className="flex justify-center">
						<div className="glass-subtle inline-flex items-center gap-1 rounded-full border border-[var(--border-subtle)] p-1">
							<button
								type="button"
								onClick={() => setYearly(false)}
								className={cn(
									"rounded-full px-4 py-1.5 text-xs font-semibold transition-colors",
									!yearly
										? "bg-primary text-primary-foreground shadow-[0_6px_16px_var(--shadow-card)]"
										: "text-muted-foreground hover:text-foreground",
								)}
							>
								Monthly
							</button>
							<button
								type="button"
								onClick={() => setYearly(true)}
								className={cn(
									"rounded-full px-4 py-1.5 text-xs font-semibold transition-colors",
									yearly
										? "bg-primary text-primary-foreground shadow-[0_6px_16px_var(--shadow-card)]"
										: "text-muted-foreground hover:text-foreground",
								)}
							>
								Yearly · Save 20%
							</button>
						</div>
					</div>

					{/* 3 Plan Cards */}
					<div className="grid grid-cols-1 gap-4 md:grid-cols-3">
						{/* Starter */}
						<div className="glass-subtle flex flex-col justify-between gap-5 rounded-[24px] border border-[var(--border-subtle)] p-5">
							<div>
								<div className="flex items-center justify-between">
									<h4 className="type-h3 text-foreground">Starter</h4>
									<Badge variant="neutral">Active</Badge>
								</div>
								<div className="mt-3 flex items-baseline gap-1">
									<span className="type-kpi-hero text-foreground">$0</span>
									<span className="text-xs text-muted-foreground">/ month</span>
								</div>
								<ul className="mt-4 flex flex-col gap-2 text-xs text-muted-foreground">
									<li>• 1 workspace &amp; CSV ledger</li>
									<li>• Up to 10 invoices / month</li>
									<li>• Standard 12-month cashflow</li>
									<li>• Offline backup</li>
								</ul>
							</div>
							<Button variant="secondary" disabled className="w-full">
								Current Plan
							</Button>
						</div>

						{/* Finly Pro */}
						<div className="glass-elevated glass-rim relative flex flex-col justify-between gap-5 rounded-[24px] border border-primary/30 bg-brand-tint/40 p-5">
							<div>
								<div className="flex items-center justify-between gap-2">
									<h4 className="type-h3 text-foreground">Finly Pro</h4>
									<Icon3D name="growth-rocket" size={32} />
								</div>
								<div className="mt-2 flex items-baseline gap-1">
									<span className="type-kpi-hero text-foreground">{proPrice}</span>
									<span className="text-xs text-muted-foreground">
										/ mo · {yearly ? "billed yearly" : "billed monthly"}
									</span>
								</div>
								<ul className="mt-4 flex flex-col gap-2 text-xs text-foreground">
									<li>• Unlimited live bank feeds</li>
									<li>• Smart insights &amp; runway</li>
									<li>• Auto 11% tax reserve</li>
									<li>• Unlimited invoices &amp; links</li>
								</ul>
							</div>
							<Button
								className="w-full"
								onClick={() => {
									setPlanTier("PRO");
									setUpgradeModalOpen(false);
									toast.add({
										title: "Upgraded to PRO plan",
										description: "Cashflow forecasts and unlimited bank feeds unlocked.",
										type: "success",
									});
								}}
							>
								{planTier === "PRO" ? "Active Plan" : "Upgrade to Pro →"}
							</Button>
						</div>

						{/* Studio Team */}
						<div className="glass-subtle flex flex-col justify-between gap-5 rounded-[24px] border border-[var(--border-subtle)] p-5">
							<div>
								<div className="flex items-center justify-between gap-2">
									<h4 className="type-h3 text-foreground">Studio Team</h4>
									<MaterialSymbol name="group" size={22} className="text-foreground" />
								</div>
								<div className="mt-3 flex items-baseline gap-1">
									<span className="type-kpi-hero text-foreground">{teamPrice}</span>
									<span className="text-xs text-muted-foreground">/ mo · up to 5 seats</span>
								</div>
								<ul className="mt-4 flex flex-col gap-2 text-xs text-muted-foreground">
									<li>• Everything in Finly Pro</li>
									<li>• Up to 5 studio members</li>
									<li>• Read-only bookkeeper portal</li>
									<li>• Multi-currency sync</li>
								</ul>
							</div>
							<Button
								variant="outline"
								className="w-full"
								onClick={() => {
									setPlanTier("TEAM");
									setUpgradeModalOpen(false);
									toast.add({
										title: "Upgraded to Studio Team",
										description: "Invite up to 5 collaborators from Settings.",
										type: "success",
									});
								}}
							>
								{planTier === "TEAM" ? "Active Plan" : "Start Studio Trial"}
							</Button>
						</div>
					</div>

					<div className="flex items-center justify-center gap-2 text-xs text-muted-foreground">
						<MaterialSymbol name="lock" size={16} className="text-brand-link" />
						<span>14-day free trial · Cancel anytime · Offline backup included</span>
					</div>
				</div>
			</DialogContent>
		</Dialog>
	);
}
