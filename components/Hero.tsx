'use client';

import { useEffect, useState, useRef } from 'react';

interface Profile {
  name: string;
  tagline: string;
  institution: string;
  bio: string;
  email: string;
  cvUrl: string;
  photo: string;
  metrics: {
    projectsBuilt: string;
    openToWork: string;
    graduationYear: string;
    mainFocus: string;
  };
}

function useCountUp(target: string, duration = 1200) {
  const [display, setDisplay] = useState('0');
  const animatedRef = useRef(false);

  useEffect(() => {
    if (animatedRef.current) return;
    const num = parseInt(target.replace(/\D/g, ''), 10);
    if (isNaN(num)) { setDisplay(target); return; }
    animatedRef.current = true;
    const suffix = target.replace(/[0-9]/g, '');
    let start = 0;
    const step = Math.ceil(num / (duration / 16));
    const timer = setInterval(() => {
      start = Math.min(start + step, num);
      setDisplay(start + suffix);
      if (start >= num) clearInterval(timer);
    }, 16);
    return () => clearInterval(timer);
  }, [target, duration]);

  return display;
}

function MetricCounter({ label, value }: { label: string; value: string }) {
  const display = useCountUp(value);
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
      <span style={{
        fontFamily: 'var(--font-playfair, Playfair Display, serif)',
        fontSize: 'clamp(1.1rem, 2vw, 1.35rem)',
        fontWeight: 700,
        color: 'var(--text-primary)',
        letterSpacing: '-0.01em',
      }}>{display}</span>
      <span style={{
        fontSize: '0.72rem',
        fontWeight: 500,
        color: 'var(--text-muted)',
        letterSpacing: '0.06em',
        textTransform: 'uppercase',
      }}>{label}</span>
    </div>
  );
}

export default function Hero({ profile }: { profile: Profile }) {
  return (
    <section
      id="home"
      style={{
        padding: '0 3.5rem',
      }}
    >
      <div className="container" style={{ width: '100%' }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr minmax(260px, 380px)',
          gap: '1.2rem',
          alignItems: 'center',
        }}>
          {/* ── Left Column ─────────────────────────────── */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>

            {/* Institution pill */}
            <div className="fade-up">
              <span className="pill-tag">{profile.institution}</span>
            </div>

            {/* Name */}
            <div className="fade-up fade-up-delay-1">
              <h1 style={{
                fontFamily: 'var(--font-playfair, Playfair Display, serif)',
                fontSize: 'clamp(2.6rem, 6vw, 4.5rem)',
                fontWeight: 800,
                lineHeight: 1.05,
                letterSpacing: '-0.02em',
                color: 'var(--text-primary)',
              }}>
                {profile.name.split(' ')[0]}<br />
                <span style={{ fontStyle: 'italic', fontWeight: 600 }}>
                  {profile.name.split(' ').slice(1).join(' ')}
                </span>
              </h1>
            </div>

            {/* Tagline */}
            <div className="fade-up fade-up-delay-2">
              <p style={{
                fontSize: 'clamp(0.85rem, 1.5vw, 1rem)',
                fontWeight: 500,
                letterSpacing: '0.06em',
                textTransform: 'uppercase',
                color: 'var(--accent-lavender)',
              }}>
                {profile.tagline}
              </p>
            </div>

            {/* Bio */}
            <div className="fade-up fade-up-delay-2" style={{ maxWidth: '540px' }}>
              <p style={{
                fontSize: '0.975rem',
                lineHeight: 1.75,
                color: 'var(--text-secondary)',
              }}>
                {profile.bio}
              </p>
            </div>

            {/* CTAs */}
            <div className="fade-up fade-up-delay-3" style={{ display: 'flex', gap: '0.875rem', flexWrap: 'wrap' }}>
              <a
                id="hero-download-cv"
                href={profile.cvUrl}
                download
                className="btn btn-primary"
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                  <polyline points="7 10 12 15 17 10"/>
                  <line x1="12" y1="15" x2="12" y2="3"/>
                </svg>
                Download CV
              </a>
              <a
                id="hero-contact-me"
                href="#contact"
                className="btn btn-outline"
                onClick={e => {
                  e.preventDefault();
                  const container = document.querySelector('.main-content') as HTMLElement | null;
                  const el = document.getElementById('contact');
                  if (container && el) container.scrollTo({ top: el.offsetTop, behavior: 'smooth' });
                }}
              >
                Contact Me
              </a>
            </div>

            {/* Metrics bar */}
            <div className="fade-up fade-up-delay-4" style={{
              display: 'flex',
              gap: '2rem',
              paddingTop: '1rem',
              borderTop: '1px solid var(--border)',
              flexWrap: 'wrap',
            }}>
              <MetricCounter label="Projects Built" value={profile.metrics.projectsBuilt} />
              <MetricCounter label="Open To Work" value={profile.metrics.openToWork} />
              <MetricCounter label="Target Grad" value={profile.metrics.graduationYear} />
            </div>
          </div>

          {/* ── Right Column — Profile Photo ─────────────── */}
          <div className="fade-up fade-up-delay-3" style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
          }}>
            <div style={{
              position: 'relative',
              width: 'clamp(220px, 28vw, 340px)',
              height: 'clamp(220px, 28vw, 340px)',
            }}>
              {/* Gradient ring */}
              <div style={{
                position: 'absolute', inset: '-5px',
                borderRadius: '50%',
                background: 'conic-gradient(from 180deg, #EDE8F5, #DFF0E8, #F5E8DC, #F5DFE2, #EDE8F5)',
                zIndex: 0,
              }} />
              {/* Inner white buffer */}
              <div style={{
                position: 'absolute', inset: '2px',
                borderRadius: '50%',
                background: 'var(--bg)',
                zIndex: 1,
              }} />
              {/* Profile circle */}
              <div style={{
                position: 'absolute', inset: '8px',
                borderRadius: '50%',
                overflow: 'hidden',
                background: 'var(--card-lavender)',
                zIndex: 2,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}>
                <img
                  src={profile.photo}
                  alt={`${profile.name} profile photo`}
                  style={{
                    width: '100%', height: '100%',
                    objectFit: 'cover',
                    filter: 'grayscale(100%) contrast(1.05)',
                  }}
                  onError={e => {
                    // Show initials fallback
                    const target = e.currentTarget as HTMLImageElement;
                    target.style.display = 'none';
                    const parent = target.parentElement;
                    if (parent) {
                      parent.innerHTML = `<span style="font-family:var(--font-playfair,serif);font-size:4rem;font-weight:700;color:#9B8FC7;font-style:italic;">AK</span>`;
                    }
                  }}
                />
              </div>

              {/* Floating status chip */}
              <div style={{
                position: 'absolute',
                bottom: '10%', right: '-8%',
                zIndex: 3,
                background: 'rgba(255,255,255,0.90)',
                backdropFilter: 'blur(12px)',
                border: '1px solid var(--border)',
                borderRadius: 'var(--radius-pill)',
                padding: '0.45rem 0.9rem',
                display: 'flex', alignItems: 'center', gap: '0.45rem',
                boxShadow: 'var(--shadow-card)',
                whiteSpace: 'nowrap',
              }}>
                <span style={{
                  width: '7px', height: '7px', borderRadius: '50%',
                  background: '#4CAF50',
                  animation: 'pulse-dot 2s ease-in-out infinite',
                  flexShrink: 0,
                }} />
                <span style={{ fontSize: '0.72rem', fontWeight: 600, color: 'var(--text-primary)' }}>
                  Open to Work
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
