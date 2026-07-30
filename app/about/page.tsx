import { CircularMedia } from "@/components/CircularMedia";
import { WhatsAppLink } from "@/components/WhatsAppLink";
import { createMetadata, pageSeo } from "@/content/pages";

export const metadata = createMetadata(pageSeo.about);

const principles = [
  ["Clarity before complexity", "Understand the requirement before deciding what to build."],
  ["Human oversight for automation", "Keep people involved where judgement and accountability matter."],
  ["Systems designed around users", "Shape the experience around real work, not abstract capability."],
  ["Maintainable delivery", "Build a system that can be understood and improved over time."],
  ["Honest communication", "Keep scope, assumptions and next steps visible."],
] as const;

export default function AboutPage() {
  return (
    <main id="main-content">
      <section className="about-hero">
        <div>
          <p className="eyebrow">About PANDA</p>
          <h1>Technology shaped around real work.</h1>
          <p>
            PANDA Solutions works across learning, software and business operations
            to create useful digital experiences and connected systems.
          </p>
        </div>
        <CircularMedia
          src="/images/brand/connected-system.webp"
          alt="Connected physical pathways representing a coordinated system"
          accent="teal"
          size="hero"
          priority
        />
      </section>

      <section className="what-we-do">
        <h2>What PANDA does.</h2>
        <div className="what-grid">
          <div><span>01</span><h3>Build digital experiences.</h3></div>
          <div><span>02</span><h3>Connect systems and workflows.</h3></div>
          <div><span>03</span><h3>Apply AI where it creates practical value.</h3></div>
          <div><span>04</span><h3>Support implementation and improvement.</h3></div>
        </div>
      </section>

      <section className="principles-section">
        <div className="principles-copy">
          <h2>Five working principles.</h2>
          <p>
            In the absence of invented scale or social proof, the way the work is
            approached becomes a visible trust signal.
          </p>
        </div>
        <ol className="principles-list">
          {principles.map(([title, copy], index) => (
            <li key={title}>
              <span>{index + 1}</span>
              <div><h3>{title}</h3><p>{copy}</p></div>
            </li>
          ))}
        </ol>
      </section>

      <section className="audience-ribbon">
        <h2>Who PANDA works with.</h2>
        <div>
          <span>Schools</span>
          <span>EdTech organisations</span>
          <span>Software companies</span>
          <span>Growing businesses</span>
        </div>
      </section>

      <section className="closing-stage">
        <p>Bring the requirement. We will start there.</p>
        <h2>Tell us what you need.</h2>
        <WhatsAppLink
          label="Start a conversation"
          topic="a PANDA Solutions requirement"
          sourcePage="About"
          placement="contact"
        />
      </section>
    </main>
  );
}
