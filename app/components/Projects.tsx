"use client";

import SectionHeader from "./SectionHeader";
import ProjectCard from "./ProjectCard";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

const projects = [
  {
    title: "NEURAL NEXUS",
    category: "AI INFRASTRUCTURE",
    image: "/p1.png",
    href: "#",
    github: "#"
  },
  {
    title: "AETHER STUDIO",
    category: "BRAND ARCHITECTURE",
    image: "/p2.png",
    href: "#",
    github: "#"
  },
  {
    title: "QUANTUM DASH",
    category: "DATA VISUALIZATION",
    image: "/p1.png",
    href: "#",
    github: "#"
  },
  {
    title: "VELOCITY GEAR",
    category: "E-COMMERCE ENGINE",
    image: "/p2.png",
    href: "#",
    github: "#"
  }
];

export default function Projects() {
  return (
    <section id="projects" className="py-24 bg-white/[0.01]">
      <div className="container mx-auto px-6">
        <SectionHeader 
          badge="Selected Works"
          title="THE ARCHIVE."
          subtitle="A curated selection of high-impact digital products engineered for excellence."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {projects.map((project, i) => (
            <ProjectCard key={i} {...project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

