import Link from "next/link";
import Arrow from "./Arrow";
import type { Project } from "@/data/portfolio";

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <article className={`project-card project-${project.slug}`}>
      <div className="project-topline">
        <span className="mono">
          {project.number} / {project.category}
        </span>
        <span className="project-year">{project.period}</span>
      </div>
      <div className="project-art" aria-hidden="true">
        {project.slug === "cloud-gallery" ? (
          <div className="gallery-art">
            <span className="art-file file-back">IMG_024</span>
            <span className="art-file file-front">
              <span className="art-mountain" />
              shared / workspace<span className="collaborator">A</span>
              <span className="cursor">
                ↖<small>editing</small>
              </span>
            </span>
          </div>
        ) : project.slug === "api-platform" ? (
          <div className="api-art">
            <span className="api-client">client</span>
            <span className="api-line" />
            <span className="api-gateway">
              API
              <br />
              <b>gateway</b>
            </span>
            <span className="api-branches">
              <i>auth</i>
              <i>services</i>
              <i>usage</i>
            </span>
          </div>
        ) : (
          <div className="ai-art">
            <span>query</span>
            <span className="ai-plus">+</span>
            <span>context</span>
            <span className="ai-equals">→</span>
            <span className="ai-response">
              response
              <span className="ai-dot" />
            </span>
          </div>
        )}
      </div>
      <div className="project-copy">
        <p className="project-focus mono">{project.focus}</p>
        <h3>
          <Link href={`/projects/${project.slug}`}>
            {project.title}
            <Arrow diagonal />
          </Link>
        </h3>
        <p>{project.summary}</p>
        <ul className="tags" aria-label="Technologies">
          {project.tags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>
        <Link href={`/projects/${project.slug}`} className="text-link">
          Explore project <Arrow />
        </Link>
      </div>
    </article>
  );
}
