import { Navbar } from "@/layout/Navbar";
import { About } from "@/sections/About";
import { Hero } from "@/sections/Hero";
import { Projects, ProjectsPage } from "@/sections/Projects";
import { Experience } from "@/sections/Experience";
import { CertificatesPage } from "@/sections/Certificates";
import { Contact } from "@/sections/Contact";
import { HelpForCoderPage } from "@/sections/HelpForCoder";
import { Footer } from "@/layout/Footer";

function App() {
  const currentPath = window.location.pathname;

  if (currentPath === "/certificates") {
    return <CertificatesPage />;
  }

  if (currentPath === "/help") {
    return <HelpForCoderPage />;
  }

  if (currentPath === "/projects") {
    return <ProjectsPage />;
  }

  return (
    <div className="min-h-screen overflow-x-hidden">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Projects />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
