import { useAppSelector, useAppDispatch } from "./store/hooks";
import { toggleTheme } from "./store/themeSlice";
import { SunIcon, MoonIcon } from "@heroicons/react/24/solid";
import IntroSection from "./components/sections/IntroSection";
import SkillsSection from "./components/sections/SkillsSection";
import ProjectsSection from "./components/sections/ProjectsSection";
import ContactSection from "./components/sections/ContactSection";
import { InfoProvider } from "./context/InfoContext";
import Terminal from "./components/Terminal";
import { LoadingProvider } from "./context/LoadingContext";

function App() {
  const darkMode = useAppSelector((state) => state.theme.darkMode);

  const themeClasses = darkMode
    ? "bg-cyber-dark-bg text-gray-100"
    : "bg-cyber-light-bg text-gray-900";

  return (
    <LoadingProvider>
      <InfoProvider>
        <div className={`min-h-screen ${themeClasses}`}>
          <main className="container pr-[32rem]">
            <IntroSection />
            <SkillsSection />
            <ProjectsSection />
            <ContactSection />
          </main>

          <Terminal />
        </div>
      </InfoProvider>
    </LoadingProvider>
  );
}

export default App;
