import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Projects from "./components/Projects";
import Experience from "./components/Experience";
import Contact from "./components/Contact";

export default function Home() {
  return (
    <main className="min-h-screen bg-background selection:bg-primary selection:text-black">
      {/* Cinematic Overlays */}
      <div className="noise-overlay" />
      
      <Navbar />
      
      <div className="space-y-0">
        <Hero />
        <About />
        <Projects />
        <Experience />
        <Contact />
      </div>

      <footer className="py-20 border-t border-white/5 bg-background relative z-10">
        <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-12">
          <div className="text-3xl font-black tracking-tighter">
            PORT<span className="text-primary italic">FOLIO.</span>
          </div>
          
          <div className="text-muted-foreground text-sm font-bold uppercase tracking-widest">
            © {new Date().getFullYear()} Modern Archive. High Definition.
          </div>

          <div className="flex items-center gap-8 text-xs font-black uppercase tracking-widest">
            <a href="#" className="hover:text-primary transition-colors">Twitter</a>
            <a href="#" className="hover:text-primary transition-colors">LinkedIn</a>
            <a href="#" className="hover:text-primary transition-colors">GitHub</a>
          </div>
        </div>
      </footer>
    </main>
  );
}

