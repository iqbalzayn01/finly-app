import { cn } from "cn";
import { useState } from "react";
import { useNavigate } from "react-router";
import { Button } from "~/components/ui/button";
import { Field, FieldLabel } from "~/components/ui/field";
import { Input } from "~/components/ui/input";
import { AuthCenteredLayout } from "~/layouts/auth-layout";
import { useFinlyActions } from "~/lib/finly-context";
import { CURRENCY_OPTIONS, type CurrencyCode } from "~/lib/finly-data";

export function meta() {
	return [{ title: "Finly — Workspace & Currency Setup" }];
}

export default function OnboardingPage() {
	const navigate = useNavigate();
	const { createWorkspace, signInSession } = useFinlyActions();
	const [workspaceName, setWorkspaceName] = useState("Northstar Studio");
	const [currency, setCurrency] = useState<CurrencyCode>("USD");

	const handleSubmit = (e: React.FormEvent) => {
		e.preventDefault();
		signInSession();
		createWorkspace(workspaceName, currency);
		navigate("/");
	};

	return (
		<AuthCenteredLayout
			maxWidthClass="max-w-[760px]"
			trustText="Email Verification · Custom Workspaces · Private & Secure"
		>
			<form onSubmit={handleSubmit} className="flex flex-col gap-6">
				<h1 className="type-h1 text-foreground">Set up your workspace</h1>

				<Field>
					<FieldLabel htmlFor="ob-name">Workspace / Brand Name</FieldLabel>
					<Input
						id="ob-name"
						value={workspaceName}
						onChange={(e) => setWorkspaceName(e.target.value)}
						required
					/>
				</Field>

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

				<Button type="submit" className="w-full">
					Launch Finly Workspace →
				</Button>
			</form>
		</AuthCenteredLayout>
	);
}
