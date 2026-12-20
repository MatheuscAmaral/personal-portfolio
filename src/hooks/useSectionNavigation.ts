import { useContext } from "react";
import { SectionNavigationContext } from "../contexts/SectionNavigationContext";

const useSectionNavigation = () => useContext(SectionNavigationContext);

export default useSectionNavigation;
