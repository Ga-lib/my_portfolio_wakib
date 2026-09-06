"use client";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import Image from "next/image";
import { MapPin, GraduationCap, Briefcase, Award } from "lucide-react";
import { personal } from "@/data/portfolio";

const highlights = [
  { icon: GraduationCap, label: "Education",     value: "B.Sc. CSE — North South University (2026)" },
  { icon: MapPin,         label: "Location",      value: personal.location },
  { icon: Briefcase,      label: "Experience",    value: "Freelance ML Engineer & Developer, 2023–Present" },
  { icon: Award,          label: "Thesis",        value: "Bengali NLP · XLM-RoBERTa Fine-Tuning" },
];

export default function About() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.2 });

  return (
    <section id="about" className="section-padding bg-gray-950">
      <div className="container-max" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="text-teal-400 text-sm font-semibold tracking-widest uppercase">About Me</span>
          <h2 className="text-4xl sm:text-5xl font-black mt-3 mb-4 text-white">
            Who I <span className="text-gradient">Am</span>
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-teal-500 to-cyan-400 mx-auto rounded-full" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Photo */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="flex justify-center"
          >
            <div className="relative">
              {/* Decorative ring */}
              <div className="absolute -inset-4 bg-gradient-to-br from-teal-500/30 to-cyan-500/10 rounded-3xl blur-xl" />
              <div className="relative w-64 h-80 sm:w-72 sm:h-96 rounded-2xl overflow-hidden border-2 border-teal-500/20 shadow-2xl shadow-teal-900/30">
                <Image
                  src={personal.photo}
                  alt={personal.name}
                  fill
                  sizes="(max-width: 640px) 256px, 288px"
                  className="object-cover object-center"
                  priority
                />
                {/* Overlay gradient at bottom */}
                <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-gray-950/60 to-transparent" />
              </div>
              {/* Floating badge */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -bottom-4 -right-4 glass rounded-2xl px-4 py-3 shadow-xl"
              >
                <div className="text-teal-400 font-black text-lg">99.28%</div>
                <div className="text-gray-400 text-xs">Best Accuracy</div>
              </motion.div>
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}
          >
            <p className="text-gray-300 text-lg leading-relaxed mb-8">
              {personal.bio}
            </p>
            <p className="text-gray-400 leading-relaxed mb-10">
              I build production-oriented ML systems — from fine-tuning large language models to training custom Transformers from scratch — and ship them alongside robust full-stack web and mobile applications. Whether it is a healthcare AI diagnostic tool, a cybersecurity classifier, or a full-stack web platform, I care about clean architecture, measurable outcomes, and real-world impact.
            </p>

            {/* Highlights grid */}
            <div className="grid sm:grid-cols-2 gap-4">
              {highlights.map(({ icon: Icon, label, value }, i) => (
                <motion.div
                  key={label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.4 + i * 0.1 }}
                  className="flex items-start gap-3 p-4 glass rounded-xl"
                >
                  <div className="mt-0.5 w-8 h-8 bg-teal-500/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Icon size={15} className="text-teal-400" />
                  </div>
                  <div>
                    <div className="text-xs text-gray-500 uppercase tracking-wide mb-0.5">{label}</div>
                    <div className="text-sm text-gray-200 font-medium leading-snug">{value}</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
