import { useLayoutEffect, useRef } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Github, X } from 'lucide-react';
import { Project } from '../data/projects';
import { CardArtwork } from './ProjectCard';
import { ProjectArt } from './ProjectArt';
import '../styles/project-viewer.css';

interface ProjectModalProps {
  project: Project;
  projects: Project[];
  onSelect: (project: Project) => void;
  onClose: () => void;
}

export function ProjectModal({
  project, projects, onSelect, onClose,
}: ProjectModalProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const details = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const element = dialog.current!;
    element.showModal();
    return () => element.close();
  }, []);

  useLayoutEffect(() => {
    details.current!.scrollTop = 0;
    dialog.current!.scrollTop = 0;
  }, [project.id]);

  function navigate(step: number) {
    if (projects.length < 2) return;
    const index = projects.findIndex(p => p.id === project.id);
    onSelect(projects[(index + step + projects.length) % projects.length]);
  }

  return (
    <dialog ref={dialog} className="project-viewer" aria-labelledby="viewer-title"
      onCancel={onClose}
      onKeyDown={event => {
        if (event.altKey || event.metaKey || event.ctrlKey) return;
        if (event.key === 'ArrowLeft') navigate(-1);
        if (event.key === 'ArrowRight') navigate(1);
      }}>
      <div className="viewer-controls">
        <button aria-label="Close project" onClick={onClose}><X /></button>
        {projects.length > 1 && <>
          <button aria-label="Previous project" onClick={() => navigate(-1)}><ArrowLeft /></button>
          <button aria-label="Next project" onClick={() => navigate(1)}><ArrowRight /></button>
        </>}
      </div>
      <div className="viewer-stage" onClick={event => {
        if (event.target === event.currentTarget) onClose();
      }}>
        <div key={project.id} className="gallery-tile viewer-art" data-project={project.id}>
          <CardArtwork project={project} lazy={false} />
        </div>
      </div>
      <div className="viewer-details" ref={details}>
        <div className="viewer-avatar" aria-hidden="true"><ProjectArt name={project.name} /></div>
        <span>{project.type}</span>
        <h2 id="viewer-title" aria-live="polite">{project.name}</h2>
        <p>{project.description}</p>
        <time>{project.year}</time>
        <dl>
          <div><dt>Team</dt><dd>{project.team}</dd></div>
          <div><dt>Makers</dt><dd>{project.makers.join(', ')}</dd></div>
          <div><dt>Status</dt><dd>{project.status}</dd></div>
          <div><dt>Stack</dt><dd>{project.stack.join(', ')}</dd></div>
        </dl>
        <div className="viewer-links">
          {project.liveUrl && <a href={project.liveUrl} target="_blank" rel="noreferrer">Visit project <ArrowUpRight size={16} /></a>}
          {project.repoUrl && <a href={project.repoUrl} target="_blank" rel="noreferrer"><Github size={16} /> Source</a>}
        </div>
      </div>
    </dialog>
  );
}
