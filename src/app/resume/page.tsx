import Link from "next/link";
import { profile } from "@/content/profile";
import { projects } from "@/content/projects";
import styles from "./resume.module.css";

export const metadata = { title: "Resume" };
const file = "/resume/hanamaraddi-kanakannavar.pdf";
const resumeSlugs = [
  "sprig",
  "segment-lab",
  "bangalore-house-prices",
  "satyaseal",
  "swinglens",
  "launchloop-ai",
  "employee-management",
  "navia",
  "phishshield-ai",
  "crypto-profit-calculator",
];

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
      <section className={styles.list} aria-labelledby="resume-projects">
        <h2 id="resume-projects">Project links</h2>
        {resumeSlugs.map((slug) => {
          const p = projects.find((project) => project.slug === slug);
          if (!p) return null;
          const path = `/projects/${slug}`;
          return (
            <article key={slug} className={styles.project}>
              <div>
                <h3>
                  <Link href={path}>{p.title}</Link>
                </h3>
                <p>
                  {p.status}
                  {p.event && ` · ${p.event.date}`}
                </p>
              </div>
              <div className={styles.links}>
                <Link href={path} aria-label={`${p.title} case study`}>
                  Case study
                </Link>
                {p.repo && (
                  <a
                    href={p.repo}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-event="github_click"
                    aria-label={`${p.title} on GitHub`}
                  >
                    GitHub ↗
                  </a>
                )}
                {p.demo && (
                  <a
                    href={p.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open ${p.title} live app`}
                  >
                    Live app ↗
                  </a>
                )}
                {p.example && (
                  <a
                    href={p.example}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${p.title} demo`}
                  >
                    Demo ↗
                  </a>
                )}
                {p.video && (
                  <Link href={`${path}#walkthrough`}>Walkthrough</Link>
                )}
              </div>
            </article>
          );
        })}
      </section>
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
