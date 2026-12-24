import { useState } from 'react';
import { Routes, Route, Link, NavLink } from 'react-router';
import Footer from './components/Footer';
import ProjectDialog from './components/ProjectDialog';
import { NAV_LINKS } from './data/navigation';
import About from './pages/About';
import Contact from './pages/Contact';
import Home from './pages/Home';
import Projects from './pages/Projects';
import Resume from './pages/Resume';

export default function App() {
  const [activeProject, setActiveProject] = useState(null);

  return (
    <>
      <header className="site-header" id="top">
        <Link className="logo" to="/">Saman Bilas Pant</Link>
        <nav className="site-header__nav" aria-label="Main navigation">
          {NAV_LINKS.map(({ to, label }) => (
            <NavLink key={to} to={to}>{label}</NavLink>
          ))}
        </nav>
        <div className="site-header__actions">
          <nepali-theme-toggle variant="switch" size="sm" transition="none"></nepali-theme-toggle>
        </div>
      </header>

      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/resume" element={<Resume />} />
          <Route path="/projects" element={<Projects onSelectProject={setActiveProject} />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>

      <Footer />
      <ProjectDialog project={activeProject} onClose={() => setActiveProject(null)} />
    </>
  );
}
