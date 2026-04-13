"use client";

import Image from "next/image";
import { ExternalLink, Terminal, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

interface ProjectCardProps {
  title: string;
  category: string;
  image: string;
  href: string;
  github?: string;
  index: number;
}

export default function ProjectCard({ title, category, image, href, github, index }: ProjectCardProps) {
  const container = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const card = container.current;
    if (!card) return;

    // Entrance animation
    gsap.from(card, {
      y: 100,
      opacity: 0,
      duration: 1,
      delay: index * 0.1,
      ease: "power4.out",
      scrollTrigger: {
        trigger: card,
        start: "top 90%",
      },
    });

    // Hover effects
    card.addEventListener("mouseenter", () => {
      gsap.to(imageRef.current, {
        scale: 1.1,
        duration: 0.6,
        ease: "power2.out",
      });
      gsap.to(contentRef.current, {
        y: -10,
        duration: 0.4,
        ease: "power2.out",
      });
    });

    card.addEventListener("mouseleave", () => {
      gsap.to(imageRef.current, {
        scale: 1,
        duration: 0.6,
        ease: "power2.out",
      });
      gsap.to(contentRef.current, {
        y: 0,
        duration: 0.4,
        ease: "power2.out",
      });
    });
  }, { scope: container });

  return (
    <div 
      ref={container} 
      className="group relative h-[500px] md:h-[600px] rounded-[2rem] overflow-hidden border border-white/5 bg-secondary"
    >
      {/* Background Image */}
      <div ref={imageRef} className="absolute inset-0 transition-transform duration-700">
        <Image 
          src={image || "/p1.png"} 
          alt={title}
          fill
          className="object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
      </div>

      {/* Content */}
      <div ref={contentRef} className="absolute inset-0 p-10 flex flex-col justify-end">
        <div className="space-y-4">
          <p className="inline-block px-3 py-1 rounded-full bg-primary/20 text-primary text-xs font-bold uppercase tracking-widest backdrop-blur-md">
            {category}
          </p>
          <h3 className="text-3xl md:text-5xl font-black text-white tracking-tighter">
            {title}
          </h3>
          
          <div className="flex items-center gap-4 pt-4 opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-500">
            <Link 
              href={href}
              className="flex items-center gap-2 pr-6 py-3 rounded-full text-white font-bold hover:text-primary transition-colors"
            >
              View Case Study
              <ArrowUpRight size={20} />
            </Link>
            {github && (
              <Link 
                href={github}
                className="p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
              >
                <Terminal size={20} />
              </Link>
            )}
          </div>
        </div>
      </div>

      {/* Index Number Overlay - Hidden on small mobile to avoid layout shift */}
      <div className="absolute top-10 right-10 text-white/10 font-black text-6xl md:text-8xl leading-none italic select-none">
        0{index + 1}
      </div>
    </div>
  );
}

