import { useEffect, useRef } from "react";

import Icon from "../Common/Icon";
import { lockScroll } from "../../smoothScroll.js";
import fintrack from "../../assets/projects/fintrack.webp";
import gestorHorarios from "../../assets/projects/gestor-horarios.webp";
import insightflow from "../../assets/projects/insightflow.webp";

const SHOTS = { insightflow, fintrack, "gestor-horarios": gestorHorarios };

// Called before the window can open, so the screenshot unfolds with the rest
// instead of popping in when it finishes loading.
export const preloadShots = () => {
  for (const src of Object.values(SHOTS)) new Image().src = src;
};

/* A native modal dialog: the browser traps the focus, handles Escape and
   gives the focus back to the button that opened it. */
const ProjectDialog = ({ project, labels, onClose }) => {
  const ref = useRef(null);
  const pressedOutside = useRef(false);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog.open) dialog.showModal();
    lockScroll(true);
    return () => lockScroll(false);
  }, []);

  // Folds back up before closing. Without motion there is nothing to wait for.
  const close = async () => {
    const dialog = ref.current;
    dialog.classList.add("is-closing");
    await Promise.allSettled(dialog.getAnimations().map((a) => a.finished));
    dialog.close();
  };

  return (
    <dialog
      ref={ref}
      className="pwin"
      aria-labelledby="pwin-title"
      onCancel={(event) => {
        event.preventDefault();
        close();
      }}
      onClose={onClose}
      onPointerDown={(event) => {
        pressedOutside.current = isOutside(event);
      }}
      onClick={(event) => {
        if (pressedOutside.current && isOutside(event)) close();
      }}
    >
      <header className="pwin__head">
        <div>
          <p className="pwin__focus">{project.focus}</p>
          <h2 id="pwin-title">{project.title}</h2>
        </div>
        <button
          type="button"
          className="iconbtn pwin__close"
          onClick={close}
          aria-label={labels.close}
        >
          <Icon name="close" size={22} />
        </button>
      </header>

      <div className="pwin__body" data-lenis-prevent>
        <img
          className="pwin__shot"
          src={SHOTS[project.id]}
          alt={project.shotAlt}
          width="1200"
          height="750"
        />

        <div className="pwin__intro">
          <p>{project.description}</p>
          <p>{project.detail}</p>
        </div>

        <div>
          <h3>{labels.features}</h3>
          <ul className="pwin__features">
            {project.features.map((feature) => (
              <li key={feature}>{feature}</li>
            ))}
          </ul>
        </div>

        <div className="pwin__specs">
          <div>
            <h3>{labels.platforms}</h3>
            <p>{project.platforms}</p>
          </div>
          <div>
            <h3>{labels.stack}</h3>
            <ul className="taglist">
              {project.stack.map((technology) => (
                <li className="tag" key={technology}>
                  {technology}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <footer className="pwin__foot">
        {project.url && (
          <a
            className="btn btn--primary btn--sm"
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
          >
            {labels.visit}
          </a>
        )}
        {project.repo ? (
          <a
            className="btn btn--ghost btn--sm"
            href={project.repo}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Icon name="github" size={16} />
            {labels.repository}
          </a>
        ) : (
          <p className="pwin__private">
            <Icon name="github" size={16} />
            {labels.privateRepository}
          </p>
        )}
      </footer>
    </dialog>
  );
};

// Clicks on the backdrop reach the dialog itself, outside its box.
const isOutside = ({ target, currentTarget, clientX, clientY }) => {
  if (target !== currentTarget) return false;
  const box = currentTarget.getBoundingClientRect();
  return (
    clientX < box.left || clientX > box.right || clientY < box.top || clientY > box.bottom
  );
};

export default ProjectDialog;
