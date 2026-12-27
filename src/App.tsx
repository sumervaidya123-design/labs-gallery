import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { PROJECTS, Project } from './data/projects';
import { ArrowUp, ArrowUpRight, Github } from 'lucide-react';
import { FooterWordmark } from './components/FooterWordmark';
import './styles/footer.css';
import { Navbar } from './components/Navbar';
import { FilterBar, FilterState } from './components/FilterBar';
import { ProjectCard } from './components/ProjectCard';
import { ProjectModal } from './components/ProjectModal';
import { CommandSearch } from './components/CommandSearch';
import { SubmitModal } from './components/SubmitModal';
import { ProjectStrip } from './components/ShowcaseCarousels';
import { IntroAnimation } from './components/IntroAnimation';

const INITIAL_FILTERS: FilterState = {
  type: 'all',
  stack: 'all',
  status: 'all',
  year: 'all',
  sort: 'featured',
};

const VIEW_KEY = 'sdslabs_gallery_views_v1';
const THEME_KEY = 'sdslabs_gallery_theme_v1';

export function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    try {
      const saved = localStorage.getItem(THEME_KEY);
      return saved === 'dark' ? 'dark' : 'light';
    } catch {
      return 'dark';
    }
  });
  const [introKey, setIntroKey] = useState<number>(1);
  const [showIntro, setShowIntro] = useState<boolean>(false);
  const [projects, setProjects] = useState<Project[]>(PROJECTS);
  const [filters, setFilters] = useState<FilterState>(INITIAL_FILTERS);
  const [activeNav, setActiveNav] = useState<string>('projects');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [views, setViews] = useState<Record<string, number>>(() => {
    try {
      return JSON.parse(localStorage.getItem(VIEW_KEY) || '{}') ?? {};
    } catch {
      return {};
    }
  });

  // Keep navigation stable even if opening a project changes its view ranking.
  const [viewerOrder, setViewerOrder] = useState(projects);
  function viewProject(project: Project, order = projects) {
    setViewerOrder(order);
    const next = { ...views, [project.id]: (views[project.id] || 0) + 1 };
    setViews(next);
    try {
      localStorage.setItem(VIEW_KEY, JSON.stringify(next));
    } catch {
      // Continue counting in memory if storage is unavailable.
    }
    setSelectedProject(project);
  }

  const [pastSearches, setPastSearches] = useState<string[]>([]);
  const [searchOpen, setSearchOpen] = useState(false);
  const [submitOpen, setSubmitOpen] = useState(false);
  const mainSectionRef = useRef<HTMLDivElement>(null);

  const toggleTheme = (event: React.MouseEvent<HTMLButtonElement>) => {
    const root = document.documentElement;
    if (root.classList.contains('theme-reveal')) return;
    const update = () => setTheme(t => t === 'dark' ? 'light' : 'dark');
    if (!document.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) {
      update();
      return;
    }

    const rect = event.currentTarget.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    // Reach the farthest corner even when the toggle moves on narrow screens.
    const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    root.style.setProperty('--theme-origin', `${x}px ${y}px`);
    root.style.setProperty('--theme-radius', `${Math.ceil(radius)}px`);
    root.classList.add('theme-reveal');
    const transition = document.startViewTransition(() => flushSync(update));
    transition.finished.finally(() => {
      root.classList.remove('theme-reveal');
      root.style.removeProperty('--theme-origin');
      root.style.removeProperty('--theme-radius');
    });
  };

  useLayoutEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch {
      // ignore storage errors
    }
  }, [theme]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const updateFilters = (patch: Partial<FilterState>) => {
    setFilters((prev) => ({ ...prev, ...patch }));
  };

  const resetFilters = () => {
    setFilters(INITIAL_FILTERS);
    setActiveNav('projects');
  };

  const handleSelectNav = (nav: string) => {
    setActiveNav(nav);
    if (nav === 'home') {
      setFilters(INITIAL_FILTERS);
      setActiveNav('projects');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (nav === 'projects') {
      setFilters(INITIAL_FILTERS);
    } else if (nav === 'experiments') {
      setFilters({ ...INITIAL_FILTERS, type: 'interactive' });
    }

    window.requestAnimationFrame(() => {
      mainSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  };

  const filteredProjects = useMemo(() => {
    const list = projects.filter((p) => {
      if (filters.type !== 'all' && p.type !== filters.type) return false;
      if (filters.stack !== 'all' && !p.stack.includes(filters.stack)) return false;
      if (filters.status !== 'all' && p.status !== filters.status) return false;
      if (filters.year !== 'all' && String(p.year) !== filters.year) return false;
      return true;
    });

    const sorted = [...list];
    if (filters.sort === 'featured') {
      sorted.sort((a, b) => Number(b.featured) - Number(a.featured) || b.stars - a.stars);
    } else if (filters.sort === 'newest') {
      sorted.sort((a, b) => b.year - a.year || b.stars - a.stars);
    } else if (filters.sort === 'oldest') {
      sorted.sort((a, b) => a.year - b.year);
    } else if (filters.sort === 'views') {
      sorted.sort((a, b) => (views[b.id] || 0) - (views[a.id] || 0));
    } else if (filters.sort === 'stars') {
      sorted.sort((a, b) => b.stars - a.stars);
    } else if (filters.sort === 'alpha') {
      sorted.sort((a, b) => a.name.localeCompare(b.name));
    }
    return sorted;
  }, [projects, filters, views]);

  return (
    <div className={`app-shell ${showIntro ? 'intro-active' : 'intro-revealed'}`} id="top">
      {showIntro && (
        <IntroAnimation
          key={introKey}
          onComplete={() => setShowIntro(false)}
        />
      )}

      {/* SVG Film-Grain Filter Clipped to Sticker Silhouettes */}
      <svg
        width="0"
        height="0"
        aria-hidden="true"
        style={{ position: 'absolute', pointerEvents: 'none' }}
      >
        <defs>
          <filter id="sticker-grain" x="-5%" y="-5%" width="110%" height="110%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.9"
              numOctaves="3"
              seed="7"
              result="noise"
            />
            <feColorMatrix
              type="matrix"
              values="0.3 0 0 0 0.35  0 0.3 0 0 0.35  0 0 0.3 0 0.35  0 0 0 0.28 0"
              in="noise"
              result="tonedNoise"
            />
            <feComposite
              in="tonedNoise"
              in2="SourceAlpha"
              operator="in"
              result="clippedNoise"
            />
            <feBlend in="SourceGraphic" in2="clippedNoise" mode="overlay" />
          </filter>
          {/* Converts white sdslabs letters to crisp black while keeping the coral-red bar vibrant */}
          <filter id="logo-light-mode" colorInterpolationFilters="sRGB">
            <feColorMatrix
              type="matrix"
              values="1.32 -1.26 0 0 0  0.38 -0.32 0 0 0  0.45 -0.38 0 0 0  0 0 0 1 0"
            />
          </filter>
        </defs>
      </svg>

      <div className="opening">
        <Navbar
          activeNav={activeNav}
          onSelectNav={handleSelectNav}
          onOpenSearch={() => setSearchOpen(true)}
          onOpenSubmit={() => setSubmitOpen(true)}
          theme={theme}
          onToggleTheme={toggleTheme}
        />

        <div className="gallery-hero">
          <p className="gallery-label">Project gallery</p>
          <h1>Discover projects built by the <span>SDSLabs community</span></h1>
          <p className="hero-summary">
            Explore game engines, campus apps and creative experiments.
            {' '}Try a demo or see how students at IIT Roorkee built it.
          </p>
        </div>

        <ProjectStrip projects={projects} onSelectProject={viewProject}
          paused={showIntro || searchOpen || submitOpen || !!selectedProject} />
      </div>

      <main className="main-container">
        <div ref={mainSectionRef} className="main-gallery-section">
          <div className="gallery-heading">
            <h2>Projects</h2>
          </div>
          <FilterBar
            filters={filters}
            onChange={updateFilters}
            onReset={resetFilters}
            projects={projects}
          />

          {filteredProjects.length === 0 ? (
            <div className="empty-state">
              <h3>No projects match your filters.</h3>
              <button type="button" className="btn-primary" onClick={resetFilters}>Show all projects</button>
            </div>
          ) : (
            <section className="gallery-grid" aria-label="project gallery">
              {filteredProjects.map((project) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  onSelect={p => viewProject(p, filteredProjects)}
                />
              ))}
            </section>
          )}
        </div>
      </main>

      <footer className="gallery-footer">
        <div className="footer-info">
          <div className="footer-content">
            <section className="footer-invite">
              <p>Get involved</p>
              <h2>Have a project in mind?</h2>
              <p>Share your idea with the SDSLabs community at IIT Roorkee.</p>
              <button onClick={() => setSubmitOpen(true)}>Pitch a project <ArrowUpRight size={18} /></button>
            </section>
            <nav aria-label="Gallery">
              <h3>Gallery</h3>
              <button onClick={() => handleSelectNav('projects')}>All projects</button>
              <button onClick={() => handleSelectNav('experiments')}>Experiments</button>
            </nav>
            <nav aria-label="SDSLabs">
              <h3>SDSLabs</h3>
              <a href="https://sdslabs.co">About us</a>
              <a href="https://team.sdslabs.co">Team</a>
              <a href="https://blog.sdslabs.co">Blog</a>
            </nav>
            <nav aria-label="Connect">
              <h3>Connect</h3>
              <a href="https://github.com/sdslabs"><Github size={16} /> GitHub</a>
              <button onClick={() => setSearchOpen(true)}>Browse gallery</button>
              <button onClick={() => {
                window.scrollTo({ top: 0, behavior: 'instant' });
                setIntroKey(k => k + 1);
                setShowIntro(true);
              }}>Replay intro</button>
            </nav>
          </div>
          <div className="footer-credits">
            <img src="./sdslabs-logo.png" alt="SDSLabs" className="footer-logo-img" />
            <span>© {new Date().getFullYear()} SDSLabs, IIT Roorkee</span>
            <a href="#top">Back to top <ArrowUp size={16} /></a>
          </div>
        </div>
        <FooterWordmark theme={theme} />
      </footer>

      {selectedProject && <ProjectModal
        project={selectedProject}
        projects={viewerOrder}
        onSelect={p => viewProject(p, viewerOrder)}
        onClose={() => setSelectedProject(null)}
      />}

      {searchOpen && <CommandSearch
        pastSearches={pastSearches}
        onHistoryChange={setPastSearches}
        projects={projects}
        onClose={() => setSearchOpen(false)}
        onSelectProject={viewProject}
      />}

      <SubmitModal
        open={submitOpen}
        onClose={() => setSubmitOpen(false)}
        onAddProject={(proj) => setProjects((prev) => [proj, ...prev])}
      />

    </div>
  );
}

export default App;
