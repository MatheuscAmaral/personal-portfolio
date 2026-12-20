import { FaArrowDown, FaArrowUp } from "react-icons/fa";
import { useSectionNavigation } from "../hooks";

const Scroll = ({ section }: { section: string }) => {
  const navigate = useSectionNavigation();
  const target = section == "home" ? "projects" : "home";

  return (
    <a href={`#${target}`} onClick={(event) => navigate(target, event)}>
      <button className="scroll-button">
        {section == "home" ? (
          <FaArrowDown className="scroll-item" />
        ) : (
          <FaArrowUp className="scroll-item" />
        )}
      </button>
    </a>
  );
};

export default Scroll;
