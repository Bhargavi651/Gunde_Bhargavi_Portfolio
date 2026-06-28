import { motion } from "motion/react";
import { Award, ShieldCheck, Milestone, ExternalLink } from "lucide-react";
import { portfolioData } from "../types";

export default function Certifications() {
  const { certifications } = portfolioData;

  // Render proper icon based on certificate
  const getIcon = (title: string) => {
    if (title.includes("Model United Nations")) {
      return <Milestone className="h-5 w-5" />;
    }
    return <ShieldCheck className="h-5 w-5" />;
  };

  return (
    <section id="certifications" className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl">
        {/* Section Heading */}
        <div className="text-center">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wider bg-blue-50 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400 border border-blue-100 dark:border-blue-900/30"
          >
            <Award className="h-3.5 w-3.5" />
            <span>Achievements</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mt-3 font-display text-3xl font-extrabold tracking-tight text-gray-900 dark:text-white sm:text-4xl"
          >
            Certifications & Accomplishments
          </motion.h2>
          <div className="mt-2 mx-auto h-1 w-12 rounded bg-blue-600"></div>
        </div>

        {/* Elegant Cards List */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 gap-6">
          {certifications.map((cert, idx) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              whileHover={{ y: -4 }}
              className="relative p-6 rounded-2xl bg-white border border-gray-100 dark:bg-[#111827]/40 dark:border-gray-800/40 shadow-sm hover:shadow-md transition-all duration-300 flex items-start gap-4"
            >
              <div className="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400 shrink-0">
                {getIcon(cert.title)}
              </div>

              <div className="space-y-1 flex-1">
                <span className="text-xs font-mono text-gray-400 dark:text-gray-500 block">
                  {cert.date}
                </span>
                <h3 className="font-display font-bold text-gray-900 dark:text-white text-base leading-tight">
                  {cert.title}
                </h3>
                <p className="text-sm font-semibold text-gray-600 dark:text-gray-300">
                  {cert.issuer}
                </p>
                {cert.score && (
                  <span className="inline-flex items-center rounded-md bg-amber-50 px-2 py-0.5 text-xs font-medium text-amber-800 dark:bg-amber-950/20 dark:text-amber-300 border border-amber-200/20 mt-2">
                    {cert.score}
                  </span>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
