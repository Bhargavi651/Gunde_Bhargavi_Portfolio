import { useState, FormEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Phone, Mail, Linkedin, Github, Send, CheckCircle2, AlertCircle } from "lucide-react";
import { portfolioData } from "../types";

export default function Contact() {
  const { contact } = portfolioData.personalInfo;
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setStatus("error");
      setTimeout(() => setStatus("idle"), 3000);
      return;
    }

    setStatus("sending");
    // Simulate real network request nicely
    setTimeout(() => {
      setStatus("success");
      setFormData({ name: "", email: "", message: "" });
      setTimeout(() => setStatus("idle"), 4000);
    }, 1500);
  };

  return (
    <section id="contact" className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-gray-50/50 dark:bg-[#111827]/10 transition-colors duration-300">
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
            <Mail className="h-3.5 w-3.5" />
            <span>Get In Touch</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mt-3 font-display text-3xl font-extrabold tracking-tight text-gray-900 dark:text-white sm:text-4xl"
          >
            Contact Me
          </motion.h2>
          <div className="mt-2 mx-auto h-1 w-12 rounded bg-blue-600"></div>
        </div>

        {/* Contact Content Grid */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Quick Contact Information Panel */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 flex flex-col justify-between rounded-2xl bg-white p-6 sm:p-8 border border-gray-100 dark:bg-[#111827]/40 dark:border-gray-800/40 shadow-sm"
          >
            <div className="space-y-6">
              <h3 className="font-display text-2xl font-bold text-gray-900 dark:text-white">
                Contact Information
              </h3>
              <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 leading-relaxed">
                Feel free to reach out directly through email, phone, or connect with me via professional channels. I am actively looking for exciting new opportunities as a Data Analyst or Data Scientist.
              </p>

              {/* Direct Channels */}
              <div className="space-y-4 pt-4">
                {/* Email */}
                <a
                  href={`mailto:${contact.email}`}
                  className="flex items-center gap-4 p-3 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-800/30 transition-colors group"
                >
                  <div className="p-3 rounded-lg bg-blue-50 dark:bg-blue-950/30 text-blue-600 dark:text-blue-400 group-hover:scale-105 transition-transform">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="text-xs font-semibold text-gray-400 dark:text-gray-500 block uppercase tracking-wider">
                      Email
                    </span>
                    <span className="text-sm sm:text-base font-medium text-gray-800 dark:text-gray-200 group-hover:text-blue-600 dark:group-hover:text-blue-400 break-all transition-colors">
                      {contact.email}
                    </span>
                  </div>
                </a>

                {/* Phone */}
                <a
                  href={`tel:${contact.phone.replace(/\s+/g, '')}`}
                  className="flex items-center gap-4 p-3 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-800/30 transition-colors group"
                >
                  <div className="p-3 rounded-lg bg-purple-50 dark:bg-purple-950/30 text-purple-600 dark:text-purple-400 group-hover:scale-105 transition-transform">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="text-xs font-semibold text-gray-400 dark:text-gray-500 block uppercase tracking-wider">
                      Phone
                    </span>
                    <span className="text-sm sm:text-base font-medium text-gray-800 dark:text-gray-200 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">
                      {contact.phone}
                    </span>
                  </div>
                </a>
              </div>
            </div>

            {/* Social Profile Channels */}
            <div className="mt-8 pt-6 border-t border-gray-100 dark:border-gray-800/40">
              <span className="text-xs font-bold text-gray-400 dark:text-gray-500 block uppercase tracking-wider mb-4">
                Professional Connections
              </span>
              <div className="flex gap-4">
                {/* LinkedIn */}
                <a
                  href={contact.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3.5 rounded-xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-[#111827] text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 hover:border-blue-500/30 hover:shadow-sm transition-all"
                  aria-label="LinkedIn Profile"
                >
                  <Linkedin className="h-5 w-5" />
                </a>

                {/* GitHub */}
                <a
                  href={contact.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3.5 rounded-xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-[#111827] text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white hover:border-gray-400 dark:hover:border-gray-700 hover:shadow-sm transition-all"
                  aria-label="GitHub Profile"
                >
                  <Github className="h-5 w-5" />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Clean Interactive Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 rounded-2xl bg-white p-6 sm:p-8 border border-gray-100 dark:bg-[#111827]/40 dark:border-gray-800/40 shadow-sm"
          >
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Name Input */}
              <div className="space-y-1.5">
                <label htmlFor="form-name" className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                  Full Name
                </label>
                <input
                  type="text"
                  id="form-name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="John Doe"
                  className="w-full rounded-xl border border-gray-200 bg-gray-50/50 px-4 py-3 text-sm text-gray-900 placeholder-gray-400 dark:border-gray-800 dark:bg-gray-950/30 dark:text-white dark:placeholder-gray-500 focus:border-blue-500 focus:bg-white dark:focus:bg-[#0B0B0F] focus:ring-1 focus:ring-blue-500 focus:outline-none transition-all"
                  disabled={status === "sending" || status === "success"}
                />
              </div>

              {/* Email Input */}
              <div className="space-y-1.5">
                <label htmlFor="form-email" className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                  Email Address
                </label>
                <input
                  type="email"
                  id="form-email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="john@example.com"
                  className="w-full rounded-xl border border-gray-200 bg-gray-50/50 px-4 py-3 text-sm text-gray-900 placeholder-gray-400 dark:border-gray-800 dark:bg-gray-950/30 dark:text-white dark:placeholder-gray-500 focus:border-blue-500 focus:bg-white dark:focus:bg-[#0B0B0F] focus:ring-1 focus:ring-blue-500 focus:outline-none transition-all"
                  disabled={status === "sending" || status === "success"}
                />
              </div>

              {/* Message Input */}
              <div className="space-y-1.5">
                <label htmlFor="form-message" className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                  Message
                </label>
                <textarea
                  id="form-message"
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Hi Gunde, let's discuss an exciting opportunity..."
                  className="w-full rounded-xl border border-gray-200 bg-gray-50/50 px-4 py-3 text-sm text-gray-900 placeholder-gray-400 dark:border-gray-800 dark:bg-gray-950/30 dark:text-white dark:placeholder-gray-500 focus:border-blue-500 focus:bg-white dark:focus:bg-[#0B0B0F] focus:ring-1 focus:ring-blue-500 focus:outline-none transition-all resize-none"
                  disabled={status === "sending" || status === "success"}
                ></textarea>
              </div>

              {/* Send Button / Status Alerts */}
              <div className="pt-2">
                <AnimatePresence mode="wait">
                  {status === "success" ? (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="flex items-center gap-2 rounded-xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200/40 p-4 text-emerald-800 dark:text-emerald-300"
                    >
                      <CheckCircle2 className="h-5 w-5 shrink-0" />
                      <span className="text-sm font-medium">
                        Thank you! Your message was sent successfully. I will get back to you shortly.
                      </span>
                    </motion.div>
                  ) : status === "error" ? (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="flex items-center gap-2 rounded-xl bg-red-50 dark:bg-red-950/30 border border-red-200/40 p-4 text-red-800 dark:text-red-300"
                    >
                      <AlertCircle className="h-5 w-5 shrink-0" />
                      <span className="text-sm font-medium">
                        Please fill in all form inputs to send your message.
                      </span>
                    </motion.div>
                  ) : (
                    <motion.button
                      type="submit"
                      disabled={status === "sending"}
                      whileTap={{ scale: 0.98 }}
                      className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 text-base font-semibold text-white shadow-md hover:bg-blue-500 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {status === "sending" ? (
                        <>
                          <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                          </svg>
                          Sending message...
                        </>
                      ) : (
                        <>
                          <Send className="h-5 w-5" />
                          Send Message
                        </>
                      )}
                    </motion.button>
                  )}
                </AnimatePresence>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
