import Link from "next/link";
import {
  ArrowDown,
  ArrowUpRight,
  Code2,
  MapPin,
  Trophy,
  Medal,
  GraduationCap,
  Download,
} from "lucide-react";
import { profile, skills } from "@/content/profile";
import { otherProjects as projects, repositoryNotes } from "@/content/projects";
import { Hackathons } from "@/components/hackathons";
import { Terrain } from "@/components/terrain";
import { ProjectArt } from "@/components/project-art";
import { PublicForm } from "@/components/forms";
import { HeroPortrait, PhotoGallery } from "@/components/portrait";
export default function Home() {
  const [featured, ...more] = projects;
  return (
    <main id="main">
      <section className="hero" aria-labelledby="hero-name">
        <div className="hero-art">
          <Terrain />
        </div>
        <div className="hero-copy">
          <p className="availability">
            <i className="status-dot" /> Open to AI, ML & backend internships
          </p>
          <h1 id="hero-name">
            Hanamaraddi
            <br />
            <span className="serif">Kanakannavar.</span>
          </h1>
          <p className="hero-description">
            I study AI & Data Science at BMS College of Engineering. My projects
            range from predicting Bengaluru home prices to spotting altered
            grades on printed certificates.
          </p>
          <div className="hero-actions">
            <Link className="button primary" href="#hackathons">
              Explore my work <ArrowDown size={17} />
            </Link>
            <a
              className="button outline"
              href="/resume/hanamaraddi-kanakannavar.pdf"
              download
              data-event="resume_download"
            >
              Download resume <Download size={16} />
            </a>
          </div>
          <div className="hero-social">
            <a href={profile.github} data-event="github_click">
              <Code2 size={16} /> GitHub
            </a>
            <a href={profile.linkedin} data-event="linkedin_click">
              LinkedIn <ArrowUpRight size={15} />
            </a>
            <span>
              <MapPin size={14} />
              {profile.location}
            </span>
          </div>
        </div>
        <HeroPortrait />
      </section>
      <div className="credentials">
        <Link href="/projects/bangalore-house-prices">
          <Trophy className="gold" size={24} />
          <span>
            <strong>Dataverse winner</strong>
            <small>Team PRIME · BMSCE</small>
          </span>
          <ArrowUpRight size={16} />
        </Link>
        <Link href="/projects/satyaseal">
          <Medal className="silver" size={25} />
          <span>
            <strong>Neural Nexus runner-up</strong>
            <small>SatyaSeal · Document verification</small>
          </span>
          <ArrowUpRight size={16} />
        </Link>
        <Link href="#education">
          <GraduationCap className="accent" size={26} />
          <span>
            <strong>9.1 / 10 CGPA</strong>
            <small>BE in AI & Data Science · 2029</small>
          </span>
          <ArrowUpRight size={16} />
        </Link>
      </div>
      <Hackathons />
      <section className="section" id="work">
        <div className="section-heading">
          <div>
            <p className="eyebrow">02 / SELECTED WORK</p>
            <h2>
              More <span className="serif">projects.</span>
            </h2>
          </div>
          <a
            className="text-link"
            href={profile.github}
            data-event="github_click"
          >
            All repositories <ArrowUpRight size={16} />
          </a>
        </div>
        <div className="projects-grid">
          <Link
            href={`/projects/${featured.slug}`}

            className="project-card featured"
          >
            <ProjectArt kind={featured.art} image={featured.image} />
            <div className="project-info">
              <div className="micro project-category">
                <span>{featured.category}</span>
                <ArrowUpRight size={22} />
              </div>
              <h3>{featured.title}</h3>
              <p>{featured.summary}</p>
              <div className="tags">
                {featured.stack.map((s) => (
                  <span key={s}>{s}</span>
                ))}
              </div>
            </div>
          </Link>
        </div>
        <div className="more-projects">
          {more.map((p) => (
            <Link href={`/projects/${p.slug}`} key={p.slug}>
              <span className="micro">{p.category}</span>
              <h3>{p.title}</h3>
              <span>
                {p.status} <ArrowUpRight size={18} />
              </span>
            </Link>
          ))}
        </div>
        <details className="repo-exploration">
          <summary>
            More explorations on GitHub{" "}
            <span>
              {String(repositoryNotes.length).padStart(2, "0")} repositories ↗
            </span>
          </summary>
          <div className="repo-list">
            {repositoryNotes.map((r) => (
              <a href={r.repo} key={r.name} data-event="github_click">
                <strong>{r.name} ↗</strong>
                <p>{r.text}</p>
              </a>
            ))}
          </div>
        </details>
      </section>
      <section className="section about" id="about">
        <div>
          <p className="eyebrow">03 / ABOUT ME</p>
          <PhotoGallery />
        </div>
        <div>
          <h2>
            Learning by <span className="serif">building.</span>
          </h2>
          <p className="large-copy">
            I’m most curious about what happens after a model makes a
            prediction.
          </p>
          <p>
            At Dataverse, our team had ten hours to turn Bengaluru housing data
            into a price estimator. Then the organisers added a question. How
            much did access to the metro matter?
          </p>
          <p>
            We added a way to explore distance alongside price. The relationship
            was weak, and that became part of the story we presented to the
            judges.
          </p>
          <p>
            My latest project, <Link className="text-link" href="/projects/sprig">Sprig ↗</Link>,
            lets learners check a program fee against its source and see which
            skills match a job. I’m looking for an internship in applied AI,
            machine learning or backend engineering.
          </p>
          <a className="text-link" href="#contact" data-event="contact_click">
            Have an opportunity in mind? <ArrowUpRight size={18} />
          </a>
        </div>
      </section>
      <section className="section" id="expertise">
        <div className="section-heading">
          <div>
            <p className="eyebrow">04 / TOOLKIT</p>
            <h2>
              Technical <span className="serif">skills.</span>
            </h2>
          </div>
        </div>
        <div className="skill-grid">
          {skills.map((s) => (
            <article key={s.title}>
              <span className="micro accent">{s.label}</span>
              <h3>{s.title}</h3>
              <div className="tags">
                {s.items.map((x) => (
                  <span key={x}>{x}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>
      <section className="section education" id="education">
        <div>
          <p className="eyebrow">05 / EDUCATION</p>
          <h2>
            Academic <span className="serif">background.</span>
          </h2>
          <div className="achievement">
            <span className="rank">3256</span>
            <p>KCET Engineering Rank</p>
          </div>
        </div>
        <div className="timeline">
          <article>
            <span className="micro">2025 — 2029</span>
            <h3>BMS College of Engineering</h3>
            <p>BE · Artificial Intelligence and Data Science</p>
            <strong className="accent">9.1 / 10 CGPA</strong>
          </article>
          <article>
            <span className="micro">PRE-UNIVERSITY</span>
            <h3>Vidyaniketan PU College, Hubballi</h3>
            <p>Science · 577 / 600 marks</p>
            <strong>96.16%</strong>
          </article>
          <article>
            <span className="micro">SECONDARY SCHOOL</span>
            <h3>SSLC</h3>
            <p>615 / 625 marks</p>
            <strong>98.4%</strong>
          </article>
        </div>
      </section>
      <section className="section experiences">
        <p className="eyebrow">CERTIFICATES AND TRAINING</p>
        <div className="experience-row">
          <span className="micro">DEC 2026</span>
          <h3>Introduction to Large Language Models</h3>
          <p>Google Cloud · Completed through Coursera.</p>
        </div>
        <div className="experience-row">
          <span className="micro">OCT 2026</span>
          <h3>Machine Learning</h3>
          <p>Corizo Edutech · <a href="https://credentials.corizo.in/credential/1ecb29a1-4122-487e-8fc9-84f8aab56ae5">Verify certificate ↗</a></p>
        </div>
        <p className="eyebrow">ADDITIONAL EXPERIENCE</p>
        <div className="experience-row">
          <span className="micro">DEC 2026</span>
          <h3>HackerRank Orchestrate</h3>
          <p>Participated in the 24-hour challenge on campaign performance.</p>
        </div>
        <div className="experience-row">
          <span className="micro">21–25 SEP 2026</span>
          <h3>Java Full Stack Skill Lab</h3>
          <p>BMSCE · Angular, Spring Boot, REST APIs, MySQL and Tomcat.</p>
        </div>
        <div className="experience-row">
          <span className="micro">HACKATHON</span>
          <h3>AMD Developer Hackathon ACT II</h3>
          <p>
            <Link href="/projects/navia">NAVIA ↗</Link> · Backend development
            for a financial research assistant.
          </p>
        </div>
      </section>
      <section className="section contact" id="contact">
        <div>
          <p className="eyebrow">06 / LET’S CONNECT</p>
          <h2>
            Get in <span className="serif">touch.</span>
          </h2>
          <p>
            Have an ML internship, a data problem, or an idea worth exploring?
            I’d love to hear about it.
          </p>
          <a
            className="email-link"
            href={`mailto:${profile.email}`}
            data-event="contact_click"
          >
            {profile.email} <ArrowUpRight size={17} />
          </a>
          <div className="hero-social">
            <a href={profile.linkedin} data-event="linkedin_click">
              LinkedIn ↗
            </a>
            <a href={profile.github} data-event="github_click">
              GitHub ↗
            </a>
          </div>
          <div className="visitor-intro">
            <strong>Just visiting?</strong>
            <p>
              You can leave a professional introduction without sending a
              message. Your name and details are shared privately with me.
            </p>
            <Link className="text-link" href="/guestbook">
              Leave a professional visit ↗
            </Link>
          </div>
          <span className="micro">
            <i className="status-dot" /> BASED IN BENGALURU · OPEN TO
            OPPORTUNITIES
          </span>
        </div>
        <PublicForm />
      </section>
    </main>
  );
}
