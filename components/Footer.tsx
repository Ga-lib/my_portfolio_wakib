import { Mail } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/SocialIcons";
import { personal } from "@/data/portfolio";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-gray-950 border-t border-gray-800/50 py-10 px-4">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="text-sm text-gray-500">
          © {year} <span className="text-teal-400 font-semibold">{personal.name}</span>
          {" · "}Built with Next.js & Tailwind CSS
        </div>
        <div className="flex items-center gap-5">
          <a href={personal.github} target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-teal-400 transition-colors">
            <GitHubIcon size={18} />
          </a>
          <a href={personal.linkedin} target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-teal-400 transition-colors">
            <LinkedInIcon size={18} />
          </a>
          <a href={`mailto:${personal.email}`} className="text-gray-600 hover:text-teal-400 transition-colors">
            <Mail size={18} />
          </a>
        </div>
      </div>
    </footer>
  );
}
