import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
export const metadata: Metadata = { title: "About Albert" };
export default function AboutPage() {
  return (
    <div className="container page-section">
      <div className="page-intro">
        <p className="eyebrow">AWAY FROM THE KEYBOARD</p>
        <h1>
          Hello, I’m <em>Albert.</em>
        </h1>
        <p>
          张翔耘 · Applied mathematics and data science at UC Berkeley.
          Interested in software engineering, machine learning, and distributed
          systems.
        </p>
      </div>
      <div className="personal-about">
        <Image
          src="/me.jpg"
          alt="Albert Zhang"
          width={500}
          height={600}
          sizes="(max-width: 700px) 90vw, 500px"
          style={{ objectFit: "cover", objectPosition: "center 30%" }}
        />
        <div>
          <h2>More than a list of technologies.</h2>
          <p>
            I enjoy connecting ideas across mathematics, data, and software. My
            engineering work brings that curiosity to full-stack applications
            and backend systems.
          </p>
          <p>Outside of software, I also have an interest in pool cues.</p>
          <Link className="text-link" href="/cues">
            Explore my cue collection →
          </Link>
          <Link className="text-link" href="/#about">
            Read more about my background →
          </Link>
        </div>
      </div>
    </div>
  );
}
