import { useEffect, useMemo, useRef, useState } from 'react';
import { Lightbulb, Plus } from 'lucide-react';
import { PROJECTS, Project } from './data/projects';
import { Navbar } from './components/Navbar';
import { FilterBar, FilterState } from './components/FilterBar';
import { ProjectCard } from './components/ProjectCard';
import { ProjectModal } from './components/ProjectModal';
import { CommandSearch } from './components/CommandSearch';
import { SubmitModal } from './components/SubmitModal';
import { CoverflowSection, MarqueeSection } from './components/ShowcaseCarousels';
import { IntroAnimation } from './components/IntroAnimation';

const INITIAL_FILTERS: FilterState = {
  query: '',
  type: 'all',
  stack: 'all',
  status: 'all',
  year: 'all',
  maker: 'all',
  featuredOnly: false,
  savedOnly: false,
  sort: 'featured',
};

const STORAGE_KEY = 'sdslabs_gallery_saved_v1';
const THEME_KEY = 'sdslabs_gallery_theme_v1';

export function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    try {
      const saved = localStorage.getItem(THEME_KEY);
      return saved === 'light' ? 'light' : 'dark';
    } catch {
      return 'dark';
    }
  });
  const [introKey, setIntroKey] = useState<number>(1);
  const [showIntro, setShowIntro] = useState<boolean>(true);
  const [projects, setProjects] = useState<Project[]>(PROJECTS);
  const [filters, setFilters] = useState<FilterState>(INITIAL_FILTERS);
  const [activeNav, setActiveNav] = useState<string>('projects');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [submitOpen, setSubmitOpen] = useState(false);
  const mainSectionRef = useRef<HTMLDivElement>(null);

  const [savedIds, setSavedIds] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  const toggleTheme = () => {
    document.documentElement.classList.add('theme-transitioning');
    setTheme((t) => (t === 'dark' ? 'light' : 'dark'));
    window.setTimeout(() => {
      document.documentElement.classList.remove('theme-transitioning');
    }, 480);
  };

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch {
      // ignore storage errors
    }
  }, [theme]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(savedIds));
    } catch {
      // ignore storage errors
    }
  }, [savedIds]);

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

  const toggleSave = (id: string) => {
    setSavedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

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

  const hasActiveFilters =
    filters.query.trim() !== '' ||
    filters.type !== 'all' ||
    filters.stack !== 'all' ||
    filters.status !== 'all' ||
    filters.year !== 'all' ||
    filters.maker !== 'all' ||
    filters.featuredOnly ||
    filters.savedOnly;

  const filteredProjects = useMemo(() => {
    const q = filters.query.trim().toLowerCase();

    const list = projects.filter((p) => {
      if (q) {
        const hay = [p.name, p.tagline, p.team, p.type, ...p.stack, ...p.makers]
          .join(' ')
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      if (filters.type !== 'all' && p.type !== filters.type) return false;
      if (
        filters.stack !== 'all' &&
        !p.stack.some((s) => s.toLowerCase().includes(filters.stack.toLowerCase()))
      ) {
        return false;
      }
      if (filters.status !== 'all' && p.status !== filters.status) return false;
      if (filters.year !== 'all' && p.year !== filters.year) return false;
      if (filters.maker !== 'all' && !p.makers.includes(filters.maker)) return false;
      if (filters.featuredOnly && !p.featured) return false;
      if (filters.savedOnly && !savedIds.includes(p.id)) return false;
      return true;
    });

    const sorted = [...list];
    if (filters.sort === 'featured') {
      sorted.sort((a, b) => Number(b.featured) - Number(a.featured) || b.stars - a.stars);
    } else if (filters.sort === 'newest') {
      sorted.sort((a, b) => b.year - a.year || b.stars - a.stars);
    } else if (filters.sort === 'stars') {
      sorted.sort((a, b) => b.stars - a.stars);
    } else if (filters.sort === 'alpha') {
      sorted.sort((a, b) => a.name.localeCompare(b.name));
    }
    return sorted;
  }, [projects, filters, savedIds]);

  const headingText =
    activeNav === 'experiments'
      ? 'browse experiments'
      : activeNav === 'open-source'
        ? 'open source releases'
        : filters.savedOnly
          ? 'saved projects'
          : 'browse all projects';

  const topBatch = filteredProjects.slice(0, 6);
  const bottomBatch = filteredProjects.slice(6);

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

      {/* Global Film Grain Texture */}
      <div className="film-grain-overlay" aria-hidden="true" />

      {/* Header Zone with Grainy Red-to-Black Gradient */}
      <div className="header-fluted-zone">
        <div className="header-grain-gradient" aria-hidden="true">
          <div className="grain-gradient-texture" />
        </div>

        <Navbar
          activeNav={activeNav}
          onSelectNav={handleSelectNav}
          onOpenSearch={() => setSearchOpen(true)}
          onOpenSubmit={() => setSubmitOpen(true)}
          savedCount={savedIds.length}
          showSavedOnly={filters.savedOnly}
          onToggleSavedOnly={() => updateFilters({ savedOnly: !filters.savedOnly })}
          theme={theme}
          onToggleTheme={toggleTheme}
        />

        <div className="gallery-header-wrap">
          <section className="gallery-header">
            <h1 className="gallery-title">
              THINK. BUILD. SHIP.
              <img
                src="/sticker-bot.png"
                alt=""
                aria-hidden="true"
                className="sticker sticker-headline"
              />
            </h1>
          </section>
        </div>
      </div>

      {/* Pure Black Gallery Area */}
      <main className="main-container">
        {/* Focused Pitch Callout Between Headline & Marquee */}
        <div className="announcement-wrap">
          <div className="announcement-pill">
            <span className="announcement-badge" aria-hidden="true">
              <Lightbulb size={17} strokeWidth={2.4} color="#000000" />
            </span>
            <span className="announcement-text">
              have an idea for campus? we design &amp; engineer software at iit roorkee.
            </span>
            <button
              type="button"
              className="announcement-cta"
              onClick={() => setSubmitOpen(true)}
            >
              pitch a project
            </button>
          </div>
        </div>

        {/* Top Dual Infinite Marquee (hidden in saved view) */}
        {!filters.savedOnly && (
          <MarqueeSection projects={projects} onSelectProject={setSelectedProject} />
        )}

        {/* Main All Projects Section with 3D Coverflow Mid-Break */}
        <div ref={mainSectionRef} className="main-gallery-section">
          <div className="panels-radial-glow" aria-hidden="true">
            <div className="grain-gradient-texture" />
          </div>

          <FilterBar
            filters={filters}
            onChange={updateFilters}
            onReset={resetFilters}
            totalCount={filteredProjects.length}
            hasActiveFilters={hasActiveFilters}
          />

          {filteredProjects.length === 0 ? (
            filters.savedOnly ? null : (
              <section className="gallery-grid" aria-label="project gallery">
                <div className="empty-state">
                  <span className="geo-bar" />
                  <h3>no projects match your filters.</h3>
                  <p>
                    try clearing a filter pill or searching for another stack like c++, go, or react.
                  </p>
                  <button
                    type="button"
                    className="btn-primary"
                    style={{ marginTop: 8 }}
                    onClick={resetFilters}
                  >
                    reset all filters
                  </button>
                </div>
              </section>
            )
          ) : filters.savedOnly ? (
            <section className="gallery-grid" aria-label="saved projects">
              {filteredProjects.map((project, index) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  index={index}
                  isSaved={savedIds.includes(project.id)}
                  onToggleSave={toggleSave}
                  onSelect={setSelectedProject}
                />
              ))}
            </section>
          ) : (
            <>
              <section className="gallery-grid" aria-label="project gallery top">
                {topBatch.map((project, index) => (
                  <ProjectCard
                    key={project.id}
                    project={project}
                    index={index}
                    isSaved={savedIds.includes(project.id)}
                    onToggleSave={toggleSave}
                    onSelect={setSelectedProject}
                  />
                ))}
              </section>

              {/* 3D Coverflow Break Inside All Projects */}
              <CoverflowSection projects={projects} onSelectProject={setSelectedProject} />

              {bottomBatch.length > 0 && (
                <section className="gallery-grid" aria-label="project gallery continued">
                  {bottomBatch.map((project, index) => (
                    <ProjectCard
                      key={project.id}
                      project={project}
                      index={index + 6}
                      isSaved={savedIds.includes(project.id)}
                      onToggleSave={toggleSave}
                      onSelect={setSelectedProject}
                    />
                  ))}
                </section>
              )}
            </>
          )}
        </div>
      </main>

      <footer className="site-footer">
        <div className="footer-grain-gradient" aria-hidden="true">
          <div className="grain-gradient-texture" />
        </div>
        <div className="footer-inner">
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <img src="/sdslabs-logo.png" alt="sdslabs" className="footer-logo-img" />
            <span>software development section · iit roorkee</span>
          </div>
          <div className="footer-links">
            <span className="footer-github-wrap">
              <img
                src="/sticker-peek.png"
                alt=""
                aria-hidden="true"
                className="sticker-footer-peek"
              />
              <a href="https://github.com/sdslabs" target="_blank" rel="noreferrer">
                github
              </a>
            </span>
            <a href="https://sdslabs.co" target="_blank" rel="noreferrer">
              sdslabs.co
            </a>
            <a href="https://blog.sdslabs.co" target="_blank" rel="noreferrer">
              blog
            </a>
            <button
              type="button"
              className="footer-replay-btn"
              onClick={() => {
                window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
                setIntroKey((k) => k + 1);
                setShowIntro(true);
              }}
            >
              replay intro
            </button>
          </div>
        </div>
      </footer>

      <ProjectModal
        project={selectedProject}
        isSaved={selectedProject ? savedIds.includes(selectedProject.id) : false}
        onToggleSave={toggleSave}
        onClose={() => setSelectedProject(null)}
      />

      <CommandSearch
        open={searchOpen}
        projects={projects}
        onClose={() => setSearchOpen(false)}
        onSelectProject={setSelectedProject}
      />

      <SubmitModal
        open={submitOpen}
        onClose={() => setSubmitOpen(false)}
        onAddProject={(proj) => setProjects((prev) => [proj, ...prev])}
      />

      <button
        type="button"
        className="fab-propose-btn"
        onClick={() => setSubmitOpen(true)}
        aria-label="propose a new project"
        title="propose a new project"
      >
        <Plus size={22} strokeWidth={2.4} />
      </button>
    </div>
  );
}

export default App;
