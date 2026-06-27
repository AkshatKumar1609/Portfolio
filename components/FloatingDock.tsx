'use client';

import { useState, useEffect } from 'react';

const NAV_ITEMS = [
  { id: 'home',       label: 'Home',       icon: HomeIcon },
  { id: 'about',      label: 'About',      icon: AboutIcon },
  { id: 'projects',   label: 'Projects',   icon: ProjectsIcon },
  { id: 'experience', label: 'Experience', icon: ExperienceIcon },
  { id: 'contact',    label: 'Contact',    icon: ContactIcon },
];

function HomeIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
      <polyline points="9 22 9 12 15 12 15 22"/>
    </svg>
  );
}
function AboutIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="8" r="4"/>
      <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7"/>
    </svg>
  );
}
function ProjectsIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="3" width="8" height="8" rx="1.5"/>
      <rect x="14" y="3" width="8" height="8" rx="1.5"/>
      <rect x="2" y="13" width="8" height="8" rx="1.5"/>
      <rect x="14" y="13" width="8" height="8" rx="1.5"/>
    </svg>
  );
}
function ExperienceIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="9"/>
      <polyline points="12 7 12 12 15.5 15.5"/>
    </svg>
  );
}
function ContactIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
      <polyline points="22,6 12,13 2,6"/>
    </svg>
  );
}

export default function FloatingDock() {
  const [active, setActive] = useState('home');
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth <= 768);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  useEffect(() => {
    const sectionEls = NAV_ITEMS.map(item => document.getElementById(item.id)).filter(Boolean) as HTMLElement[];
    const scrollContainer = document.querySelector('.main-content') as HTMLElement | null;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter(e => e.isIntersecting);
        if (visible.length > 0) {
          setActive(visible[0].target.id);
        }
      },
      {
        root: scrollContainer,
        rootMargin: '0px',
        threshold: 0.5,
      }
    );
    sectionEls.forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleClick = (id: string) => {
    const container = document.querySelector('.main-content') as HTMLElement | null;
    const el = document.getElementById(id);
    if (container && el) {
      container.scrollTo({ top: el.offsetTop, behavior: 'smooth' });
    }
  };

  const dockStyle: React.CSSProperties = isMobile
    ? {
        position: 'fixed', bottom: '1.25rem', left: '50%', transform: 'translateX(-50%)',
        flexDirection: 'row', gap: '0.25rem', padding: '0.5rem',
        zIndex: 100,
      }
    : {
        position: 'fixed', left: '1.25rem', top: '50%', transform: 'translateY(-50%)',
        flexDirection: 'column', gap: '0.35rem', padding: '0.75rem 0.6rem',
        zIndex: 100,
      };

  return (
    <nav
      aria-label="Section navigation"
      style={{
        ...dockStyle,
        display: 'flex',
        background: 'rgba(255,255,255,0.82)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        borderRadius: '9999px',
        border: '1px solid rgba(28,28,30,0.10)',
        boxShadow: '0 4px 24px rgba(0,0,0,0.08)',
      }}
    >
      {NAV_ITEMS.map((item) => {
        const isActive = active === item.id;
        return (
          <button
            key={item.id}
            id={`nav-${item.id}`}
            onClick={() => handleClick(item.id)}
            title={item.label}
            aria-label={`Navigate to ${item.label}`}
            aria-current={isActive ? 'location' : undefined}
            style={{
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              width: '38px', height: '38px',
              borderRadius: '50%',
              border: 'none',
              background: isActive ? 'var(--accent-slate)' : 'transparent',
              color: isActive ? '#fff' : 'var(--text-muted)',
              cursor: 'pointer',
              transition: 'all 250ms cubic-bezier(0.16, 1, 0.3, 1)',
              flexShrink: 0,
            }}
            onMouseEnter={e => {
              if (!isActive) (e.currentTarget as HTMLButtonElement).style.background = 'rgba(28,28,30,0.07)';
              (e.currentTarget as HTMLButtonElement).style.color = 'var(--text-primary)';
            }}
            onMouseLeave={e => {
              if (!isActive) (e.currentTarget as HTMLButtonElement).style.background = 'transparent';
              (e.currentTarget as HTMLButtonElement).style.color = isActive ? '#fff' : 'var(--text-muted)';
            }}
          >
            <item.icon />
          </button>
        );
      })}
    </nav>
  );
}
