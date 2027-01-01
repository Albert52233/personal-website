import type { Metadata } from "next";
import ProjectExplorer from "@/components/ProjectExplorer";
export const metadata: Metadata = {
  title: "Projects",
  description:
    "Explore Albert Zhang’s full-stack, backend, and applied AI engineering projects, with architecture notes and public code links.",
};
export default function ProjectsPage() {
  return (
    <div className="container page-section">
      <div className="page-intro">
        <p className="eyebrow">THE ENGINEERING PORTFOLIO</p>
        <h1>
          Selected <em>work.</em>
        </h1>
        <p>
          From shared workspaces to distributed APIs and AI assistants. A closer
          look at the problems, the architecture, and the implementation.
        </p>
      </div>
      <ProjectExplorer />
      <div className="page-note">
        <span className="mono">A NOTE ON THESE PROJECTS</span>
        <p>
          These overviews draw from my résumé and linked public code. Each
          project explains the scope of its available source. Internship work is
          identified separately.
        </p>
      </div>
    </div>
  );
}
