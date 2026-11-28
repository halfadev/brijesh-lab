import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import { calendlyUrl, emailAddress, linkedinUrl } from "@/lib/site-config";

export const metadata: Metadata = pageMetadata({
  title: "Contact",
  description: "Get in touch with Brijesh Ramakrishnan by email, LinkedIn, or Calendly.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <main className="contact-main page-frame">
      <div className="contact-intro">
        <p className="eyebrow">Contact</p>
        <h1>Have an interesting problem, idea, or conversation?</h1>
        <p className="lead">You can reach me here.</p>
      </div>

      <div className="contact-options">
        <a className="contact-option" href={`mailto:${emailAddress}`}>
          <span>
            <strong>Email</strong>
            <small>{emailAddress}</small>
          </span>
          <span className="contact-cue" aria-hidden="true">↗</span>
        </a>
        <a className="contact-option" href={linkedinUrl} target="_blank" rel="noopener noreferrer">
          <span>
            <strong>LinkedIn</strong>
            <small>Connect professionally</small>
          </span>
          <span className="contact-cue" aria-hidden="true">↗</span>
        </a>
        <a className="contact-option" href={calendlyUrl} target="_blank" rel="noopener noreferrer">
          <span>
            <strong>Schedule time</strong>
            <small>Book a 30-minute conversation</small>
          </span>
          <span className="contact-cue" aria-hidden="true">↗</span>
        </a>
      </div>
    </main>
  );
}
