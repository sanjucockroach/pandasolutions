import { PageHero } from "@/components/PageHero";
import { ServiceJourney } from "@/components/ServiceJourney";
import { WhatsAppLink } from "@/components/WhatsAppLink";
import { createMetadata, pageSeo } from "@/content/pages";
import { businessServices } from "@/content/services";

export const metadata = createMetadata(pageSeo.business);

export default function SoftwareBusinessPage() {
  return (
    <main id="main-content">
      <PageHero
        eyebrow="Software & Business"
        title="Build smarter. Operate faster."
        copy="Digital products, AI workflows, CRM and growth systems, designed as one practical ecosystem."
        image={{
          src: "/images/business/applications.webp",
          alt: "Product team mapping a responsive application experience",
        }}
        accent="teal"
        cta="Discuss your requirement"
        topic="a software or business requirement"
        audience="software-business"
        sourcePage="Software & Business"
      />

      <section className="journey-intro journey-intro-business">
        <span className="journey-intro-mark">5</span>
        <div>
          <h2>Technology organised around the work it must support.</h2>
          <p>
            Each capability can stand alone. The greater value comes from seeing how
            products, workflows and customer systems should connect.
          </p>
        </div>
      </section>

      <ServiceJourney services={businessServices} sourcePage="Software & Business" />

      <section className="closing-stage closing-stage-business">
        <p>Begin with one requirement.</p>
        <h2>Build toward a connected operating system.</h2>
        <WhatsAppLink
          label="Continue on WhatsApp"
          topic="a software or business requirement"
          audience="software-business"
          sourcePage="Software & Business"
          placement="contact"
        />
      </section>
    </main>
  );
}
