import { Bookmark, Moon, Search, Sun } from 'lucide-react';

interface NavbarProps {
  activeNav: string;
  onSelectNav: (nav: string) => void;
  onOpenSearch: () => void;
  onOpenSubmit: () => void;
  savedCount: number;
  showSavedOnly: boolean;
  onToggleSavedOnly: () => void;
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
}

export function Navbar({
  activeNav,
  onSelectNav,
  onOpenSearch,
  onOpenSubmit,
  savedCount,
  showSavedOnly,
  onToggleSavedOnly,
  theme,
  onToggleTheme,
}: NavbarProps) {
  return (
    <header className="navbar">
        <div className="navbar-inner">
          <div className="nav-left">
            <div className="nav-brand-col">
              <a
                href="#top"
                className="brand-logo"
                onClick={(e) => {
                  e.preventDefault();
                  onSelectNav('home');
                }}
              >
                <img src="/sdslabs-logo.png" alt="sdslabs" className="brand-logo-img" />
                <span className="brand-logo-sub">gallery</span>
              </a>

              <button
                type="button"
                className="theme-toggle-btn theme-toggle-mobile"
                onClick={onToggleTheme}
                title={theme === 'dark' ? 'switch to light mode' : 'switch to dark mode'}
                aria-label={theme === 'dark' ? 'switch to light mode' : 'switch to dark mode'}
              >
                {theme === 'dark' ? <Sun size={17} strokeWidth={2} /> : <Moon size={17} strokeWidth={2} />}
              </button>
            </div>

            <nav className="nav-links" aria-label="primary navigation">
              <button
                type="button"
                className={`nav-link ${activeNav === 'projects' ? 'active' : ''}`}
                onClick={() => onSelectNav('projects')}
              >
                projects
              </button>
              <button
                type="button"
                className={`nav-link ${activeNav === 'experiments' ? 'active' : ''}`}
                onClick={() => onSelectNav('experiments')}
              >
                experiments
              </button>
              <a
                href="https://blog.sdslabs.co"
                target="_blank"
                rel="noreferrer"
                className="nav-link"
              >
                blog
              </a>
              <a
                href="https://sdslabs.co"
                target="_blank"
                rel="noreferrer"
                className="nav-link"
              >
                about
              </a>
            </nav>
          </div>

          <div className="nav-right">
            <button
              type="button"
              className="btn-outline nav-search-expand"
              onClick={onOpenSearch}
              title="search the gallery"
              aria-label="search the gallery"
            >
              <span className="nav-search-icon">
                <Search size={15} strokeWidth={2.2} />
              </span>
              <span className="nav-search-label">search the gallery</span>
            </button>

            <button
              type="button"
              className={`btn-outline btn-icon-only ${showSavedOnly ? 'has-active' : ''}`}
              onClick={onToggleSavedOnly}
              title={savedCount > 0 ? `saved (${savedCount})` : 'saved projects'}
              aria-label="view bookmarked projects"
            >
              <Bookmark
                size={15}
                strokeWidth={2.2}
                fill={showSavedOnly ? 'currentColor' : 'none'}
              />
            </button>

            <button
              type="button"
              className="theme-toggle-btn theme-toggle-desktop"
              onClick={onToggleTheme}
              title={theme === 'dark' ? 'switch to light mode' : 'switch to dark mode'}
              aria-label={theme === 'dark' ? 'switch to light mode' : 'switch to dark mode'}
            >
              {theme === 'dark' ? <Sun size={18} strokeWidth={2} /> : <Moon size={18} strokeWidth={2} />}
            </button>
          </div>
        </div>
      </header>
  );
}
