import Image from "next/image";
import Link from "next/link";
import Architecture from "@/components/Architecture";
import Arrow from "@/components/Arrow";
import ProjectCard from "@/components/ProjectCard";
import { contact, experience, projects } from "@/data/portfolio";

export default function HomePage() {
  return (
    <>
      <section className="hero container" aria-labelledby="hero-title">
        <div className="hero-copy">
          <div className="eyebrow">
            <span className="eyebrow-line" /> ALBERT ZHANG · SOFTWARE ENGINEER
          </div>
          <h1 id="hero-title">
            From interface
            <br />
            to <em>infrastructure.</em>
          </h1>
          <p className="hero-description">
            I build full-stack applications and the systems behind them. My work
            spans Java services, real-time collaboration, and applied AI.
          </p>
          <div className="hero-actions">
            <Link className="button button-primary" href="/projects">
              Explore my work <Arrow />
            </Link>
            <a
              className="button button-secondary"
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
            >
              View résumé <Arrow diagonal />
            </a>
          </div>
          <div className="availability">
            <span className="status-dot" /> Open to full-time software
            engineering roles
          </div>
        </div>
        <Architecture />
      </section>
      <div className="credential-strip container">
        <span className="mono">A FOUNDATION IN</span>
        <p>
          <strong>UC Berkeley</strong>
          <span>Applied Mathematics & Data Science</span>
        </p>
        <span className="strip-divider" />
        <p>
          <strong>2 engineering internships</strong>
          <span>Backend systems + full-stack AI</span>
        </p>
        <a href={contact.github} target="_blank" rel="noopener noreferrer">
          Find me on GitHub <Arrow diagonal />
        </a>
      </div>
      <section
        className="section container"
        id="work"
        aria-labelledby="work-title"
      >
        <div className="section-heading">
          <div>
            <p className="eyebrow">01 / SELECTED WORK</p>
            <h2 id="work-title">Ideas, engineered.</h2>
          </div>
          <Link className="text-link" href="/projects">
            All projects <Arrow />
          </Link>
        </div>
        <div className="projects-grid home-projects">
          {projects.slice(0, 2).map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
        <Link href="/projects/serenichat" className="additional-project">
          <span className="mono">ALSO EXPLORING</span>
          <strong>SereniChat</strong>
          <span>Retrieval, conversational AI & tool-calling workflows</span>
          <Arrow diagonal />
        </Link>
      </section>
      <section
        className="experience-section"
        id="experience"
        aria-labelledby="experience-title"
      >
        <div className="container section">
          <div className="section-heading">
            <div>
              <p className="eyebrow">02 / EXPERIENCE</p>
              <h2 id="experience-title">
                Built with a team.
                <br />
                Made an impact.
              </h2>
            </div>
            <p className="section-intro">
              Hands-on engineering experience across financial systems and
              applied AI.
            </p>
          </div>
          <div className="experience-list">
            {experience.map((job, index) => (
              <article className="experience-row" key={job.company}>
                <div className="experience-meta">
                  <span className="mono">{job.date}</span>
                  <span>{job.location}</span>
                  <span className="experience-index" aria-hidden="true">
                    0{index + 1}
                  </span>
                </div>
                <div className="experience-copy">
                  <h3>{job.company}</h3>
                  <p className="job-role">{job.role}</p>
                  <p>{job.text}</p>
                  <ul className="achievement-list">
                    {job.achievements.map((a) => (
                      <li key={a}>{a}</li>
                    ))}
                  </ul>
                  <ul className="tags">
                    {job.tags.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
          <p className="evidence-caption">
            Experience and reported outcomes are drawn from my{" "}
            <a href="/resume.pdf" target="_blank" rel="noopener noreferrer">
              résumé
            </a>
            .
          </p>
        </div>
      </section>
      <section
        className="section container about-section"
        id="about"
        aria-labelledby="about-title"
      >
        <div className="about-photo">
          <Image
            src="/me.jpg"
            alt="Albert Zhang"
            fill
            sizes="(max-width: 700px) 90vw, 360px"
            style={{ objectFit: "cover", objectPosition: "center 30%" }}
          />
          <span className="photo-label mono">ALBERT / 张翔耘</span>
        </div>
        <div className="about-copy">
          <p className="eyebrow">03 / A LITTLE ABOUT ME</p>
          <h2 id="about-title">
            Curiosity is
            <br />
            the common thread.
          </h2>
          <p>
            My background in applied mathematics and data science at UC Berkeley
            shapes how I approach software: break down the problem, understand
            the constraints, and build something useful.
          </p>
          <p>
            I’m interested in the connections between a good interface and a
            dependable backend, and between machine learning ideas and working
            applications. I’m looking for a full-time software engineering role
            where I can contribute, learn, and keep building.
          </p>
          <div className="skills-grid">
            <div>
              <h3>Languages</h3>
              <p>
                Java · Python · JavaScript
                <br />
                TypeScript · SQL · C++
              </p>
            </div>
            <div>
              <h3>Backend & data</h3>
              <p>
                Spring Boot · Redis · Kafka
                <br />
                MySQL · gRPC · PGVector
              </p>
            </div>
            <div>
              <h3>Interfaces</h3>
              <p>
                React · Vue
                <br />
                REST APIs · WebSocket
              </p>
            </div>
            <div>
              <h3>Applied AI</h3>
              <p>
                PyTorch · Spring AI
                <br />
                LangChain4j · RAG
              </p>
            </div>
          </div>
        </div>
      </section>
      <section className="contact-banner container">
        <div>
          <p className="eyebrow">LET’S BUILD SOMETHING USEFUL</p>
          <h2>Your next teammate?</h2>
          <p>I’d love to hear about your team and what you’re building.</p>
        </div>
        <Link className="button button-primary" href="/contact">
          Get in touch <Arrow diagonal />
        </Link>
      </section>
    </>
  );
}
