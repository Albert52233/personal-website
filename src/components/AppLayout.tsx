"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { contact } from "@/data/portfolio";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const links = [
    { href: "/", label: "Home" },
    { href: "/projects", label: "Projects" },
    { href: "/#experience", label: "Experience" },
    { href: "/#life", label: "Life" },
    { href: "/resume", label: "Résumé" },
  ];
  return (
    <div className="site-shell">
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <header className="site-header">
        <div className="header-inner container">
          <Link
            href="/"
            className="wordmark"
            onClick={() => setMenuOpen(false)}
          >
            <span className="brand-symbol" aria-hidden="true">
              a<span>z</span>
            </span>
            Albert Zhang
          </Link>
          <button
            className="menu-toggle"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="main-nav"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <span className="hamburger" aria-hidden="true" />
          </button>
          <nav
            id="main-nav"
            aria-label="Main navigation"
            className={menuOpen ? "main-nav is-open" : "main-nav"}
            onKeyDown={(event) => {
              if (event.key === "Escape") {
                setMenuOpen(false);
                document
                  .querySelector<HTMLButtonElement>(".menu-toggle")
                  ?.focus();
              }
            }}
          >
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                aria-current={
                  pathname === link.href ||
                  (link.href === "/projects" &&
                    pathname.startsWith("/projects/"))
                    ? "page"
                    : undefined
                }
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <Link
              className="nav-contact"
              href="/contact"
              onClick={() => setMenuOpen(false)}
            >
              <svg
                width="15"
                height="15"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                aria-hidden="true"
              >
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="m3 6 9 7 9-7" />
              </svg>
              Contact
            </Link>
          </nav>
        </div>
      </header>
      <main id="main" tabIndex={-1}>
        {children}
      </main>
      <footer className="site-footer">
        <div className="container">
          <div className="footer-top">
            <div>
              <Link href="/" className="footer-name">
                Albert Zhang
              </Link>
              <p>Software engineering · UC Berkeley</p>
            </div>
            <div className="footer-socials">
              <a
                href={contact.github}
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub
              </a>
              <a
                href={contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn
              </a>
              <a href={`mailto:${contact.email}`}>Email</a>
              <Link href="/resume">Résumé</Link>
            </div>
          </div>
          <div className="footer-bottom">
            <span>© {new Date().getFullYear()} Albert Zhang</span>
            <span>
              <Link href="/photo">About me</Link>
              <span className="footer-divider">·</span>
              <Link href="/cues">Cue collection</Link>
            </span>
            <a href="#main">Back to top ↑</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
