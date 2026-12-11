"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "react-intersection-observer";
import Image from "next/image";
import { Briefcase, CheckCircle2, X } from "lucide-react";
import { experiences, type ExperienceImage } from "@/data/portfolio";

export default function Experience() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });
  const [open, setOpen] = useState<ExperienceImage | null>(null);

  return (
    <section id="experience" className="section-padding bg-gray-900/40">
      <div className="container-max" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="text-teal-400 text-sm font-semibold tracking-widest uppercase">Work History</span>
          <h2 className="text-4xl sm:text-5xl font-black mt-3 mb-4 text-white">
            <span className="text-gradient">Experience</span>
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-teal-500 to-cyan-400 mx-auto rounded-full" />
        </motion.div>

        <div className="max-w-3xl mx-auto">
          {experiences.map((exp, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -40 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="relative flex gap-6"
            >
              {/* Timeline line */}
              <div className="flex flex-col items-center">
                <div className="w-10 h-10 bg-gradient-to-br from-teal-600 to-teal-500 rounded-xl flex items-center justify-center shadow-lg shadow-teal-900/40 flex-shrink-0">
                  <Briefcase size={18} className="text-white" />
                </div>
                {i < experiences.length - 1 && (
                  <div className="w-px flex-1 bg-gradient-to-b from-teal-500/40 to-transparent mt-2" />
                )}
              </div>

              {/* Card */}
              <div className="flex-1 glass rounded-2xl p-6 mb-8">
                <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                  <div>
                    <h3 className="text-lg font-black text-white">{exp.role}</h3>
                    <p className="text-teal-400 font-semibold text-sm">{exp.company}</p>
                    <p className="text-gray-500 text-xs mt-0.5">{exp.type}</p>
                  </div>
                  <span className="px-3 py-1.5 bg-teal-500/10 border border-teal-500/20 text-teal-300 text-xs font-semibold rounded-lg whitespace-nowrap">
                    {exp.period}
                  </span>
                </div>

                <ul className="space-y-2.5 mt-4">
                  {exp.bullets.map((bullet, bi) => (
                    <motion.li
                      key={bi}
                      initial={{ opacity: 0, x: -10 }}
                      animate={inView ? { opacity: 1, x: 0 } : {}}
                      transition={{ delay: i * 0.15 + bi * 0.08 + 0.3 }}
                      className="flex items-start gap-3 text-sm text-gray-300 leading-relaxed"
                    >
                      <CheckCircle2 size={14} className="text-teal-500 mt-0.5 flex-shrink-0" />
                      {bullet}
                    </motion.li>
                  ))}
                </ul>

                {exp.images && exp.images.length > 0 && (
                  <div className="grid grid-cols-3 gap-3 mt-5">
                    {exp.images.map((img) => (
                      <button
                        key={img.src}
                        type="button"
                        onClick={() => setOpen(img)}
                        className="group relative aspect-[4/3] rounded-xl overflow-hidden border border-gray-700 hover:border-teal-500/50 transition-colors bg-gray-900"
                        aria-label={`Enlarge photo: ${img.caption}`}
                      >
                        <Image
                          src={img.src}
                          alt={img.alt}
                          fill
                          sizes="(max-width: 640px) 33vw, 220px"
                          className="object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                        <span className="absolute bottom-0 inset-x-0 bg-gray-950/80 text-[11px] text-gray-200 px-2 py-1 text-left truncate">
                          {img.caption}
                        </span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          ))}

          {/* Education note */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.5 }}
            className="flex gap-6"
          >
            <div className="flex flex-col items-center">
              <div className="w-10 h-10 bg-gradient-to-br from-purple-600 to-purple-500 rounded-xl flex items-center justify-center shadow-lg shadow-purple-900/40 flex-shrink-0">
                <span className="text-white text-sm font-black">🎓</span>
              </div>
            </div>
            <div className="flex-1 glass rounded-2xl p-6">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h3 className="text-lg font-black text-white">B.Sc. Computer Science & Engineering</h3>
                  <p className="text-purple-400 font-semibold text-sm">North South University</p>
                  <p className="text-gray-500 text-xs mt-0.5">CGPA: 3.23 / 4.00 · Thesis: Bengali NLP / XLM-RoBERTa</p>
                </div>
                <span className="px-3 py-1.5 bg-purple-500/10 border border-purple-500/20 text-purple-300 text-xs font-semibold rounded-lg">
                  Jan 2026
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Enlarged photo */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm"
            onClick={() => setOpen(null)}
          >
            <motion.figure
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-5xl w-full"
            >
              <button
                type="button"
                onClick={() => setOpen(null)}
                className="absolute -top-3 -right-3 z-10 w-9 h-9 bg-gray-900 border border-gray-700 rounded-full flex items-center justify-center text-white hover:bg-gray-800"
                aria-label="Close"
              >
                <X size={16} />
              </button>
              <div className="relative w-full h-[78vh]">
                <Image src={open.src} alt={open.alt} fill sizes="(max-width: 1024px) 100vw, 1024px" className="object-contain" />
              </div>
              <figcaption className="text-center text-sm text-gray-300 mt-3">{open.caption}</figcaption>
            </motion.figure>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
