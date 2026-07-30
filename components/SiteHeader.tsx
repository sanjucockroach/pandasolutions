"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { company, navigation } from "@/content/company";
import { buildWhatsAppUrl, createWhatsAppMessage } from "@/lib/whatsapp";

export function SiteHeader() {
  const pathname = usePathname();
  const headerMessage = createWhatsAppMessage({
    topic: "a PANDA Solutions requirement",
    sourcePage: pathname || "Website",
  });

  return (
    <header className="site-header">
      <div className="header-inner">
        <Link className="brand" href="/" aria-label="PANDA Solutions home">
          <span className="brand-mark" aria-hidden="true">
            <span>P</span>
          </span>
          <span className="brand-name">PANDA <strong>Solutions</strong></span>
        </Link>

        <nav className="desktop-nav" aria-label="Primary navigation">
          <details className="solutions-menu">
            <summary>Solutions</summary>
            <div className="solutions-popover">
              <Link href="/schools-edtech/">Schools & EdTech</Link>
              <Link href="/software-business/">Software & Business</Link>
            </div>
          </details>
          {navigation.slice(2).map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={pathname === item.href ? "page" : undefined}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <a
          className="header-whatsapp"
          href={buildWhatsAppUrl({ number: company.whatsappNumber, message: headerMessage })}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="WhatsApp PANDA Solutions"
        >
          WhatsApp PANDA
        </a>

        <details className="mobile-menu">
          <summary aria-label="Open navigation">
            <span />
            <span />
          </summary>
          <nav aria-label="Mobile navigation">
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={pathname === item.href ? "page" : undefined}
              >
                {item.label}
              </Link>
            ))}
            <a
              href={buildWhatsAppUrl({ number: company.whatsappNumber, message: headerMessage })}
              target="_blank"
              rel="noopener noreferrer"
            >
              WhatsApp PANDA
            </a>
          </nav>
        </details>
      </div>
    </header>
  );
}
