"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "react-intersection-observer";
import Image from "next/image";
import { Trophy, Calendar, MapPin, Users, CheckCircle2, ExternalLink, X, Maximize2, Code2, Lightbulb, HeartHandshake } from "lucide-react";
import { achievements, activities, type AchievementImage, type Activity } from "@/data/portfolio";

const activityIcons: Record<NonNullable<Activity["icon"]>, typeof Code2> = {
  code: Code2,
  idea: Lightbulb,
  users: Users,
  heart: HeartHandshake,
};

export default function Achievements() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });
  const [open, setOpen] = useState<AchievementImage | null>(null);

  return (
    <section id="achievements" className="section-padding bg-gray-900/40">
      <div className="container-max" ref={ref}>
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <span className="text-teal-400 text-sm font-semibold tracking-widest uppercase">Recognition</span>
          <h2 className="text-4xl sm:text-5xl font-black mt-3 mb-4 text-white">
            <span className="text-gradient">Achievements</span>
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-teal-500 to-cyan-400 mx-auto rounded-full" />
        </motion.div>

        <div className="space-y-10">
          {achievements.map((a) => {
            const [main, ...more] = a.images;
            return (
              <motion.article
                key={a.id}
                initial={{ opacity: 0, y: 40 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.7, delay: 0.15 }}
                className="glass rounded-3xl overflow-hidden grid lg:grid-cols-5"
              >
                {/* Photo */}
                <button
                  type="button"
                  onClick={() => setOpen(main)}
                  className="group relative lg:col-span-3 aspect-[4/3] lg:aspect-auto lg:min-h-[460px] bg-gray-900 text-left"
                  aria-label={`Enlarge photo: ${main.caption}`}
                >
                  {/* Blurred copy fills the frame; the real photo is shown whole on top */}
                  <Image
                    src={main.src}
                    alt=""
                    aria-hidden
                    fill
                    sizes="(max-width: 1024px) 100vw, 60vw"
                    className="object-cover scale-110 blur-2xl opacity-60"
                  />
                  <Image
                    src={main.src}
                    alt={main.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 60vw"
                    className="object-contain"
                    priority={false}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-950/80 via-transparent to-transparent" />
                  <div className="absolute top-4 left-4 flex items-center gap-2 rounded-xl bg-gray-950/80 backdrop-blur-sm border border-yellow-500/40 px-3 py-1.5">
                    <Trophy size={15} className="text-yellow-400" />
                    <span className="text-sm font-bold text-yellow-300">{a.title}</span>
                    <span className="text-xs text-gray-400">· {a.award}</span>
                  </div>
                  <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-3">
                    <span className="text-sm text-gray-200">{main.caption}</span>
                    <Maximize2 size={16} className="text-gray-300 opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0" />
                  </div>
                </button>

                {/* Details */}
                <div className="lg:col-span-2 p-6 sm:p-8 flex flex-col">
                  <h3 className="text-2xl font-black text-white leading-tight mb-4">{a.event}</h3>

                  <ul className="space-y-2 text-sm text-gray-300 mb-4">
                    <li className="flex items-center gap-2"><Calendar size={14} className="text-teal-400" /> {a.date}</li>
                    <li className="flex items-center gap-2"><MapPin size={14} className="text-teal-400" /> {a.location}</li>
                    <li className="flex items-center gap-2"><Users size={14} className="text-teal-400" /> {a.team}</li>
                  </ul>
                  <p className="text-xs text-gray-500 mb-5">{a.organisers}</p>

                  <div className="border-t border-gray-800 pt-5 mb-4">
                    <div className="flex flex-wrap items-center gap-2 mb-2">
                      <span className="text-white font-bold">Project: {a.project}</span>
                      <span className="px-2.5 py-0.5 text-xs font-semibold rounded-lg border bg-teal-500/10 text-teal-300 border-teal-500/30">
                        My role: {a.role}
                      </span>
                    </div>
                    <p className="text-sm text-gray-400 leading-relaxed">{a.summary}</p>
                  </div>

                  <ul className="space-y-2 mb-6">
                    {a.highlights.map((h) => (
                      <li key={h} className="flex gap-2 text-sm text-gray-300">
                        <CheckCircle2 size={15} className="text-teal-400 mt-0.5 flex-shrink-0" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Certificate and other pictures */}
                  {more.length > 0 && (
                    <div className="grid grid-cols-2 gap-3 mb-6">
                      {more.map((img) => (
                        <button
                          key={img.src}
                          type="button"
                          onClick={() => setOpen(img)}
                          className="group relative h-28 rounded-xl overflow-hidden border border-gray-700 hover:border-teal-500/50 transition-colors bg-gray-900"
                          aria-label={`Enlarge: ${img.caption}`}
                        >
                          <Image src={img.src} alt={img.alt} fill sizes="200px" className="object-cover group-hover:scale-105 transition-transform duration-300" />
                          <span className="absolute bottom-0 inset-x-0 bg-gray-950/80 text-[11px] text-gray-200 px-2 py-1 text-left truncate">
                            {img.caption}
                          </span>
                        </button>
                      ))}
                    </div>
                  )}

                  <div className="flex flex-wrap gap-3 mt-auto">
                    {a.links.map((l, i) => (
                      <a
                        key={l.url}
                        href={l.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`flex items-center gap-2 px-4 py-2.5 text-sm font-semibold rounded-xl transition-colors ${
                          i === 0
                            ? "bg-teal-600 hover:bg-teal-500 text-white"
                            : "bg-gray-800 hover:bg-gray-700 text-white border border-gray-700"
                        }`}
                      >
                        <ExternalLink size={14} /> {l.label}
                      </a>
                    ))}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {activities.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-12"
          >
            <h3 className="text-center text-sm font-semibold tracking-widest uppercase text-gray-400 mb-6">
              Activities &amp; Competitions
            </h3>
            <div className="grid sm:grid-cols-2 gap-5">
              {activities.map((act) => {
                const Icon = activityIcons[act.icon ?? "users"];
                return (
                  <div key={act.title + act.org} className="glass rounded-2xl p-5 flex gap-4 card-hover">
                    {act.logo ? (
                      <div className="relative w-14 h-14 rounded-xl bg-white p-1 flex-shrink-0 border border-white/10 overflow-hidden">
                        <div className="relative w-full h-full">
                          <Image src={act.logo} alt={`${act.org} logo`} fill sizes="56px" className="object-contain" />
                        </div>
                      </div>
                    ) : (
                      <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-teal-600 to-cyan-600 flex items-center justify-center flex-shrink-0 shadow-lg shadow-teal-900/30">
                        <Icon size={24} className="text-white" />
                      </div>
                    )}
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-baseline gap-x-2">
                        <h4 className="text-white font-bold leading-snug">{act.title}</h4>
                        {act.year && <span className="text-xs text-gray-500">{act.year}</span>}
                      </div>
                      <p className="text-teal-400 text-sm font-semibold">{act.org}</p>
                      <p className="text-sm text-gray-400 leading-relaxed mt-1.5">{act.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        )}
      </div>

      {/* Enlarged picture */}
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
