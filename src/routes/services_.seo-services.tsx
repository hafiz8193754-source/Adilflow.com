import { createFileRoute } from "@tanstack/react-router";
import { LandingPage } from "@/components/landing-page";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/services_/seo-services")({
  component: () => <LandingPage path="/services/seo-services" />,
  head: () =>
    pageHead({
      title: "SEO Services That Bring Leads, Not Just Traffic | Adilflow",
      description:
        "Technical SEO audits, local SEO and Google Business Profile, and content plans, with monthly Search Console and GA4 reporting. Get a custom quote.",
      path: "/services/seo-services",
    }),
});
