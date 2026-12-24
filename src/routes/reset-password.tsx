import { createFileRoute } from "@tanstack/react-router";
import { PasswordScreen } from "@/components/site/PasswordScreen";
import { pageHead } from "@/lib/seo";
export const Route = createFileRoute("/reset-password")({ head: () => pageHead("Reset password", "Set a new password for your Bar w Bhar account."), component: () => <PasswordScreen reset /> });
