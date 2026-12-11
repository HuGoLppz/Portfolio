import { Fragment } from "react";

const SplitWords = ({ text, start = 0 }) => (
  <>
    <span className="sr-only">{text}</span>
    <span className="split" aria-hidden="true">
      {String(text)
        .split(" ")
        .map((word, i, words) => (
          <Fragment key={i}>
            <span className="split__mask">
              <span className="split__word" style={{ "--w": start + i }}>
                {word}
              </span>
            </span>
            {i < words.length - 1 && " "}
          </Fragment>
        ))}
    </span>
  </>
);

export default SplitWords;
