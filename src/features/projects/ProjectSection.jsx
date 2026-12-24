import { PROJECTS } from '../../data/projects';
import { ProjectCard } from './ProjectCard';

export function ProjectSection({ onSelectProject }) {
  return (
    <section className="section">
      <h1 className="page-title">Projects</h1>
      <div className="project-list">
        {PROJECTS.map((project) => (
          <ProjectCard key={project.id} project={project} onSelect={onSelectProject} />
        ))}
      </div>
    </section>
  );
}
