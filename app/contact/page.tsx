import { ContactComposer } from "@/components/ContactComposer";
import { company } from "@/content/company";
import { createMetadata, pageSeo } from "@/content/pages";

export const metadata = createMetadata(pageSeo.contact);

export default function ContactPage() {
  return (
    <main id="main-content">
      <section className="contact-hero">
        <p className="eyebrow">Contact PANDA</p>
        <h1>Start with the requirement you have now.</h1>
        <p>
          Choose a context and service. PANDA will receive your details only after
          you review the WhatsApp draft and press Send in WhatsApp.
        </p>
        <a href={`tel:${company.phoneE164}`}>Or call {company.phoneDisplay}</a>
      </section>
      <section className="composer-section">
        <ContactComposer />
      </section>
    </main>
  );
}
