import { Link } from "react-router";
import { PROJECTS } from "../data/projects";
import heroPhoto from "../assets/hero-photo.png";

export default function Home() {
  return (
    <>
      <section id="home" className="hero">
        <div className="hero-text">
          <p className="eyebrow">Computer Engineering</p>
          <h1>Saman Bilas Pant</h1>
          <p className="intro">
            I&apos;m a final-year Computer Engineering student.
          </p>
          <div className="hero-links">
            <Link className="button" to="/about">
              About me
            </Link>
            <Link className="text-link" to="/resume">
              View resume
            </Link>
          </div>
        </div>

        <figure className="hero-photo">
          <img
            src={heroPhoto}
            alt="Portrait of Saman Bilas Pant"
          />
          <figcaption>Madhyapur Thimi, Nepal</figcaption>
        </figure>
      </section>

      <section className="section split">
        <h2>Projects</h2>
        <ul className="link-list">
          {PROJECTS.slice(0, 3).map((project) => (
            <li key={project.id}>
              <Link to="/projects">{project.title}</Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
