import { ArrowUpRight } from 'lucide-react';
import { Project } from '../data/projects';
import { ProjectMedia } from './ProjectMedia';
import { ProjectPreview } from './ProjectPreview';
import '../styles/project-grid.css';

interface ProjectCardProps {
  project: Project;
  onSelect: (project: Project) => void;
}

export function CardArtwork({ project, lazy = true }: { project: Project; lazy?: boolean }) {
  return (
    <span className="tile-preview" aria-hidden="true">
      {project.image
        ? <ProjectMedia src={project.image} alt={project.name} lazy={lazy} />
        : <ProjectPreview project={project} />}
    </span>
  );
}

export function ProjectCard({ project, onSelect }: ProjectCardProps) {
  return (
    <article className="gallery-tile" data-project={project.id}>
      <button type="button" className="tile-open" onClick={() => onSelect(project)}
        aria-label={`View ${project.name} details`} title={project.tagline}>
        {project.featured && <span className="tile-badge">Featured</span>}
        <CardArtwork project={project} />
        <span className="tile-name">{project.name}</span>
        <span className="tile-arrow"><ArrowUpRight /></span>
      </button>
    </article>
  );
}
