import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { ArrowRight, Download, Mail } from "lucide-react";
import { portfolioData } from "../types";

interface HeroProps {
  onDownloadResume: () => void;
}

export default function Hero({ onDownloadResume }: HeroProps) {
  const { name, roles, summary } = portfolioData.personalInfo;
  const [currentRoleIdx, setCurrentRoleIdx] = useState(0);
  const [currentText, setCurrentText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    const activeRole = roles[currentRoleIdx];
    const typingSpeed = isDeleting ? 40 : 100;

    if (!isDeleting && currentText === activeRole) {
      // Pause at full text
      timer = setTimeout(() => setIsDeleting(true), 2000);
    } else if (isDeleting && currentText === "") {
      setIsDeleting(false);
      setCurrentRoleIdx((prev) => (prev + 1) % roles.length);
    } else {
      timer = setTimeout(() => {
        const nextText = isDeleting
          ? activeRole.substring(0, currentText.length - 1)
          : activeRole.substring(0, currentText.length + 1);
        setCurrentText(nextText);
      }, typingSpeed);
    }

    return () => clearTimeout(timer);
  }, [currentText, isDeleting, currentRoleIdx, roles]);

  return (
    <section
      id="home"
      className="relative flex min-h-[90vh] items-center justify-center px-4 py-20 sm:px-6 lg:px-8"
    >
      {/* Soft background ambient glows - subtle & elegant, keeping within dark guidelines */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 h-72 w-72 rounded-full bg-blue-500/10 blur-3xl dark:bg-blue-600/5"></div>
        <div className="absolute bottom-1/4 right-1/4 h-72 w-72 rounded-full bg-purple-500/10 blur-3xl dark:bg-purple-600/5"></div>
      </div>

      <div className="relative z-10 mx-auto max-w-4xl text-center">
        {/* Subtle Greeting Badge */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-sm font-medium bg-blue-50 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400 border border-blue-100 dark:border-blue-900/40 mb-6"
        >
          <span>Hi, I'm</span>
        </motion.div>

        {/* Name */}
        <motion.h1
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="font-display text-4xl font-extrabold tracking-tight text-gray-900 dark:text-white sm:text-6xl md:text-7xl"
          id="hero-name"
        >
          {name}
        </motion.h1>

        {/* Typing Roles Container */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-6 flex justify-center items-center h-12"
        >
          <span className="font-display text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-400 sm:text-3xl md:text-4xl">
            {currentText}
          </span>
          <span className="ml-1 inline-block w-1 h-8 bg-blue-600 dark:bg-blue-400 animate-pulse"></span>
        </motion.div>

        {/* Detailed Professional Summary */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.45 }}
          className="mt-8 space-y-4 text-left max-w-3xl mx-auto rounded-2xl bg-white/50 p-6 sm:p-8 backdrop-blur-md border border-gray-100 dark:bg-[#111827]/40 dark:border-gray-800/40 shadow-xl"
        >
          {summary.map((para, idx) => (
            <p key={idx} className="text-base sm:text-lg leading-relaxed text-gray-600 dark:text-gray-300">
              {para}
            </p>
          ))}
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          {/* View Projects */}
          <a
            href="#projects"
            className="group inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-base font-semibold text-white shadow-lg shadow-blue-500/20 hover:bg-blue-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 transition-all duration-200 transform hover:-translate-y-0.5"
            id="view-projects-btn"
          >
            View Projects
            <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
          </a>

          {/* Download Resume */}
          <button
            onClick={onDownloadResume}
            className="inline-flex items-center gap-2 rounded-xl border border-gray-300 bg-white/80 px-6 py-3 text-base font-semibold text-gray-700 shadow-sm hover:bg-gray-50 dark:border-gray-700 dark:bg-[#111827]/80 dark:text-gray-200 dark:hover:bg-gray-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gray-600 transition-all duration-200 transform hover:-translate-y-0.5"
            id="hero-download-resume"
          >
            <Download className="h-5 w-5" />
            Download Resume
          </button>

          {/* Contact Me */}
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-xl border border-transparent px-6 py-3 text-base font-semibold text-blue-600 hover:bg-blue-50 dark:text-blue-400 dark:hover:bg-blue-950/20 transition-all duration-200"
            id="hero-contact-me"
          >
            <Mail className="h-5 w-5" />
            Contact Me
          </a>
        </motion.div>
      </div>
    </section>
  );
}
