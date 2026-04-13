"use client";

import Image from "next/image";
import AnimatedText from "./AnimatedText";
import { ArrowRight, Terminal, Globe, Share2 } from "lucide-react";
import Link from "next/link";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useRef } from "react";

export default function Hero() {
  const container = useRef<HTMLDivElement>(null);
  const avatarRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    // Reveal main layout
    const tl = gsap.timeline();
    tl.from(".hero-content > *", {
      y: 100,
      opacity: 0,
      duration: 1.2,
      stagger: 0.2,
      ease: "power4.out",
    }, 0.5);

    tl.from(".hero-image", {
      x: 100,
      opacity: 0,
      duration: 1.5,
      ease: "power4.out",
    }, 0.5);

    // Mouse parallax for avatar
    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      const xPos = (clientX / window.innerWidth - 0.5) * 40;
      const yPos = (clientY / window.innerHeight - 0.5) * 40;

      gsap.to(avatarRef.current, {
        x: xPos,
        y: yPos,
        duration: 1,
        ease: "power2.out",
      });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, { scope: container });

  return (
    <section ref={container} id="home" className="relative min-h-[110vh] flex items-center overflow-hidden">
      <div className="container mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

        {/* Left Side: Content */}
        <div className="hero-content relative z-10 space-y-8">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/20 bg-primary/5 text-primary text-sm font-bold tracking-widest uppercase">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            Available for Projects
          </div>

          <h1 className="text-5xl sm:text-7xl md:text-8xl font-black tracking-tighter leading-[0.9]">
            <span className="block text-white">DESIGNING</span>
            <span className="block text-primary italic">FUTURE</span>
            <span className="block text-white">DIGITAL.</span>
          </h1>

          <p className="max-w-xl text-muted-foreground text-lg md:text-2xl font-medium leading-relaxed">
            I build <span className="text-white">high-end digital experiences</span> that blend aesthetic beauty with complex technical engineering.
          </p>

          <div className="flex flex-col sm:flex-row items-start gap-6 pt-4">
            <Link
              href="#projects"
              className="group flex items-center gap-3 px-10 py-5 bg-primary text-black rounded-full font-black text-lg hover:scale-105 transition-transform"
            >
              Explore My Work
              <ArrowRight size={24} className="group-hover:translate-x-2 transition-transform" />
            </Link>

            <div className="flex items-center gap-6 pl-4 pt-5">
              {[
                { icon: <Terminal size={24} />, href: "#" },
                { icon: <Globe size={24} />, href: "#" },
                { icon: <Share2 size={24} />, href: "#" },
              ].map((social, i) => (
                <Link
                  key={i}
                  href={social.href}
                  className="text-muted-foreground hover:text-white hover:scale-110 transition-all"
                >
                  {social.icon}
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Right Side: Image Parallax */}
        <div className="hero-image relative hidden lg:block">
          <div className="relative w-full aspect-[4/5] rounded-[2rem] overflow-hidden border border-white/5 shadow-2xl">
            <div ref={avatarRef} className="absolute inset-0 scale-110">
              <Image
                src="/avatar.png"
                alt="Profile Avatar"
                fill
                className="object-cover"
                priority
              />
            </div>
            {/* Gloss Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-60" />
            <div className="absolute inset-0 border-[20px] border-white/5 rounded-[2rem] pointer-events-none" />
          </div>

          {/* Floating Element */}
          <div className="absolute -bottom-10 -left-10 glass p-8 rounded-3xl animate-bounce-slow">
            <p className="text-primary font-black text-4xl leading-none">120+</p>
            <p className="text-muted-foreground text-sm uppercase tracking-widest font-bold">Projects Complete</p>
          </div>
        </div>

      </div>

      {/* Decorative Blur */}
      <div className="absolute top-1/4 -right-20 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[120px] -z-10" />
      <div className="absolute -bottom-20 -left-20 w-[400px] h-[400px] bg-purple-500/5 rounded-full blur-[100px] -z-10" />
    </section>
  );
}

