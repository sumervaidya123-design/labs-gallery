import { useEffect, useRef, useState } from 'react';
import { Check, ChevronDown } from 'lucide-react';
import { FILTER_OPTIONS, Project } from '../data/projects';

const sorts = {
  featured: 'Featured first',
  views: 'Most viewed on this device',
  newest: 'Year published · newest',
  oldest: 'Year published · oldest',
  stars: 'Most starred',
  alpha: 'Name A–Z',
};

export type SortKey = keyof typeof sorts;

export interface FilterState {
  type: string;
  stack: string;
  status: string;
  year: string;
  sort: SortKey;
}

interface FilterBarProps {
  filters: FilterState;
  projects: Project[];
  onChange: (patch: Partial<FilterState>) => void;
  onReset: () => void;
}

const names: Record<string, string> = {
  'ai & ml': 'AI & ML', webgl: 'WebGL', typescript: 'TypeScript', php: 'PHP',
  opengl: 'OpenGL', cmake: 'CMake', imgui: 'ImGui', 'direct3d 11': 'Direct3D 11',
  websockets: 'WebSockets', 'web audio': 'Web Audio',
};

function label(value: string) {
  return names[value] ?? value.charAt(0).toUpperCase() + value.slice(1);
}

export function FilterBar({ filters, projects, onChange, onReset }: FilterBarProps) {
  const [open, setOpen] = useState<string | null>(null);
  const bar = useRef<HTMLDivElement>(null);
  const options = {
    type: FILTER_OPTIONS.types,
    stack: [...new Set(projects.flatMap(p => p.stack))].sort(),
    status: FILTER_OPTIONS.statuses,
    year: [...new Set(projects.map(p => String(p.year)))].sort().reverse(),
  };
  const keys = Object.keys(options) as (keyof typeof options)[];
  const all = keys.every(key => filters[key] === 'all');

  useEffect(() => {
    if (!open) return;
    function dismiss(e: Event) {
      if (!bar.current?.contains(e.target as Node)) setOpen(null);
    }
    document.addEventListener('pointerdown', dismiss);
    document.addEventListener('focusin', dismiss);
    return () => {
      document.removeEventListener('pointerdown', dismiss);
      document.removeEventListener('focusin', dismiss);
    };
  }, [open]);

  function dropdown(key: keyof typeof options | 'sort') {
    const sorting = key === 'sort';
    const value = filters[key];
    const active = sorting ? value !== 'featured' : value !== 'all';
    const title = sorting ? 'Sort' : label(active ? value : key);
    const choices = sorting ? Object.entries(sorts) :
      [['all', key === 'status' ? 'All statuses' : 'All ' + key + 's'], ...options[key].map(v => [v, label(v)])];
    return (
      <div className="project-select" key={key}>
        <button className="project-pill" aria-expanded={open === key}
          aria-label={sorting ? 'Sort: ' + sorts[filters.sort] : active ? label(key) + ': ' + title : title}
          data-active={active} onClick={() => setOpen(open === key ? null : key)}>
          <span>{title}</span>
          {sorting && <ChevronDown size={14} aria-hidden />}
        </button>
        {open === key && (
          <div className="project-options" role="group" aria-label={label(key)}>
            {choices.map(([id, text]) => (
              <button key={id} aria-pressed={id === value} onClick={e => {
                onChange({ [key]: id });
                e.currentTarget.closest('.project-select')?.querySelector('button')?.focus();
                setOpen(null);
              }}>
                {text}{id === value && <Check size={15} aria-hidden />}
              </button>
            ))}
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="filter-bar project-tools" ref={bar} role="group" aria-label="Project filters"
      onKeyDown={e => {
        if (e.key === 'Escape') {
          bar.current?.querySelector<HTMLButtonElement>('[aria-expanded=true]')?.focus();
          setOpen(null);
        }
      }}>
      <button className="project-pill" data-active={all} aria-pressed={all}
        onClick={() => { setOpen(null); onReset(); }}>All projects</button>
      {keys.map(dropdown)}
      {dropdown('sort')}
    </div>
  );
}
