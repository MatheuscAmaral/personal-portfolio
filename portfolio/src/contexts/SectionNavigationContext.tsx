import { createContext, type MouseEvent, type ReactNode } from "react";
import { lockScrollSpy } from "../utils/functions";

type Navigate = (id: string, event?: MouseEvent<HTMLElement>) => void;

export const SectionNavigationContext = createContext<Navigate>(() => {});

const SectionNavigationProvider = ({
  children,
  onNavigate,
}: {
  children: ReactNode;
  onNavigate: (id: string) => void;
}) => {
  const navigate: Navigate = (id, event) => {
    const element = document.getElementById(id);
    if (!element) return;
    event?.preventDefault();

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const top = element.getBoundingClientRect().top + window.scrollY;

    lockScrollSpy();
    onNavigate(id);
    history.replaceState(null, "", `#${id}`);
    window.scrollTo({ top, behavior: reduceMotion ? "instant" : "smooth" });
  };

  return (
    <SectionNavigationContext.Provider value={navigate}>
      {children}
    </SectionNavigationContext.Provider>
  );
};

export default SectionNavigationProvider;
