'use client';

import { useCodingStats } from '@/hooks/useCodingStats';

interface Profile {
  bio: string;
  skills: string[];
  metrics: { mainFocus: string; projectsBuilt: string; graduationYear: string };
  status: { availability: string; responseTime: string; preferredRoles: string[]; workMode: string };
  competitiveProgramming: {
    leetcode: { username: string; profileUrl: string; staticRating: string; staticBadge: string };
    codeforces: { handle: string; profileUrl: string; staticRating: string; staticRank: string };
    codechef: { username: string; profileUrl: string; staticRating: string; stars: string };
  };
}

function LeetCodeIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
      <path d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.938 5.938 0 0 0 1.271 1.818l4.277 4.193.039.038c2.248 2.165 5.852 2.133 8.063-.074l2.396-2.392c.54-.54.54-1.414.003-1.955a1.378 1.378 0 0 0-1.951-.003l-2.396 2.392a3.021 3.021 0 0 1-4.205.038l-.02-.019-4.276-4.193c-.652-.64-.972-1.469-.948-2.263a2.68 2.68 0 0 1 .066-.523 2.545 2.545 0 0 1 .619-1.164L9.13 8.114c1.058-1.134 3.204-1.274 4.43-.278l3.501 2.831c.593.48 1.461.387 1.94-.207a1.384 1.384 0 0 0-.207-1.943l-3.5-2.831c-.8-.647-1.766-1.045-2.774-1.202l2.015-2.158A1.384 1.384 0 0 0 13.483 0zm-2.866 12.815a1.38 1.38 0 0 0-1.38 1.382 1.38 1.38 0 0 0 1.38 1.382H20.79a1.38 1.38 0 0 0 1.38-1.382 1.38 1.38 0 0 0-1.38-1.382z"/>
    </svg>
  );
}
function CodeforcesIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
      <path d="M4.5 7.5A1.5 1.5 0 0 1 6 6h2a1.5 1.5 0 0 1 1.5 1.5v12A1.5 1.5 0 0 1 8 21H6a1.5 1.5 0 0 1-1.5-1.5zm5.5-4A1.5 1.5 0 0 1 11.5 2h2a1.5 1.5 0 0 1 1.5 1.5v16a1.5 1.5 0 0 1-1.5 1.5h-2A1.5 1.5 0 0 1 10 19.5zm5.5 8A1.5 1.5 0 0 1 17 10h2a1.5 1.5 0 0 1 1.5 1.5v8A1.5 1.5 0 0 1 19 21h-2a1.5 1.5 0 0 1-1.5-1.5z"/>
    </svg>
  );
}
function CodeChefIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
      <path d="M11.2 0c-.7 0-1.3.6-1.3 1.3v1.3c-1.3.3-2.5.9-3.5 1.8L5.1 3.1c-.5-.5-1.3-.5-1.8 0L2.1 4.3c-.5.5-.5 1.3 0 1.8l1.3 1.3c-.9 1-1.5 2.2-1.8 3.5H.3C-.4 11 0 11.6 0 12.3v1.4c0 .7.6 1.3 1.3 1.3h1.3c.3 1.3.9 2.5 1.8 3.5l-1.3 1.3c-.5.5-.5 1.3 0 1.8l1.2 1.2c.5.5 1.3.5 1.8 0l1.3-1.3c1 .9 2.2 1.5 3.5 1.8v1.3c0 .7.6 1.3 1.3 1.3h1.4c.7 0 1.3-.6 1.3-1.3v-1.3c1.3-.3 2.5-.9 3.5-1.8l1.3 1.3c.5.5 1.3.5 1.8 0l1.2-1.2c.5-.5.5-1.3 0-1.8l-1.3-1.3c.9-1 1.5-2.2 1.8-3.5h1.3c.7 0 1.3-.6 1.3-1.3v-1.4c0-.7-.6-1.3-1.3-1.3h-1.3c-.3-1.3-.9-2.5-1.8-3.5l1.3-1.3c.5-.5.5-1.3 0-1.8L19.7 3c-.5-.5-1.3-.5-1.8 0L16.6 4.4c-1-.9-2.2-1.5-3.5-1.8V1.3C13.1.6 12.5 0 11.8 0zm.7 6a6 6 0 1 1 0 12A6 6 0 0 1 11.9 6z"/>
    </svg>
  );
}

function ExternalLinkIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
      <polyline points="15 3 21 3 21 9"/>
      <line x1="10" y1="14" x2="21" y2="3"/>
    </svg>
  );
}

function CodingCard({
  platform,
  profileUrl,
  ratingLabel,
  ratingValue,
  title,
  cardBg,
}: {
  platform: string;
  profileUrl: string;
  ratingLabel: string;
  ratingValue: string;
  title: string;
  cardBg: string;
}) {
  return (
    <a
      href={profileUrl}
      target="_blank"
      rel="noopener noreferrer"
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '0.5rem',
        padding: '1rem 1.25rem',
        borderRadius: 'var(--radius-xl)',
        background: cardBg,
        border: '1px solid var(--border-strong)',
        flex: 1,
        minWidth: 0,
        textDecoration: 'none',
        transition: 'all 250ms var(--ease-out)',
      }}
      onMouseEnter={e => {
        (e.currentTarget as HTMLAnchorElement).style.transform = 'translateY(-3px)';
        (e.currentTarget as HTMLAnchorElement).style.boxShadow = 'var(--shadow-hover)';
      }}
      onMouseLeave={e => {
        (e.currentTarget as HTMLAnchorElement).style.transform = 'translateY(0)';
        (e.currentTarget as HTMLAnchorElement).style.boxShadow = 'none';
      }}
    >
      {/* Top row — platform name + link icon */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
        <span style={{ fontWeight: 700, fontSize: '0.95rem', color: 'var(--text-primary)' }}>
          {platform}
        </span>
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" style={{ color: 'var(--text-muted)' }}>
          <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
          <polyline points="15 3 21 3 21 9"/>
          <line x1="10" y1="14" x2="21" y2="3"/>
        </svg>
      </div>

      {/* Rating label */}
      <p style={{
        fontSize: '0.65rem', fontWeight: 700,
        letterSpacing: '0.1em', textTransform: 'uppercase',
        color: 'var(--text-muted)',
        margin: 0,
      }}>
        {ratingLabel}
      </p>

      {/* Big rating number */}
      <p style={{
        fontFamily: 'var(--font-sans)',
        fontSize: 'clamp(2rem, 3.5vw, 2.6rem)',
        fontWeight: 800,
        color: 'var(--text-primary)',
        letterSpacing: '-0.03em',
        lineHeight: 1,
        margin: '0.1rem 0 0.5rem',
      }}>
        {ratingValue}
      </p>

      {/* Title badge */}
      <div style={{
        display: 'inline-flex',
        alignItems: 'center',
        width: 'fit-content',
        padding: '0.22rem 0.7rem',
        borderRadius: 'var(--radius-pill)',
        background: 'rgba(28,28,30,0.06)',
        border: '1px solid var(--border-strong)',
        fontSize: '0.7rem',
        fontWeight: 600,
        color: 'var(--text-secondary)',
        letterSpacing: '0.02em',
      }}>
        {title}
      </div>
    </a>
  );
}


export default function About({ profile }: { profile: Profile }) {
  const { lc, cf, cc, loading } = useCodingStats(
    profile.competitiveProgramming.leetcode.username,
    profile.competitiveProgramming.codeforces.handle
  );

  return (
    <section id="about" style={{ padding: 'var(--section-pad)', paddingTop: 'clamp(1.25rem, 2vh, 2rem)', paddingBottom: 'clamp(1rem, 1.5vh, 1.5rem)' }}>
      <div className="container">
        {/* Section header */}
        <div className="section-header">
          <span className="section-num">02 / About</span>
          <div className="section-rule" />
          <span className="section-title">About Me</span>
        </div>

        {/* Upper block — bio + status matrix */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 300px',
          gap: '0.75rem',
          marginBottom: '0.75rem',
        }}>
          {/* Bio */}
          <div style={{
            padding: '1rem 1.25rem',
            borderRadius: 'var(--radius-lg)',
            background: 'var(--card-cream)',
            border: '1px solid var(--border)',
          }}>
            <h2 style={{
              fontFamily: 'var(--font-playfair, Playfair Display, serif)',
              fontSize: 'clamp(1.2rem, 2vw, 1.55rem)',
              fontWeight: 700,
              marginBottom: '0.35rem',
              color: 'var(--text-primary)',
            }}>
              Building intelligence,<br />
              <span style={{ fontStyle: 'italic', fontWeight: 500 }}>one model at a time.</span>
            </h2>
            <p style={{ fontSize: '0.82rem', lineHeight: 1.55, color: 'var(--text-secondary)', marginBottom: '0.4rem' }}>
              {profile.bio}
            </p>
            <p style={{ fontSize: '0.78rem', lineHeight: 1.55, color: 'var(--text-secondary)' }}>
              Currently pursuing B.Tech in Computer Science at NIT Patna, I blend theoretical rigour with hands-on engineering — crafting ML pipelines that move from notebook to production.
            </p>
          </div>

          {/* Status matrix */}
          <div style={{
            padding: '1.1rem 1.25rem',
            borderRadius: 'var(--radius-lg)',
            background: 'var(--card-lavender)',
            border: '1px solid var(--border)',
            display: 'flex',
            flexDirection: 'column',
            gap: '0',
          }}>
            <h3 style={{
              fontFamily: 'var(--font-playfair, Playfair Display, serif)',
              fontSize: '1rem',
              fontWeight: 700,
              marginBottom: '0.75rem',
              color: 'var(--text-primary)',
            }}>Current Status</h3>
            {[
              { label: 'Availability', value: profile.status.availability },
              { label: 'Response Time', value: profile.status.responseTime },
              { label: 'Work Mode', value: profile.status.workMode },
              { label: 'Main Focus', value: profile.metrics.mainFocus },
              { label: 'Target Grad', value: profile.metrics.graduationYear },
            ].map((item, i) => (
              <div key={item.label} style={{
                display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                padding: '0.45rem 0',
                borderBottom: i < 4 ? '1px solid rgba(155,143,199,0.18)' : 'none',
              }}>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 500 }}>{item.label}</span>
                <span style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--accent-lavender)' }}>{item.value}</span>
              </div>
            ))}
            <div style={{
              marginTop: '0.75rem',
              display: 'flex', alignItems: 'center', gap: '0.5rem',
              padding: '0.6rem 1rem',
              background: 'rgba(76,175,80,0.12)',
              borderRadius: 'var(--radius-pill)',
              border: '1px solid rgba(76,175,80,0.2)',
            }}>
              <span style={{ width: '7px', height: '7px', borderRadius: '50%', background: '#4CAF50', animation: 'pulse-dot 2s ease-in-out infinite', flexShrink: 0 }} />
              <span style={{ fontSize: '0.72rem', fontWeight: 700, color: '#2E7D32', letterSpacing: '0.04em' }}>AVAILABLE FOR HIRE</span>
            </div>
          </div>
        </div>

        {/* Skills row */}
        <div style={{
          padding: '0.6rem 1rem',
          borderRadius: 'var(--radius-lg)',
          background: 'var(--surface)',
          border: '1px solid var(--border)',
          marginBottom: '0.75rem',
        }}>
          <h3 style={{
            fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.1em',
            textTransform: 'uppercase', color: 'var(--text-muted)',
            marginBottom: '0.5rem',
          }}>Tech Stack & Tools</h3>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }}>
            {profile.skills.map(skill => (
              <span key={skill} className="tag" style={{ background: 'var(--bg)', padding: '0.35rem 0.85rem' }}>
                {skill}
              </span>
            ))}
          </div>
        </div>

        {/* Competitive Programming cards */}
        <div style={{ display: 'flex', flexDirection: 'row', gap: '0.75rem' }}>
          <CodingCard
            platform="LeetCode"
            profileUrl={profile.competitiveProgramming.leetcode.profileUrl}
            ratingLabel="Contest Rating"
            ratingValue={lc.rating !== '---' ? lc.rating : profile.competitiveProgramming.leetcode.staticRating}
            cardBg="var(--card-peach)"
            title={lc.badge !== '---' ? lc.badge : profile.competitiveProgramming.leetcode.staticBadge}
          />
          <CodingCard
            platform="Codeforces"
            profileUrl={profile.competitiveProgramming.codeforces.profileUrl}
            ratingLabel="Current Rating"
            ratingValue={cf.rating !== '---' ? cf.rating : profile.competitiveProgramming.codeforces.staticRating}
            cardBg="var(--card-lavender)"
            title={cf.rank !== '---' ? cf.rank : profile.competitiveProgramming.codeforces.staticRank}
          />
          <CodingCard
            platform="CodeChef"
            profileUrl={profile.competitiveProgramming.codechef.profileUrl}
            ratingLabel="Rating"
            ratingValue={cc.rating !== '---' ? cc.rating : profile.competitiveProgramming.codechef.staticRating}
            cardBg="var(--card-mint)"
            title={profile.competitiveProgramming.codechef.stars}
          />
        </div>
      </div>
    </section>
  );
}
