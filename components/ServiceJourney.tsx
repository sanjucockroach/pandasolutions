import type { Service } from "@/content/services";
import { CircularMedia } from "./CircularMedia";
import { WhatsAppLink } from "./WhatsAppLink";

export function ServiceJourney({
  services,
  sourcePage,
}: {
  services: readonly Service[];
  sourcePage: string;
}) {
  return (
    <section className="service-journey" aria-label="Services">
      <div className="journey-line" aria-hidden="true" />
      {services.map((service, index) => (
        <article
          className={`service-chapter service-chapter-${index + 1} accent-${service.accent}`}
          id={service.id}
          key={service.id}
        >
          <div className="service-number" aria-hidden="true">{service.number}</div>
          <div className="service-copy">
            <p className="service-eyebrow">{service.eyebrow}</p>
            <h2>{service.name}</h2>
            <p className="service-summary">{service.summary}</p>
            <p>{service.description}</p>
          </div>
          <div className="service-media">
            <CircularMedia
              src={service.image.src}
              alt={service.image.alt}
              accent={service.accent}
              focalPoint={service.image.focalPoint}
              size="lg"
            />
          </div>
          <div className="service-details">
            <ul>
              {service.capabilities.map((capability) => (
                <li key={capability}>
                  <span aria-hidden="true" />
                  {capability}
                </li>
              ))}
            </ul>
            <div className="outcome-strip">
              <span aria-hidden="true" />
              <p>{service.outcome}</p>
            </div>
            <WhatsAppLink
              label={service.ctaLabel}
              topic={service.whatsappTopic}
              audience={service.audience}
              sourcePage={sourcePage}
              placement="service"
              className="text-action"
            />
          </div>
        </article>
      ))}
    </section>
  );
}
