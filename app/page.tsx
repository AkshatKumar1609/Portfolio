import FloatingDock from '@/components/FloatingDock';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Projects from '@/components/Projects';
import Experience from '@/components/Experience';
import Contact from '@/components/Contact';

import profileData from '@/data/profile.json';
import projectsData from '@/data/projects.json';

export default function Home() {
  return (
    <>
      <FloatingDock />
      <main className="main-content">
        <Hero profile={profileData} />
        <About profile={profileData} />
        <Projects projects={projectsData} />
        <Experience profile={profileData} />
        <Contact profile={profileData} />
      </main>
    </>
  );
}
