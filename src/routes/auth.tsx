import { createFileRoute } from "@tanstack/react-router";
import { AuthScreen } from "@/components/site/AuthScreen";
import { pageHead } from "@/lib/seo";
export const Route = createFileRoute("/auth")({ head: () => pageHead("Login", "Sign in to Bar w Bhar and continue your Tunis adventure."), component: () => <AuthScreen /> });
