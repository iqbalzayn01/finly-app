import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { AuthCenteredShell, PasswordStrengthMeter } from "~/components/finly/auth-chrome";
import { Button } from "~/components/ui/button";
import { Field, FieldGroup, FieldLabel } from "~/components/ui/field";
import { Input } from "~/components/ui/input";
import { toast } from "~/components/ui/toast";

export function meta() {
	return [{ title: "Finly — Reset Password" }];
}

export default function ResetPasswordPage() {
	const navigate = useNavigate();
	const [email, setEmail] = useState("nadia.putri@studio.id");
	const [password, setPassword] = useState("Finly2026Sage!");
	const [confirm, setConfirm] = useState("Finly2026Sage!");

	const mismatch = confirm.length > 0 && confirm !== password;

	const handleSubmit = (e: React.FormEvent) => {
		e.preventDefault();
		if (mismatch) return;
		toast.add({
			title: "Password updated",
			description: "You can now sign in with your new password.",
			type: "success",
		});
		navigate("/auth/sign-in");
	};

	return (
		<AuthCenteredShell trustText="Protected with email verification">
			<form onSubmit={handleSubmit} className="flex flex-col gap-5">
				<div>
					<h1 className="type-h2 text-foreground">Create a new password</h1>
					<p className="mt-1.5 text-xs text-muted-foreground">
						Reset credentials for your Finly workspace account.
					</p>
				</div>

				<FieldGroup className="gap-3.5">
					<Field>
						<FieldLabel htmlFor="rp-email">Account Email</FieldLabel>
						<Input
							id="rp-email"
							type="email"
							value={email}
							onChange={(e) => setEmail(e.target.value)}
							required
						/>
					</Field>
					<Field>
						<FieldLabel htmlFor="rp-pass">New Password</FieldLabel>
						<Input
							id="rp-pass"
							type="password"
							value={password}
							onChange={(e) => setPassword(e.target.value)}
							required
						/>
					</Field>
					<Field data-invalid={mismatch || undefined}>
						<FieldLabel htmlFor="rp-confirm">Confirm New Password</FieldLabel>
						<Input
							id="rp-confirm"
							type="password"
							value={confirm}
							onChange={(e) => setConfirm(e.target.value)}
							aria-invalid={mismatch || undefined}
							required
						/>
						{mismatch && <p className="text-xs text-muted-foreground">Passwords must match.</p>}
					</Field>
				</FieldGroup>

				<PasswordStrengthMeter password={password} />

				<Button type="submit" disabled={mismatch} className="w-full">
					Update Password &amp; Sign In
				</Button>

				<p className="text-center text-xs text-muted-foreground">
					Remembered your password?{" "}
					<Link to="/auth/sign-in" className="font-semibold text-brand-link hover:underline">
						Sign in
					</Link>
				</p>
			</form>
		</AuthCenteredShell>
	);
}
