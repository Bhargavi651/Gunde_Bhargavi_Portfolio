import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Education from "./components/Education";
import Skills from "./components/Skills";
import Internships from "./components/Internships";
import Projects from "./components/Projects";
import Certifications from "./components/Certifications";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import BackToTop from "./components/BackToTop";
import ResumeModal from "./components/ResumeModal";
import { AnimatePresence } from "motion/react";

export default function App() {
  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
    // Check local storage or default to dark (since user requested a premium dark theme by default)
    const stored = localStorage.getItem("theme");
    if (stored) {
      return stored === "dark";
    }
    return true; // default to dark theme
  });

  const [isResumeOpen, setIsResumeOpen] = useState(false);

  useEffect(() => {
    // Apply class to document root for tailwind compatibility
    if (isDarkMode) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [isDarkMode]);

  const toggleTheme = () => {
    setIsDarkMode((prev) => !prev);
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-gray-900 dark:bg-[#0B0B0F] dark:text-gray-100 transition-colors duration-300 selection:bg-blue-600 selection:text-white">
      {/* Navigation */}
      <Navbar
        isDarkMode={isDarkMode}
        toggleTheme={toggleTheme}
        onDownloadResume={() => setIsResumeOpen(true)}
      />

      {/* Main Sections with smooth staggered layouts */}
      <main className="relative mx-auto max-w-7xl">
        {/* Hero */}
        <Hero onDownloadResume={() => setIsResumeOpen(true)} />

        {/* About */}
        <About />

        {/* Education */}
        <Education />

        {/* Skills */}
        <Skills />

        {/* Internship Experience */}
        <Internships />

        {/* Projects */}
        <Projects />

        {/* Certifications */}
        <Certifications />

        {/* Contact */}
        <Contact />
      </main>

      {/* Footer */}
      <Footer />

      {/* Back to Top Trigger */}
      <BackToTop />

      {/* Curriculum Vitae Modal */}
      <AnimatePresence>
        {isResumeOpen && (
          <ResumeModal onClose={() => setIsResumeOpen(false)} />
        )}
      </AnimatePresence>
    </div>
  );
}
