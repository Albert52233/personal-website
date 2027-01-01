import Link from "next/link";
import { contact } from "@/data/portfolio";

export default function SocialLinks() {
  return (
    <div className="profile-socials" aria-label="Social and contact links">
      <a
        href={`mailto:${contact.email}`}
        aria-label="Email Albert"
        title="Email"
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          aria-hidden="true"
        >
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <path d="m3 6 9 7 9-7" />
        </svg>
      </a>
      <Link href="/resume" className="social-text" title="Résumé">
        CV
      </Link>
      <a
        href={contact.github}
        aria-label="GitHub"
        title="GitHub"
        target="_blank"
        rel="noopener noreferrer"
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M9 19c-4 1-4-2-6-2m12 5v-4a3.5 3.5 0 0 0-1-2.8c3-.4 6-1.5 6-6a4.7 4.7 0 0 0-1.3-3.3c.2-1 .2-2-.3-2.9 0 0-1.1-.4-3.4 1a12 12 0 0 0-6 0C6.7 2.6 5.6 3 5.6 3c-.5.9-.5 1.9-.3 2.9A4.7 4.7 0 0 0 4 9.2c0 4.5 3 5.6 6 6A3.5 3.5 0 0 0 9 18v4" />
        </svg>
      </a>
      <a
        href={contact.linkedin}
        aria-label="LinkedIn"
        title="LinkedIn"
        target="_blank"
        rel="noopener noreferrer"
      >
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <rect x="3" y="9" width="4" height="12" rx=".5" />
          <circle cx="5" cy="4.5" r="2.2" />
          <path d="M10 9h4v1.7c1-1.5 2-2 3.5-2 3 0 3.5 2 3.5 5V21h-4v-6.5c0-1.5-.3-2.3-1.5-2.3S14 13 14 14.5V21h-4Z" />
        </svg>
      </a>
    </div>
  );
}
