import { createFileRoute } from "@tanstack/react-router";
import { LandingPage, landingHead } from "@/components/landing-page";

export const Route = createFileRoute("/uk-europe/web-development")({
  component: () => <LandingPage path="/uk-europe/web-development" />,
  head: () => landingHead("/uk-europe/web-development"),
});
