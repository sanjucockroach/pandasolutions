import { company } from "@/content/company";
import type { Audience } from "@/content/services";
import { audienceName, buildWhatsAppUrl, createWhatsAppMessage } from "@/lib/whatsapp";

type Props = {
  label: string;
  topic: string;
  audience?: Audience;
  sourcePage: string;
  placement: "header" | "hero" | "service" | "floating" | "footer" | "contact";
  className?: string;
};

export function WhatsAppLink({
  label,
  topic,
  audience,
  sourcePage,
  placement,
  className = "button button-primary",
}: Props) {
  const message = createWhatsAppMessage({
    topic,
    audience: audienceName(audience),
    sourcePage,
  });
  const href = buildWhatsAppUrl({ number: company.whatsappNumber, message });

  return (
    <a
      className={className}
      data-placement={placement}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={
        label.toLowerCase().includes("whatsapp") ? label : `${label} on WhatsApp`
      }
    >
      <span>{label}</span>
      <span className="button-arrow" aria-hidden="true">↗</span>
    </a>
  );
}
