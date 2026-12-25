import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Search } from 'lucide-react';
import { Project } from '../data/projects';
import { ProjectMedia } from './ProjectMedia';

interface CommandSearchProps {
  open: boolean;
  projects: Project[];
  onClose: () => void;
  onSelectProject: (project: Project) => void;
}

export function CommandSearch({
  open,
  projects,
  onClose,
  onSelectProject,
}: CommandSearchProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setQuery('');
      setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const q = query.trim().toLowerCase();
  const matches = projects.filter(
    (p) =>
      !q ||
      p.name.toLowerCase().includes(q) ||
      p.tagline.toLowerCase().includes(q) ||
      p.type.toLowerCase().includes(q) ||
      p.stack.some((s) => s.toLowerCase().includes(q))
  );

  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true">
      <div className="cmd-panel" onClick={(e) => e.stopPropagation()}>
        <div className="cmd-input-row">
          <Search size={16} color="#8e8e98" />
          <input
            ref={inputRef}
            type="text"
            className="cmd-input"
            placeholder="search sdslabs projects, stack, or makers..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>

        <div className="cmd-results">
          {matches.length === 0 ? (
            <div style={{ padding: '28px 16px', textAlign: 'center', color: '#787886', fontSize: 13.5 }}>
              no matching projects found.
            </div>
          ) : (
            matches.map((p) => (
              <button
                key={p.id}
                type="button"
                className="cmd-item"
                onClick={() => {
                  onSelectProject(p);
                  onClose();
                }}
              >
                <div className="cmd-item-left">
                  <div className="cmd-thumb-screen">
                    <ProjectMedia src={p.image} alt={p.name} />
                  </div>
                  <div>
                    <div style={{ fontWeight: 400, fontSize: 14, color: '#ffffff' }}>
                      {p.name}
                      <span className="geo-block" aria-hidden="true" />
                    </div>
                    <div style={{ fontSize: 12.5, color: '#8e8e98' }}>{p.tagline}</div>
                  </div>
                </div>
                <ArrowUpRight size={15} color="#787886" />
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
