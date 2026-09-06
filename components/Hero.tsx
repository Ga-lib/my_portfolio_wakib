"use client";
import { motion } from "framer-motion";
import { ArrowDown, Mail, Sparkles } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/SocialIcons";
import { personal } from "@/data/portfolio";

const stats = [
  { value: "10+",    label: "ML Systems Built" },
  { value: "99.28%", label: "Best Model Accuracy" },
  { value: "10+",    label: "Client Projects" },
  { value: "89.33%", label: "Thesis F1-Score" },
];

export default function Hero() {
  return (
    <section id="hero" className="relative min-h-screen flex flex-col justify-center hero-bg grid-pattern overflow-hidden">
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/3 right-1/4 w-80 h-80 bg-cyan-500/8 rounded-full blur-3xl pointer-events-none" />

      <div className="container-max section-padding pt-32 relative z-10">
        <div className="max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-teal-500/10 border border-teal-500/20 rounded-full text-teal-400 text-sm font-medium mb-8"
          >
            <Sparkles size={14} />
            {personal.availability}
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-5xl sm:text-6xl lg:text-7xl font-black tracking-tight mb-4 text-white"
          >
            {personal.name}
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mb-6"
          >
            <span className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gradient">{personal.role}</span>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-gray-400 text-lg sm:text-xl max-w-2xl mb-10 leading-relaxed"
          >
            {personal.bio}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-wrap gap-4 mb-16"
          >
            <button
              onClick={() => document.querySelector("#projects")?.scrollIntoView({ behavior: "smooth" })}
              className="px-8 py-3.5 bg-gradient-to-r from-teal-600 to-teal-500 text-white font-semibold rounded-xl hover:from-teal-500 hover:to-cyan-500 transition-all duration-200 shadow-lg shadow-teal-900/40 hover:-translate-y-0.5"
            >
              View My Work
            </button>
            <button
              onClick={() => document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })}
              className="px-8 py-3.5 bg-white/5 border border-white/10 text-white font-semibold rounded-xl hover:bg-white/10 hover:border-teal-500/40 transition-all duration-200 hover:-translate-y-0.5"
            >
              Get in Touch
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="flex items-center gap-6 mb-20"
          >
            {[
              { icon: GitHubIcon,   href: personal.github,                  label: "GitHub" },
              { icon: LinkedInIcon, href: personal.linkedin,                 label: "LinkedIn" },
              { icon: Mail,         href: `mailto:${personal.email}`,       label: "Email", isLucide: true },
            ].map(({ icon: Icon, href, label, isLucide }) => (
              <a
                key={label}
                href={href}
                target={label !== "Email" ? "_blank" : undefined}
                rel="noopener noreferrer"
                aria-label={label}
                className="flex items-center gap-2 text-gray-500 hover:text-teal-400 transition-colors group"
              >
                {isLucide
                  ? <Mail size={20} className="group-hover:scale-110 transition-transform" />
                  : <Icon size={20} className="group-hover:scale-110 transition-transform" />
                }
                <span className="text-sm hidden sm:inline">{label}</span>
              </a>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="grid grid-cols-2 sm:grid-cols-4 gap-6"
          >
            {stats.map(({ value, label }) => (
              <div key={label} className="glass rounded-2xl p-5">
                <div className="text-2xl sm:text-3xl font-black text-gradient mb-1">{value}</div>
                <div className="text-xs text-gray-500 leading-tight">{label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-gray-600"
      >
        <span className="text-xs tracking-widest uppercase">Scroll</span>
        <motion.div animate={{ y: [0, 6, 0] }} transition={{ duration: 1.5, repeat: Infinity }}>
          <ArrowDown size={16} />
        </motion.div>
      </motion.div>
    </section>
  );
}
