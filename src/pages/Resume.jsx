import { useEffect, useRef, useState } from "react";

const SUMMARY =
  "Computer Engineering student at Khwopa College of Engineering, building machine learning and LLM applications with Python, PyTorch and FastAPI. My projects range from audio denoising to retrieval-augmented generation, text-to-SQL and medication safety tools.";

function monthsSince(year, month) {
  const now = new Date();
  const total = (now.getFullYear() - year) * 12 + now.getMonth() + 2 - month;
  return total === 1 ? "1 mo" : `${total} mos`;
}

const SECTIONS = [
  {
    id: "education",
    label: "Education",
    items: [
      {
        period: "2023 – Present",
        duration: "Ongoing",
        active: true,
        institution: "Khwopa College of Engineering",
        subtitle: "Bachelor in Computer Engineering · Liwali, Bhaktapur",
        description:
          "Coursework and self-study centred on Python, data analysis and neural networks.",
      },
      {
        period: "2020 – 2022",
        duration: "2 yrs",
        active: false,
        institution: "Global School of Science",
        subtitle: "+2 Science (NEB) · Old Baneshwor, Kathmandu",
        description: "Higher secondary science coursework.",
      },
    ],
  },
  {
    id: "experience",
    label: "Experience",
    items: [
      {
        period: "Jun 2026 – Present",
        duration: monthsSince(2026, 6),
        active: true,
        institution: "LOCUS",
        subtitle: "College Ambassador · Khwopa College of Engineering",
        description:
          "Representing LOCUS on campus, sharing updates and initiatives with students, and supporting community outreach.",
      },
    ],
  },
  
  {
    id: "skills",
    label: "Skills",
    items: [
      {
        period: "Core",
        duration: "Languages",
        active: true,
        institution: "Python, C, C++, SQL",
        subtitle: "Git · MATLAB",
        description: "",
      },
      {
        period: "ML",
        duration: "Data",
        active: false,
        institution: "PyTorch",
        subtitle: "NumPy · pandas · matplotlib · seaborn",
        description: "",
      },
      {
        period: "Apps",
        duration: "Backend",
        active: false,
        institution: "FastAPI, PostgreSQL, Redis",
        subtitle: "Docker · React · Streamlit",
        description: "",
      },
      {
        period: "LLM",
        duration: "Retrieval",
        active: false,
        institution: "RAG and agents",
        subtitle: "Qdrant · Chroma",
        description: "",
      },
    ],
  },
  {
    id: "courses",
    label: "Courses",
    items: [
      {
        period: "Mar 2026",
        duration: "Cert",
        active: true,
        institution: "Intermediate Deep Learning with PyTorch",
        subtitle: "DataCamp",
        description: "",
      },
      {
        period: "Jan 2026",
        duration: "Workshop",
        active: false,
        institution: "AWS Fundamentals Workshop",
        subtitle: "Khwopa College of Engineering",
        description: "",
      },
      {
        period: "Sep 2025",
        duration: "Cert",
        active: false,
        institution: "Intermediate Python",
        subtitle: "DataCamp",
        description: "",
      },
      {
        period: "Jul 2024",
        duration: "Fellowship",
        active: false,
        institution: "Software Fellowship",
        subtitle: "LOCUS, Pulchowk Campus",
        description: "",
      },
    ],
  },
];

export default function Resume() {
  const [activeTab, setActiveTab] = useState("projects");
  const sectionRefs = useRef({});

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]?.target?.id) {
          setActiveTab(visible[0].target.id);
        }
      },
      { rootMargin: "-120px 0px -65% 0px", threshold: 0 },
    );

    SECTIONS.forEach(({ id }) => {
      const el = sectionRefs.current[id];
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  function handleTabClick(id) {
    setActiveTab(id);
    const el = sectionRefs.current[id];
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  return (
    <section className="section rm-page">
      <div className="page-heading rm-heading">
        <h1 className="page-title">Resume</h1>
        <div className="rm-actions">
          <a
            className="button rm-btn"
            href="/resume.pdf"
            download="Saman-Bilas-Pant-Resume.pdf"
          >
            Download PDF
          </a>
        </div>
      </div>

      <p className="body-copy rm-summary">{SUMMARY}</p>

      <div className="rm-tabs-wrap">
        <nav className="rm-tabs" aria-label="Resume sections">
          {SECTIONS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              className={activeTab === tab.id ? "rm-tab is-active" : "rm-tab"}
              onClick={() => handleTabClick(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </nav>
      </div>

      {SECTIONS.map((sec) => (
        <div
          key={sec.id}
          id={sec.id}
          ref={(el) => {
            sectionRefs.current[sec.id] = el;
          }}
          className="rm-anchor"
        >
          <hr className="rm-rule" />
          <section className="rm-section">
            <h2>{sec.label}</h2>
            <div className="rm-timeline">
              {sec.items.map((item) => (
                <article key={item.institution} className="rm-row">
                  <div className="rm-meta">
                    <div
                      className={
                        item.active ? "rm-period is-active" : "rm-period"
                      }
                    >
                      {item.period}
                    </div>
                    <div className="rm-duration">{item.duration}</div>
                  </div>
                  <div className="rm-rail" aria-hidden="true">
                    <span
                      className={item.active ? "rm-dot is-active" : "rm-dot"}
                    />
                  </div>
                  <div className="rm-body">
                    <h3>{item.institution}</h3>
                    <p className="rm-subtitle">{item.subtitle}</p>
                    {item.description && (
                      <p className="rm-desc">{item.description}</p>
                    )}
                    {item.link && (
                      <a href={item.link} target="_blank" rel="noreferrer">
                        View code
                      </a>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </section>
        </div>
      ))}
    </section>
  );
}
