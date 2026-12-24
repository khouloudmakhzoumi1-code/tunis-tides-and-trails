import { createFileRoute } from "@tanstack/react-router";
import { PasswordScreen } from "@/components/site/PasswordScreen";
import { pageHead } from "@/lib/seo";
export const Route = createFileRoute("/forgot-password")({ head: () => pageHead("Forgot password", "Recover your Bar w Bhar account."), component: () => <PasswordScreen /> });
