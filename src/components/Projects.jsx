import { useRef, useEffect } from 'react';

/* ─── Project data ─────────────────────────────────────
   Add more objects to this array to create new cards.
   ───────────────────────────────────────────────────── */
const projects = [
  {
    title: 'EMI Calculator',
    description:
      'A loan EMI calculator with live calculation, amortization schedule, and principal vs interest breakdown.',
    liveUrl: 'https://emi-calculator-tau-inky.vercel.app/',
    repoUrl: 'https://github.com/tishki8/emi-calculator',
    icon: '📊',
    iconColor: 'pink',
    tech: ['React', 'Vite', 'CSS'],
  },
  // { title: 'Next Project', description: '...', ... }
];

export default function Projects() {
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="projects" id="projects">
      <div className="container reveal" ref={ref}>
        <span className="section-label section-label--blue">Projects</span>
        <h2 className="section-title">Things I&rsquo;ve built</h2>

        <div className="projects-grid">
          {projects.map((project) => (
            <ProjectCard key={project.title} {...project} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ title, description, liveUrl, repoUrl, icon, iconColor, tech }) {
  return (
    <article className="project-card" id={`project-${title.toLowerCase().replace(/\s+/g, '-')}`}>
      <div className={`project-icon project-icon-${iconColor}`}>{icon}</div>

      <h3>{title}</h3>

      {tech && tech.length > 0 && (
        <div className="project-tech">
          {tech.map((t) => (
            <span className="tech-tag" key={t}>{t}</span>
          ))}
        </div>
      )}

      <p>{description}</p>

      <div className="project-links">
        {liveUrl && (
          <a
            href={liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary"
          >
            <ExternalLinkIcon />
            Live Demo
          </a>
        )}
        {repoUrl && (
          <a
            href={repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-secondary"
          >
            <GitHubIcon />
            GitHub
          </a>
        )}
      </div>
    </article>
  );
}

/* ---------- inline SVG icons ---------- */

function ExternalLinkIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
      <polyline points="15 3 21 3 21 9" />
      <line x1="10" y1="14" x2="21" y2="3" />
    </svg>
  );
}

function GitHubIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.205 11.387.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 17.07 3.633 16.7 3.633 16.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.605-.015 2.896-.015 3.286 0 .315.21.694.825.576C20.565 21.795 24 17.295 24 12c0-6.63-5.37-12-12-12z" />
    </svg>
  );
}
