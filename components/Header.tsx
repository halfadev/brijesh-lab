"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { HardLink } from "@/components/HardLink";
import { author, linkedinUrl, youtubeUrl } from "@/lib/site-config";

const sections = [
  { href: "/essays", label: "Essays" },
  { href: "/lab", label: "Lab" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const pathname = usePathname();
  const menuRef = useRef<HTMLDetailsElement>(null);
  const menuToggleRef = useRef<HTMLElement>(null);

  useEffect(() => {
    function dismissOnOutsidePress(event: PointerEvent) {
      const menu = menuRef.current;
      if (menu?.open && !menu.contains(event.target as Node)) menu.open = false;
    }

    function dismissOnEscape(event: KeyboardEvent) {
      const menu = menuRef.current;
      if (event.key === "Escape" && menu?.open) {
        menu.open = false;
        menuToggleRef.current?.focus();
      }
    }

    document.addEventListener("pointerdown", dismissOnOutsidePress);
    document.addEventListener("keydown", dismissOnEscape);

    return () => {
      document.removeEventListener("pointerdown", dismissOnOutsidePress);
      document.removeEventListener("keydown", dismissOnEscape);
    };
  }, []);

  function sectionLinks() {
    return sections.map(({ href, label }) => {
      const active = pathname === href || pathname.startsWith(`${href}/`) ||
        (href === "/essays" && pathname.startsWith("/learn/"));

      return (
        <HardLink
          href={href}
          aria-current={active ? (pathname === href ? "page" : "location") : undefined}
          key={href}
        >
          {label}
        </HardLink>
      );
    });
  }

  return (
    <header className="site-header">
      <div className="site-header-inner">
        <HardLink className="brand" href="/" aria-current={pathname === "/" ? "page" : undefined}>
          <span className="brand-mark" aria-hidden="true">BR<span>.</span></span>
          <span>{author}</span>
        </HardLink>
        <nav className="site-nav" aria-label="Primary navigation">
          <div className="desktop-menu">{sectionLinks()}</div>
          <details className="mobile-menu" ref={menuRef}>
            <summary ref={menuToggleRef} className="mobile-menu-toggle">
              <span>Menu</span>
              <span className="mobile-menu-icon" aria-hidden="true"><span /><span /></span>
            </summary>
            <div className="mobile-menu-panel">
              {sectionLinks()}
              <div className="mobile-menu-social">
                <a href={linkedinUrl}>LinkedIn</a>
                <a href={youtubeUrl}>YouTube</a>
              </div>
            </div>
          </details>
        </nav>
      </div>
    </header>
  );
}
