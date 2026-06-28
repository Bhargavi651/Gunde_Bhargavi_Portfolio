import { motion } from "motion/react";
import { GraduationCap, Calendar, MapPin, Award } from "lucide-react";
import { portfolioData } from "../types";

export default function Education() {
  const { education } = portfolioData;

  return (
    <section id="education" className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8">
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
            <GraduationCap className="h-3.5 w-3.5" />
            <span>Learning Path</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mt-3 font-display text-3xl font-extrabold tracking-tight text-gray-900 dark:text-white sm:text-4xl"
          >
            Education
          </motion.h2>
          <div className="mt-2 mx-auto h-1 w-12 rounded bg-blue-600"></div>
        </div>

        {/* Cards Layout */}
        <div className="mt-12 space-y-6">
          {education.map((edu, idx) => (
            <motion.div
              key={edu.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              whileHover={{ y: -4 }}
              className="relative overflow-hidden rounded-2xl bg-white p-6 sm:p-8 border border-gray-100 dark:bg-[#111827]/40 dark:border-gray-800/40 shadow-sm hover:shadow-lg dark:hover:shadow-blue-950/10 transition-all duration-300 group"
            >
              {/* Left Accent Bar */}
              <div className="absolute top-0 left-0 h-full w-1.5 bg-gradient-to-b from-blue-600 to-purple-600"></div>

              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 pl-2">
                <div className="space-y-2">
                  <span className="inline-flex items-center gap-1 rounded-md px-2.5 py-0.5 text-xs font-medium bg-blue-50 text-blue-700 dark:bg-blue-950/40 dark:text-blue-300">
                    {edu.degree}
                  </span>
                  <h3 className="font-display text-xl font-bold text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                    {edu.field}
                  </h3>
                  <p className="text-base font-semibold text-gray-700 dark:text-gray-300">
                    {edu.institution}
                  </p>
                </div>

                <div className="flex flex-col sm:items-end gap-1.5 text-sm text-gray-500 dark:text-gray-400 sm:text-right">
                  <div className="flex items-center gap-1.5 sm:justify-end">
                    <Calendar className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                    <span>{edu.period}</span>
                  </div>
                  {edu.location && (
                    <div className="flex items-center gap-1.5 sm:justify-end">
                      <MapPin className="h-4 w-4 text-purple-600 dark:text-purple-400" />
                      <span>{edu.location}</span>
                    </div>
                  )}
                  <div className="flex items-center gap-1.5 sm:justify-end mt-2">
                    <Award className="h-4 w-4 text-amber-500" />
                    <span className="font-mono font-bold text-gray-900 dark:text-white px-2 py-0.5 rounded-md bg-amber-50 dark:bg-amber-950/20 border border-amber-200/30">
                      {edu.grade}
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
