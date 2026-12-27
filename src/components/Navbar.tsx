import { Moon, Search, Sun } from 'lucide-react';

interface NavbarProps {
  activeNav: string;
  onSelectNav: (nav: string) => void;
  onOpenSearch: () => void;
  onOpenSubmit: () => void;
  theme: 'dark' | 'light';
  onToggleTheme: React.MouseEventHandler<HTMLButtonElement>;
}

export function Navbar({
  activeNav,
  onSelectNav,
  onOpenSearch,
  onOpenSubmit,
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
                <img src="./sdslabs-logo.png" alt="SDSLabs" className="brand-logo-img" />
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
              title="Browse gallery"
              aria-label="Browse gallery"
            >
              <span className="nav-search-icon">
                <Search size={15} strokeWidth={2.2} />
              </span>
              <span className="nav-search-label">Browse gallery</span>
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
