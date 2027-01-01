import type { Metadata } from "next";
import Arrow from "@/components/Arrow";
export const metadata: Metadata = {
  title: "Résumé",
  description:
    "Albert Zhang’s software engineering experience, projects, skills, and education.",
};
export default function ResumePage() {
  return (
    <div className="container page-section">
      <div className="section-heading resume-heading">
        <div>
          <p className="eyebrow">EXPERIENCE AT A GLANCE</p>
          <h1>
            My <em>résumé.</em>
          </h1>
        </div>
        <div className="resume-actions">
          <a
            className="button button-primary"
            href="/resume.pdf"
            download="Albert-Zhang-Resume.pdf"
          >
            Download PDF ↓
          </a>
          <a
            className="button button-secondary"
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
          >
            Open PDF <Arrow diagonal />
          </a>
        </div>
      </div>
      <p className="resume-note">
        Includes my engineering internships, selected projects, and UC Berkeley
        education. <a href="/contact">Get in touch</a> for the latest details.
      </p>
      <iframe
        src="/resume.pdf"
        title="Albert Zhang’s résumé"
        className="resume-frame"
      />
      <p className="evidence-caption">
        If the embedded PDF does not display on your device, use Open PDF or
        Download PDF above.
      </p>
    </div>
  );
}
