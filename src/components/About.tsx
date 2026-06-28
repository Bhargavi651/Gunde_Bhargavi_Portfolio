import { motion } from "motion/react";
import { User, Sparkles, BookOpen } from "lucide-react";
import { portfolioData } from "../types";

export default function About() {
  const { about } = portfolioData.personalInfo;

  return (
    <section id="about" className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-gray-50/50 dark:bg-[#111827]/10 transition-colors duration-300">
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
            <User className="h-3.5 w-3.5" />
            <span>Profile</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mt-3 font-display text-3xl font-extrabold tracking-tight text-gray-900 dark:text-white sm:text-4xl"
          >
            About Me
          </motion.h2>
          <div className="mt-2 mx-auto h-1 w-12 rounded bg-blue-600"></div>
        </div>

        {/* Content */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-12 gap-8 items-stretch">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="md:col-span-8 flex flex-col justify-center space-y-6"
          >
            {about.map((para, idx) => (
              <p
                key={idx}
                className="text-lg leading-relaxed text-gray-600 dark:text-gray-300"
              >
                {para}
              </p>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="md:col-span-4 flex flex-col justify-between gap-4"
          >
            {/* Elegant Callout Card 1 */}
            <div className="flex-1 p-5 rounded-2xl bg-white dark:bg-[#111827]/40 border border-gray-100 dark:border-gray-800/40 shadow-sm flex items-start gap-4 hover:shadow-md transition-shadow">
              <div className="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 text-blue-600 dark:text-blue-400">
                <Sparkles className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-white">Honours AI/ML</h3>
                <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                  Specialized Computer Science & Engineering degree
                </p>
              </div>
            </div>

            {/* Elegant Callout Card 2 */}
            <div className="flex-1 p-5 rounded-2xl bg-white dark:bg-[#111827]/40 border border-gray-100 dark:border-gray-800/40 shadow-sm flex items-start gap-4 hover:shadow-md transition-shadow">
              <div className="p-3 rounded-xl bg-purple-50 dark:bg-purple-950/30 text-purple-600 dark:text-purple-400">
                <BookOpen className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-white">Core Focus</h3>
                <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                  Data analysis, Business Intelligence & Machine learning
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
