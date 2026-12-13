import { index, layout, type RouteConfig, route } from "@react-router/dev/routes";

export default [
	layout("layouts/app-layout.tsx", [
		index("routes/dashboard.tsx"),
		route("transactions", "routes/transactions.tsx"),
		route("invoices", "routes/invoices.tsx"),
		route("invoices/builder", "routes/invoice-builder.tsx"),
		route("clients", "routes/clients.tsx"),
		route("analytics", "routes/analytics.tsx"),
		route("settings", "routes/settings.tsx"),
		route("empty", "routes/empty.tsx"),
		route("sync", "routes/sync.tsx"),
	]),
	route("auth/sign-in", "routes/auth.sign-in.tsx"),
	route("auth/sign-up", "routes/auth.sign-up.tsx"),
	route("auth/verify-otp", "routes/auth.verify-otp.tsx"),
	route("auth/reset-password", "routes/auth.reset-password.tsx"),
	route("auth/onboarding", "routes/auth.onboarding.tsx"),
	route(".well-known/*", "routes/well-known-devtools.ts"),
	route("*", "routes/not-found.tsx"),
] satisfies RouteConfig;
