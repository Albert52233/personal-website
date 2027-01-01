"use client";
import { useState } from "react";
import { projects } from "@/data/portfolio";
import ProjectCard from "./ProjectCard";
const filters = ["All work", "Full-stack", "Backend", "AI / ML"] as const;
export default function ProjectExplorer() {
  const [filter, setFilter] = useState<string>("All work");
  const visible = projects.filter(
    (p) => filter === "All work" || p.category === filter,
  );
  return (
    <>
      <div
        className="project-filters"
        role="group"
        aria-label="Filter projects"
      >
        {filters.map((item) => (
          <button
            key={item}
            aria-pressed={filter === item}
            onClick={() => setFilter(item)}
          >
            {item}
            {item === "All work" && <span>03</span>}
          </button>
        ))}
      </div>
      <p className="sr-only" role="status">
        {visible.length} {visible.length === 1 ? "project" : "projects"} shown
      </p>
      <div className="projects-grid">
        {visible.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </>
  );
}
