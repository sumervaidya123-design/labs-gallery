import { useEffect, useRef, useState } from 'react';
import { History, Search, X } from 'lucide-react';
import type { Project } from '../data/projects';
import { ProjectMedia } from './ProjectMedia';
import '../styles/search.css';

interface CommandSearchProps {
  projects: Project[];
  pastSearches: string[];
  onHistoryChange: (terms: string[]) => void;
  onClose: () => void;
  onSelectProject: (project: Project) => void;
}

export function CommandSearch({
  projects, pastSearches, onHistoryChange, onClose, onSelectProject,
}: CommandSearchProps) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('');
  const dialog = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const typeRow = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = dialog.current!;
    node.showModal();
    input.current?.focus();
    return () => node.close();
  }, []);

  useEffect(() => {
    panel.current?.scrollTo(0, 0);
  }, [query, category]);

  const q = query.trim().toLowerCase();
  const matches = projects.filter(p =>
    [p.name, p.tagline, p.type, ...p.stack, ...p.makers].some(value => value.toLowerCase().includes(q))
  );
  const types = [...new Set(projects.map(p => p.type))];
  useEffect(() => {
    const row = typeRow.current!;
    const observer = new IntersectionObserver(([entry]) => {
      row.classList.toggle('has-more', entry.intersectionRatio < 1);
    }, { root: row, threshold: 1 });
    observer.observe(row.lastElementChild!);
    return () => observer.disconnect();
  }, [types.length]);
  const browsing = !q && !category;
  const results = matches.filter(p => category === 'all' || !category || p.type === category);

  function remember() {
    if (q) {
      onHistoryChange([query.trim(), ...pastSearches.filter(term => term.toLowerCase() !== q)].slice(0, 5));
    }
  }

  function close() {
    remember();
    onClose();
  }

  function select(project: Project) {
    remember();
    onClose();
    onSelectProject(project);
  }

  return (
    <dialog ref={dialog} className="gallery-search" aria-label="Browse gallery"
      onCancel={close} onClick={e => { if (e.target === e.currentTarget) close(); }}>
      <div className="browse-field">
        <Search size={19} aria-hidden />
        <div className="browse-entry">
          <input ref={input} value={query} aria-label="Search projects, stack or makers"
            autoComplete="off"
            onChange={e => setQuery(e.target.value)}
            onKeyDown={e => {
              if (e.key !== 'Enter' || e.nativeEvent.isComposing || browsing) return;
              if (results.length) select(results[0]);
              else remember();
            }} />
          {!query && (
            <span className="browse-hint" aria-hidden="true">
              Search
              <span className="browse-words">
                <span>projects</span><span>stack</span><span>makers</span><span>projects</span>
              </span>
            </span>
          )}
        </div>
        <button aria-label={query ? 'Clear search' : 'Close search'} onClick={() => {
          if (!query) return onClose();
          setQuery('');
          input.current?.focus();
        }}><X size={17} /></button>
      </div>
      <div className="browse-panel" ref={panel}>
        <h2>Project type</h2>
        <div className="browse-types" ref={typeRow}>
          {['all', ...types].map(type => (
            <button key={type} aria-pressed={category === type}
              onClick={() => setCategory(category === type ? '' : type)}>
              {type === 'ai & ml' ? 'AI & ML' : type.charAt(0).toUpperCase() + type.slice(1)}
              <span>{type === 'all' ? matches.length : matches.filter(p => p.type === type).length}</span>
            </button>
          ))}
        </div>
        <div className="browse-heading">
          <h2 aria-live="polite">{browsing ? 'Past searches' : 'Results (' + results.length + ')'}</h2>
          {browsing && pastSearches.length > 0 && <button onClick={() => onHistoryChange([])}>Clear</button>}
        </div>
        {browsing ? (
          <div className="browse-history">
            {!pastSearches.length && <p>No past searches yet.</p>}
            {pastSearches.map(term => (
              <button key={term} onClick={() => {
                setQuery(term);
                input.current?.focus();
              }}>
                <History size={16} aria-hidden />
                <span>{term}</span>
              </button>
            ))}
          </div>
        ) : results.length ? (
          <div className="browse-grid">
            {results.map(p => (
              <button key={p.id} onClick={() => select(p)} aria-label={p.name}>
                <span className="browse-art"><ProjectMedia src={p.image} alt={p.name} /></span>
                <span className="browse-name">{p.name}</span>
              </button>
            ))}
          </div>
        ) : <p>No matches. Try another search or project type.</p> }
      </div>
    </dialog>
  );
}
