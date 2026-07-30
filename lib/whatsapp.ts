import type { Audience } from "@/content/services";

const WHATSAPP_BASE_URL = "https://wa.me";

export type WhatsAppMessageInput = {
  topic: string;
  audience?: string;
  name?: string;
  organisation?: string;
  requirement?: string;
  sourcePage: string;
};

export function buildWhatsAppUrl({
  number,
  message,
}: {
  number: string;
  message: string;
}) {
  const digits = number.replace(/\D/g, "");
  if (!/^\d{10,15}$/.test(digits)) {
    throw new Error("Invalid WhatsApp number");
  }
  return `${WHATSAPP_BASE_URL}/${digits}?text=${encodeURIComponent(message)}`;
}

export function createWhatsAppMessage(input: WhatsAppMessageInput) {
  const lines = [
    "Hello PANDA Solutions,",
    "",
    `I am interested in: ${input.topic}`,
    input.audience ? `Organisation type: ${input.audience}` : null,
    input.name?.trim() ? `Name: ${input.name.trim()}` : null,
    input.organisation?.trim() ? `Organisation: ${input.organisation.trim()}` : null,
    input.requirement?.trim() ? `Requirement: ${input.requirement.trim()}` : null,
    `Source page: ${input.sourcePage}`,
    "",
    "Please contact me to discuss the next steps.",
  ];
  return lines.filter((line) => line !== null).join("\n");
}

export function audienceName(audience?: Audience) {
  if (audience === "schools-edtech") return "Schools & EdTech";
  if (audience === "software-business") return "Software & Business";
  return undefined;
}
