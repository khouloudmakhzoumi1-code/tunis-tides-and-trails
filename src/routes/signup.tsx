import { createFileRoute } from "@tanstack/react-router";
import { AuthScreen } from "@/components/site/AuthScreen";
import { pageHead } from "@/lib/seo";
export const Route = createFileRoute("/signup")({ head: () => pageHead("Create an account", "Start your land and sea adventure with Bar w Bhar."), component: () => <AuthScreen mode="signup" /> });
