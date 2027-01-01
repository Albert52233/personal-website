import Image from "next/image";
import Link from "next/link";
import { readdir } from "node:fs/promises";
import { join } from "node:path";
import SocialLinks from "@/components/SocialLinks";
import ProjectCard from "@/components/ProjectCard";
import { contact, experience, projects } from "@/data/portfolio";

async function getCollectionPhotos() {
  try {
    const files = await readdir(join(process.cwd(), "public/cues"));
    return files
      .filter((file) => /\.(jpe?g|png|webp)$/i.test(file))
      .sort()
      .slice(0, 4)
      .map((file) => `/cues/${encodeURIComponent(file)}`);
  } catch {
    return [];
  }
}

export default async function HomePage() {
  const photos = await getCollectionPhotos();
  return (
    <>
      <section
        className="profile-section container"
        id="about"
        aria-labelledby="profile-name"
      >
        <div className="profile-grid">
          <div className="profile-portrait">
            <Image
              src="/me.jpg"
              alt="Albert Zhang"
              fill
              priority
              sizes="(max-width: 860px) 128px, 320px"
              style={{ objectFit: "cover", objectPosition: "center 30%" }}
            />
          </div>
          <h1 id="profile-name" className="profile-name">
            Albert Zhang{" "}
            <span className="chinese-name" lang="zh">
              张翔耘
            </span>
          </h1>
          <SocialLinks />
          <div className="profile-bio prose">
            <p>
              I’m a software engineer with a background in Applied Mathematics
              &amp; Data Science at{" "}
              <a
                href="https://www.berkeley.edu/"
                target="_blank"
                rel="noopener noreferrer"
              >
                UC Berkeley
              </a>
              . I build backend systems and full-stack applications, with a
              focus on Java, Spring Boot, distributed systems, and applied AI.
            </p>
            <p>
              I previously interned at{" "}
              <a href="#experience">Shujin Digital Finance</a>, working on
              payment-risk services and compliance tooling, and at{" "}
              <Link href="/projects/serenichat">
                SereniChat at Morgan State University
              </Link>
              , developing conversational AI, retrieval, and planning workflows.
            </p>
            <p>
              My projects include a{" "}
              <Link href="/projects/cloud-gallery">
                collaborative cloud gallery
              </Link>{" "}
              with real-time editing and caching, and a{" "}
              <Link href="/projects/api-platform">
                distributed API platform
              </Link>{" "}
              with a gateway, service discovery, and usage management. I enjoy
              connecting a useful interface to reliable services and data.
            </p>
            <p>
              I’m currently looking for a{" "}
              <Link href="/contact">full-time software engineering role</Link>.
            </p>
          </div>
          <ul className="profile-affiliations" aria-label="Background">
            <li>
              <span
                className="affiliation-icon berkeley-icon"
                aria-hidden="true"
              >
                B
              </span>
              <span>
                <strong>UC Berkeley</strong>Applied Mathematics &amp; Data
                Science
              </span>
            </li>
            <li>
              <span className="affiliation-icon" aria-hidden="true">
                <svg
                  width="25"
                  height="25"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.4"
                >
                  <path d="m8 5-6 7 6 7m8-14 6 7-6 7M14 3l-4 18" />
                </svg>
              </span>
              <span>
                <strong>Software engineering</strong>Backend systems &amp;
                full-stack applications
              </span>
            </li>
          </ul>
        </div>
      </section>
      <section
        className="journal-section container"
        id="work"
        aria-labelledby="work-title"
      >
        <div className="section-heading">
          <h2 id="work-title">Selected projects</h2>
          <Link className="section-more" href="/projects">
            All projects
          </Link>
        </div>
        <div className="featured-projects">
          <ProjectCard project={projects[0]} featured />
          <div className="featured-projects-side">
            {projects.slice(1).map((project) => (
              <ProjectCard key={project.slug} project={project} compact />
            ))}
          </div>
        </div>
      </section>
      <section
        className="journal-section container"
        id="experience"
        aria-labelledby="experience-title"
      >
        <div className="section-heading">
          <h2 id="experience-title">Experience</h2>
          <Link className="section-more" href="/resume">
            Full résumé
          </Link>
        </div>
        <div className="experience-list">
          {experience.map((job) => (
            <article className="experience-row" key={job.company}>
              <div className="experience-meta">
                <span>{job.date}</span>
                <span>{job.location}</span>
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
              </div>
            </article>
          ))}
        </div>
        <p className="evidence-caption">
          Experience and reported outcomes are documented in my{" "}
          <a href="/resume.pdf" target="_blank" rel="noopener noreferrer">
            résumé
          </a>
          .
        </p>
      </section>
      <section
        className="journal-section container skills-section"
        aria-labelledby="skills-title"
      >
        <div className="section-heading">
          <h2 id="skills-title">Technical background</h2>
        </div>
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
            <h3>Backend &amp; data</h3>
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
      </section>
      <section
        className="journal-section container"
        id="life"
        aria-labelledby="life-title"
      >
        <div className="section-heading">
          <h2 id="life-title">Life</h2>
          <Link className="section-more" href="/cues">
            Cue collection
          </Link>
        </div>
        <p className="section-description">
          Away from software, I have an interest in pool cues. A few details
          from my collection.
        </p>
        {photos.length > 0 && (
          <div className="life-photos">
            {photos.map((photo, i) => (
              <Link href="/cues" key={photo} className="life-photo">
                <Image
                  src={photo}
                  alt={`Detail from Albert’s pool cue collection, photo ${i + 1}`}
                  fill
                  sizes="(max-width: 600px) 85vw, (max-width: 860px) 45vw, 50vw"
                  style={{ objectFit: "cover" }}
                />
              </Link>
            ))}
          </div>
        )}
      </section>
      <section
        className="journal-section container contact-section"
        aria-labelledby="contact-title"
      >
        <div className="section-heading">
          <h2 id="contact-title">Get in touch</h2>
          <Link className="section-more" href="/contact">
            Contact details
          </Link>
        </div>
        <div className="prose">
          <p>
            I’m interested in full-time software engineering opportunities. If
            you’re building backend systems, full-stack products, or AI
            applications, I’d love to hear about your team.
          </p>
          <p>
            The best way to reach me is{" "}
            <a href={`mailto:${contact.email}`}>{contact.email}</a>. You can
            also find me on{" "}
            <a href={contact.github} target="_blank" rel="noopener noreferrer">
              GitHub
            </a>{" "}
            and{" "}
            <a
              href={contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </a>
            .
          </p>
        </div>
      </section>
    </>
  );
}
