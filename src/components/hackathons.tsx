import Link from "next/link";
import { ArrowUpRight, Code2, Medal, Trophy } from "lucide-react";
import { hackathonProjects } from "@/content/hackathons";
import type { Project } from "@/content/projects";
import { EventGallery } from "./event-gallery";

export function Hackathons() {
  return (
    <section className="section" id="hackathons" aria-labelledby="events-title">
      <div className="section-heading">
        <div>
          <p className="eyebrow">01 / TEAM PROJECTS</p>
          <h2 id="events-title">
            Hackathon <span className="serif">highlights.</span>
          </h2>
        </div>
        <p className="event-year">Bengaluru · 2026</p>
      </div>
      <div className="event-grid">
        {hackathonProjects.map((p) => (
          <EventCard key={p.slug} project={p} />
        ))}
      </div>
    </section>
  );
}

function EventCard({ project }: { project: Project }) {
  const { event, slug, title, summary, stack, demo, repo } = project;
  if (!event) return null;
  const url = `/projects/${slug}`;
  const Award = event.award === "Winner" ? Trophy : Medal;
  return (
    <article className="event-card">
      <div className="event-heading">
        <h3>{event.name}</h3>
        {event.award && (
          <span
            className={`event-award ${event.award === "Winner" ? "gold" : "silver"}`}
          >
            <Award size={15} />
            {event.award}
          </span>
        )}
      </div>
      <EventGallery name={event.name} media={event.media} />
      <div className="event-body">
        <div className="event-meta">
          {event.date} <span>·</span> {event.hours} hours
        </div>
        <h4>
          <Link href={url}>{title}</Link>
        </h4>
        <p>{summary}</p>
        <div className="tags">
          {stack.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>
        <div className="event-links">
          <Link href={url} aria-label={`Read ${title} case study`}>
            Case study <ArrowUpRight size={16} />
          </Link>
          {demo && (
            <a
              href={demo}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open ${title} live app`}
            >
              Live app <ArrowUpRight size={15} />
            </a>
          )}
          {repo && (
            <a
              href={repo}
              data-event="github_click"
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View ${title} on GitHub`}
            >
              <Code2 size={16} /> GitHub
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
