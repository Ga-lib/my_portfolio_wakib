"use client";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { ExternalLink, Award } from "lucide-react";
import { certifications } from "@/data/portfolio";

const issuerColors: Record<string, string> = {
  "Coursera / AWS":          "from-orange-500/20 to-orange-600/10 border-orange-500/30 text-orange-300",
  "IBM / Coursera":          "from-blue-500/20 to-blue-600/10 border-blue-500/30 text-blue-300",
  "Coursera":                "from-teal-500/20 to-teal-600/10 border-teal-500/30 text-teal-300",
  "Cisco Networking Academy":"from-green-500/20 to-green-600/10 border-green-500/30 text-green-300",
};

export default function Certifications() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.2 });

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

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {certifications.map((cert, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <a
                href={cert.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group block glass rounded-2xl p-5 h-full card-hover"
              >
                {/* Icon */}
                <div className="w-11 h-11 bg-gradient-to-br from-teal-600 to-teal-500 rounded-xl flex items-center justify-center mb-4 shadow-lg shadow-teal-900/30 group-hover:scale-110 transition-transform">
                  <Award size={20} className="text-white" />
                </div>

                {/* Name */}
                <h3 className="text-sm font-bold text-white mb-3 leading-snug group-hover:text-teal-300 transition-colors">
                  {cert.name}
                </h3>

                {/* Issuer badge */}
                <div className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border bg-gradient-to-r text-xs font-medium mb-3 ${issuerColors[cert.issuer] ?? "border-gray-700 text-gray-300"}`}>
                  {cert.issuer}
                </div>

                {/* Year + link */}
                <div className="flex items-center justify-between mt-auto pt-3 border-t border-gray-800">
                  <span className="text-xs text-gray-500">{cert.year}</span>
                  <div className="flex items-center gap-1 text-xs text-teal-500 group-hover:text-teal-400 transition-colors">
                    View <ExternalLink size={11} />
                  </div>
                </div>
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
