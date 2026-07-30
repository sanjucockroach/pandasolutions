"use client";

import { usePathname } from "next/navigation";
import { useState } from "react";
import { company } from "@/content/company";
import { buildWhatsAppUrl, createWhatsAppMessage } from "@/lib/whatsapp";

export function FloatingWhatsApp() {
  const [visible, setVisible] = useState(true);
  const pathname = usePathname();
  if (!visible || pathname === "/contact/" || pathname === "/contact") return null;

  const href = buildWhatsAppUrl({
    number: company.whatsappNumber,
    message: createWhatsAppMessage({
      topic: "a PANDA Solutions requirement",
      sourcePage: pathname || "Website",
    }),
  });

  return (
    <div className="floating-whatsapp">
      <a href={href} target="_blank" rel="noopener noreferrer" aria-label="Chat with PANDA Solutions on WhatsApp">
        <span className="floating-wa">WA</span>
        <span className="floating-label">Chat on WhatsApp</span>
      </a>
      <button type="button" onClick={() => setVisible(false)} aria-label="Dismiss WhatsApp shortcut">
        ×
      </button>
    </div>
  );
}
