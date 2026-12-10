import Reveal from "../Common/Reveal";
import SectionHead from "../Common/SectionHead";
import Timeline from "../Common/Timeline";

// Misma línea de tiempo que Formación (clases tl__*), con la lista de tareas.
const Experience = ({ content }) => {
  const { experience } = content;

  return (
    <section className="section section--alt" id="experiencia">
      <div className="wrap">
        <SectionHead
          kicker={experience.kicker}
          title={experience.title}
          lead={experience.lead}
        />

        <Timeline>
          {experience.items.map((item, i) => (
            <Reveal
              key={item.role + item.company}
              className="tl"
              delay={i * 100}
            >
              <span className="tl__node" aria-hidden="true" />

              <article className="tl__card">
                <div className="tl__top">
                  <h3>{item.role}</h3>

                  <span className="badge badge--done">
                    <span className="badge__dot" aria-hidden="true" />
                    {item.type}
                  </span>
                </div>

                <p className="tl__meta">
                  {item.company} · {item.location} · {item.period}
                </p>

                <ul className="tl__list">
                  {item.tasks.map((task) => (
                    <li key={task}>{task}</li>
                  ))}
                </ul>

                <ul className="taglist">
                  {item.tags.map((tag) => (
                    <li className="tag" key={tag}>
                      {tag}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </Timeline>
      </div>
    </section>
  );
};

export default Experience;
