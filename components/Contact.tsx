"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Mail, MapPin, Phone, Copy, CheckCheck, Send } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/SocialIcons";
import { personal } from "@/data/portfolio";

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.2 });

  const copyEmail = () => {
    navigator.clipboard.writeText(personal.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="contact" className="section-padding bg-gray-900/40">
      <div className="container-max" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="text-teal-400 text-sm font-semibold tracking-widest uppercase">Get In Touch</span>
          <h2 className="text-4xl sm:text-5xl font-black mt-3 mb-4 text-white">
            Let&apos;s <span className="text-gradient">Work Together</span>
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-teal-500 to-cyan-400 mx-auto rounded-full mb-6" />
          <p className="text-gray-400 max-w-lg mx-auto">
            Open to full-time roles, freelance projects, and collaboration.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-10 max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-4"
          >
            <div className="glass rounded-2xl p-6 mb-6">
              <h3 className="text-lg font-black text-white mb-3">Available for</h3>
              <div className="flex flex-wrap gap-2">
                {["Full-Time Roles", "Freelance Projects", "ML Consulting", "Remote Work"].map((item) => (
                  <span key={item} className="px-3 py-1.5 bg-teal-500/10 border border-teal-500/20 text-teal-300 text-xs font-semibold rounded-lg">
                    {item}
                  </span>
                ))}
              </div>
            </div>

            {[
              { icon: Mail,   label: "Email",    value: personal.email,    href: `mailto:${personal.email}` },
              { icon: Phone,  label: "Phone",    value: personal.phone,    href: null },
              { icon: MapPin, label: "Location", value: personal.location, href: null },
            ].map(({ icon: Icon, label, value, href }, i) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, x: -20 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.3 + i * 0.1 }}
                className="flex items-center gap-4 glass rounded-xl p-4"
              >
                <div className="w-10 h-10 bg-teal-500/10 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Icon size={18} className="text-teal-400" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-xs text-gray-500 uppercase tracking-wide mb-0.5">{label}</div>
                  {href ? (
                    <a href={href} className="text-sm text-white hover:text-teal-400 transition-colors font-medium truncate block">{value}</a>
                  ) : (
                    <span className="text-sm text-white font-medium">{value}</span>
                  )}
                </div>
              </motion.div>
            ))}

            <div className="flex gap-3 pt-2">
              {[
                { Icon: GitHubIcon,   href: personal.github,   label: "GitHub" },
                { Icon: LinkedInIcon, href: personal.linkedin,  label: "LinkedIn" },
              ].map(({ Icon, href, label }) => (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 py-3 glass rounded-xl text-sm text-gray-400 hover:text-teal-400 hover:border-teal-500/30 transition-all border border-white/10">
                  <Icon size={16} /> {label}
                </a>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="glass rounded-2xl p-8 flex flex-col justify-center items-center text-center"
          >
            <div className="w-16 h-16 bg-gradient-to-br from-teal-600 to-teal-500 rounded-2xl flex items-center justify-center mb-6 shadow-xl shadow-teal-900/40">
              <Send size={28} className="text-white" />
            </div>
            <h3 className="text-2xl font-black text-white mb-3">Say Hello</h3>
            <p className="text-gray-400 text-sm mb-8 leading-relaxed">
              Whether you have a project in mind, a job opportunity, or just want to connect — my inbox is always open.
            </p>
            <button onClick={copyEmail}
              className="w-full flex items-center justify-between px-5 py-3.5 bg-gray-800 border border-gray-700 hover:border-teal-500/40 rounded-xl transition-all mb-4 group">
              <span className="text-sm text-gray-300 font-medium">{personal.email}</span>
              {copied ? <CheckCheck size={16} className="text-teal-400" /> : <Copy size={16} className="text-gray-500 group-hover:text-teal-400 transition-colors" />}
            </button>
            <a href={`mailto:${personal.email}`}
              className="w-full py-3.5 bg-gradient-to-r from-teal-600 to-teal-500 text-white font-bold rounded-xl hover:from-teal-500 hover:to-cyan-500 transition-all text-sm">
              Send Email
            </a>
            {personal.resumeUrl && (
              <a href={personal.resumeUrl} target="_blank" rel="noopener noreferrer"
                className="mt-3 w-full py-3 text-sm text-gray-400 hover:text-white transition-colors text-center">
                Download Resume →
              </a>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
