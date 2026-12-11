import Reveal from "./Reveal";
import SplitWords from "./SplitWords";

const SectionHead = ({ title, lead }) => {
  return (
    <Reveal className="section__head reveal--group reveal--split">
      <h2>
        <SplitWords text={title} />
      </h2>
      {lead && <p className="section__lead">{lead}</p>}
    </Reveal>
  );
};

export default SectionHead;
