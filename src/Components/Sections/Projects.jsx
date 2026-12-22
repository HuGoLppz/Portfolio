import { useEffect, useRef, useState } from "react";

import Reveal from "../Common/Reveal";
import SectionHead from "../Common/SectionHead";
import ProjectDialog, { preloadShots } from "./ProjectDialog";

const isPlaceholder = (value) =>
  !value || value.trim().startsWith("[");

const Projects = ({ content }) => {
  const { projects } = content;
  const [openId, setOpenId] = useState(null);
  const openProject = projects.items.find(({ id }) => id === openId);
  const section = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        preloadShots();
        observer.disconnect();
      },
      { rootMargin: "100% 0px" },
    );
    observer.observe(section.current);
    return () => observer.disconnect();
  }, []);

  return (
  <section className="section" id="proyectos" ref={section}>
    <div className="wrap">
      <SectionHead
        kicker={projects.kicker}
        title={projects.title}
        lead={projects.lead}
      />

      <Reveal className="projects reveal--group rule-top">
        {projects.items.map((project, i) => (
          <Reveal
            key={i}
            className="project reveal--group stagger rule-bottom"
            as="article"
            delay={(i % 2) * 90}
          >
            <div className="project__top">
              <span className="project__focus">
                {project.focus}
              </span>
            </div>

            <h3
              className={
                isPlaceholder(project.title)
                  ? "is-empty"
                  : ""
              }
            >
              {project.title}
            </h3>

            <p className="project__desc">
              {project.description}
            </p>

            <ul className="taglist">
              {project.tech.map((technology, k) => (
                <li className="tag" key={k}>
                  {technology}
                </li>
              ))}
            </ul>

            <div className="project__foot">
              <button
                type="button"
                className="btn btn--primary btn--sm"
                aria-haspopup="dialog"
                onClick={() => setOpenId(project.id)}
              >
                {projects.viewProject}
                <span className="sr-only">: {project.title}</span>
              </button>
            </div>
          </Reveal>
        ))}
      </Reveal>
    </div>

    {openProject && (
      <ProjectDialog
        project={openProject}
        labels={projects.dialog}
        onClose={() => setOpenId(null)}
      />
    )}
  </section>
  );
};

export default Projects;
