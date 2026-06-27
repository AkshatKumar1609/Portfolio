'use client';

import { useState } from 'react';

interface Project {
  id: string;
  name: string;
  shortDesc: string;
  longDesc: string;
  tags: string[];
  liveUrl: string | null;
  githubUrl: string | null;
  color: string;
  size: string;
  status?: string;
  features?: string[];
}

const COLOR_MAP: Record<string, string> = {
  lavender: 'var(--card-lavender)',
  peach:    'var(--card-peach)',
  mint:     'var(--card-mint)',
  rose:     'var(--card-rose)',
  cream:    'var(--card-cream)',
};

function ExternalIcon() {
  return (
    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
      <polyline points="15 3 21 3 21 9"/>
      <line x1="10" y1="14" x2="21" y2="3"/>
    </svg>
  );
}

/* ── Single project card (used in both bento + modal) ── */
function ProjectCard({
  project,
  style,
}: {
  project: Project;
  style?: React.CSSProperties;
}) {
  const bg = COLOR_MAP[project.color] ?? 'var(--card-cream)';
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        background: bg,
        borderRadius: 'var(--radius-xl)',
        border: '1px solid var(--border)',
        padding: '1.25rem 1.5rem',
        transition: 'all 250ms var(--ease-out)',
        overflow: 'hidden',
        position: 'relative',
        ...style,
      }}
      onMouseEnter={e => {
        (e.currentTarget as HTMLDivElement).style.transform = 'translateY(-3px)';
        (e.currentTarget as HTMLDivElement).style.boxShadow = 'var(--shadow-hover)';
      }}
      onMouseLeave={e => {
        (e.currentTarget as HTMLDivElement).style.transform = 'translateY(0)';
        (e.currentTarget as HTMLDivElement).style.boxShadow = 'none';
      }}
    >
      {/* Status badge */}
      {project.status && (
        <div style={{
          position: 'absolute', top: '1.25rem', right: '1.25rem',
          background: 'rgba(255,255,255,0.7)',
          border: '1px solid var(--border)',
          borderRadius: 'var(--radius-pill)',
          padding: '0.2rem 0.65rem',
          fontSize: '0.65rem', fontWeight: 700,
          letterSpacing: '0.06em', textTransform: 'uppercase',
          color: 'var(--text-muted)',
        }}>
          {project.status}
        </div>
      )}

      {/* Name */}
      <h3 style={{
        fontFamily: 'var(--font-playfair, Playfair Display, serif)',
        fontSize: project.size === 'large' ? 'clamp(1.4rem, 2.8vw, 1.9rem)' : 'clamp(1rem, 1.8vw, 1.3rem)',
        fontWeight: 700,
        color: 'var(--text-primary)',
        marginBottom: '0.4rem',
        lineHeight: 1.2,
      }}>
        {project.name}
      </h3>

      {/* Short desc */}
      <p style={{
        fontSize: '0.68rem', fontWeight: 600,
        color: 'var(--text-muted)', letterSpacing: '0.03em',
        marginBottom: '0.75rem', textTransform: 'uppercase',
      }}>
        {project.shortDesc}
      </p>

      {/* Long desc — only large cards */}
      {project.size === 'large' && (
        <p style={{
          fontSize: '0.85rem', lineHeight: 1.65,
          color: 'var(--text-secondary)', marginBottom: '1rem', flex: 1,
        }}>
          {project.longDesc}
        </p>
      )}

      {/* Features — medium + large */}
      {project.features && project.size !== 'small' && (
        <ul style={{
          display: 'flex', flexDirection: 'column', gap: '0.3rem',
          margin: '0 0 1rem 0', padding: 0, listStyle: 'none',
          flex: project.size === 'large' ? '0 0 auto' : 1,
        }}>
          {project.features.slice(0, 3).map(f => (
            <li key={f} style={{
              display: 'flex', alignItems: 'flex-start', gap: '0.5rem',
              fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.35,
            }}>
              <span style={{ color: 'var(--text-muted)', marginTop: '0.15rem', flexShrink: 0 }}>→</span>
              {f}
            </li>
          ))}
        </ul>
      )}

      {/* Spacer for small cards */}
      {project.size === 'small' && <div style={{ flex: 1 }} />}

      {/* Tags */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginBottom: '0.85rem' }}>
        {project.tags.map(tag => (
          <span key={tag} className="tag" style={{
            background: 'rgba(255,255,255,0.55)',
            backdropFilter: 'blur(4px)',
            border: '1px solid rgba(28,28,30,0.10)',
          }}>
            {tag}
          </span>
        ))}
      </div>

      {/* Action buttons */}
      <div style={{ display: 'flex', gap: '0.6rem', alignItems: 'center', marginTop: 'auto', flexWrap: 'wrap' }}>
        {project.liveUrl && project.liveUrl.trim() !== '' && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            id={`project-live-${project.id}`}
            style={{
              display: 'inline-flex', alignItems: 'center', gap: '0.4rem',
              padding: '0.45rem 1rem',
              background: 'var(--accent-slate)',
              color: '#fff',
              borderRadius: 'var(--radius-pill)',
              fontSize: '0.76rem', fontWeight: 700,
              textDecoration: 'none',
              letterSpacing: '0.01em',
              transition: 'all 220ms var(--ease-out)',
              flexShrink: 0,
            }}
            onMouseEnter={e => {
              (e.currentTarget as HTMLAnchorElement).style.transform = 'translateY(-1px)';
              (e.currentTarget as HTMLAnchorElement).style.boxShadow = '0 4px 12px rgba(0,0,0,0.2)';
            }}
            onMouseLeave={e => {
              (e.currentTarget as HTMLAnchorElement).style.transform = 'translateY(0)';
              (e.currentTarget as HTMLAnchorElement).style.boxShadow = 'none';
            }}
          >
            View Live
            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
              <polyline points="15 3 21 3 21 9"/>
              <line x1="10" y1="14" x2="21" y2="3"/>
            </svg>
          </a>
        )}
        {project.githubUrl && project.githubUrl.trim() !== '' && (
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            id={`project-github-${project.id}`}
            style={{
              display: 'inline-flex', alignItems: 'center', gap: '0.4rem',
              padding: '0.45rem 1rem',
              background: 'rgba(255,255,255,0.65)',
              color: 'var(--text-primary)',
              borderRadius: 'var(--radius-pill)',
              border: '1px solid var(--border-strong)',
              fontSize: '0.76rem', fontWeight: 700,
              textDecoration: 'none',
              letterSpacing: '0.01em',
              backdropFilter: 'blur(4px)',
              transition: 'all 220ms var(--ease-out)',
              flexShrink: 0,
            }}
            onMouseEnter={e => {
              (e.currentTarget as HTMLAnchorElement).style.transform = 'translateY(-1px)';
              (e.currentTarget as HTMLAnchorElement).style.background = 'rgba(255,255,255,0.9)';
              (e.currentTarget as HTMLAnchorElement).style.boxShadow = '0 4px 12px rgba(0,0,0,0.08)';
            }}
            onMouseLeave={e => {
              (e.currentTarget as HTMLAnchorElement).style.transform = 'translateY(0)';
              (e.currentTarget as HTMLAnchorElement).style.background = 'rgba(255,255,255,0.65)';
              (e.currentTarget as HTMLAnchorElement).style.boxShadow = 'none';
            }}
          >
            <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
            </svg>
            GitHub
          </a>
        )}
      </div>
    </div>
  );
}

/* ── Full-screen modal that shows all projects ── */
function AllProjectsModal({
  projects,
  onClose,
}: {
  projects: Project[];
  onClose: () => void;
}) {
  return (
    <div
      id="all-projects-modal"
      role="dialog"
      aria-modal="true"
      aria-label="All Projects"
      style={{
        position: 'fixed', inset: 0, zIndex: 9999,
        background: 'rgba(250,250,247,0.92)',
        backdropFilter: 'blur(18px)',
        WebkitBackdropFilter: 'blur(18px)',
        overflowY: 'auto',
        padding: '2.5rem',
        display: 'flex',
        flexDirection: 'column',
        gap: '2rem',
        animation: 'modalFadeIn 0.28s var(--ease-out)',
      }}
      onClick={e => { if (e.target === e.currentTarget) onClose(); }}
    >
      {/* Header */}
      <div style={{
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        maxWidth: '1100px', width: '100%', margin: '0 auto',
        paddingBottom: '1.25rem',
        borderBottom: '1px solid var(--border)',
      }}>
        <div>
          <p style={{ fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '0.4rem' }}>
            03 / Projects
          </p>
          <h2 style={{
            fontFamily: 'var(--font-playfair, Playfair Display, serif)',
            fontSize: 'clamp(1.6rem, 3vw, 2.2rem)',
            fontWeight: 700, color: 'var(--text-primary)',
          }}>
            All Projects
          </h2>
        </div>
        <button
          id="close-all-projects-modal"
          onClick={onClose}
          aria-label="Close modal"
          style={{
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            width: '44px', height: '44px',
            background: 'var(--card-cream)',
            border: '1px solid var(--border)',
            borderRadius: 'var(--radius-md)',
            cursor: 'pointer',
            color: 'var(--text-secondary)',
            transition: 'background 200ms, transform 200ms',
            flexShrink: 0,
          }}
          onMouseEnter={e => {
            (e.currentTarget as HTMLButtonElement).style.background = 'var(--card-lavender)';
            (e.currentTarget as HTMLButtonElement).style.transform = 'scale(1.08)';
          }}
          onMouseLeave={e => {
            (e.currentTarget as HTMLButtonElement).style.background = 'var(--card-cream)';
            (e.currentTarget as HTMLButtonElement).style.transform = 'scale(1)';
          }}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
          </svg>
        </button>
      </div>

      {/* Grid of all projects */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
        gap: '1.25rem',
        maxWidth: '1100px',
        width: '100%',
        margin: '0 auto',
      }}>
        {projects.map((p, i) => (
          <ProjectCard
            key={`${p.id}-${i}`}
            project={{ ...p, size: 'medium' }}
            style={{ minHeight: '280px' }}
          />
        ))}
      </div>
    </div>
  );
}

/* ── Main export ── */
export default function Projects({ projects }: { projects: Project[] }) {
  const [modalOpen, setModalOpen] = useState(false);

  // Show first 4 in the bento; remainder shown in modal
  const displayed = projects.slice(0, 4);
  const large   = displayed.find(p => p.size === 'large')!;
  const medium  = displayed.find(p => p.size === 'medium')!;
  const smalls  = displayed.filter(p => p.size === 'small');

  return (
    <>
      <section id="projects" style={{ padding: 'var(--section-pad)' }}>
        <div className="container">
          {/* Section header */}
          <div className="section-header">
            <span className="section-num">03 / Projects</span>
            <div className="section-rule" />
            <span className="section-title">Projects</span>
          </div>

          {/* 2-column bento: large left (full height), medium + 2 smalls right */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gridTemplateRows: 'auto auto',
            gap: '0.875rem',
          }}>
            {/* Left — large spanning both rows */}
            {large && (
              <ProjectCard
                project={large}
                style={{ gridRow: '1 / 3' }}
              />
            )}

            {/* Right top — medium */}
            {medium && <ProjectCard project={medium} />}

            {/* Right bottom — two smalls side by side */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.875rem' }}>
              {smalls.map((p, i) => (
                <ProjectCard key={`${p.id}-${i}`} project={p} />
              ))}
            </div>
          </div>

          {/* See All Projects button */}
          {projects.length > 4 && (
            <div style={{ display: 'flex', justifyContent: 'center', marginTop: '1.5rem' }}>
              <button
                id="see-all-projects-btn"
                onClick={() => setModalOpen(true)}
                style={{
                  display: 'inline-flex', alignItems: 'center', gap: '0.6rem',
                  padding: '0.7rem 1.75rem',
                  background: 'var(--card-cream)',
                  border: '1px solid var(--border)',
                  borderRadius: 'var(--radius-pill)',
                  fontSize: '0.85rem', fontWeight: 700,
                  color: 'var(--text-primary)',
                  cursor: 'pointer',
                  transition: 'all 250ms var(--ease-out)',
                  letterSpacing: '0.01em',
                }}
                onMouseEnter={e => {
                  const el = e.currentTarget as HTMLButtonElement;
                  el.style.background = 'var(--card-lavender)';
                  el.style.borderColor = 'var(--border-strong)';
                  el.style.transform = 'translateY(-1px)';
                }}
                onMouseLeave={e => {
                  const el = e.currentTarget as HTMLButtonElement;
                  el.style.background = 'var(--card-cream)';
                  el.style.borderColor = 'var(--border)';
                  el.style.transform = 'translateY(0)';
                }}
              >
                See All Projects
                <ExternalIcon />
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Full-screen modal */}
      {modalOpen && (
        <AllProjectsModal
          projects={projects}
          onClose={() => setModalOpen(false)}
        />
      )}

      {/* Modal animation keyframe */}
      <style>{`
        @keyframes modalFadeIn {
          from { opacity: 0; transform: scale(0.98); }
          to   { opacity: 1; transform: scale(1); }
        }
      `}</style>
    </>
  );
}
