import Image from "next/image";
import Link from "next/link";
import { CircularMedia } from "@/components/CircularMedia";
import { WhatsAppLink } from "@/components/WhatsAppLink";
import { company } from "@/content/company";
import { createMetadata, pageSeo } from "@/content/pages";

export const metadata = createMetadata(pageSeo.home);

const capabilities = [
  "Learning content",
  "School systems",
  "Digital products",
  "AI workflow agents",
  "Customer operations",
  "Digital growth",
] as const;

const approach = [
  ["Understand", "Start with the requirement, users and operating context."],
  ["Shape", "Choose the right system and define what should connect."],
  ["Build", "Create, integrate and make the experience usable."],
  ["Improve", "Learn from real use and strengthen what matters."],
] as const;

export default function Home() {
  const organisationJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: company.name,
    url: company.siteUrl,
    telephone: company.phoneE164,
  };

  return (
    <main id="main-content">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organisationJsonLd) }}
      />

      <section className="home-hero">
        <div className="home-hero-copy reveal">
          <p className="eyebrow">Software. Learning. AI.</p>
          <h1>
            Build what your organisation <em>needs next.</em>
          </h1>
          <p>
            PANDA Solutions creates digital products, learning experiences,
            connected systems and AI-enabled workflows for schools and businesses.
          </p>
          <div className="hero-actions">
            <Link className="button button-primary" href="#solutions">
              <span>Explore solutions</span>
              <span className="button-arrow" aria-hidden="true">↓</span>
            </Link>
            <WhatsAppLink
              label="Chat on WhatsApp"
              topic="a PANDA Solutions requirement"
              sourcePage="Home"
              placement="hero"
              className="button button-secondary"
            />
          </div>
        </div>

        <div className="home-hero-system reveal reveal-delay" aria-label="Connected learning, software and AI system">
          <div className="system-ring system-ring-one" aria-hidden="true" />
          <div className="system-ring system-ring-two" aria-hidden="true" />
          <div className="system-core">
            <Image
              src="/images/brand/connected-system.webp"
              alt="Connected physical discs, pathways and devices representing one integrated system"
              fill
              priority
              sizes="(max-width: 768px) 88vw, 48vw"
            />
          </div>
          <span className="system-label system-label-learning">Learning</span>
          <span className="system-label system-label-software">Software</span>
          <span className="system-label system-label-ai">AI</span>
        </div>
      </section>

      <section className="audience-section" id="solutions">
        <div className="section-intro">
          <h2>Two worlds. One connected way of building.</h2>
          <p>
            Choose the context that looks most like your organisation. Each path
            brings together the services that belong together.
          </p>
        </div>
        <div className="audience-grid">
          <Link className="audience-panel school-panel" href="/schools-edtech/">
            <div className="audience-copy">
              <span>Schools & EdTech</span>
              <h3>Learning, operations and digital experience.</h3>
              <p>Content, NCERT Deck, school systems, websites and AI-supported operations.</p>
              <strong>Explore the school ecosystem <i aria-hidden="true">→</i></strong>
            </div>
            <CircularMedia
              src="/images/schools/ncert-deck-learning.webp"
              alt="Teacher and students using classroom learning cards"
              accent="orange"
              size="md"
            />
          </Link>
          <Link className="audience-panel business-panel" href="/software-business/">
            <div className="audience-copy">
              <span>Software & Business</span>
              <h3>Products, workflows and customer systems.</h3>
              <p>Applications, AI workflow agents, CRM, customer assistants and digital growth.</p>
              <strong>Explore the business ecosystem <i aria-hidden="true">→</i></strong>
            </div>
            <CircularMedia
              src="/images/business/applications.webp"
              alt="Product team planning an application experience"
              accent="teal"
              size="md"
            />
          </Link>
        </div>
      </section>

      <section className="capability-field">
        <div className="capability-statement">
          <h2>Capability becomes more useful when it connects.</h2>
          <p>
            PANDA brings the necessary disciplines into one operating picture,
            rather than treating every requirement as an isolated deliverable.
          </p>
        </div>
        <div className="capability-orbit" aria-label="PANDA capability groups">
          <span className="capability-centre">PANDA</span>
          {capabilities.map((capability, index) => (
            <span className={`capability-node capability-node-${index + 1}`} key={capability}>
              {capability}
            </span>
          ))}
        </div>
      </section>

      <section className="ncert-spotlight">
        <div className="ncert-product-stage">
          <span className="ncert-class">Classes 6-10</span>
          <Image
            src="/images/ncert-deck/deck-product.webp"
            alt="Colourful classroom-ready physical learning deck"
            fill
            sizes="(max-width: 768px) 90vw, 48vw"
          />
        </div>
        <div className="ncert-copy">
          <p className="eyebrow">PANDA learning product</p>
          <h2>Classroom-ready learning for Classes 6-10.</h2>
          <p>
            NCERT Deck is a structured learning format that supports concept clarity,
            quick learning and revision alongside teacher-led instruction.
          </p>
          <Link className="text-action" href="/ncert-deck/">
            Explore NCERT Deck <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>

      <section className="approach-section">
        <div className="approach-heading">
          <h2>From requirement to real use.</h2>
          <p>A practical path for shaping the right system without adding unnecessary complexity.</p>
        </div>
        <ol className="approach-track">
          {approach.map(([title, copy], index) => (
            <li key={title}>
              <span className="approach-marker">{index + 1}</span>
              <h3>{title}</h3>
              <p>{copy}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="closing-stage">
        <div className="closing-orbit" aria-hidden="true" />
        <p>One requirement is enough to begin.</p>
        <h2>Tell us what your organisation needs next.</h2>
        <div className="closing-actions">
          <WhatsAppLink
            label="Start on WhatsApp"
            topic="a PANDA Solutions requirement"
            sourcePage="Home"
            placement="contact"
          />
          <a className="phone-action" href={`tel:${company.phoneE164}`}>
            Call {company.phoneDisplay}
          </a>
        </div>
      </section>
    </main>
  );
}
