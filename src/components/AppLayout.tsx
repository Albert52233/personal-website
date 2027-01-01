"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import Arrow from "./Arrow";
import { contact } from "@/data/portfolio";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const links = [
    { href: "/projects", label: "Work" },
    { href: "/#experience", label: "Experience" },
    { href: "/#about", label: "About" },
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
            aria-label="Albert Zhang home"
            onClick={() => setMenuOpen(false)}
          >
            az<span className="wordmark-dot">.</span>
          </Link>
          <button
            className="menu-toggle"
            aria-expanded={menuOpen}
            aria-controls="main-nav"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? "Close" : "Menu"}
            <span aria-hidden="true">{menuOpen ? "−" : "+"}</span>
          </button>
          <nav
            id="main-nav"
            aria-label="Main navigation"
            className={menuOpen ? "main-nav is-open" : "main-nav"}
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
              Let’s talk <Arrow diagonal />
            </Link>
          </nav>
        </div>
      </header>
      <main id="main" tabIndex={-1}>
        {children}
      </main>
      <footer className="site-footer container">
        <div className="footer-top">
          <Link href="/" className="wordmark" aria-label="Albert Zhang home">
            az<span className="wordmark-dot">.</span>
          </Link>
          <p>Built with care. Always learning.</p>
          <div className="footer-socials">
            <a href={contact.github} target="_blank" rel="noopener noreferrer">
              GitHub <Arrow diagonal />
            </a>
            <a
              href={contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn <Arrow diagonal />
            </a>
            <a href={`mailto:${contact.email}`}>
              Email <Arrow diagonal />
            </a>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Albert Zhang</span>
          <span>
            Away from the keyboard: <Link href="/photo">About me</Link> /{" "}
            <Link href="/cues">Cue collection</Link>
          </span>
          <a href="#main">Back to top ↑</a>
        </div>
      </footer>
    </div>
  );
}
