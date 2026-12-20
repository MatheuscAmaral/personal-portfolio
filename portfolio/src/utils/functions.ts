let scrollSpyLocked = false;
let unlockTimeout: ReturnType<typeof setTimeout> | undefined;

const unlockScrollSpy = () => {
  scrollSpyLocked = false;
  clearTimeout(unlockTimeout);
  window.removeEventListener("scrollend", unlockScrollSpy);
};

export const lockScrollSpy = () => {
  scrollSpyLocked = true;
  clearTimeout(unlockTimeout);
  window.addEventListener("scrollend", unlockScrollSpy, { once: true });
  unlockTimeout = setTimeout(unlockScrollSpy, 1500);
};

export const handleScroll = (setActiveSection: (section: string) => void) => {
  if (scrollSpyLocked) return;

  const sections = document.querySelectorAll("section");
  let currentSection = "home";

  sections.forEach((section) => {
    const rect = section.getBoundingClientRect();
    if (rect.top <= window.innerHeight / 2 && rect.bottom >= window.innerHeight / 2) {
      currentSection = section.id;
    }
  });

  setActiveSection(currentSection);
};
