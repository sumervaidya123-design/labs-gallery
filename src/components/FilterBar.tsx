import { useEffect, useRef, useState } from 'react';
import { Check, ChevronDown, Search, SlidersHorizontal, X } from 'lucide-react';
import { FILTER_OPTIONS, ProjectStatus, ProjectType } from '../data/projects';

export type SortKey = 'featured' | 'newest' | 'stars' | 'alpha';

export interface FilterState {
  query: string;
  type: ProjectType | 'all';
  stack: string | 'all';
  status: ProjectStatus | 'all';
  year: number | 'all';
  maker: string | 'all';
  featuredOnly: boolean;
  savedOnly: boolean;
  sort: SortKey;
}

interface FilterBarProps {
  filters: FilterState;
  onChange: (patch: Partial<FilterState>) => void;
  onReset: () => void;
  totalCount: number;
  hasActiveFilters: boolean;
}

const SORT_LABELS: Record<SortKey, string> = {
  featured: 'all projects',
  newest: 'newest first',
  stars: 'most starred',
  alpha: 'a → z',
};

export function FilterBar({
  filters,
  onChange,
  onReset,
  hasActiveFilters,
}: FilterBarProps) {
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [searchExpanded, setSearchExpanded] = useState(false);
  const barRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (barRef.current && !barRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
        if (!filters.query.trim()) {
          setSearchExpanded(false);
        }
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [filters.query]);

  const toggleMenu = (name: string) => {
    setOpenMenu((prev) => (prev === name ? null : name));
  };

  const isSearchOpen = searchExpanded || filters.query.length > 0;

  return (
    <div className="filter-bar" ref={barRef}>
      <div className="filter-left">
        {/* Collapsible Inline Search Pill */}
        <div className={`inline-search-wrap ${isSearchOpen ? 'is-open' : 'is-collapsed'}`}>
          <button
            type="button"
            className="inline-search-trigger"
            aria-label="search projects or makers"
            onClick={() => {
              setSearchExpanded(true);
              setTimeout(() => searchInputRef.current?.focus(), 40);
            }}
          >
            <Search size={15} strokeWidth={2.2} />
          </button>
          <input
            ref={searchInputRef}
            type="text"
            className="inline-search-input"
            placeholder="search projects or makers"
            value={filters.query}
            onChange={(e) => onChange({ query: e.target.value })}
            onBlur={() => {
              if (!filters.query.trim()) setSearchExpanded(false);
            }}
            aria-label="search projects or makers"
            tabIndex={isSearchOpen ? 0 : -1}
          />
          {filters.query && (
            <button
              type="button"
              className="inline-search-clear"
              onClick={() => {
                onChange({ query: '' });
                setSearchExpanded(false);
              }}
              aria-label="clear search"
            >
              <X size={14} />
            </button>
          )}
        </div>

        {/* Type Filter */}
        <div className="filter-dropdown-wrap">
          <button
            type="button"
            className={`filter-pill ${filters.type !== 'all' ? 'active' : ''}`}
            onClick={() => toggleMenu('type')}
          >
            <span>{filters.type === 'all' ? 'type' : filters.type}</span>
            <ChevronDown size={14} />
          </button>
          {openMenu === 'type' && (
            <div className="dropdown-menu">
              <button
                type="button"
                className={`dropdown-item ${filters.type === 'all' ? 'selected' : ''}`}
                onClick={() => {
                  onChange({ type: 'all' });
                  setOpenMenu(null);
                }}
              >
                <span>all types</span>
                {filters.type === 'all' && <Check size={14} />}
              </button>
              {FILTER_OPTIONS.types.map((t) => (
                <button
                  key={t}
                  type="button"
                  className={`dropdown-item ${filters.type === t ? 'selected' : ''}`}
                  onClick={() => {
                    onChange({ type: t });
                    setOpenMenu(null);
                  }}
                >
                  <span>{t}</span>
                  {filters.type === t && <Check size={14} />}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Stack Filter */}
        <div className="filter-dropdown-wrap">
          <button
            type="button"
            className={`filter-pill ${filters.stack !== 'all' ? 'active' : ''}`}
            onClick={() => toggleMenu('stack')}
          >
            <span>{filters.stack === 'all' ? 'stack' : filters.stack}</span>
            <ChevronDown size={14} />
          </button>
          {openMenu === 'stack' && (
            <div className="dropdown-menu">
              <button
                type="button"
                className={`dropdown-item ${filters.stack === 'all' ? 'selected' : ''}`}
                onClick={() => {
                  onChange({ stack: 'all' });
                  setOpenMenu(null);
                }}
              >
                <span>all stacks</span>
                {filters.stack === 'all' && <Check size={14} />}
              </button>
              {FILTER_OPTIONS.stacks.map((s) => (
                <button
                  key={s}
                  type="button"
                  className={`dropdown-item ${filters.stack === s ? 'selected' : ''}`}
                  onClick={() => {
                    onChange({ stack: s });
                    setOpenMenu(null);
                  }}
                >
                  <span>{s}</span>
                  {filters.stack === s && <Check size={14} />}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Status Filter */}
        <div className="filter-dropdown-wrap">
          <button
            type="button"
            className={`filter-pill ${filters.status !== 'all' ? 'active' : ''}`}
            onClick={() => toggleMenu('status')}
          >
            <span>{filters.status === 'all' ? 'status' : filters.status}</span>
            <ChevronDown size={14} />
          </button>
          {openMenu === 'status' && (
            <div className="dropdown-menu">
              <button
                type="button"
                className={`dropdown-item ${filters.status === 'all' ? 'selected' : ''}`}
                onClick={() => {
                  onChange({ status: 'all' });
                  setOpenMenu(null);
                }}
              >
                <span>all statuses</span>
                {filters.status === 'all' && <Check size={14} />}
              </button>
              {FILTER_OPTIONS.statuses.map((st) => (
                <button
                  key={st}
                  type="button"
                  className={`dropdown-item ${filters.status === st ? 'selected' : ''}`}
                  onClick={() => {
                    onChange({ status: st });
                    setOpenMenu(null);
                  }}
                >
                  <span>{st}</span>
                  {filters.status === st && <Check size={14} />}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Year Filter */}
        <div className="filter-dropdown-wrap">
          <button
            type="button"
            className={`filter-pill ${filters.year !== 'all' ? 'active' : ''}`}
            onClick={() => toggleMenu('year')}
          >
            <span>{filters.year === 'all' ? 'year' : filters.year}</span>
            <ChevronDown size={14} />
          </button>
          {openMenu === 'year' && (
            <div className="dropdown-menu">
              <button
                type="button"
                className={`dropdown-item ${filters.year === 'all' ? 'selected' : ''}`}
                onClick={() => {
                  onChange({ year: 'all' });
                  setOpenMenu(null);
                }}
              >
                <span>all years</span>
                {filters.year === 'all' && <Check size={14} />}
              </button>
              {FILTER_OPTIONS.years.map((y) => (
                <button
                  key={y}
                  type="button"
                  className={`dropdown-item ${filters.year === y ? 'selected' : ''}`}
                  onClick={() => {
                    onChange({ year: y });
                    setOpenMenu(null);
                  }}
                >
                  <span>{y}</span>
                  {filters.year === y && <Check size={14} />}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Makers Filter */}
        <div className="filter-dropdown-wrap">
          <button
            type="button"
            className={`filter-pill ${filters.maker !== 'all' ? 'active' : ''}`}
            onClick={() => toggleMenu('maker')}
          >
            <span>{filters.maker === 'all' ? 'makers' : filters.maker}</span>
            <ChevronDown size={14} />
          </button>
          {openMenu === 'maker' && (
            <div className="dropdown-menu">
              <button
                type="button"
                className={`dropdown-item ${filters.maker === 'all' ? 'selected' : ''}`}
                onClick={() => {
                  onChange({ maker: 'all' });
                  setOpenMenu(null);
                }}
              >
                <span>all wings</span>
                {filters.maker === 'all' && <Check size={14} />}
              </button>
              {FILTER_OPTIONS.makers.map((m) => (
                <button
                  key={m}
                  type="button"
                  className={`dropdown-item ${filters.maker === m ? 'selected' : ''}`}
                  onClick={() => {
                    onChange({ maker: m });
                    setOpenMenu(null);
                  }}
                >
                  <span>{m}</span>
                  {filters.maker === m && <Check size={14} />}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* More Filters */}
        <div className="filter-dropdown-wrap">
          <button
            type="button"
            className={`filter-pill ${filters.featuredOnly || filters.savedOnly ? 'active' : ''}`}
            onClick={() => toggleMenu('more')}
          >
            <SlidersHorizontal size={13} />
            <span>more filters</span>
            <ChevronDown size={14} />
          </button>
          {openMenu === 'more' && (
            <div className="dropdown-menu">
              <button
                type="button"
                className={`dropdown-item ${filters.featuredOnly ? 'selected' : ''}`}
                onClick={() => onChange({ featuredOnly: !filters.featuredOnly })}
              >
                <span>featured only</span>
                {filters.featuredOnly && <Check size={14} />}
              </button>
              <button
                type="button"
                className={`dropdown-item ${filters.savedOnly ? 'selected' : ''}`}
                onClick={() => onChange({ savedOnly: !filters.savedOnly })}
              >
                <span>bookmarked only</span>
                {filters.savedOnly && <Check size={14} />}
              </button>
            </div>
          )}
        </div>

        {hasActiveFilters && (
          <button type="button" className="reset-filters-btn" onClick={onReset}>
            <X size={13} />
            <span>reset</span>
          </button>
        )}
      </div>

      {/* Right Sort Pill */}
      <div className="filter-dropdown-wrap">
        <button
          type="button"
          className="filter-pill"
          onClick={() => toggleMenu('sort')}
        >
          <span>{SORT_LABELS[filters.sort]}</span>
          <ChevronDown size={14} />
        </button>
        {openMenu === 'sort' && (
          <div className="dropdown-menu align-right">
            {(Object.keys(SORT_LABELS) as SortKey[]).map((key) => (
              <button
                key={key}
                type="button"
                className={`dropdown-item ${filters.sort === key ? 'selected' : ''}`}
                onClick={() => {
                  onChange({ sort: key });
                  setOpenMenu(null);
                }}
              >
                <span>{SORT_LABELS[key]}</span>
                {filters.sort === key && <Check size={14} />}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
