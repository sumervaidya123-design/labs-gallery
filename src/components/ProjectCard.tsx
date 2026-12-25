import { ArrowUpRight, Bookmark } from 'lucide-react';
import { Project } from '../data/projects';
import { ProjectMedia } from './ProjectMedia';

interface ProjectCardProps {
  project: Project;
  index: number;
  isSaved: boolean;
  onToggleSave: (id: string) => void;
  onSelect: (project: Project) => void;
}

export function ProjectCard({
  project,
  isSaved,
  onToggleSave,
  onSelect,
}: ProjectCardProps) {
  return (
    <div className="card-parallax-slot">
      <article
        className="project-card"
        onClick={() => onSelect(project)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onSelect(project);
          }
        }}
      >
        <div className="card-media">
          <ProjectMedia src={project.image} alt={project.name} />

          <div className="card-top-overlay">
            <span />
            <button
              type="button"
              className={`bookmark-btn ${isSaved ? 'saved' : ''}`}
              aria-label={isSaved ? `remove ${project.name} from saved` : `save ${project.name}`}
              onClick={(e) => {
                e.stopPropagation();
                onToggleSave(project.id);
              }}
            >
              <Bookmark size={15} strokeWidth={2.2} fill={isSaved ? 'currentColor' : 'none'} />
            </button>
          </div>
        </div>

        <div className="card-body">
          <div className="card-title-row">
            <h2 className="card-title">
              {project.name}
              <span className="geo-block" aria-hidden="true" />
            </h2>
            <ArrowUpRight size={17} className="card-arrow" />
          </div>

          <div className="card-tagline-collapse">
            <p className="card-tagline">{project.tagline}</p>
          </div>
        </div>
      </article>
    </div>
  );
}
