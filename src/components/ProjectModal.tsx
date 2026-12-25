import { useEffect } from 'react';
import { ArrowUpRight, Bookmark, Github, X } from 'lucide-react';
import { Project } from '../data/projects';
import { ProjectMedia } from './ProjectMedia';

interface ProjectModalProps {
  project: Project | null;
  isSaved: boolean;
  onToggleSave: (id: string) => void;
  onClose: () => void;
}

export function ProjectModal({
  project,
  isSaved,
  onToggleSave,
  onClose,
}: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true">
      <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="modal-close"
          onClick={onClose}
          aria-label="close modal"
        >
          <X size={16} />
        </button>

        <div className="modal-hero-screen">
          <ProjectMedia src={project.image} alt={project.name} lazy={false} />
        </div>

        <div className="modal-content">
          <div className="modal-header-row">
            <h2 className="modal-title">
              {project.name}
              <span className="geo-block" aria-hidden="true" />
            </h2>

            <button
              type="button"
              className={`btn-outline ${isSaved ? 'has-active' : ''}`}
              onClick={() => onToggleSave(project.id)}
            >
              <Bookmark size={14} fill={isSaved ? 'currentColor' : 'none'} />
              <span>{isSaved ? 'saved' : 'save'}</span>
            </button>
          </div>

          <p className="modal-desc">{project.description}</p>

          <div className="modal-actions">
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="btn-primary"
            >
              <span>visit project</span>
              <ArrowUpRight size={15} />
            </a>
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noreferrer"
              className="btn-outline"
            >
              <Github size={15} />
              <span>view source</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
