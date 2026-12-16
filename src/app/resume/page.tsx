import Link from "next/link";
import { profile } from "@/content/profile";
import { hackathonProjects } from "@/content/hackathons";

export const metadata = { title: "Resume" };
const file = "/resume/hanamaraddi-kanakannavar.pdf";

export default function Resume() {
  return (
    <main id="main" className="page-shell resume">
      <p className="eyebrow">RESUME / AI & DATA SCIENCE</p>
      <h1>{profile.name}</h1>
      <p className="case-intro">
        BE in Artificial Intelligence & Data Science · BMS College of
        Engineering, Bengaluru · 2025–2029 · CGPA 9.1/10
      </p>
      <div className="hero-actions project-actions">
        <a
          className="button primary"
          href={file}
          download
          data-event="resume_download"
        >
          Download resume PDF ↓
        </a>
        <a
          className="button outline"
          href={file}
          target="_blank"
          rel="noopener noreferrer"
        >
          Open PDF ↗
        </a>
      </div>
      <div className="more-projects">
        {hackathonProjects.map((p) => (
          <Link key={p.slug} href={`/projects/${p.slug}`}>
            <span className="micro">{p.event.date}</span>
            <h3>{p.title}</h3>
            <span>{p.status} ↗</span>
          </Link>
        ))}
      </div>
      <div className="hero-social">
        <a href={profile.linkedin} data-event="linkedin_click">
          LinkedIn ↗
        </a>
        <a href={profile.github} data-event="github_click">
          GitHub ↗
        </a>
        <Link href="/#contact" data-event="contact_click">
          Contact me ↗
        </Link>
      </div>
    </main>
  );
}
