import { useTheme } from "./hooks";
import { useEffect, useState } from "react";
import { Container, Footer, Header, Scroll, Sidebar } from "./components";
import { handleScroll } from "./utils/functions";
import Home from "./pages/Home";
import Projects from "./pages/Projects";
import Skills from "./pages/Skills";
import Journey from "./pages/Journey";
import Contact from "./pages/Contact";
import SectionNavigationProvider from "./contexts/SectionNavigationContext";

const App = () => {
  const { theme } = useTheme();
  const [activeSection, setActiveSection] = useState<string>("home");
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    document.body.classList.remove("dark", "light");
    document.body.classList.add(theme === "dark" ? "dark" : "light");

    const onScroll = () => handleScroll(setActiveSection);
    window.addEventListener("scroll", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
    };
  }, [theme]);

  return (
    <SectionNavigationProvider onNavigate={setActiveSection}>
      <Header
        isOpen={isOpen}
        setIsOpen={setIsOpen}
        section={activeSection}
        setSection={setActiveSection}
      />
      <Container>
        <Sidebar section={activeSection} setSection={setActiveSection} />
        <Home />
        <Projects />
        <Skills />
        <Journey />
        <Contact />
        <Scroll section={activeSection} />
        <Footer />
      </Container>
    </SectionNavigationProvider>
  );
};

export default App;
