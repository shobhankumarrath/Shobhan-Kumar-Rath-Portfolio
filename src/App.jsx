import Navbar from "./components/Navbar";
import BrandingBar from "./components/BrandingBar";
import AboutMe from "./components/AboutMe";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import ContactMe from "./components/ContactMe";
import RecruiterChatWidget from "./components/RecruiterChatWidget";
import Experience from "./components/Experience";

function App() {
  return (
    <div className="relative min-h-screen bg-[#070b18] text-slate-50">
      <Navbar />

      <main>
        <BrandingBar />
        <AboutMe />
        <Skills />
        <Experience />
        <Projects />
        <ContactMe />

        <RecruiterChatWidget />
      </main>
    </div>
  );
}

export default App;