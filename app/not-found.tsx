import Link from "next/link";
import { WhatsAppLink } from "@/components/WhatsAppLink";

export default function NotFound() {
  return (
    <main id="main-content" className="not-found">
      <div className="not-found-orbit" aria-hidden="true">
        <span>4</span><span>0</span><span>4</span>
      </div>
      <p>This path is not part of the system.</p>
      <h1>Let’s reconnect you.</h1>
      <div className="not-found-actions">
        <Link className="button button-primary" href="/">Return home</Link>
        <WhatsAppLink
          label="Chat on WhatsApp"
          topic="a PANDA Solutions requirement"
          sourcePage="404"
          placement="contact"
          className="button button-secondary"
        />
      </div>
    </main>
  );
}
