import { EventGallery } from "@/components/event-gallery";
import { notFound } from "next/navigation";
import Link from "next/link";
import { projects } from "@/content/projects";
import { ProjectArt } from "@/components/project-art";
export const dynamicParams = false;
export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const p = projects.find((p) => p.slug === slug);
  return { title: p?.title || "Project not found", description: p?.summary };
}
export default async function Project({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const p = projects.find((p) => p.slug === slug);
  if (!p) notFound();
  return (
    <main id="main" className="page-shell">
      <Link className="back-link" href={p.event ? "/#hackathons" : "/#work"}>
        ← Back to {p.event ? "hackathons" : "projects"}
      </Link>
      <p className="eyebrow">
        {p.event ? p.status : p.category + " / CASE STUDY"}
      </p>
      <h1>{p.title}</h1>
      <p className="case-intro">{p.summary}</p>
      <div className="tags">
        {p.stack.map((s) => (
          <span key={s}>{s}</span>
        ))}
      </div>
      {(p.demo || p.video || p.repo) && (
        <div className="hero-actions project-actions">
          {p.demo && (
            <a
              className="button primary"
              href={p.demo}
              target="_blank"
              rel="noopener noreferrer"
            >
              Open live app ↗
            </a>
          )}
          {p.example && (
            <a
              className="button outline"
              href={p.example}
              target="_blank"
              rel="noopener noreferrer"
            >
              See the SwingLens run ↗
            </a>
          )}
          {p.repo && (
            <a
              className={p.demo ? "button outline" : "button primary"}
              href={p.repo}
              data-event="github_click"
              target="_blank"
              rel="noopener noreferrer"
            >
              View on GitHub ↗
            </a>
          )}
          {p.video && (
            <a className="button outline" href="#walkthrough">
              Watch walkthrough ↓
            </a>
          )}
        </div>
      )}
      <div className="case-banner">
        {p.event ? (
          <>
            <EventGallery name={p.event.name} media={p.event.media} />
            <div className="case-event">
              <strong>
                {p.event.name} · {p.event.hours} hours
              </strong>
              <span>{p.event.date}</span>
              <span>{p.event.venue}</span>
            </div>
          </>
        ) : (
          <ProjectArt kind={p.art} image={p.image} />
        )}
      </div>
      {p.video && (
        <section
          className="video-walkthrough"
          id="walkthrough"
          aria-labelledby="walkthrough-title"
        >
          <div className="walkthrough-heading">
            <div>
              <p className="eyebrow">
                PRODUCT IN PRACTICE / {p.video.duration} MIN
              </p>
              <h2 id="walkthrough-title">
                A closer look at <span className="serif">{p.title}.</span>
              </h2>
            </div>
            <a className="text-link" href={p.video.src} download>
              Download walkthrough ↓
            </a>
          </div>
          <p>{p.video.description}</p>
          <video
            controls
            playsInline
            preload="none"
            poster={p.video.poster}
            aria-label={`${p.title} project walkthrough`}
            aria-describedby="walkthrough-description"
          >
            <source src={p.video.src} type="video/mp4" />
            Your browser does not support embedded video.{" "}
            <a href={p.video.src}>Open the walkthrough video</a>.
          </video>
          <p className="video-description" id="walkthrough-description">
            Recorded product demonstration · Full audio retained · Playback
            starts when you press play.
          </p>
          {p.demoAccessNote && (
            <p className="demo-access-note">{p.demoAccessNote}</p>
          )}
        </section>
      )}
      <div className="case-grid">
        <div className="case-body">
          <section>
            <h2>The objective</h2>
            <p>{p.objective}</p>
          </section>
          <section>
            <h2>What {p.event ? "we" : "I"} built</h2>
            <p>{p.built}</p>
          </section>
          <section>
            <h2>My contribution</h2>
            <p>{p.contribution}</p>
          </section>
          <section>
            <h2>
              {p.slug === "phishshield-ai"
                ? "The presentation"
                : "How it works"}
            </h2>
            <ul>
              {p.details.map((d) => (
                <li key={d}>{d}</li>
              ))}
            </ul>
          </section>
          <section>
            <h2>Results & observations</h2>
            <p>{p.results}</p>
          </section>
          <section>
            <h2>What to keep in mind</h2>
            <p>{p.limitations}</p>
          </section>
        </div>
        <aside className="case-aside">
          <p className="eyebrow">PROJECT NOTES</p>
          <h3>Status</h3>
          <p>{p.status}</p>
          <h3>Architecture</h3>
          <div className="architecture">
            {p.architecture.map((a) => (
              <span key={a}>{a}</span>
            ))}
          </div>
          {p.event && (
            <Link className="text-link" href="/#hackathons">
              More hackathons ↗
            </Link>
          )}
          {p.image && <p>Screenshot from my product walkthrough.</p>}
        </aside>
      </div>
      <Link className="text-link" href="/#contact" data-event="contact_click">
        Let’s build something useful ↗
      </Link>
    </main>
  );
}
