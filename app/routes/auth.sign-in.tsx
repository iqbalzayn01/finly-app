import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { Icon3D, StatusPill } from "~/components/brand";
import { Button } from "~/components/ui/button";
import { Checkbox } from "~/components/ui/checkbox";
import { Field, FieldGroup, FieldLabel } from "~/components/ui/field";
import { Input } from "~/components/ui/input";
import { MaterialSymbol } from "~/components/ui/material-symbol";
import { toast } from "~/components/ui/toast";
import { AuthSplitLayout } from "~/layouts/auth-layout";
import { useFinlyActions } from "~/lib/finly-context";

export function meta() {
	return [{ title: "Finly — Sign In" }];
}

export default function SignInPage() {
	const navigate = useNavigate();
	const { signInSession } = useFinlyActions();
	const [email, setEmail] = useState("clara.bennett@studio.co");
	const [password, setPassword] = useState("Finly2026Sage!");
	const [remember, setRemember] = useState(true);

	const handleSubmit = (e: React.FormEvent) => {
		e.preventDefault();
		signInSession();
		toast.add({
			title: "Welcome back, Clara",
			description: "Signed in to Northstar Studio.",
			type: "success",
		});
		navigate("/");
	};

	const handleSocialSignIn = () => {
		signInSession();
		navigate("/");
	};

	return (
		<AuthSplitLayout
			left={
				<form onSubmit={handleSubmit} className="flex flex-col gap-5">
					<div>
						<h1 className="type-h1 text-foreground">Sign in to Finly</h1>
						<p className="mt-1.5 type-body text-muted-foreground">
							Track income, expenses, and invoices in one place.
						</p>
					</div>

					<FieldGroup className="gap-4">
						<Field>
							<FieldLabel htmlFor="si-email">Email Address</FieldLabel>
							<Input
								id="si-email"
								type="email"
								value={email}
								onChange={(e) => setEmail(e.target.value)}
								required
							/>
						</Field>
						<Field>
							<FieldLabel htmlFor="si-password">Password</FieldLabel>
							<Input
								id="si-password"
								type="password"
								value={password}
								onChange={(e) => setPassword(e.target.value)}
								required
							/>
						</Field>
					</FieldGroup>

					<div className="flex items-center justify-between gap-2 text-xs">
						<label
							htmlFor="si-remember"
							className="inline-flex cursor-pointer items-center gap-2 text-muted-foreground"
						>
							<Checkbox
								id="si-remember"
								checked={remember}
								onCheckedChange={(checked) => setRemember(Boolean(checked))}
							/>
							<span>Remember me for 30 days</span>
						</label>
						<Link
							to="/auth/reset-password"
							className="font-semibold text-brand-link hover:underline"
						>
							Forgot password?
						</Link>
					</div>

					<Button type="submit" className="w-full">
						Sign In
					</Button>

					<div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
						<Button type="button" variant="outline" onClick={handleSocialSignIn}>
							Continue with Google
						</Button>
						<Button type="button" variant="outline" onClick={handleSocialSignIn}>
							Continue with Apple
						</Button>
					</div>

					<p className="text-center text-xs text-muted-foreground">
						New to Finly?{" "}
						<Link to="/auth/sign-up" className="font-semibold text-brand-link hover:underline">
							Create an account
						</Link>
					</p>
				</form>
			}
			right={
				<>
					<h2 className="type-h1 text-foreground">
						Track every payment, expense, and invoice easily.
					</h2>

					<div className="grid grid-cols-2 gap-4">
						<div className="glass-elevated glass-rim flex flex-col justify-between gap-4 rounded-[24px] p-5">
							<div className="flex items-center justify-between">
								<span className="flex size-9 items-center justify-center rounded-full bg-brand-tint text-brand-link">
									<MaterialSymbol name="north_east" size={18} />
								</span>
								<StatusPill tone="positive">+14.2%</StatusPill>
							</div>
							<div className="flex items-end justify-between gap-2">
								<div>
									<p className="text-xs text-muted-foreground">Net Cashflow</p>
									<p className="mt-1 type-kpi-card text-foreground">$48,920.50</p>
									<p className="mt-1 text-xs text-muted-foreground">+14.2% this month</p>
								</div>
								<Icon3D name="coin-stack" size={48} />
							</div>
						</div>

						<div className="glass-elevated glass-rim flex flex-col justify-between gap-4 rounded-[24px] p-5">
							<div className="flex items-center justify-between">
								<span className="flex size-9 items-center justify-center rounded-full bg-brand-tint text-brand-link">
									<MaterialSymbol name="north_east" size={18} />
								</span>
								<StatusPill tone="positive">+14.2%</StatusPill>
							</div>
							<div className="flex items-end justify-between gap-2">
								<div>
									<p className="text-xs text-muted-foreground">Paid Invoices</p>
									<p className="mt-1 type-kpi-card text-foreground">$18,420.00</p>
									<p className="mt-1 text-xs text-muted-foreground">11 invoices settled</p>
								</div>
								<Icon3D name="paid-invoice" size={48} />
							</div>
						</div>
					</div>

					<div className="glass-subtle flex items-center justify-between gap-4 rounded-[20px] border border-[var(--border-subtle)] px-5 py-4">
						<div>
							<p className="text-sm font-semibold text-foreground">#FNL-2026-084 · Meridian Labs</p>
							<p className="text-xs text-muted-foreground">
								Due Dec 04, 2026 · alex.rivera@meridian.co
							</p>
						</div>
						<div className="flex items-center gap-3">
							<StatusPill tone="neutral" dot>
								Pending
							</StatusPill>
							<span className="type-table-amount text-foreground">$3,200.00</span>
						</div>
					</div>
				</>
			}
		/>
	);
}
