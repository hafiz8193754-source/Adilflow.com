import { createFileRoute } from "@tanstack/react-router";
import { LegalBlock, LegalPage, legalLinkClass } from "@/components/legal-page";
import { pageHead } from "@/lib/seo";
import { site } from "@/lib/site";

export const Route = createFileRoute("/terms")({
  component: TermsPage,
  head: () =>
    pageHead({
      title: "Terms of Service — Adilflow",
      description:
        "Terms for project work commissioned from Adilflow: scope, quotes, payment, ownership on full payment, confidentiality, liability and ending an engagement.",
      path: "/terms",
    }),
});

export function TermsPage() {
  return (
    <LegalPage
      kicker="Legal"
      title="Terms of Service"
      lede="These terms cover project work you commission from Adilflow. They are a general template, not legal advice. A written proposal overrides them where the two differ."
    >
      <LegalBlock title="Who you are contracting with">
        <p>
          You are contracting with Muhammad Adil, trading as Adilflow. Contact{" "}
          <a href={`mailto:${site.email}`} className={legalLinkClass}>
            {site.email}
          </a>{" "}
          or WhatsApp {site.phoneDisplay}. Work is delivered remotely.
        </p>
      </LegalBlock>
      <LegalBlock title="Scope">
        <p>
          A written scope is agreed before work starts. It describes the deliverables, the
          assumptions, and what is out of scope. Changes after that are a change request: we agree
          the extra work and any effect on time or fee before it begins. Advice on a call or in
          chat is not a scope until it is written into the proposal.
        </p>
      </LegalBlock>
      <LegalBlock title="Quotes and payment">
        <p>
          There is no public price list. Each engagement is quoted after a short conversation, as a
          fixed project fee, a monthly retainer, or both. Ad spend on Google, Meta and other
          platforms is billed by those platforms and is not part of the management fee.
        </p>
        <p>
          Work starts after you accept the proposal in writing and pay the first milestone stated
          in it. Later milestones are invoiced as the proposal describes. Invoices are due on the
          date they state. Payment methods offered are bank transfer, Wise or Payoneer.
        </p>
      </LegalBlock>
      <LegalBlock title="Intellectual property">
        <p>
          On full payment you own the custom code, designs, copy created for the project, and the
          accounts and domains that the proposal says transfer to you. Until the final invoice is
          paid, Adilflow keeps those rights and may withhold handover.
        </p>
        <p>
          Third-party tools, fonts, stock photos, themes and libraries stay under their own
          licences. Pre-existing tools and methods Adilflow already uses stay with Adilflow; you
          receive a licence to use them as part of the delivered work.
        </p>
      </LegalBlock>
      <LegalBlock title="Your materials">
        <p>
          You confirm you have the right to supply the content, logos, logins and data you send.
          You will give timely feedback. Delays in feedback or access move the timeline by the same
          amount.
        </p>
      </LegalBlock>
      <LegalBlock title="Confidentiality">
        <p>
          Each party keeps the other’s non-public information confidential and uses it only for the
          engagement. This does not cover information that is already public, independently
          developed, or required to be disclosed by law. Client credentials are used only to do the
          work and are not shared for any other purpose.
        </p>
      </LegalBlock>
      <LegalBlock title="Liability">
        <p>
          The website, chat and published case studies are descriptions of services, not a promise
          of a particular ranking, return or revenue. Results depend on the offer, the market and
          the budget.
        </p>
        <p>
          Nothing in these terms limits liability that cannot legally be limited. Otherwise,
          Adilflow’s total liability for a project is capped at the fees you paid for that project
          in the three months before the claim. Adilflow is not liable for lost profits, lost ad
          spend, or indirect or consequential loss.
        </p>
      </LegalBlock>
      <LegalBlock title="Ending the work">
        <p>
          Either party can end an engagement in writing if the other materially breaks these terms
          and does not fix it within 14 days of notice. You may also stop a project for convenience
          by written notice; you pay for work done up to that date and for any third-party costs
          already incurred. On ending, each party returns or deletes the other’s confidential
          material, except for records that must be kept.
        </p>
      </LegalBlock>
      <LegalBlock title="Governing terms">
        <p>
          These terms and the proposal form the agreement. If they conflict, the proposal wins for
          that project. They do not name a court or a country. If a dispute cannot be resolved by
          discussion, the parties will agree a governing law and forum in writing before either
          starts a claim. If they cannot agree, the question is decided by the rules that apply to
          the place where the claimant is established, without treating that as a choice already
          made here.
        </p>
      </LegalBlock>
    </LegalPage>
  );
}
