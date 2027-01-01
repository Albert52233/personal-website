import type { Metadata } from "next";
import Arrow from "@/components/Arrow";
import { contact } from "@/data/portfolio";
export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Albert Zhang about full-time software engineering opportunities.",
};
export default function ContactPage() {
  return (
    <div className="container page-section contact-page">
      <div className="page-intro">
        <p className="eyebrow">OPEN TO FULL-TIME OPPORTUNITIES</p>
        <h1>
          Let’s <em>connect.</em>
        </h1>
        <p>
          I’m looking for a software engineering team where I can build useful
          products, tackle technical problems, and grow alongside thoughtful
          engineers.
        </p>
      </div>
      <a className="contact-email" href={`mailto:${contact.email}`}>
        {contact.email}
        <Arrow diagonal />
      </a>
      <div className="contact-options">
        <a href={contact.linkedin} target="_blank" rel="noopener noreferrer">
          <span className="mono">01 / CONNECT</span>
          <strong>
            LinkedIn <Arrow diagonal />
          </strong>
          <span>Experience, education, and a conversation.</span>
        </a>
        <a href={contact.github} target="_blank" rel="noopener noreferrer">
          <span className="mono">02 / EXPLORE</span>
          <strong>
            GitHub <Arrow diagonal />
          </strong>
          <span>A closer look at the code.</span>
        </a>
        <a href="/resume.pdf" target="_blank" rel="noopener noreferrer">
          <span className="mono">03 / THE DETAILS</span>
          <strong>
            Résumé <Arrow diagonal />
          </strong>
          <span>My background in one page.</span>
        </a>
      </div>
    </div>
  );
}
