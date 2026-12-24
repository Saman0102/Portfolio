import { useEffect, useRef } from 'react';

export default function ProjectDialog({ project, onClose }) {
  const ref = useRef(null);

  // Open or close the native dialog whenever the selected project changes.
  useEffect(() => {
    if (project) ref.current.showModal();
    else ref.current.close();
  }, [project]);

  return (
    <dialog ref={ref} className="project-dialog" onClose={onClose} aria-labelledby="dialog-title">
      {project && (
        <>
          <h3 id="dialog-title">{project.title}</h3>
          <p>{project.summary}</p>
          <p className="tags">{project.tags.join(' · ')}</p>
          <div className="dialog-actions">
            {project.repoUrl && (
              <a className="text-link" href={project.repoUrl} target="_blank" rel="noopener noreferrer">
                Open repository
              </a>
            )}
            <button type="button" className="button" onClick={() => ref.current.close()}>
              Close
            </button>
          </div>
        </>
      )}
    </dialog>
  );
}
