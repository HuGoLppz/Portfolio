import Icon from "../Common/Icon";
import Reveal from "../Common/Reveal";
import SectionHead from "../Common/SectionHead";
const Skills = ({ content }) => {
  const { skills } = content;

  return (
  <section className="section section--alt" id="skills">
    <div className="wrap">
      <SectionHead
        kicker={skills.kicker}
        title={skills.title}
        lead={skills.lead}
      />

      <Reveal className="legend">
        <span className="legend__item">
          <span className="mark mark--solid" aria-hidden="true" />
          {skills.baseLabel}
        </span>

        <span className="legend__item">
          <span className="mark mark--open" aria-hidden="true" />
          {skills.learningLabel}
        </span>
      </Reveal>

      <Reveal className="skills reveal--group rule-top">
        {skills.groups.map((category, i) => (
          <Reveal
            key={category.group}
            className="skillcard reveal--group stagger rule-bottom"
            delay={i * 90}
          >
            <div className="skillcard__head">
              <span className="skillcard__ico" aria-hidden="true">
                <Icon name={category.icon} size={18} />
              </span>

              <h3>{category.group}</h3>
            </div>

            <ul className="chips">
              {category.items.map((skill, k) => (
                <li
                  className={
                    "chip" +
                    (skill.level === "learning"
                      ? " chip--learning"
                      : "")
                  }
                  key={skill.name}
                  style={{ "--i": k }}
                  aria-label={
                    skill.name +
                    (skill.level === "learning"
                      ? skills.learningAriaSuffix
                      : skills.baseAriaSuffix)
                  }
                  title={
                    skill.level === "learning"
                      ? skills.learningLabel
                      : skills.baseLabel
                  }
                >
                  <span
                    className={
                      "mark " +
                      (skill.level === "learning"
                        ? "mark--open"
                        : "mark--solid")
                    }
                    aria-hidden="true"
                  />

                  {skill.name}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </Reveal>
    </div>
  </section>
  );
};

export default Skills;
