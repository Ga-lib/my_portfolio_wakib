"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "react-intersection-observer";
import Image from "next/image";
import { ExternalLink, X, Tag, Calendar, TrendingUp } from "lucide-react";
import { GitHubIcon } from "@/components/SocialIcons";
import { projects, type Category } from "@/data/portfolio";
import { demoHref } from "@/lib/demo";

const categories: Category[] = ["All", "ML / AI", "Java", "Web", "Data", "Mobile", "Systems"];

const categoryStyle: Record<Exclude<Category, "All">, string> = {
  "ML / AI": "bg-teal-500/10 text-teal-400 border-teal-500/30",
  "Java":    "bg-violet-500/10 text-violet-300 border-violet-500/30",
  "Web":     "bg-blue-500/10 text-blue-400 border-blue-500/30",
  "Data":    "bg-orange-500/10 text-orange-400 border-orange-500/30",
  "Mobile":  "bg-pink-500/10 text-pink-300 border-pink-500/30",
  "Systems": "bg-amber-500/10 text-amber-300 border-amber-500/30",
};

const INITIAL_COUNT = 9;

export default function Projects() {
  const [active,   setActive]   = useState<Category>("All");
  const [selected, setSelected] = useState<typeof projects[0] | null>(null);
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  const [showAll,  setShowAll]  = useState(false);

  const filtered = active === "All" ? projects : projects.filter((p) => p.category === active);
  const visible  = showAll ? filtered : filtered.slice(0, INITIAL_COUNT);

  return (
    <section id="projects" className="section-padding bg-gray-950">
      <div className="container-max" ref={ref}>
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-12"
        >
          <span className="text-teal-400 text-sm font-semibold tracking-widest uppercase">What I&apos;ve Built</span>
          <h2 className="text-4xl sm:text-5xl font-black mt-3 mb-4 text-white">
            Featured <span className="text-gradient">Projects</span>
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-teal-500 to-cyan-400 mx-auto rounded-full mb-6" />
          <p className="text-gray-400 max-w-xl mx-auto text-sm">
            Click any project to see full details. All projects link to their GitHub repositories; several have live demos.
          </p>
        </motion.div>

        {/* Filter tabs */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.2 }}
          className="flex flex-wrap justify-center gap-2 mb-12"
        >
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => { setActive(cat); setShowAll(false); }}
              className={`px-5 py-2 rounded-xl text-sm font-semibold transition-all duration-200 border ${
                active === cat
                  ? "bg-teal-600 text-white border-teal-500 shadow-lg shadow-teal-900/30"
                  : "bg-white/5 text-gray-400 border-white/10 hover:border-teal-500/30 hover:text-teal-300"
              }`}
            >
              {cat}
              <span className={`ml-2 text-xs px-1.5 py-0.5 rounded-full ${active === cat ? "bg-white/20" : "bg-white/5"}`}>
                {cat === "All" ? projects.length : projects.filter((p) => p.category === cat).length}
              </span>
            </button>
          ))}
        </motion.div>

        {/* Project grid */}
        <motion.div layout className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {visible.map((proj, i) => (
              <motion.div
                key={proj.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3, delay: (i % INITIAL_COUNT) * 0.05 }}
                onClick={() => setSelected(proj)}
                className="glass rounded-2xl overflow-hidden cursor-pointer card-hover group"
              >
                {/* Image or placeholder */}
                <div className="relative h-40 bg-gradient-to-br from-gray-800 to-gray-900 overflow-hidden">
                  {proj.imageUrl ? (
                    <Image src={proj.imageUrl} alt={proj.title} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 400px" className="object-cover group-hover:scale-105 transition-transform duration-300" />
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-5xl font-black text-gradient opacity-30 select-none">
                        {proj.title.charAt(0)}
                      </div>
                      <div className="absolute inset-0 bg-gradient-to-br from-teal-600/5 to-cyan-600/5" />
                    </div>
                  )}
                  {/* Category badge */}
                  <div className="absolute top-3 left-3 rounded-lg bg-gray-950/80 backdrop-blur-sm">
                    <span className={`block px-2.5 py-1 text-xs font-semibold rounded-lg border ${categoryStyle[proj.category]}`}>
                      {proj.category}
                    </span>
                  </div>
                  {/* Featured star */}
                  {proj.featured && (
                    <div className="absolute top-3 right-3 w-6 h-6 bg-yellow-500/20 border border-yellow-500/40 rounded-full flex items-center justify-center">
                      <span className="text-yellow-400 text-xs">★</span>
                    </div>
                  )}
                </div>

                <div className="p-5">
                  <h3 className="font-bold text-white text-base mb-2 group-hover:text-teal-300 transition-colors line-clamp-2">
                    {proj.title}
                  </h3>
                  <p className="text-gray-400 text-sm mb-4 line-clamp-2 leading-relaxed">
                    {proj.description}
                  </p>

                  {/* Metrics */}
                  {proj.metrics && (
                    <div className="flex items-center gap-1.5 mb-4">
                      <TrendingUp size={12} className="text-teal-400" />
                      <span className="text-xs text-teal-400 font-medium">{proj.metrics}</span>
                    </div>
                  )}

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {proj.tags.slice(0, 3).map((tag) => (
                      <span key={tag} className="px-2 py-0.5 bg-gray-800 text-gray-400 text-xs rounded-md border border-gray-700">
                        {tag}
                      </span>
                    ))}
                    {proj.tags.length > 3 && (
                      <span className="px-2 py-0.5 bg-gray-800 text-gray-500 text-xs rounded-md border border-gray-700">
                        +{proj.tags.length - 3}
                      </span>
                    )}
                  </div>

                  {/* Links */}
                  <div className="flex gap-3 pt-3 border-t border-gray-800">
                    {proj.githubUrl && (
                      <a
                        href={proj.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="flex items-center gap-1.5 text-xs text-gray-400 hover:text-teal-400 transition-colors"
                      >
                        <GitHubIcon size={13} /> GitHub
                      </a>
                    )}
                    {proj.liveUrl && (
                      <a
                        href={demoHref(proj)}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="flex items-center gap-1.5 text-xs text-gray-400 hover:text-teal-400 transition-colors"
                      >
                        <ExternalLink size={13} /> {proj.liveLabel ?? "Live Demo"}
                      </a>
                    )}
                    <span className="ml-auto text-xs text-gray-600">{proj.year}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {filtered.length > INITIAL_COUNT && (
          <div className="flex justify-center mt-10">
            <button
              onClick={() => {
                if (showAll) document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
                setShowAll(!showAll);
              }}
              className="px-6 py-3 rounded-xl text-sm font-semibold border bg-white/5 text-gray-200 border-white/10 hover:border-teal-500/40 hover:text-teal-300 transition-colors"
            >
              {showAll ? "Show fewer projects" : `Show all ${filtered.length} projects`}
            </button>
          </div>
        )}
      </div>

      {/* Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
            onClick={() => setSelected(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              transition={{ type: "spring", duration: 0.4 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-gray-900 border border-gray-700 rounded-3xl max-w-2xl w-full max-h-[85vh] overflow-y-auto shadow-2xl"
            >
              {/* Modal header image */}
              <div className="relative h-48 bg-gradient-to-br from-gray-800 to-gray-900 rounded-t-3xl overflow-hidden">
                {selected.imageUrl ? (
                  <Image src={selected.imageUrl} alt={selected.title} fill sizes="(max-width: 672px) 100vw, 672px" className="object-cover" />
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-7xl font-black text-gradient opacity-20">{selected.title.charAt(0)}</span>
                    <div className="absolute inset-0 bg-gradient-to-br from-teal-600/10 to-cyan-600/5" />
                  </div>
                )}
                <button
                  onClick={() => setSelected(null)}
                  className="absolute top-4 right-4 w-9 h-9 bg-black/50 backdrop-blur rounded-full flex items-center justify-center text-white hover:bg-black/70 transition-colors"
                >
                  <X size={16} />
                </button>
                <div className="absolute bottom-4 left-4 rounded-lg bg-gray-950/80 backdrop-blur-sm">
                  <span className={`block px-2.5 py-1 text-xs font-semibold rounded-lg border ${categoryStyle[selected.category]}`}>
                    {selected.category}
                  </span>
                </div>
              </div>

              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <h3 className="text-xl font-black text-white leading-tight pr-4">{selected.title}</h3>
                  <div className="flex items-center gap-1 text-gray-500 text-sm flex-shrink-0">
                    <Calendar size={13} />
                    {selected.year}
                  </div>
                </div>

                {selected.metrics && (
                  <div className="flex items-center gap-2 mb-4 px-3 py-2 bg-teal-500/10 border border-teal-500/20 rounded-xl">
                    <TrendingUp size={14} className="text-teal-400" />
                    <span className="text-sm text-teal-300 font-semibold">{selected.metrics}</span>
                  </div>
                )}

                <p className="text-gray-300 text-sm leading-relaxed mb-5">{selected.longDescription}</p>

                {/* All tags */}
                <div className="flex items-start gap-2 mb-5">
                  <Tag size={13} className="text-gray-500 mt-1 flex-shrink-0" />
                  <div className="flex flex-wrap gap-1.5">
                    {selected.tags.map((tag) => (
                      <span key={tag} className="px-2.5 py-1 bg-gray-800 text-gray-300 text-xs rounded-lg border border-gray-700">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Action buttons */}
                <div className="flex gap-3 pt-4 border-t border-gray-800">
                  {selected.githubUrl && (
                    <a
                      href={selected.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 flex items-center justify-center gap-2 py-3 bg-gray-800 hover:bg-gray-700 text-white text-sm font-semibold rounded-xl transition-colors border border-gray-700"
                    >
                      <GitHubIcon size={16} /> View on GitHub
                    </a>
                  )}
                  {selected.liveUrl && (
                    <a
                      href={demoHref(selected)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 flex items-center justify-center gap-2 py-3 bg-teal-600 hover:bg-teal-500 text-white text-sm font-semibold rounded-xl transition-colors"
                    >
                      <ExternalLink size={16} /> {selected.liveLabel ?? "Live Demo"}
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
