"use client";

import SectionHeader from "./SectionHeader";
import { Send, Mail, Phone, MapPin } from "lucide-react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useRef } from "react";

export default function Contact() {
  const container = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.from(".contact-card", {
      y: 50,
      opacity: 0,
      duration: 1,
      stagger: 0.2,
      ease: "power4.out",
      scrollTrigger: {
        trigger: container.current,
        start: "top 80%",
      },
    });
  }, { scope: container });

  return (
    <section ref={container} id="contact" className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <SectionHeader 
          badge="Get In Touch"
          title="THE INQUIRY."
          subtitle="Let's collaborate on your next high-impact digital venture."
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          <div className="space-y-12">
            <h3 className="text-4xl md:text-6xl font-black text-white leading-tight">
              Ready to create <span className="text-primary italic">greatness?</span>
            </h3>

            <div className="space-y-8">
              {[
                { icon: <Mail size={24} />, label: "Email", value: "hello@luxuryportfolio.com" },
                { icon: <Phone size={24} />, label: "Phone", value: "+1 (555)Luxury" },
                { icon: <MapPin size={24} />, label: "Studio", value: "Digital Frontier, Global" },
              ].map((item, i) => (
                <div key={i} className="contact-card flex items-center gap-6 group">
                  <div className="p-5 rounded-2xl bg-white/5 border border-white/5 group-hover:border-primary/40 transition-all">
                    <div className="text-primary group-hover:scale-110 transition-transform">
                      {item.icon}
                    </div>
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-widest text-muted-foreground font-black mb-1">{item.label}</p>
                    <p className="text-xl font-bold text-white">{item.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="contact-card">
            <form 
              className="glass p-6 sm:p-12 rounded-[2.5rem] border border-white/5 space-y-8" 
              onSubmit={(e) => e.preventDefault()}
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-3">
                  <label className="text-xs uppercase tracking-widest font-black text-muted-foreground ml-1">Identity</label>
                  <input 
                    type="text" 
                    placeholder="Your Name"
                    className="w-full bg-white/5 border border-white/5 rounded-2xl px-6 py-5 focus:outline-none focus:border-primary/50 transition-all font-medium"
                  />
                </div>
                <div className="space-y-3">
                  <label className="text-xs uppercase tracking-widest font-black text-muted-foreground ml-1">Email</label>
                  <input 
                    type="email" 
                    placeholder="you@domain.com"
                    className="w-full bg-white/5 border border-white/5 rounded-2xl px-6 py-5 focus:outline-none focus:border-primary/50 transition-all font-medium"
                  />
                </div>
              </div>
              <div className="space-y-3">
                <label className="text-xs uppercase tracking-widest font-black text-muted-foreground ml-1">Manifesto</label>
                <textarea 
                  rows={5}
                  placeholder="Tell me about your vision..."
                  className="w-full bg-white/5 border border-white/5 rounded-2xl px-6 py-5 focus:outline-none focus:border-primary/50 transition-all resize-none font-medium"
                />
              </div>
              <button 
                className="w-full bg-primary text-black font-black py-6 rounded-2xl flex items-center justify-center gap-3 hover:scale-[1.02] transition-all active:scale-95 shadow-[0_0_30px_rgba(255,184,0,0.2)]"
              >
                Send Inquiry
                <Send size={20} />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

