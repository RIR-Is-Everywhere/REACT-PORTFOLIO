import { Navbar } from "@/layout/Navbar";
import { About } from "@/sections/About";
import { Hero } from "@/sections/Hero";
import { Projects, ProjectsPage } from "@/sections/Projects";
import { Experience } from "@/sections/Experience";
import { CertificatesPage } from "@/sections/Certificates";
import { Contact } from "@/sections/Contact";
import { HelpForCoderPage } from "@/sections/HelpForCoder";
import { Footer } from "@/layout/Footer";
import { FloatingUI } from "@/components/FloatingUI";

function App() {
  const currentPath = window.location.pathname;

  if (currentPath === "/certificates") {
    return (
      <>
        <FloatingUI />
        <CertificatesPage />
      </>
    );
  }

  if (currentPath === "/help") {
    return (
      <>
        <FloatingUI />
        <HelpForCoderPage />
      </>
    );
  }

  if (currentPath === "/projects") {
    return (
      <>
        <FloatingUI />
        <ProjectsPage />
      </>
    );
  }

  return (
    <div className="min-h-screen overflow-x-hidden">
      <Navbar />
      <FloatingUI />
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
