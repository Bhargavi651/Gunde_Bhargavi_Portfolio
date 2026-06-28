import { motion } from "motion/react";
import { Briefcase, Calendar, CheckCircle2 } from "lucide-react";
import { portfolioData } from "../types";

export default function Internships() {
  const { internships } = portfolioData;

  return (
    <section id="internship" className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8">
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
            <Briefcase className="h-3.5 w-3.5" />
            <span>Journey</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mt-3 font-display text-3xl font-extrabold tracking-tight text-gray-900 dark:text-white sm:text-4xl"
          >
            Internship Experience
          </motion.h2>
          <div className="mt-2 mx-auto h-1 w-12 rounded bg-blue-600"></div>
        </div>

        {/* Timeline Layout */}
        <div className="relative mt-16 pl-6 sm:pl-8 border-l-2 border-gray-100 dark:border-gray-800/80 space-y-12 max-w-3xl mx-auto">
          {internships.map((intern, idx) => (
            <motion.div
              key={intern.id}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              className="relative"
            >
              {/* Timeline Marker Bullet */}
              <div className="absolute -left-[35px] sm:-left-[41px] top-1.5 flex h-7 w-7 items-center justify-center rounded-full bg-blue-600 text-white shadow-md border-4 border-white dark:border-[#0B0B0F]">
                <Briefcase className="h-3.5 w-3.5" />
              </div>

              {/* Card Container */}
              <div className="rounded-2xl bg-white p-6 sm:p-8 border border-gray-100 dark:bg-[#111827]/40 dark:border-gray-800/40 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-4">
                  <div>
                    <h3 className="font-display text-xl font-bold text-gray-900 dark:text-white">
                      {intern.role}
                    </h3>
                    <p className="text-base font-semibold text-blue-600 dark:text-blue-400">
                      {intern.company}
                    </p>
                  </div>

                  <div className="inline-flex items-center gap-1.5 text-sm text-gray-500 dark:text-gray-400">
                    <Calendar className="h-4 w-4" />
                    <span>{intern.period}</span>
                  </div>
                </div>

                {/* Bullet Points */}
                <ul className="space-y-3">
                  {intern.responsibilities.map((resp, bIdx) => (
                    <li key={bIdx} className="flex items-start gap-3 text-gray-600 dark:text-gray-300 text-base">
                      <CheckCircle2 className="h-5 w-5 text-blue-500/80 mt-0.5 shrink-0" />
                      <span>{resp}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
