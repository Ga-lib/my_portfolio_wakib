"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "react-intersection-observer";
import Image from "next/image";
import { ExternalLink, Award, Maximize2, X } from "lucide-react";
import { certifications, type Certification } from "@/data/portfolio";

const issuerColors: Record<string, string> = {
  "Coursera / AWS":          "from-orange-500/20 to-orange-600/10 border-orange-500/30 text-orange-300",
  "IBM / Coursera":          "from-blue-500/20 to-blue-600/10 border-blue-500/30 text-blue-300",
  "Duke University / Coursera": "from-sky-500/20 to-sky-600/10 border-sky-500/30 text-sky-300",
  "Coursera":                "from-teal-500/20 to-teal-600/10 border-teal-500/30 text-teal-300",
  "Cisco Networking Academy":"from-green-500/20 to-green-600/10 border-green-500/30 text-green-300",
  "IEEE NSU Student Branch": "from-indigo-500/20 to-indigo-600/10 border-indigo-500/30 text-indigo-300",
};

export default function Certifications() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });
  const [open, setOpen] = useState<Certification | null>(null);

  return (
    <section id="certifications" className="section-padding bg-gray-950">
      <div className="container-max" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="text-teal-400 text-sm font-semibold tracking-widest uppercase">Credentials</span>
          <h2 className="text-4xl sm:text-5xl font-black mt-3 mb-4 text-white">
            <span className="text-gradient">Certifications</span>
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-teal-500 to-cyan-400 mx-auto rounded-full" />
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {certifications.map((cert, i) => (
            <motion.div
              key={cert.name}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="glass rounded-2xl overflow-hidden card-hover flex flex-col"
            >
              {/* Certificate image */}
              {cert.image ? (
                <button
                  type="button"
                  onClick={() => setOpen(cert)}
                  className="group relative aspect-[1.414] bg-white"
                  aria-label={`Enlarge certificate: ${cert.name}`}
                >
                  <Image
                    src={cert.image}
                    alt={`Certificate: ${cert.name}, ${cert.issuer}`}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 400px"
                    className="object-contain"
                  />
                  <span className="absolute bottom-2 right-2 w-8 h-8 rounded-lg bg-gray-950/70 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <Maximize2 size={14} className="text-white" />
                  </span>
                </button>
              ) : (
                <div className="aspect-[1.414] bg-gradient-to-br from-gray-900 to-gray-800 flex items-center justify-center">
                  <div className="w-14 h-14 bg-gradient-to-br from-teal-600 to-teal-500 rounded-2xl flex items-center justify-center shadow-lg shadow-teal-900/30">
                    <Award size={26} className="text-white" />
                  </div>
                </div>
              )}

              <div className="p-5 flex flex-col flex-1">
                <h3 className="text-sm font-bold text-white mb-3 leading-snug">{cert.name}</h3>

                <div className={`self-start inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border bg-gradient-to-r text-xs font-medium mb-3 ${issuerColors[cert.issuer] ?? "border-gray-700 text-gray-300"}`}>
                  {cert.issuer}
                </div>

                <div className="flex items-center justify-between mt-auto pt-3 border-t border-gray-800">
                  <span className="text-xs text-gray-500">{cert.year}</span>
                  {cert.url ? (
                    <a
                      href={cert.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1 text-xs text-teal-500 hover:text-teal-400 transition-colors"
                    >
                      Verify <ExternalLink size={11} />
                    </a>
                  ) : cert.image ? (
                    <button
                      type="button"
                      onClick={() => setOpen(cert)}
                      className="flex items-center gap-1 text-xs text-teal-500 hover:text-teal-400 transition-colors"
                    >
                      View <Maximize2 size={11} />
                    </button>
                  ) : null}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Enlarged certificate */}
      <AnimatePresence>
        {open?.image && (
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
                <Image src={open.image} alt={`Certificate: ${open.name}`} fill sizes="(max-width: 1024px) 100vw, 1024px" className="object-contain" />
              </div>
              <figcaption className="text-center text-sm text-gray-300 mt-3">
                {open.name} · {open.issuer}{open.year ? ` · ${open.year}` : ""}
              </figcaption>
            </motion.figure>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
