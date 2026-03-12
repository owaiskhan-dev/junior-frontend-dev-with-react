import React, { useState, useEffect } from 'react';

import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { jsPDF } from 'jspdf';
import { 
  ArrowRight, 
  Github, 
  Linkedin, 
  Mail, 
  Code2, 
  Terminal,
  Cpu,
  Globe,
  ExternalLink,
  Download,
  ChevronDown,
  Bot,
  Laptop,
  Menu,
  X,
  ArrowLeft,
  LayoutGrid,
  MessageCircle,
  Phone,
  MapPin,
  Book,
  Award,
  User
} from 'lucide-react';

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

function AboutSection() {
 const stats = [
    { label: 'Years Experience', value: '1.5' },
    { label: 'Projects Completed', value: '15+' },
    { label: 'Tech Stack', value: 'React+' },
  ];

  const technologies = [
    "HTML5", "CSS3", "JavaScript", "React.js", 
    "Tailwind CSS", "Framer Motion", "Python (Basic)", "FastAPI (Learning)"
  ];

  return (
    <section id="about" className="py-32 bg-surface relative">
      <div className="container mx-auto px-6">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="max-w-4xl"
        >
          <motion.div variants={fadeInUp} className="flex items-center gap-4 mb-8">
            <span className="font-mono text-accent">01.</span>
            <h2 className="text-3xl md:text-4xl font-bold text-white">About Me</h2>
            <div className="h-[1px] bg-border flex-grow max-w-xs"></div>
          </motion.div>

          <div className="grid md:grid-cols-12 gap-12">
            <motion.div variants={fadeInUp} className="md:col-span-7">
              <p className="text-secondary text-lg leading-relaxed mb-6">
                I am <span className="text-white font-medium">Muhammad Owais Khan</span>, a dedicated Frontend Developer with 1.5 years of hands-on experience. I specialize in building pixel-perfect, responsive websites using <span className="text-accent">React.js and Tailwind CSS</span>.
              </p>
              <p className="text-secondary text-lg leading-relaxed mb-8">
                While my primary professional focus is Frontend Development, I am actively broadening my skillset by studying <span className="text-white">Agentic AI and Python/FastAPI</span>. This unique combination allows me to approach web development with a future-forward perspective, understanding how AI can integrate with modern user interfaces.
              </p>
              
              <div className="mb-8">
                <h3 className="text-white font-medium mb-4 flex items-center gap-2">
                  <Terminal size={18} className="text-accent" />
                  <span>Technical Arsenal</span>
                </h3>
                <div className="flex flex-wrap gap-x-8 gap-y-3 font-mono text-sm text-secondary">
                  {technologies.map((tech, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <span className="text-accent">▹</span> {tech}
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
            
            <motion.div variants={fadeInUp} className="md:col-span-5">
              <div className="grid grid-cols-1 gap-4">
                {stats.map((stat, idx) => (
                  <div key={idx} className="glass-panel p-6 rounded-lg border border-border hover:border-accent/30 transition-colors">
                    <span className="block text-2xl font-bold text-white mb-1">{stat.value}</span>
                    <span className="text-sm text-secondary font-mono uppercase tracking-wider">{stat.label}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

interface Project {
  title: string;
  desc: string;
  stack: string[];
  image: string;
}


export default AboutSection
