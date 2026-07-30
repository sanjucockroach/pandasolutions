import { company } from "@/content/company";
import { createMetadata, pageSeo } from "@/content/pages";

export const metadata = createMetadata(pageSeo.privacy);

export default function PrivacyPage() {
  return (
    <main id="main-content">
      <article className="legal-page">
        <p className="eyebrow">Privacy</p>
        <h1>Your enquiry stays under your control.</h1>
        <p className="legal-lead">
          This website is designed to let you prepare a useful WhatsApp enquiry
          without sending contact information to PANDA’s website.
        </p>

        <section>
          <h2>No website form submission</h2>
          <p>
            The website does not submit a contact form to PANDA Solutions. Optional
            contact fields on the Contact page are processed only in your browser.
          </p>
        </section>
        <section>
          <h2>What happens when you continue</h2>
          <p>
            Your optional details are included in a WhatsApp draft only when you
            choose to continue. Opening WhatsApp creates a draft. It does not send
            the message to PANDA automatically. You decide whether to press Send.
          </p>
        </section>
        <section>
          <h2>WhatsApp is an external service</h2>
          <p>
            WhatsApp is governed by its own terms and privacy policies. Once you open
            the external service, its handling of information is outside this website.
          </p>
        </section>
        <section>
          <h2>Analytics</h2>
          <p>
            Analytics is not active at launch. Basic analytics may be enabled later
            only after configuration and review. Optional contact details and message
            contents must not be included in analytics.
          </p>
        </section>
        <section>
          <h2>Contact by phone</h2>
          <p>
            You can call PANDA Solutions directly at{" "}
            <a href={`tel:${company.phoneE164}`}>{company.phoneDisplay}</a>.
          </p>
        </section>
      </article>
    </main>
  );
}
