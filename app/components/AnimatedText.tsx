"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface AnimatedTextProps {
  text: string;
  className?: string;
  type?: "words" | "chars" | "lines";
  delay?: number;
}

export default function AnimatedText({ text, className = "", type = "chars", delay = 0 }: AnimatedTextProps) {
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!textRef.current) return;

    const el = textRef.current;
    
    // Simplistic split text implementation for GSAP
    // In a real production app, one might use SplitText (GSAP Club)
    // Here we use standard DOM manipulation for compatibility.
    
    const items = type === "chars" ? text.split("") : text.split(" ");
    el.innerHTML = items
      .map((item) => `<span class="inline-block translate-y-[110%] opacity-0">${item === " " ? "&nbsp;" : item}</span>`)
      .join("");

    const spans = el.querySelectorAll("span");

    gsap.to(spans, {
      y: 0,
      opacity: 1,
      duration: 1,
      delay,
      stagger: type === "chars" ? 0.02 : 0.05,
      ease: "power4.out",
      scrollTrigger: {
        trigger: el,
        start: "top 90%",
      },
    });
  }, [text, type, delay]);

  return (
    <div ref={textRef} className={`reveal-text ${className}`}>
      {text}
    </div>
  );
}
