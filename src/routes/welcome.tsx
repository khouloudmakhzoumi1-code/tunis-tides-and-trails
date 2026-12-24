import { createFileRoute } from "@tanstack/react-router";
import { WelcomeExperience } from "@/components/site/WelcomeExperience";
import { pageHead } from "@/lib/seo";
export const Route = createFileRoute("/welcome")({ head: () => pageHead("Welcome", "Between land and sea, discover your next outdoor adventure in Tunis with Bar w Bhar."), component: WelcomeExperience });
