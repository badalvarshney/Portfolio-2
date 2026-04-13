"use client";

import Image from "next/image";
import SectionHeader from "./SectionHeader";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useRef } from "react";

export default function About() {
  const container = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.from(".about-img", {
      scale: 1.2,
      opacity: 0,
      duration: 1.5,
      ease: "power4.out",
      scrollTrigger: {
        trigger: ".about-img",
        start: "top 80%",
      },
    });

    gsap.from(".about-text > *", {
      y: 50,
      opacity: 0,
      duration: 1,
      stagger: 0.2,
      ease: "power3.out",
      scrollTrigger: {
        trigger: ".about-text",
        start: "top 80%",
      },
    });
  }, { scope: container });

  return (
    <section ref={container} id="about" className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <SectionHeader 
          badge="Brand Story"
          title="MEET THE MIND."
          subtitle="A fusion of creative direction and technical excellence in modern development."
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div className="about-img relative aspect-square rounded-[3rem] overflow-hidden border border-white/5 order-2 lg:order-1">
            <Image 
              src="/avatar.png"
              alt="Creative Mind"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-80" />
          </div>

          <div className="about-text space-y-8 order-1 lg:order-2">
            <h3 className="text-2xl md:text-3xl font-black text-white leading-tight">
              My mission is to create <span className="text-primary italic">memorable</span> digital products that push the boundaries of what's possible on the web.
            </h3>
            
            <p className="text-muted-foreground text-lg md:text-xl leading-relaxed">
              Based in the digital frontier, I specialize in architecting high-performance applications with a relentless focus on aesthetics. For me, code is the canvas and logic is the brush.
            </p>

            <div className="grid grid-cols-2 gap-8 pt-6">
              {[
                { label: "Design Direction", value: "Aesthetics first approach" },
                { label: "Full-stack Logic", value: "Complex systems engineered" },
                { label: "Animation Flow", value: "GSAP Masterclass" },
                { label: "Performance", value: "Zero-latency focus" },
              ].map((item, i) => (
                <div key={i} className="space-y-1">
                  <p className="text-xs uppercase tracking-widest text-primary font-bold">{item.label}</p>
                  <p className="text-white font-medium">{item.value}</p>
                </div>
              ))}
            </div>

            <button className="px-8 py-4 border border-white/10 rounded-full font-bold hover:bg-white/5 transition-colors">
              Read My Philosophy
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

