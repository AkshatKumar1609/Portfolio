'use client';

interface ExperienceEntry {
  title: string;
  type: string;
  period: string;
  description: string;
  highlights: string[];
}

interface Profile {
  metrics: {
    projectsBuilt: string;
    mainFocus: string;
    graduationYear: string;
    openToWork: string;
  };
  experience: ExperienceEntry[];
}

const BENTO_ITEMS = (metrics: Profile['metrics']) => [
  {
    label: 'Projects Built',
    value: metrics.projectsBuilt,
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="3" width="8" height="8" rx="1.5"/>
        <rect x="14" y="3" width="8" height="8" rx="1.5"/>
        <rect x="2" y="13" width="8" height="8" rx="1.5"/>
        <rect x="14" y="13" width="8" height="8" rx="1.5"/>
      </svg>
    ),
    color: 'var(--card-lavender)',
  },
  {
    label: 'Main Focus',
    value: metrics.mainFocus,
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="3"/>
        <path d="M12 1v4M12 19v4M4.22 4.22l2.83 2.83M16.95 16.95l2.83 2.83M1 12h4M19 12h4M4.22 19.78l2.83-2.83M16.95 7.05l2.83-2.83"/>
      </svg>
    ),
    color: 'var(--card-mint)',
  },
  {
    label: 'Target Graduation',
    value: metrics.graduationYear,
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 10v6M2 10l10-5 10 5-10 5z"/>
        <path d="M6 12v5c3 3 9 3 12 0v-5"/>
      </svg>
    ),
    color: 'var(--card-peach)',
  },
  {
    label: 'Open to Work',
    value: metrics.openToWork,
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
        <circle cx="12" cy="7" r="4"/>
      </svg>
    ),
    color: 'var(--card-rose)',
  },
];

export default function Experience({ profile }: { profile: Profile }) {
  const exp = profile.experience[0];
  const bentoItems = BENTO_ITEMS(profile.metrics);

  return (
    <section id="experience" style={{ padding: 'var(--section-pad)' }}>
      <div className="container">
        {/* Section header */}
        <div className="section-header">
          <span className="section-num">04 / Experience</span>
          <div className="section-rule" />
          <span className="section-title">Experience</span>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 340px',
          gap: '1.25rem',
          alignItems: 'start',
        }}>
          {/* Left — Timeline card */}
          <div style={{
            background: 'var(--card-cream)',
            borderRadius: 'var(--radius-xl)',
            border: '1px solid var(--border)',
            padding: '1.5rem 1.75rem',
          }}>
            <div style={{
              display: 'flex', alignItems: 'center', gap: '0.75rem',
              marginBottom: '1.25rem',
            }}>
              <div style={{
                width: '10px', height: '10px', borderRadius: '50%',
                background: 'var(--accent-lavender)',
                flexShrink: 0,
              }} />
              <div style={{
                height: '1px', flex: 1,
                background: 'linear-gradient(90deg, var(--accent-lavender) 0%, transparent 100%)',
              }} />
              <span style={{
                fontSize: '0.7rem', fontWeight: 600, letterSpacing: '0.08em',
                textTransform: 'uppercase', color: 'var(--text-muted)',
              }}>
                {exp.period}
              </span>
            </div>

            <span style={{
              display: 'inline-block',
              background: 'rgba(155,143,199,0.15)',
              color: 'var(--accent-lavender)',
              border: '1px solid rgba(155,143,199,0.25)',
              borderRadius: 'var(--radius-pill)',
              padding: '0.2rem 0.75rem',
              fontSize: '0.68rem',
              fontWeight: 700,
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              marginBottom: '1rem',
            }}>
              {exp.type}
            </span>

            <h2 style={{
              fontFamily: 'var(--font-playfair, Playfair Display, serif)',
              fontSize: 'clamp(1.4rem, 2.5vw, 1.9rem)',
              fontWeight: 700,
              lineHeight: 1.25,
              color: 'var(--text-primary)',
              marginBottom: '1rem',
            }}>
              {exp.title}
            </h2>

            <p style={{
              fontSize: '0.9rem',
              lineHeight: 1.75,
              color: 'var(--text-secondary)',
              marginBottom: '1.5rem',
            }}>
              {exp.description}
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              {exp.highlights.map(h => (
                <div key={h} style={{
                  display: 'flex', alignItems: 'flex-start', gap: '0.6rem',
                  padding: '0.65rem 0.9rem',
                  background: 'rgba(255,255,255,0.7)',
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid var(--border)',
                }}>
                  <span style={{ color: 'var(--accent-lavender)', flexShrink: 0, marginTop: '0.1rem' }}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12"/>
                    </svg>
                  </span>
                  <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.4 }}>{h}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right — Bento metric grid */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '1rem',
          }}>
            {bentoItems.map(item => (
              <div
                key={item.label}
                style={{
                  background: item.color,
                  borderRadius: 'var(--radius-lg)',
                  border: '1px solid var(--border)',
                  padding: '1.5rem 1.25rem',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.75rem',
                  transition: 'all 250ms var(--ease-out)',
                }}
                onMouseEnter={e => {
                  (e.currentTarget as HTMLDivElement).style.transform = 'translateY(-2px)';
                  (e.currentTarget as HTMLDivElement).style.boxShadow = 'var(--shadow-hover)';
                }}
                onMouseLeave={e => {
                  (e.currentTarget as HTMLDivElement).style.transform = 'translateY(0)';
                  (e.currentTarget as HTMLDivElement).style.boxShadow = 'none';
                }}
              >
                <span style={{ color: 'var(--text-muted)', opacity: 0.7 }}>{item.icon}</span>
                <div>
                  <div style={{
                    fontFamily: 'var(--font-playfair, Playfair Display, serif)',
                    fontSize: 'clamp(1.3rem, 2.5vw, 1.6rem)',
                    fontWeight: 700,
                    color: 'var(--text-primary)',
                    lineHeight: 1.1,
                    letterSpacing: '-0.01em',
                  }}>
                    {item.value}
                  </div>
                  <div style={{
                    fontSize: '0.7rem',
                    fontWeight: 600,
                    color: 'var(--text-muted)',
                    marginTop: '0.3rem',
                    letterSpacing: '0.05em',
                    textTransform: 'uppercase',
                  }}>
                    {item.label}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
