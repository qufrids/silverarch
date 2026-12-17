import { createPageMetadata } from "@/lib/metadata";
import type { Metadata } from "next";

export const metadata: Metadata = createPageMetadata({
  title: "Refund Policy",
  description:
    "SilverArch Refund Policy — terms covering deposits, cancellations, and refunds for digital services.",
  path: "/refund",
});

export default function RefundPolicyPage() {
  return (
    <div className="pb-24 pt-32">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <h1 className="mb-4 text-4xl font-bold tracking-tight text-foreground">
          Refund Policy
        </h1>
        <p className="mb-12 text-sm text-muted-foreground">
          Last updated: December 2025
        </p>

        <div className="prose prose-neutral dark:prose-invert max-w-none space-y-8 text-foreground/80">
          <section>
            <h2 className="mb-3 text-xl font-semibold text-foreground">
              1. Overview
            </h2>
            <p>
              Silver Arch LLC (&ldquo;SilverArch&rdquo;, &ldquo;we&rdquo;,
              &ldquo;us&rdquo;, or &ldquo;our&rdquo;) provides digital services
              including software development, website development, mobile
              application development, SaaS development, UI/UX design, IT
              consultancy, and related digital services. Because our services
              are delivered digitally and involve the investment of skilled
              labor from the moment work begins, our refund policy reflects the
              nature of custom digital work.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-semibold text-foreground">
              2. Deposits
            </h2>
            <p>
              All projects require a deposit (typically 50% of the agreed
              project fee) before work commences. Deposits are
              non-refundable once work has begun, as they cover initial
              discovery, planning, design research, and resource allocation
              performed on behalf of the client.
            </p>
            <p className="mt-3">
              If Silver Arch LLC is unable to begin the project due to reasons
              solely within our control, the full deposit will be refunded
              within 10 business days.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-semibold text-foreground">
              3. Project Cancellation
            </h2>
            <p>
              Either party may cancel a project by providing written notice.
              In the event of cancellation:
            </p>
            <ul className="mt-3 list-disc space-y-2 pl-6">
              <li>
                All work completed up to the point of cancellation is
                billable at the agreed project rate.
              </li>
              <li>
                If the amount already paid by the client exceeds the value
                of work completed, the difference will be refunded within
                10 business days.
              </li>
              <li>
                If the value of work completed exceeds the amount already
                paid, the client will be invoiced for the outstanding
                balance.
              </li>
              <li>
                All deliverables produced and paid for in full will be
                transferred to the client upon completion of final payment.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-semibold text-foreground">
              4. Milestone-Based Projects
            </h2>
            <p>
              For projects structured around milestones, each milestone
              payment is non-refundable once the corresponding milestone has
              been approved or accepted by the client. Approval may be
              provided in writing, by email, or by verbal confirmation
              documented by our team.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-semibold text-foreground">
              5. Revisions & Dissatisfaction
            </h2>
            <p>
              We are committed to client satisfaction. If you are
              dissatisfied with any deliverable, please contact us within
              7 days of delivery so we can address your concerns. Each
              project includes a defined number of revision rounds as
              specified in the agreed proposal or statement of work.
            </p>
            <p className="mt-3">
              Requests for revisions that fall within the agreed scope will
              be honored at no additional charge. Requests that extend
              beyond the agreed scope will be scoped and quoted separately.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-semibold text-foreground">
              6. Defects & Bug Fixes
            </h2>
            <p>
              Silver Arch LLC provides a 30-day post-launch support period
              for bugs or defects directly attributable to our work. Issues
              reported within this window will be resolved at no additional
              cost. This does not apply to issues caused by third-party
              services, client modifications, or hosting/infrastructure
              changes made after project delivery.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-semibold text-foreground">
              7. No Physical Products
            </h2>
            <p>
              Silver Arch LLC delivers services entirely in digital form.
              We do not ship physical products. Accordingly, no physical
              returns are applicable. See our{" "}
              <a href="/shipping" className="text-purple-400 underline">
                Shipping &amp; Returns Policy
              </a>{" "}
              for further detail on digital delivery.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-semibold text-foreground">
              8. How to Request a Refund
            </h2>
            <p>
              To request a refund or discuss a billing concern, please
              contact us at the details below. We aim to respond to all
              refund requests within 3 business days.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-semibold text-foreground">
              9. Contact Us
            </h2>
            <p>
              Questions about this Refund Policy should be directed to:
            </p>
            <div className="mt-3 rounded-xl border border-border bg-card p-4 text-sm">
              <p className="font-semibold text-foreground">Silver Arch LLC</p>
              <p>23038 Brooksbank Square</p>
              <p>Brambleton, VA 20148</p>
              <p>United States</p>
              <p className="mt-2">
                Email:{" "}
                <a
                  href="mailto:support@silverarch.llc"
                  className="text-purple-400 underline"
                >
                  support@silverarch.llc
                </a>
              </p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
