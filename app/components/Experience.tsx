"use client";

import SectionHeader from "./SectionHeader";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useRef } from "react";

const experiences = [
  {
    role: "Senior Full Stack Developer",
    company: "MetaVerse Solutions",
    period: "2022 - Present",
    desc: "Architecting immersive high-performance web applications using Next.js 16 and GSAP."
  },
  {
    role: "Creative Director",
    company: "Studio Delta",
    period: "2020 - 2022",
    desc: "Directed the technical vision for interactive campaign websites and high-end brand experiences."
  },
  {
    role: "Lead Frontend Engineer",
    company: "Pixel Perfect",
    period: "2018 - 2020",
    desc: "Engineered scalable design systems and robust frontend architectures for enterprise clients."
  }
];

export default function Experience() {
  const lineRef = useRef<HTMLDivElement>(null);
  const container = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.fromTo(
      lineRef.current,
      { scaleY: 0 },
      {
        scaleY: 1,
        ease: "none",
        scrollTrigger: {
          trigger: ".experience-container",
          start: "top 60%",
          end: "bottom 60%",
          scrub: true,
        },
      }
    );

    gsap.from(".exp-item", {
      x: -30,
      opacity: 0,
      duration: 1,
      stagger: 0.3,
      ease: "power4.out",
      scrollTrigger: {
        trigger: ".experience-container",
        start: "top 80%",
      },
    });
  }, { scope: container });

  return (
    <section ref={container} id="experience" className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <SectionHeader 
          badge="Professional Timeline"
          title="THE JOURNEY."
          subtitle="A career defined by technical precision and creative problem solving."
        />

        <div className="experience-container relative max-w-5xl mx-auto">
          {/* Vertical Line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-white/5 -translate-x-1/2" />
          <div 
            ref={lineRef} 
            className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-primary -translate-x-1/2 origin-top shadow-[0_0_10px_rgba(255,184,0,0.5)]" 
          />

          <div className="space-y-20">
            {experiences.map((exp, i) => (
              <div 
                key={i} 
                className={`exp-item relative flex flex-col md:flex-row gap-8 md:gap-12 pl-10 md:pl-0 ${
                  i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                {/* Dot */}
                <div className="absolute left-[-11px] md:left-1/2 top-2 w-3 h-3 rounded-full bg-primary z-10 -translate-x-1/2 shadow-[0_0_15px_rgba(255,184,0,0.8)]" />
                
                <div className={`flex-1 ${i % 2 === 0 ? "md:text-right" : "md:text-left"}`}>
                  <h3 className="text-xl sm:text-2xl md:text-3xl font-black text-white">{exp.role}</h3>
                  <p className="text-primary font-bold text-base md:text-lg mb-1 md:mb-2">{exp.company}</p>
                  <p className="text-muted-foreground text-[10px] md:text-sm uppercase tracking-[0.2em] font-bold">{exp.period}</p>
                </div>
                
                <div className="hidden md:block w-24" />
                
                <div className="flex-1 glass p-6 md:p-10 rounded-[1.5rem] md:rounded-[2rem] border border-white/5 hover:border-primary/20 transition-all">
                  <p className="text-muted-foreground text-base md:text-lg leading-relaxed italic">
                    "{exp.desc}"
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

