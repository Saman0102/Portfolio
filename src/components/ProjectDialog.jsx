import { useEffect, useRef } from 'react';

const HEADINGS = {
  problem: "Problem",
  built: "What I built",
  challenge: "Hardest part",
  result: "Result",
};

export default function ProjectDialog({ project, onClose }) {
  const ref = useRef(null);

  // Open or close the native dialog whenever the selected project changes.
  useEffect(() => {
    if (project) ref.current.showModal();
    else ref.current.close();
  }, [project]);

  return (
    <dialog
      ref={ref}
      className="project-dialog"
      onClose={onClose}
      aria-labelledby="dialog-title"
    >
      {project && (
        <>
          <h3 id="dialog-title">{project.title}</h3>
          {project.image && (
            <img
              src={project.image}
              alt={`${project.title} screenshot`}
              style={{ maxWidth: "100%" }}
            />
          )}
          {Object.entries(HEADINGS).map(([key, heading]) =>
            project.details?.[key] ? (
              <div key={key}>
                <h4>{heading}</h4>
                <p>{project.details[key]}</p>
              </div>
            ) : null,
          )}
          <p className="tags">{project.tags.join(" · ")}</p>
          <div className="dialog-actions">
            {project.demoUrl?.startsWith("https://") && (
              <a
                className="text-link"
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Live demo
              </a>
            )}
            {project.repoUrl && (
              <a
                className="text-link"
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Open repository
              </a>
            )}
            <button
              type="button"
              className="button"
              onClick={() => ref.current.close()}
            >
              Close
            </button>
          </div>
        </>
      )}
    </dialog>
  );
}
