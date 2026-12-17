import { createPageMetadata } from "@/lib/metadata";
import type { Metadata } from "next";

export const metadata: Metadata = createPageMetadata({
  title: "Shipping & Returns",
  description:
    "SilverArch Shipping & Returns Policy — how we deliver digital services and handle delivery concerns.",
  path: "/shipping",
});

export default function ShippingReturnsPage() {
  return (
    <div className="pb-24 pt-32">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <h1 className="mb-4 text-4xl font-bold tracking-tight text-foreground">
          Shipping &amp; Returns Policy
        </h1>
        <p className="mb-12 text-sm text-muted-foreground">
          Last updated: December 2025
        </p>

        <div className="prose prose-neutral dark:prose-invert max-w-none space-y-8 text-foreground/80">
          <section>
            <h2 className="mb-3 text-xl font-semibold text-foreground">
              1. Digital Services Only
            </h2>
            <p>
              Silver Arch LLC is a digital services company. We provide
              software development, website development, mobile application
              development, SaaS development, UI/UX design, IT consultancy,
              SEO, digital marketing, and related digital services.{" "}
              <strong className="text-foreground">
                We do not sell or ship physical products.
              </strong>{" "}
              All deliverables are provided digitally, and no physical shipping
              is involved in any of our engagements.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-semibold text-foreground">
              2. How We Deliver
            </h2>
            <p>
              Deliverables are provided through digital means, including but
              not limited to:
            </p>
            <ul className="mt-3 list-disc space-y-2 pl-6">
              <li>
                Deployment to a live server, hosting environment, or cloud
                platform agreed upon with the client.
              </li>
              <li>
                Transfer of source code, design files, or assets via secure
                file-sharing tools, version control repositories (e.g.,
                GitHub), or cloud storage.
              </li>
              <li>
                Access credentials, documentation, and handover materials
                delivered by email.
              </li>
              <li>
                Live walkthroughs and training sessions conducted via video
                conferencing.
              </li>
            </ul>
            <p className="mt-3">
              Delivery timelines are agreed upon in writing before the project
              begins, as outlined in the project proposal or statement of work.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-semibold text-foreground">
              3. Delivery Timelines
            </h2>
            <p>
              Estimated delivery dates are provided in each project proposal.
              Timelines may be affected by:
            </p>
            <ul className="mt-3 list-disc space-y-2 pl-6">
              <li>
                Delays in receiving required content, assets, or feedback
                from the client.
              </li>
              <li>
                Scope changes or additions requested after the project
                has started.
              </li>
              <li>
                Unforeseen technical complexity identified during development.
              </li>
            </ul>
            <p className="mt-3">
              We will communicate any anticipated delays as soon as they are
              identified and work with clients to agree on a revised schedule.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-semibold text-foreground">
              4. No Physical Returns
            </h2>
            <p>
              Because our services are delivered digitally, there are no
              physical goods to return. If you are dissatisfied with a
              deliverable, please refer to our{" "}
              <a href="/refund" className="text-purple-400 underline">
                Refund Policy
              </a>{" "}
              for information on revisions, cancellations, and refund
              eligibility.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-semibold text-foreground">
              5. Delivery Disputes
            </h2>
            <p>
              If you believe a deliverable was not delivered as agreed, please
              contact us within 7 days of the delivery date. We will review
              the concern against the agreed project scope and work to resolve
              the matter promptly. Disputes that cannot be resolved informally
              are subject to the dispute resolution process outlined in our{" "}
              <a href="/terms" className="text-purple-400 underline">
                Terms of Service
              </a>
              .
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-semibold text-foreground">
              6. Contact Us
            </h2>
            <p>
              Questions about this Shipping &amp; Returns Policy should be
              directed to:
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
