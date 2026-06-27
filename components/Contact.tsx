'use client';

import { useState } from 'react';

interface Profile {
  name: string;
  email: string;
  social: {
    github: string;
    linkedin: string;
    twitter: string;
    codeforces: string;
    codechef: string;
    leetcode: string;
  };
  status: {
    availability: string;
    responseTime: string;
    preferredRoles: string[];
    workMode: string;
  };
}

function GithubIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
    </svg>
  );
}
function LinkedInIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
    </svg>
  );
}
function TwitterIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
    </svg>
  );
}

const SOCIAL_LINKS = (social: Profile['social']) => [
  { id: 'github',    label: 'GitHub',     href: social.github,     icon: <GithubIcon /> },
  { id: 'linkedin',  label: 'LinkedIn',   href: social.linkedin,   icon: <LinkedInIcon /> },
  { id: 'twitter',   label: 'Twitter / X',href: social.twitter,    icon: <TwitterIcon /> },
  { id: 'leetcode',  label: 'LeetCode',   href: social.leetcode,   icon: (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
      <path d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.938 5.938 0 0 0 1.271 1.818l4.277 4.193.039.038c2.248 2.165 5.852 2.133 8.063-.074l2.396-2.392c.54-.54.54-1.414.003-1.955a1.378 1.378 0 0 0-1.951-.003l-2.396 2.392a3.021 3.021 0 0 1-4.205.038l-.02-.019-4.276-4.193c-.652-.64-.972-1.469-.948-2.263a2.68 2.68 0 0 1 .066-.523 2.545 2.545 0 0 1 .619-1.164L9.13 8.114c1.058-1.134 3.204-1.274 4.43-.278l3.501 2.831c.593.48 1.461.387 1.94-.207a1.384 1.384 0 0 0-.207-1.943l-3.5-2.831c-.8-.647-1.766-1.045-2.774-1.202l2.015-2.158A1.384 1.384 0 0 0 13.483 0zm-2.866 12.815a1.38 1.38 0 0 0-1.38 1.382 1.38 1.38 0 0 0 1.38 1.382H20.79a1.38 1.38 0 0 0 1.38-1.382 1.38 1.38 0 0 0-1.38-1.382z"/>
    </svg>
  )},
  { id: 'codeforces',label: 'Codeforces', href: social.codeforces, icon: (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
      <path d="M4.5 7.5A1.5 1.5 0 0 1 6 6h2a1.5 1.5 0 0 1 1.5 1.5v12A1.5 1.5 0 0 1 8 21H6a1.5 1.5 0 0 1-1.5-1.5zm5.5-4A1.5 1.5 0 0 1 11.5 2h2a1.5 1.5 0 0 1 1.5 1.5v16a1.5 1.5 0 0 1-1.5 1.5h-2A1.5 1.5 0 0 1 10 19.5zm5.5 8A1.5 1.5 0 0 1 17 10h2a1.5 1.5 0 0 1 1.5 1.5v8A1.5 1.5 0 0 1 19 21h-2a1.5 1.5 0 0 1-1.5-1.5z"/>
    </svg>
  )},
];

export default function Contact({ profile }: { profile: Profile }) {
  const [copied, setCopied] = useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText(profile.email).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  const links = SOCIAL_LINKS(profile.social);

  return (
    <section id="contact" style={{ padding: 'var(--section-pad)' }}>
      <div className="container">
        {/* Section header */}
        <div className="section-header">
          <span className="section-num">05 / Contact</span>
          <div className="section-rule" />
          <span className="section-title">Get In Touch</span>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 320px',
          gap: '2rem',
          alignItems: 'start',
        }}>
          {/* Left block */}
          <div>
            {/* Large title */}
            <h2 style={{
              fontFamily: 'var(--font-playfair, Playfair Display, serif)',
              fontSize: 'clamp(1.7rem, 4vw, 3rem)',
              fontWeight: 800,
              lineHeight: 1.08,
              color: 'var(--text-primary)',
              letterSpacing: '-0.02em',
              marginBottom: '1rem',
            }}>
              Let&apos;s build<br />
              <span style={{ fontStyle: 'italic', fontWeight: 600 }}>something great.</span>
            </h2>

            {/* Decorative rule */}
            <div style={{
              height: '2px',
              width: '60px',
              background: 'var(--accent-lavender)',
              marginBottom: '1rem',
              borderRadius: '2px',
            }} />

            {/* Email */}
            <div style={{ marginBottom: '1.25rem' }}>
              <p style={{
                fontSize: '0.72rem', fontWeight: 600, letterSpacing: '0.1em',
                textTransform: 'uppercase', color: 'var(--text-muted)',
                marginBottom: '0.6rem',
              }}>
                Direct Email
              </p>
              <button
                id="contact-copy-email"
                onClick={copyEmail}
                title="Click to copy email"
                style={{
                  display: 'flex', alignItems: 'center', gap: '0.75rem',
                  background: 'var(--card-lavender)',
                  border: '1px solid var(--border)',
                  borderRadius: 'var(--radius-lg)',
                  padding: '0.9rem 1.5rem',
                  cursor: 'pointer',
                  transition: 'all 250ms var(--ease-out)',
                  fontFamily: 'var(--font-sans, Inter, sans-serif)',
                }}
                onMouseEnter={e => {
                  (e.currentTarget as HTMLButtonElement).style.background = '#E4DCFF';
                  (e.currentTarget as HTMLButtonElement).style.transform = 'translateY(-1px)';
                }}
                onMouseLeave={e => {
                  (e.currentTarget as HTMLButtonElement).style.background = 'var(--card-lavender)';
                  (e.currentTarget as HTMLButtonElement).style.transform = 'translateY(0)';
                }}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--accent-lavender)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                  <polyline points="22,6 12,13 2,6"/>
                </svg>
                <span style={{ fontSize: '0.95rem', fontWeight: 600, color: 'var(--text-primary)', letterSpacing: '-0.01em' }}>
                  {profile.email}
                </span>
                <span style={{
                  marginLeft: 'auto',
                  fontSize: '0.7rem', fontWeight: 600,
                  color: copied ? '#4CAF50' : 'var(--text-muted)',
                  letterSpacing: '0.04em',
                  transition: 'color 200ms',
                }}>
                  {copied ? '✓ Copied!' : 'Copy'}
                </span>
              </button>
            </div>

            {/* Social links */}
            <div>
              <p style={{
                fontSize: '0.72rem', fontWeight: 600, letterSpacing: '0.1em',
                textTransform: 'uppercase', color: 'var(--text-muted)',
                marginBottom: '0.75rem',
              }}>
                Find Me Online
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                {links.map(link => (
                  <a
                    key={link.id}
                    id={`contact-social-${link.id}`}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      display: 'flex', alignItems: 'center', gap: '0.85rem',
                      padding: '0.75rem 1.25rem',
                      borderRadius: 'var(--radius-md)',
                      background: 'var(--surface)',
                      border: '1px solid var(--border)',
                      textDecoration: 'none',
                      color: 'var(--text-primary)',
                      transition: 'all 250ms var(--ease-out)',
                      fontSize: '0.875rem',
                      fontWeight: 500,
                    }}
                    onMouseEnter={e => {
                      (e.currentTarget as HTMLAnchorElement).style.background = 'var(--bg-card)';
                      (e.currentTarget as HTMLAnchorElement).style.transform = 'translateX(4px)';
                      (e.currentTarget as HTMLAnchorElement).style.borderColor = 'var(--border-strong)';
                    }}
                    onMouseLeave={e => {
                      (e.currentTarget as HTMLAnchorElement).style.background = 'var(--surface)';
                      (e.currentTarget as HTMLAnchorElement).style.transform = 'translateX(0)';
                      (e.currentTarget as HTMLAnchorElement).style.borderColor = 'var(--border)';
                    }}
                  >
                    <span style={{ color: 'var(--text-muted)', display: 'flex', alignItems: 'center' }}>{link.icon}</span>
                    {link.label}
                    <svg style={{ marginLeft: 'auto', color: 'var(--text-muted)' }} width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
                      <polyline points="15 3 21 3 21 9"/>
                      <line x1="10" y1="14" x2="21" y2="3"/>
                    </svg>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right block — availability status */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', paddingTop: '1rem' }}>
            {/* Status card */}
            <div style={{
              background: 'var(--card-mint)',
              borderRadius: 'var(--radius-xl)',
              border: '1px solid var(--border)',
              padding: '2rem',
            }}>
              {/* Badge */}
              <div style={{
                display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
                background: 'rgba(76,175,80,0.12)',
                border: '1px solid rgba(76,175,80,0.25)',
                borderRadius: 'var(--radius-pill)',
                padding: '0.35rem 0.9rem',
                marginBottom: '1.5rem',
              }}>
                <span style={{
                  width: '7px', height: '7px', borderRadius: '50%',
                  background: '#4CAF50',
                  animation: 'pulse-dot 2s ease-in-out infinite',
                  flexShrink: 0,
                }} />
                <span style={{
                  fontSize: '0.68rem', fontWeight: 800,
                  color: '#2E7D32', letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                }}>
                  {profile.status.availability}
                </span>
              </div>

              <h3 style={{
                fontFamily: 'var(--font-playfair, Playfair Display, serif)',
                fontSize: '1.2rem',
                fontWeight: 700,
                color: 'var(--text-primary)',
                marginBottom: '1.25rem',
              }}>
                Currently looking for opportunities
              </h3>

              {/* Details */}
              {[
                { label: 'Response Time', value: profile.status.responseTime },
                { label: 'Work Mode', value: profile.status.workMode },
              ].map(item => (
                <div key={item.label} style={{
                  display: 'flex', justifyContent: 'space-between',
                  padding: '0.5rem 0',
                  borderBottom: '1px solid rgba(125,201,168,0.2)',
                }}>
                  <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{item.label}</span>
                  <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--accent-mint)' }}>{item.value}</span>
                </div>
              ))}

              {/* Preferred roles */}
              <div style={{ marginTop: '1.25rem' }}>
                <p style={{
                  fontSize: '0.68rem', fontWeight: 700, letterSpacing: '0.08em',
                  textTransform: 'uppercase', color: 'var(--text-muted)',
                  marginBottom: '0.6rem',
                }}>
                  Preferred Roles
                </p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                  {profile.status.preferredRoles.map(role => (
                    <span key={role} className="tag" style={{ background: 'rgba(255,255,255,0.6)' }}>
                      {role}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Quote card */}
            <div style={{
              background: 'var(--card-lavender)',
              borderRadius: 'var(--radius-xl)',
              border: '1px solid var(--border)',
              padding: '1.75rem',
            }}>
              <p style={{
                fontFamily: 'var(--font-playfair, Playfair Display, serif)',
                fontSize: '1rem',
                fontStyle: 'italic',
                lineHeight: 1.6,
                color: 'var(--text-secondary)',
              }}>
                &ldquo;The best way to predict the future is to build it.&rdquo;
              </p>
              <p style={{
                fontSize: '0.72rem',
                fontWeight: 600,
                color: 'var(--text-muted)',
                marginTop: '0.75rem',
                letterSpacing: '0.04em',
              }}>
                — Alan Kay
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
