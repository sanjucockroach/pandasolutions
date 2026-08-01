import { PageHero } from "@/components/PageHero";
import { ServiceJourney } from "@/components/ServiceJourney";
import { WhatsAppLink } from "@/components/WhatsAppLink";
import { createMetadata, pageSeo } from "@/content/pages";
import { schoolServices } from "@/content/services";

export const metadata = createMetadata(pageSeo.schools);

export default function SchoolsEdtechPage() {
  return (
    <main id="main-content">
      <PageHero
        eyebrow="Schools & EdTech"
        title="The connected school starts here."
        copy="Learning content, school systems, digital experiences and AI support, designed around the way your institution works."
        image={{
          src: "/images/ncert-deck/ncert-deck-class-8.webp",
          alt: "NCERT Class 8 Deck product boxes with illustrated subject revision cards",
        }}
        accent="orange"
        cta="Discuss your school requirement"
        topic="a Schools or EdTech requirement"
        audience="schools-edtech"
        sourcePage="Schools & EdTech"
      />

      <section className="journey-intro">
        <span className="journey-intro-mark">5</span>
        <div>
          <h2>One school experience, seen as a connected system.</h2>
          <p>
            Start with the learning, operational or digital priority that matters now.
            The wider system can take shape as the requirement becomes clearer.
          </p>
        </div>
      </section>

      <ServiceJourney services={schoolServices} sourcePage="Schools & EdTech" />

      <section className="closing-stage closing-stage-school">
        <p>Begin with the clearest priority.</p>
        <h2>Build toward a connected school experience.</h2>
        <WhatsAppLink
          label="Continue on WhatsApp"
          topic="a Schools or EdTech requirement"
          audience="schools-edtech"
          sourcePage="Schools & EdTech"
          placement="contact"
        />
      </section>
    </main>
  );
}
