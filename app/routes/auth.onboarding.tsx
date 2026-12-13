import { cn } from "cn";
import { useState } from "react";
import { useNavigate } from "react-router";
import { Icon3D } from "~/components/brand";
import { Button } from "~/components/ui/button";
import { Field, FieldLabel } from "~/components/ui/field";
import { Input } from "~/components/ui/input";
import { MaterialSymbol } from "~/components/ui/material-symbol";
import { AuthCenteredLayout } from "~/layouts/auth-layout";
import { useFinlyActions } from "~/lib/finly-context";
import { CURRENCY_OPTIONS, type CurrencyCode, type WorkspaceRole } from "~/lib/finly-data";

export function meta() {
	return [{ title: "Finly — Workspace Role & Currency Setup" }];
}

const ROLES: {
	role: WorkspaceRole;
	title: string;
	desc: string;
	icon: "glass-wallet" | "remote-laptop" | "msme-storefront";
}[] = [
	{
		role: "Personal",
		title: "Personal",
		desc: "Salary, bills, and daily budget.",
		icon: "glass-wallet",
	},
	{
		role: "Freelancer",
		title: "Freelancer",
		desc: "Client work, expenses, and invoices.",
		icon: "remote-laptop",
	},
	{
		role: "MSME",
		title: "Micro-Business",
		desc: "Sales, receipts, and team workspaces.",
		icon: "msme-storefront",
	},
];

export default function OnboardingPage() {
	const navigate = useNavigate();
	const { createWorkspace, signInSession } = useFinlyActions();
	const [role, setRole] = useState<WorkspaceRole>("Freelancer");
	const [workspaceName, setWorkspaceName] = useState("Northstar Studio");
	const [currency, setCurrency] = useState<CurrencyCode>("USD");

	const handleSubmit = (e: React.FormEvent) => {
		e.preventDefault();
		signInSession();
		createWorkspace(workspaceName, role, currency);
		navigate("/");
	};

	return (
		<AuthCenteredLayout
			maxWidthClass="max-w-[760px]"
			trustText="Email Verification · Custom Workspaces · Private & Secure"
		>
			<form onSubmit={handleSubmit} className="flex flex-col gap-6">
				<div>
					<h1 className="type-h1 text-foreground">How will you use Finly?</h1>
					<p className="mt-1.5 type-body text-muted-foreground">
						Tailor your ledger categories, VAT presets, and invoice template in one step.
					</p>
				</div>

				{/* 3 Interactive Role Cards */}
				<div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
					{ROLES.map((item) => {
						const active = role === item.role;
						return (
							<button
								key={item.role}
								type="button"
								onClick={() => setRole(item.role)}
								className={cn(
									"flex flex-col items-start gap-2.5 rounded-[22px] border p-4 text-left transition-all",
									active
										? "border-primary bg-brand-tint"
										: "glass-subtle border-[var(--border-subtle)] hover:bg-glass-elevated",
								)}
							>
								<div className="flex w-full items-center justify-between">
									<Icon3D name={item.icon} size={40} />
									{active && <MaterialSymbol name="check" size={18} className="text-brand-link" />}
								</div>
								<div>
									<p className="text-sm font-semibold text-foreground">
										{item.title} {active ? "✓" : ""}
									</p>
									<p className="mt-0.5 text-xs text-muted-foreground">{item.desc}</p>
								</div>
							</button>
						);
					})}
				</div>

				<Field>
					<FieldLabel htmlFor="ob-name">Workspace / Brand Name</FieldLabel>
					<Input
						id="ob-name"
						value={workspaceName}
						onChange={(e) => setWorkspaceName(e.target.value)}
						required
					/>
				</Field>

				{/* Currency Selector Pills */}
				<div className="flex flex-col gap-2">
					<span className="text-xs font-medium text-muted-foreground">Default Currency</span>
					<div className="flex flex-wrap gap-2">
						{CURRENCY_OPTIONS.map((c) => {
							const active = currency === c.code;
							return (
								<button
									key={c.code}
									type="button"
									onClick={() => setCurrency(c.code)}
									className={cn(
										"h-9 rounded-full border px-4 text-xs font-semibold transition-all",
										active
											? "border-primary bg-brand-tint text-brand-link"
											: "glass-subtle border-[var(--border-subtle)] text-muted-foreground hover:text-foreground",
									)}
								>
									{c.label}
								</button>
							);
						})}
					</div>
				</div>

				<Button type="submit" className="w-full">
					Launch Finly Workspace →
				</Button>
			</form>
		</AuthCenteredLayout>
	);
}
