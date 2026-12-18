import { useState } from 'react';
import type { CSSProperties } from 'react';
import type { Project, ProjectBadge } from '../data/projects';
import { projects } from '../data/projects';
import { SHOP_ENABLED } from '../data/site';
import { useScrollReveal } from '../hooks/useScrollReveal';

/** Sits beside the card's link rather than inside it, since a linked badge
    can't nest inside the card's own <a>. Unlinked, it lets clicks fall
    through to the card. Hidden if the file fails rather than leaving a gap. */
function Badge({ badge }: { badge: ProjectBadge }) {
  const [failed, setFailed] = useState(false);
  if (failed) return null;

  const img = (
    <img
      src={badge.imageSrc}
      alt={badge.alt}
      loading="lazy"
      onError={() => {
        setFailed(true);
        if (import.meta.env.DEV) {
          console.error(`Project badge failed to load: ${badge.imageSrc}`);
        }
      }}
    />
  );

  return badge.url ? (
    <a className="project-badge" href={badge.url} target="_blank" rel="noopener noreferrer">
      {img}
    </a>
  ) : (
    <span className="project-badge project-badge--static">{img}</span>
  );
}

function ProjectCard({ project }: { project: Project }) {
  const [imageFailed, setImageFailed] = useState(false);
  const ref = useScrollReveal<HTMLDivElement>();

  const inner = (
    <>
      {project.imageSrc !== null && !imageFailed && (
        <img
          src={project.imageSrc}
          alt=""
          loading="lazy"
          style={project.imagePosition ? { objectPosition: project.imagePosition } : undefined}
          onError={() => {
            setImageFailed(true);
            if (import.meta.env.DEV) {
              console.error(`Project image failed to load: ${project.imageSrc}`);
            }
          }}
        />
      )}
      <span className="project-overlay" aria-hidden="true" />
      <span className="project-text">
        <span className="project-name">{project.name}</span>
        <span className="project-tagline">{project.tagline}</span>
      </span>
    </>
  );

  return (
    <div ref={ref} className={`project-item${project.badge ? ' project-item--badged' : ''} reveal`}>
      {project.url !== null ? (
        <a className="project-card" href={project.url} target="_blank" rel="noopener noreferrer">
          {inner}
        </a>
      ) : (
        <div className="project-card project-card--unlinked">{inner}</div>
      )}
      {project.badge && <Badge badge={project.badge} />}
    </div>
  );
}

export function ProjectCards() {
  const shown = projects.filter((project) => SHOP_ENABLED || !project.requiresShop);

  return (
    <section id="projects" className="projects">
      <div className="section-heading">
        <span className="eyebrow">Beyond the canvas</span>
        <h2>More from Molly</h2>
      </div>
      {/* The desktop row takes one column per card, so hiding one leaves no gap. */}
      <div className="project-grid" style={{ '--project-count': shown.length } as CSSProperties}>
        {shown.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </section>
  );
}
