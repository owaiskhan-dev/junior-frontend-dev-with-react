import React from "react";
import { motion } from "framer-motion";
import { Github, ExternalLink } from "lucide-react";


type Project = {
  title: string;
  image: string;
  desc: string;
  stack: string[];
  github?: string;
  live?: string;
  featured?: boolean;
};

type ProjectCardProps = {
  project: Project;
  index: number;
};

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

function ProjectCard({ project, index }: ProjectCardProps) {
  return (
    <motion.div
      variants={fadeInUp}
      className="group relative"
    >
      <div className="relative aspect-video bg-surfaceHighlight rounded-xl overflow-hidden mb-5 border border-border group-hover:border-accent/50 transition-colors">
        
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity z-10 flex items-center justify-center gap-4">
          
          <a
            href={project.github}
            className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-black hover:scale-110 transition-transform"
            title="View Code"
          >
            <Github size={20} />
          </a>

          <a
            href={project.live}
            className="w-12 h-12 bg-accent rounded-full flex items-center justify-center text-white hover:scale-110 transition-transform"
            title="Live Demo"
          >
            <ExternalLink size={20} />
          </a>

        </div>

        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover filter grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
        />
      </div>

      <div className="flex justify-between items-start">
        <div>
          <h3 className="text-xl font-bold text-white mb-2 group-hover:text-accent transition-colors">
            {project.title}
          </h3>

          <div className="flex flex-wrap gap-2 text-xs font-mono text-secondary mb-3">
            {project.stack.map((tech, i) => (
              <span
                key={i}
                className="bg-surfaceHighlight text-accent/80 px-2 py-1 rounded"
              >
                {tech}
              </span>
            ))}
          </div>

        </div>
      </div>

      <p className="text-secondary text-sm leading-relaxed line-clamp-2">
        {project.desc}
      </p>

    </motion.div>
  );
}

export default ProjectCard;