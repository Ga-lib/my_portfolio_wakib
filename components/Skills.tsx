"use client";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { skillGroups } from "@/data/portfolio";

const categoryColors: Record<string, string> = {
  "ML / AI":      "from-teal-600/20 to-cyan-600/10 border-teal-500/30 text-teal-300",
  "Languages":    "from-purple-600/20 to-purple-600/10 border-purple-500/30 text-purple-300",
  "Java & Backend": "from-violet-600/20 to-violet-600/10 border-violet-500/30 text-violet-300",
  "Web & Mobile": "from-blue-600/20 to-blue-600/10 border-blue-500/30 text-blue-300",
  "Data & BI":    "from-orange-600/20 to-orange-600/10 border-orange-500/30 text-orange-300",
  "Cloud & Tools":"from-green-600/20 to-green-600/10 border-green-500/30 text-green-300",
  "Practices":    "from-pink-600/20 to-pink-600/10 border-pink-500/30 text-pink-300",
};

const tagColors: Record<string, string> = {
  "ML / AI":      "bg-teal-500/10 text-teal-300 border-teal-500/20 hover:bg-teal-500/20",
  "Languages":    "bg-purple-500/10 text-purple-300 border-purple-500/20 hover:bg-purple-500/20",
  "Java & Backend": "bg-violet-500/10 text-violet-300 border-violet-500/20 hover:bg-violet-500/20",
  "Web & Mobile": "bg-blue-500/10 text-blue-300 border-blue-500/20 hover:bg-blue-500/20",
  "Data & BI":    "bg-orange-500/10 text-orange-300 border-orange-500/20 hover:bg-orange-500/20",
  "Cloud & Tools":"bg-green-500/10 text-green-300 border-green-500/20 hover:bg-green-500/20",
  "Practices":    "bg-pink-500/10 text-pink-300 border-pink-500/20 hover:bg-pink-500/20",
};

export default function Skills() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="skills" className="section-padding bg-gray-900/40">
      <div className="container-max" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="text-teal-400 text-sm font-semibold tracking-widest uppercase">What I Know</span>
          <h2 className="text-4xl sm:text-5xl font-black mt-3 mb-4 text-white">
            Technical <span className="text-gradient">Skills</span>
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-teal-500 to-cyan-400 mx-auto rounded-full" />
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillGroups.map(({ category, skills }, groupIdx) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: groupIdx * 0.1 }}
              className="glass rounded-2xl p-6 card-hover"
            >
              {/* Category header */}
              <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border bg-gradient-to-r text-xs font-semibold mb-5 ${categoryColors[category] ?? "border-gray-700 text-gray-300"}`}>
                <span className="w-1.5 h-1.5 rounded-full bg-current" />
                {category}
              </div>

              {/* Skill pills */}
              <div className="flex flex-wrap gap-2">
                {skills.map((skill, i) => (
                  <motion.span
                    key={skill}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={inView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ delay: groupIdx * 0.1 + i * 0.03 }}
                    className={`px-3 py-1 text-xs font-medium rounded-lg border transition-colors cursor-default ${tagColors[category] ?? "bg-gray-800 text-gray-300 border-gray-700"}`}
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
