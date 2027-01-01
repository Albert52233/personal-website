import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Arrow from "@/components/Arrow";
import Architecture from "@/components/Architecture";
import { projects } from "@/data/portfolio";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  return {
    title: project?.title ?? "Project not found",
    description: project?.summary,
  };
}
export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();
  const next = projects[(projects.indexOf(project) + 1) % projects.length];
  return (
    <article className="container page-section case-study">
      <Link className="text-link back-link" href="/projects">
        ← All projects
      </Link>
      <header className="case-header">
        <p className="eyebrow">
          {project.category} / {project.period}
        </p>
        <h1>{project.title}</h1>
        <p className="case-summary">{project.summary}</p>
        <ul className="tags">
          {project.tags.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
        <div className="case-actions">
          {project.source && (
            <a
              className="button button-primary"
              href={project.source}
              target="_blank"
              rel="noopener noreferrer"
            >
              Public code snapshot <Arrow diagonal />
            </a>
          )}
          {project.frontend && (
            <a
              className="button button-secondary"
              href={project.frontend}
              target="_blank"
              rel="noopener noreferrer"
            >
              Frontend snapshot <Arrow diagonal />
            </a>
          )}
          <a
            className="text-link"
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
          >
            View in résumé <Arrow diagonal />
          </a>
        </div>
      </header>
      <section className="case-section">
        <p className="eyebrow">01 / THE PROBLEM</p>
        <h2>What this system needs to solve.</h2>
        <p>{project.problem}</p>
      </section>
      <section className="case-section">
        <p className="eyebrow">02 / SYSTEM OVERVIEW</p>
        <h2>How the pieces connect.</h2>
        <div
          className="case-flow"
          role="img"
          aria-label={project.flow.join(" connects to ")}
        >
          {project.flow.map((step, i) => (
            <div className="flow-step" key={step}>
              <span className="mono">0{i + 1}</span>
              <strong>{step}</strong>
              {i < 2 && (
                <span className="flow-arrow" aria-hidden="true">
                  →
                </span>
              )}
            </div>
          ))}
        </div>
        <p className="evidence-caption">
          Conceptual architecture based on the project description.
        </p>
        {project.slug === "cloud-gallery" && <Architecture />}
      </section>
      <section className="case-section">
        <p className="eyebrow">03 / ENGINEERING DECISIONS</p>
        <h2>Inside the implementation.</h2>
        <div className="decision-list">
          {project.decisions.map((d, i) => (
            <div className="decision" key={d.title}>
              <span className="mono">0{i + 1}</span>
              <div>
                <h3>{d.title}</h3>
                <p>{d.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
      <section className="case-section case-takeaway">
        <p className="eyebrow">04 / WHAT IT DEMONSTRATES</p>
        <h2>{project.takeaway}</h2>
      </section>
      <aside className="page-note">
        <span className="mono">SCOPE & SOURCE</span>
        <p>{project.evidence}</p>
      </aside>
      <Link className="next-project" href={`/projects/${next.slug}`}>
        <span>
          <span className="eyebrow">NEXT PROJECT</span>
          <strong>{next.title}</strong>
        </span>
        <Arrow />
      </Link>
    </article>
  );
}
