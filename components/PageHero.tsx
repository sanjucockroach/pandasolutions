import { CircularMedia } from "./CircularMedia";
import { WhatsAppLink } from "./WhatsAppLink";
import type { Accent, Audience } from "@/content/services";

type Props = {
  eyebrow: string;
  title: string;
  copy: string;
  image: { src: string; alt: string };
  accent: Accent;
  cta: string;
  topic: string;
  audience?: Audience;
  sourcePage: string;
};

export function PageHero({
  eyebrow,
  title,
  copy,
  image,
  accent,
  cta,
  topic,
  audience,
  sourcePage,
}: Props) {
  return (
    <section className="page-hero">
      <div className="page-hero-copy reveal">
        <p className="eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        <p className="hero-lead">{copy}</p>
        <WhatsAppLink
          label={cta}
          topic={topic}
          audience={audience}
          sourcePage={sourcePage}
          placement="hero"
        />
      </div>
      <div className="page-hero-media reveal reveal-delay">
        <CircularMedia
          src={image.src}
          alt={image.alt}
          accent={accent}
          size="hero"
          priority
        />
      </div>
    </section>
  );
}
