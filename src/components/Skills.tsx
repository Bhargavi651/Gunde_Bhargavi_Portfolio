import { motion } from "motion/react";
import { Code, BarChart3, Database, Cpu, Users, Layers } from "lucide-react";
import { portfolioData } from "../types";

export default function Skills() {
  const { skills } = portfolioData;

  // Map category to icon
  const getIcon = (category: string) => {
    switch (category) {
      case "Programming & Querying":
        return <Code className="h-5 w-5" />;
      case "Data Analysis & BI Tools":
        return <BarChart3 className="h-5 w-5" />;
      case "Libraries & Concepts":
        return <Layers className="h-5 w-5" />;
      case "Machine Learning":
        return <Cpu className="h-5 w-5" />;
      case "Soft Skills":
        return <Users className="h-5 w-5" />;
      default:
        return <Database className="h-5 w-5" />;
    }
  };

  // Accent colors for different categories to establish rhythm
  const getColors = (category: string) => {
    switch (category) {
      case "Programming & Querying":
        return {
          bg: "bg-blue-50 dark:bg-blue-950/20",
          text: "text-blue-600 dark:text-blue-400",
          border: "border-blue-100 dark:border-blue-900/30",
          pillBg: "bg-blue-100/60 dark:bg-blue-900/40 hover:bg-blue-100 dark:hover:bg-blue-900/60"
        };
      case "Data Analysis & BI Tools":
        return {
          bg: "bg-purple-50 dark:bg-purple-950/20",
          text: "text-purple-600 dark:text-purple-400",
          border: "border-purple-100 dark:border-purple-900/30",
          pillBg: "bg-purple-100/60 dark:bg-purple-900/40 hover:bg-purple-100 dark:hover:bg-purple-900/60"
        };
      case "Libraries & Concepts":
        return {
          bg: "bg-emerald-50 dark:bg-emerald-950/20",
          text: "text-emerald-600 dark:text-emerald-400",
          border: "border-emerald-100 dark:border-emerald-900/30",
          pillBg: "bg-emerald-100/60 dark:bg-emerald-900/40 hover:bg-emerald-100 dark:hover:bg-emerald-900/60"
        };
      case "Machine Learning":
        return {
          bg: "bg-amber-50 dark:bg-amber-950/20",
          text: "text-amber-600 dark:text-amber-400",
          border: "border-amber-100 dark:border-amber-900/30",
          pillBg: "bg-amber-100/60 dark:bg-amber-950/40 hover:bg-amber-100 dark:hover:bg-amber-950/60"
        };
      default:
        return {
          bg: "bg-indigo-50 dark:bg-indigo-950/20",
          text: "text-indigo-600 dark:text-indigo-400",
          border: "border-indigo-100 dark:border-indigo-900/30",
          pillBg: "bg-indigo-100/60 dark:bg-indigo-900/40 hover:bg-indigo-100 dark:hover:bg-indigo-900/60"
        };
    }
  };

  return (
    <section id="skills" className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-gray-50/50 dark:bg-[#111827]/10 transition-colors duration-300">
      <div className="mx-auto max-w-5xl">
        {/* Section Heading */}
        <div className="text-center">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wider bg-blue-50 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400 border border-blue-100 dark:border-blue-900/30"
          >
            <Code className="h-3.5 w-3.5" />
            <span>Abilities</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mt-3 font-display text-3xl font-extrabold tracking-tight text-gray-900 dark:text-white sm:text-4xl"
          >
            Technical Skills
          </motion.h2>
          <div className="mt-2 mx-auto h-1 w-12 rounded bg-blue-600"></div>
        </div>

        {/* Bento/Grid Layout */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.map((cat, idx) => {
            const colors = getColors(cat.category);
            return (
              <motion.div
                key={cat.category}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className={`rounded-2xl border ${colors.border} bg-white dark:bg-[#111827]/40 p-6 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col`}
              >
                {/* Category Header */}
                <div className="flex items-center gap-3 mb-5 pb-3 border-b border-gray-100 dark:border-gray-800/40">
                  <div className={`p-2 rounded-xl ${colors.bg} ${colors.text}`}>
                    {getIcon(cat.category)}
                  </div>
                  <h3 className="font-display font-bold text-gray-900 dark:text-white">
                    {cat.category}
                  </h3>
                </div>

                {/* Skills List */}
                <div className="flex flex-wrap gap-2.5 mt-auto">
                  {cat.skills.map((skill) => (
                    <span
                      key={skill}
                      className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors cursor-default ${colors.pillBg} text-gray-700 dark:text-gray-300`}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
