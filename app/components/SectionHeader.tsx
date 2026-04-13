"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

interface SectionHeaderProps {
  title: string;
  subtitle: string;
  badge: string;
}

export default function SectionHeader({ title, subtitle, badge }: SectionHeaderProps) {
  const container = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.from(".header-reveal", {
      y: 50,
      opacity: 0,
      duration: 1,
      stagger: 0.2,
      ease: "power4.out",
      scrollTrigger: {
        trigger: container.current,
        start: "top 85%",
      },
    });
  }, { scope: container });

  return (
    <div ref={container} className="mb-20">
      <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/20 bg-primary/5 text-primary text-xs font-bold tracking-widest uppercase mb-6 header-reveal">
        {badge}
      </div>
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
        <h2 className="text-4xl sm:text-6xl md:text-7xl font-black tracking-tighter leading-none header-reveal">
          {title}
        </h2>
        <p className="max-w-md text-muted-foreground text-base md:text-lg header-reveal pb-2">
          {subtitle}
        </p>
      </div>
      <div className="w-full h-px bg-white/5 mt-12 header-reveal" />
    </div>
  );
}
