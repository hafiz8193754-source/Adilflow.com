import { createFileRoute } from "@tanstack/react-router";
import { LandingPage, landingHead } from "@/components/landing-page";

export const Route = createFileRoute("/dubai/web-development")({
  component: () => <LandingPage path="/dubai/web-development" />,
  head: () => landingHead("/dubai/web-development"),
});
