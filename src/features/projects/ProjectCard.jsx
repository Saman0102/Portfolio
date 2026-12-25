export function ProjectCard({ project, onSelect }) {
  return (
    <article className="project">
      <div>
        <h3>{project.title}</h3>
        <p>{project.summary}</p>
        <span className="tags">{project.tags.join(" · ")}</span>
      </div>
      <div className="project-actions">
        {project.details && (
          <button type="button" onClick={() => onSelect(project)}>
            Details
          </button>
        )}
        {project.repoUrl && (
          <a href={project.repoUrl} target="_blank" rel="noopener noreferrer">
            Source code ↗
          </a>
        )}
      </div>
    </article>
  );
}
