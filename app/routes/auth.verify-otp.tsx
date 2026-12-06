import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router";
import { AuthCenteredShell } from "~/components/finly/auth-chrome";
import { Button } from "~/components/ui/button";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "~/components/ui/input-otp";
import { toast } from "~/components/ui/toast";

export function meta() {
	return [{ title: "Finly — Verify Your Email" }];
}

export default function VerifyOtpPage() {
	const navigate = useNavigate();
	const [code, setCode] = useState("4829");
	const [secondsLeft, setSecondsLeft] = useState(45);

	useEffect(() => {
		if (secondsLeft <= 0) return;
		const timer = window.setInterval(() => setSecondsLeft((s) => Math.max(0, s - 1)), 1000);
		return () => window.clearInterval(timer);
	}, [secondsLeft]);

	const handleSubmit = (e: React.FormEvent) => {
		e.preventDefault();
		toast.add({
			title: "Email verified",
			description: "Choose your Finly workspace role and currency.",
			type: "success",
		});
		navigate("/auth/onboarding");
	};

	const mm = String(Math.floor(secondsLeft / 60)).padStart(2, "0");
	const ss = String(secondsLeft % 60).padStart(2, "0");

	return (
		<AuthCenteredShell trustText="Email Verification · Custom Workspaces">
			<form onSubmit={handleSubmit} className="flex flex-col gap-5">
				<div>
					<h1 className="type-h2 text-foreground">Verify your email</h1>
					<p className="mt-1.5 text-xs text-muted-foreground">
						Enter the 6-digit code sent to n***a@studio.id ·{" "}
						<Link to="/auth/sign-up" className="font-semibold text-brand-link hover:underline">
							Change email
						</Link>
					</p>
				</div>

				<div className="flex justify-center py-1">
					<InputOTP maxLength={6} value={code} onChange={setCode}>
						<InputOTPGroup>
							<InputOTPSlot index={0} />
							<InputOTPSlot index={1} />
							<InputOTPSlot index={2} />
							<InputOTPSlot index={3} />
							<InputOTPSlot index={4} />
							<InputOTPSlot index={5} />
						</InputOTPGroup>
					</InputOTP>
				</div>

				<div className="text-center text-xs text-muted-foreground tabular-nums">
					{secondsLeft > 0 ? (
						<span>
							Resend code in {mm}:{ss}
						</span>
					) : (
						<button
							type="button"
							onClick={() => {
								setSecondsLeft(45);
								toast.add({ title: "Verification code resent", type: "info" });
							}}
							className="font-semibold text-brand-link hover:underline"
						>
							Resend verification code
						</button>
					)}
				</div>

				<Button type="submit" className="w-full">
					Verify &amp; Continue
				</Button>
			</form>
		</AuthCenteredShell>
	);
}
