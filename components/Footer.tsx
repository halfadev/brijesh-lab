import { author, emailAddress, linkedinUrl, youtubeUrl } from "@/lib/site-config";
import { HardLink } from "@/components/HardLink";

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div>
          <HardLink className="footer-name" href="/">{author}</HardLink>
          <p>Life sciences, AI, and technology.</p>
        </div>
        <nav className="footer-links" aria-label="Footer navigation">
          <a href={linkedinUrl}>LinkedIn</a>
          <a href={youtubeUrl}>YouTube</a>
          <a href={`mailto:${emailAddress}`}>Email</a>
          <a href="/feed.xml">RSS</a>
        </nav>
      </div>
    </footer>
  );
}
