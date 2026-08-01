import Image from "next/image";
import { PageHero } from "@/components/PageHero";
import { WhatsAppLink } from "@/components/WhatsAppLink";
import { createMetadata, pageSeo } from "@/content/pages";

export const metadata = createMetadata(pageSeo.ncert);

const benefits = [
  ["Clarity", "Supports concept clarity through a structured learning format."],
  ["Momentum", "Enables quick learning and chapter-wise revision."],
  ["Classroom use", "Provides a classroom-ready format that complements teacher-led instruction."],
] as const;

const faqs = [
  [
    "Which classes is NCERT Deck intended for?",
    "NCERT Deck is intended for Classes 6-10. Product coverage is confirmed during consultation.",
  ],
  [
    "How can a school request a demonstration?",
    "Use the WhatsApp action on this page to ask PANDA Solutions about a demonstration.",
  ],
  [
    "Can product coverage be discussed for our institution?",
    "Yes. Subjects, languages, coverage and deployment options can be discussed for the institution’s context.",
  ],
  [
    "How do we contact PANDA Solutions?",
    "Start a WhatsApp conversation or call the phone number published in the site footer.",
  ],
] as const;

export default function NcertDeckPage() {
  return (
    <main id="main-content">
      <PageHero
        eyebrow="PANDA learning product"
        title="A clearer way to learn, revisit and revise."
        copy="NCERT Deck brings classroom-ready structure to learning for Classes 6-10."
        image={{
          src: "/images/ncert-deck/ncert-deck-class-8.webp",
          alt: "NCERT Class 8 Deck product boxes with illustrated subject revision cards",
        }}
        accent="orange"
        cta="Ask about NCERT Deck"
        topic="NCERT Deck"
        audience="schools-edtech"
        sourcePage="NCERT Deck"
      />

      <section className="class-statement">
        <span>6</span>
        <strong>Classes</strong>
        <span>10</span>
        <p>
          A structured learning format for the middle and secondary-school years,
          shaped to sit alongside teacher-led instruction.
        </p>
      </section>

      <section className="benefit-composition">
        <div className="benefit-intro">
          <h2>Structure that supports the classroom.</h2>
          <p>
            The value is not an unverified feature list. It is a focused format for
            concept clarity, quick learning and revision.
          </p>
        </div>
        <div className="benefit-grid">
          {benefits.map(([title, copy], index) => (
            <article className={`benefit benefit-${index + 1}`} key={title}>
              <h3>{title}</h3>
              <p>{copy}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="deck-gallery">
        <div className="gallery-main">
          <Image
            src="/images/ncert-deck/ncert-deck-class-8.webp"
            alt="NCERT Class 8 Deck product boxes with illustrated subject revision cards"
            fill
            sizes="(max-width: 768px) 94vw, 60vw"
          />
        </div>
        <div className="gallery-secondary">
          <Image
            src="/images/ncert-deck/ncert-deck-class-8.webp"
            alt="NCERT Class 8 Deck product boxes with illustrated subject revision cards"
            fill
            sizes="(max-width: 768px) 94vw, 34vw"
          />
        </div>
        <div className="gallery-caption">
          <h2>Made to be explored in a real teaching context.</h2>
          <p>
            Product coverage, subjects, languages and deployment options are
            confirmed with PANDA Solutions during consultation.
          </p>
        </div>
      </section>

      <section className="explore-process">
        <h2>How schools can explore it.</h2>
        <div className="explore-path">
          <div><strong>Share</strong><p>Tell PANDA about the institution and the learning context.</p></div>
          <div><strong>Explore</strong><p>Discuss coverage, demonstration and deployment questions.</p></div>
          <div><strong>Decide</strong><p>Confirm whether the format fits the school’s requirement.</p></div>
        </div>
        <WhatsAppLink
          label="Ask about NCERT Deck"
          topic="an NCERT Deck demonstration"
          audience="schools-edtech"
          sourcePage="NCERT Deck"
          placement="contact"
        />
      </section>

      <section className="faq-section">
        <h2>Questions schools often ask.</h2>
        <div className="faq-list">
          {faqs.map(([question, answer]) => (
            <details key={question}>
              <summary>{question}<span aria-hidden="true">+</span></summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
        <p className="product-disclaimer">
          NCERT Deck is a PANDA Solutions learning product. Product coverage,
          subjects, languages and deployment options are confirmed during consultation.
        </p>
      </section>
    </main>
  );
}
