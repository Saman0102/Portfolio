import { ProjectSection } from "../features/projects/ProjectSection";

export default function Projects({ onSelectProject }) {
  return <ProjectSection onSelectProject={onSelectProject} />;
}
