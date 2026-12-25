import { Link } from "react-router";

const INTERESTS = [
  { title: "Gaming", text: "PC and Mobile Games" },
  {
    title: "Novels and Light Novels",
    text: "My favourite is Lord Of The Mysteries by CuttleFish.",
  },
  {
    title: "Cricket",
    text: "I play cricket occasionally and follow the game closely, mostly Test cricket.",
  },
];

export default function About() {
  return (
    <>
      <section className="section">
        <h1 className="page-title">About</h1>
        <p className="body-copy">
          I&apos;m a Computer Engineering student at Khwopa College of
          Engineering, based in Bhaktapur, Nepal. I like understanding how
          systems work and turning ideas into working projects.
        </p>
      </section>

      <section className="section">
        <h2>What I&apos;m working on</h2>
        <p className="body-copy">
          I build practical systems using AI, focused on reliable engineering,
          clean architecture, and real-world constraints across domains rather
          than a single vertical.
        </p>
        <p className="body-copy">
          I&apos;m looking for an internship in machine learning or backend
          development. <Link to="/projects">See my projects</Link> or{" "}
          <Link to="/contact">get in touch</Link>.
        </p>
      </section>

      <section className="section">
        <h2>Outside of code</h2>
        <div className="interest-grid">
          {INTERESTS.map(({ title, text }) => (
            <article key={title} className="interest">
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
