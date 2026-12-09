import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router";
import { Icon3D, StatusPill } from "~/components/brand";
import { CashflowChartSkeleton } from "~/components/charts/cashflow-chart-skeleton";
import { LazyCashflowCapsuleChart } from "~/components/charts/lazy-cashflow-chart";
import { Button } from "~/components/ui/button";
import { Field, FieldGroup, FieldLabel } from "~/components/ui/field";
import { Input } from "~/components/ui/input";
import { AuthSplitLayout, PasswordStrengthMeter } from "~/layouts/auth-layout";
import { DASHBOARD_CASHFLOW_12M } from "~/lib/finly-data";

function DesktopSignUpPreviewChart() {
	const [isDesktop, setIsDesktop] = useState(false);

	useEffect(() => {
		const mql = window.matchMedia("(min-width: 1024px)");
		setIsDesktop(mql.matches);
		const onChange = (e: MediaQueryListEvent) => setIsDesktop(e.matches);
		mql.addEventListener("change", onChange);
		return () => mql.removeEventListener("change", onChange);
	}, []);

	if (!isDesktop) {
		return <CashflowChartSkeleton compact className="glass-elevated p-5" />;
	}

	return (
		<LazyCashflowCapsuleChart
			data={DASHBOARD_CASHFLOW_12M}
			compact
			className="glass-elevated p-5"
		/>
	);
}

export function meta() {
	return [{ title: "Finly — Create Account" }];
}

export default function SignUpPage() {
	const navigate = useNavigate();
	const [fullName, setFullName] = useState("Nadia Putri");
	const [email, setEmail] = useState("nadia.putri@studio.id");
	const [password, setPassword] = useState("Finly2026Sage");

	const handleSubmit = (e: React.FormEvent) => {
		e.preventDefault();
		navigate(`/auth/verify-otp?email=${encodeURIComponent(email)}`);
	};

	return (
		<AuthSplitLayout
			left={
				<form onSubmit={handleSubmit} className="flex flex-col gap-5">
					<div>
						<h1 className="type-h1 text-foreground">Create your Finly account</h1>
						<p className="mt-1.5 type-body text-muted-foreground">
							Start tracking cashflow, 11% VAT reserves &amp; client invoices.
						</p>
					</div>

					<FieldGroup className="gap-4">
						<Field>
							<FieldLabel htmlFor="su-name">Full Name</FieldLabel>
							<Input
								id="su-name"
								value={fullName}
								onChange={(e) => setFullName(e.target.value)}
								required
							/>
						</Field>
						<Field>
							<FieldLabel htmlFor="su-email">Work Email</FieldLabel>
							<Input
								id="su-email"
								type="email"
								value={email}
								onChange={(e) => setEmail(e.target.value)}
								required
							/>
						</Field>
						<Field>
							<FieldLabel htmlFor="su-password">Create Password</FieldLabel>
							<Input
								id="su-password"
								type="password"
								value={password}
								onChange={(e) => setPassword(e.target.value)}
								required
							/>
						</Field>
					</FieldGroup>

					<PasswordStrengthMeter password={password} />

					<Button type="submit" className="w-full">
						Continue to Verification →
					</Button>

					<p className="text-center text-xs text-muted-foreground">
						Already have an account?{" "}
						<Link to="/auth/sign-in" className="font-semibold text-brand-link hover:underline">
							Sign in
						</Link>
					</p>
				</form>
			}
			right={
				<>
					<div className="flex flex-col items-start gap-2.5">
						<StatusPill tone="positive" dot>
							Studio &amp; Freelancer Ready
						</StatusPill>
						<h2 className="type-h2 text-foreground">
							Real-time cashflow, VAT reserves &amp; client invoices.
						</h2>
					</div>

					<DesktopSignUpPreviewChart />

					<div className="grid grid-cols-2 gap-4">
						<div className="glass-subtle rounded-[22px] border border-[var(--border-subtle)] p-4">
							<div className="flex items-center justify-between">
								<Icon3D name="piggy-vault" size={44} />
								<StatusPill tone="positive">Auto 11% VAT</StatusPill>
							</div>
							<h3 className="mt-2 text-sm font-semibold text-foreground">Smart Tax Vault</h3>
							<p className="mt-1 text-xs text-muted-foreground">
								Sets aside income &amp; VAT reserves automatically on every payment.
							</p>
						</div>

						<div className="glass-subtle rounded-[22px] border border-[var(--border-subtle)] p-4">
							<div className="flex items-center justify-between">
								<Icon3D name="paid-invoice" size={44} />
								<StatusPill tone="positive">92% Settled</StatusPill>
							</div>
							<h3 className="mt-2 text-sm font-semibold text-foreground">Client Invoices</h3>
							<p className="mt-1 text-xs text-muted-foreground">
								Export clean PDFs and track draft, pending &amp; paid client statuses.
							</p>
						</div>
					</div>

					<div className="flex justify-center">
						<div className="glass-subtle inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] px-4 py-2 text-xs text-muted-foreground">
							<Icon3D name="security-shield" size={18} />
							<span>Email Verification · Custom Workspaces · Private &amp; Secure</span>
						</div>
					</div>
				</>
			}
		/>
	);
}
