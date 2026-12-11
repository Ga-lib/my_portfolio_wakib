"use client";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import Image from "next/image";
import { Briefcase, CheckCircle2 } from "lucide-react";
import { experiences, education } from "@/data/portfolio";

function Logo({ src, alt }: { src: string; alt: string }) {
  const svg = src.endsWith(".svg");
  return (
    <div className={`relative w-12 h-12 rounded-xl overflow-hidden flex-shrink-0 shadow-lg shadow-black/30 ${svg ? "" : "bg-white p-1.5 border border-white/10"}`}>
      <div className="relative w-full h-full">
        <Image src={src} alt={alt} fill sizes="48px" className="object-contain" />
      </div>
    </div>
  );
}

export default function Experience() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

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
                {exp.logo ? (
                  <Logo src={exp.logo} alt={`${exp.company} logo`} />
                ) : (
                  <div className="w-12 h-12 bg-gradient-to-br from-teal-600 to-teal-500 rounded-xl flex items-center justify-center shadow-lg shadow-teal-900/40 flex-shrink-0">
                    <Briefcase size={20} className="text-white" />
                  </div>
                )}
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
              {education.logo ? (
                <Logo src={education.logo} alt={`${education.school} logo`} />
              ) : (
                <div className="w-12 h-12 bg-gradient-to-br from-purple-600 to-purple-500 rounded-xl flex items-center justify-center shadow-lg shadow-purple-900/40 flex-shrink-0">
                  <span className="text-white text-sm font-black">🎓</span>
                </div>
              )}
            </div>
            <div className="flex-1 glass rounded-2xl p-6">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h3 className="text-lg font-black text-white">{education.degree}</h3>
                  <p className="text-purple-400 font-semibold text-sm">{education.school}</p>
                  <p className="text-gray-500 text-xs mt-0.5">{education.details}</p>
                </div>
                <span className="px-3 py-1.5 bg-purple-500/10 border border-purple-500/20 text-purple-300 text-xs font-semibold rounded-lg">
                  {education.date}
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
