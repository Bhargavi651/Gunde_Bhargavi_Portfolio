import { X, Printer, Mail, Phone, Linkedin, Github } from "lucide-react";
import { portfolioData } from "../types";
import { motion } from "motion/react";

interface ResumeModalProps {
  onClose: () => void;
}

export default function ResumeModal({ onClose }: ResumeModalProps) {
  const { name, roles, summary, contact } = portfolioData.personalInfo;
  const { education, skills, internships, certifications } = portfolioData;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm overflow-y-auto"
      id="resume-modal"
    >
      {/* Container */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="relative w-full max-w-4xl rounded-2xl bg-white dark:bg-gray-900 shadow-2xl overflow-hidden print:p-0 print:shadow-none print:dark:bg-white print:text-black my-8"
      >
        {/* Modal Header Controls (Hidden during print) */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 dark:border-gray-800 print:hidden bg-gray-50 dark:bg-gray-950/40">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-500"></span>
            <h3 className="font-display font-bold text-gray-900 dark:text-white">
              Curriculum Vitae Preview
            </h3>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={handlePrint}
              className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-3.5 py-1.5 text-xs font-semibold text-white shadow-sm hover:bg-blue-500 transition-colors"
              id="print-resume-btn"
            >
              <Printer className="h-3.5 w-3.5" />
              Print / Save PDF
            </button>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-gray-400 hover:text-gray-500 dark:hover:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
              aria-label="Close modal"
              id="close-resume-modal-btn"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Resume Content Body */}
        <div className="p-8 md:p-12 max-h-[80vh] overflow-y-auto print:max-h-none print:overflow-visible text-gray-800 dark:text-gray-200 print:text-black bg-white dark:bg-gray-900 print:bg-white">
          <div className="space-y-8" id="resume-document">
            {/* CV Header */}
            <div className="border-b border-gray-200 pb-6 dark:border-gray-800 print:border-gray-300">
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                <div>
                  <h1 className="font-display text-3xl font-extrabold text-gray-900 dark:text-white print:text-black">
                    {name}
                  </h1>
                  <p className="text-base font-semibold text-blue-600 dark:text-blue-400 print:text-blue-600 mt-1 uppercase tracking-wider">
                    {roles.join(" | ")}
                  </p>
                </div>

                {/* Contact Coordinates */}
                <div className="text-sm space-y-1 text-gray-600 dark:text-gray-400 print:text-gray-700">
                  <div className="flex items-center gap-2">
                    <Mail className="h-4 w-4 text-blue-600 shrink-0" />
                    <span>{contact.email}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Phone className="h-4 w-4 text-purple-600 shrink-0" />
                    <span>{contact.phone}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Linkedin className="h-4 w-4 text-blue-700 shrink-0" />
                    <span>{contact.linkedinUsername}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Github className="h-4 w-4 text-gray-800 shrink-0" />
                    <span>{contact.githubUsername}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Executive Summary */}
            <div className="space-y-2">
              <h2 className="font-display text-sm font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400 print:text-blue-600">
                Professional Summary
              </h2>
              <div className="text-sm leading-relaxed text-gray-700 dark:text-gray-300 print:text-gray-800 space-y-2">
                {summary.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>
            </div>

            {/* Grid for Skills & Education */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pt-2">
              {/* Left Column: Education & Certifications */}
              <div className="md:col-span-7 space-y-6">
                {/* Education */}
                <div className="space-y-4">
                  <h2 className="font-display text-sm font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400 print:text-blue-600 border-b border-gray-100 dark:border-gray-800 print:border-gray-300 pb-1.5">
                    Education
                  </h2>
                  <div className="space-y-4">
                    {education.map((edu) => (
                      <div key={edu.id} className="text-sm">
                        <div className="flex justify-between font-bold text-gray-900 dark:text-white print:text-black">
                          <span>{edu.degree}</span>
                          <span className="font-mono text-xs">{edu.period}</span>
                        </div>
                        <p className="text-blue-600 dark:text-blue-400 print:text-blue-600 text-xs font-semibold">
                          {edu.field}
                        </p>
                        <div className="flex justify-between text-gray-600 dark:text-gray-400 print:text-gray-700 text-xs mt-0.5">
                          <span>{edu.institution}{edu.location ? `, ${edu.location}` : ""}</span>
                          <span className="font-semibold text-gray-800 dark:text-gray-300 print:text-gray-800">{edu.grade}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Certifications */}
                <div className="space-y-4">
                  <h2 className="font-display text-sm font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400 print:text-blue-600 border-b border-gray-100 dark:border-gray-800 print:border-gray-300 pb-1.5">
                    Certifications
                  </h2>
                  <div className="space-y-3">
                    {certifications.map((cert) => (
                      <div key={cert.id} className="text-sm">
                        <div className="flex justify-between font-bold text-gray-900 dark:text-white print:text-black">
                          <span className="leading-tight">{cert.title}</span>
                          <span className="font-mono text-xs shrink-0">{cert.date}</span>
                        </div>
                        <p className="text-gray-600 dark:text-gray-400 print:text-gray-700 text-xs">
                          {cert.issuer}{cert.score ? ` (${cert.score})` : ""}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Column: Skills */}
              <div className="md:col-span-5 space-y-6">
                <div className="space-y-4">
                  <h2 className="font-display text-sm font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400 print:text-blue-600 border-b border-gray-100 dark:border-gray-800 print:border-gray-300 pb-1.5">
                    Technical Skills
                  </h2>
                  <div className="space-y-4">
                    {skills.map((cat) => (
                      <div key={cat.category} className="space-y-1">
                        <span className="text-xs font-bold uppercase tracking-wider text-gray-400 dark:text-gray-500 print:text-gray-500">
                          {cat.category}
                        </span>
                        <div className="flex flex-wrap gap-1.5">
                          {cat.skills.map((skill) => (
                            <span
                              key={skill}
                              className="inline-flex rounded border border-gray-200 dark:border-gray-800 print:border-gray-300 px-2 py-0.5 text-xs font-medium bg-gray-50 dark:bg-gray-950/30 text-gray-700 dark:text-gray-300 print:text-gray-800"
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Experience / Internships */}
            <div className="space-y-4 pt-2">
              <h2 className="font-display text-sm font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400 print:text-blue-600 border-b border-gray-100 dark:border-gray-800 print:border-gray-300 pb-1.5">
                Work Experience
              </h2>
              <div className="space-y-6">
                {internships.map((intern) => (
                  <div key={intern.id} className="text-sm">
                    <div className="flex justify-between font-bold text-gray-900 dark:text-white print:text-black">
                      <span>{intern.role}</span>
                      <span className="font-mono text-xs">{intern.period}</span>
                    </div>
                    <p className="text-blue-600 dark:text-blue-400 print:text-blue-600 text-xs font-semibold">
                      {intern.company}
                    </p>
                    <ul className="list-disc pl-4 space-y-1 text-xs text-gray-700 dark:text-gray-300 print:text-gray-800 mt-2">
                      {intern.responsibilities.map((resp, i) => (
                        <li key={i}>{resp}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
