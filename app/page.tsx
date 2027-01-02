import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Achievements from "@/components/Achievements";
import Experience from "@/components/Experience";
import Certifications from "@/components/Certifications";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import ChatWidget from "@/components/ChatWidget";

export default function Home() {
  // The chat button only appears once a free AI key is set on the host.
  const chatEnabled = Boolean(process.env.GEMINI_API_KEY || process.env.GROQ_API_KEY);

  return (
    <main className="min-h-screen bg-gray-950">
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Achievements />
      <Experience />
      <Certifications />
      <Contact />
      <Footer />
      {chatEnabled && <ChatWidget />}
    </main>
  );
}
