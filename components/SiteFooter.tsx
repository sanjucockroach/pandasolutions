import Link from "next/link";
import { company, navigation } from "@/content/company";
import { WhatsAppLink } from "./WhatsAppLink";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-orbit" aria-hidden="true" />
      <div className="footer-inner">
        <div className="footer-statement">
          <span className="footer-mark">P</span>
          <p>
            Connected digital products, learning experiences, systems and AI-enabled
            workflows for schools and businesses.
          </p>
        </div>
        <nav className="footer-links" aria-label="Footer navigation">
          {navigation.map((item) => (
            <Link key={item.href} href={item.href}>{item.label}</Link>
          ))}
          <Link href="/privacy/">Privacy</Link>
        </nav>
        <div className="footer-contact">
          <a href={`tel:${company.phoneE164}`}>{company.phoneDisplay}</a>
          <WhatsAppLink
            label="Chat on WhatsApp"
            topic="a PANDA Solutions requirement"
            sourcePage="Footer"
            placement="footer"
            className="footer-whatsapp"
          />
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {company.copyrightYear} PANDA Solutions</span>
        <span>Built for clarity, connection and real use.</span>
      </div>
    </footer>
  );
}
