import React, { useState, useEffect } from 'react';
import ProjectCard from './ProjectCard';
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

type Project = {
  title: string;
  image: string;
  desc: string;
  stack: string[];
};

type ProjectCardProps = {
  project: Project;
  index: number;
};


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

const allProjects = [
  { 
  title: 'UrbanEats', 
    desc: 'UrbanEats is a modern and responsive fast-food website designed to showcase meals with a clean and attractive user interface.',
    stack: ['React', 'Tailwind'],
    image: '/1st.png',
    github:"https://github.com/owaiskhan-dev/urban-eats-delivery",
    live: "https://urban-eats-delivery.vercel.app/",
    featured: true
  },
  { 
     title: 'LuxeStay', 
    desc: 'LuxeStay is a luxury house showcase website crafted with HTML, CSS, and JavaScript for an elegant browsing experience.',
    stack: ['HTML', 'CSS', 'JavaScript'],
    image: '/2nd.png',
    github:"https://github.com/owaiskhan-dev/my-frontend",
    live:"https://owaiskhan-dev.github.io/my-frontend/",
    featured: true
  },
  { 
    title: 'AL-GHIZA', 
    desc: 'A modern food website that showcases delicious meals, menus, and an easy way for users to explore and order food online.',
    stack: ['React', 'Tailwind', 'TypeScript'],
    image: '/3rd.png',
    github:"https://github.com/owaiskhan-dev/al-ghiza-frontend",
    live: "https://al-ghiza-frontend.vercel.app/",
    featured: true
  },
  { 
    title: 'BONSAI ZEN', 
    desc: 'A calm and elegant website dedicated to showcasing and exploring beautiful bonsai plants and their natural artistry. 🌿',
    stack: ['React', 'Tailwind', 'TypeScript'],
    image: '/4th.png',
    github:"https://github.com/owaiskhan-dev/bonsai-zen-landingpage",
    live: "https://bonsai-zen-landingpage.vercel.app/",
    featured: true
  },
  { 
    title: 'GREEN HAVEN', 
    desc: 'A refreshing website for discovering and exploring beautiful indoor plants that bring nature and freshness into your living space. 🌱',
    stack: ['React', 'Tailwind', 'TypeScript'],
    image: '/5th.png',
    github:"https://github.com/owaiskhan-dev/green-haven-landingpage",
    live: "https://green-haven-landingpage.vercel.app/",
    featured: false
  },
  { 
    title: 'SunnahSmile', 
    desc: 'A website dedicated to promoting oral hygiene by providing information and products related to teeth brushing and healthy smiles. 🪥😁',
    stack: ['React', 'Tailwind', 'TypeScript'],
    image: '/6th.png',
    github:"https://github.com/owaiskhan-dev/miswaq-brush-landingpage",
    live: "https://miswaq-brush-landingpage.vercel.app/",
    featured: false
  },
  { 
    title: 'CAKLORA', 
    desc: 'A delightful website that showcases delicious cakes and sweet treats for every occasion. 🎂',
    stack: ['React', 'Tailwind', 'TypeScript'],
    image: '/7th.png',
    github:"https://github.com/owaiskhan-dev/landingpage-caklora-frontend",
    live: "https://landingpage-caklora-frontend.vercel.app/",
    featured: false
  },
  { 
    title: 'AL-ASAL GOLD', 
    desc: 'A premium website dedicated to showcasing natural, high-quality honey and its health benefits.',
    stack: ['React', 'Tailwind', 'TypeScript'],
    image: '/8th.png',
    github:"https://github.com/owaiskhan-dev/al-asal-gold-frontend",
    live: "https://al-asal-gold-frontend.vercel.app/",
    featured: false
  },
  { 
    title: 'HOT WOK', 
    desc: 'A fast-food website where users can explore tasty meals and quick bites from an exciting menu. 🍜🍔',
    stack: ['HTML', 'CSS', 'JavaScript'],
    image: '/9th.png',
    github:"https://github.com/owaiskhan-dev/hot-wok",
    live: "https://owaiskhan-dev.github.io/hot-wok/",
    featured: false
  },
  { 
    title: 'Maison Royal', 
    desc: 'A luxury perfume website presenting elegant fragrances and premium scent collections. 🌸✨',
    stack: ['HTML', 'CSS', 'JavaScript'],
    image: '/10th.png',
    github:"https://github.com/owaiskhan-dev/premium-perfume",
    live: "https://owaiskhan-dev.github.io/premium-perfume/",
    featured: false
  },
  { 
    title: 'TODO APP', 
    desc: 'A simple productivity app that helps users organize tasks and manage their daily to-do lists efficiently.',
    stack: ['React', 'Tailwind', 'JavaScript'],
    image: '/11th.png',
    github:"https://github.com/owaiskhan-dev/todolistLocal",
    live: "https://owaiskhan-dev.github.io/todolistLocal/",
    featured: false
  },
  { 
    title: 'Weather App', 
    desc: 'A lightweight app that shows current weather conditions and forecasts for different locations. 🌤️',
    stack: ['React', 'Tailwind', 'JavaScript'],
    image: '/12th.png',
    github:"https://github.com/owaiskhan-dev/weather-app",
    live: "https://owaiskhan-dev.github.io/weather-app/",
    featured: false
  }
];


function WorkSection({ onOpenArchive }: { onOpenArchive: () => void }) {
 // Only show the first 4 projects in the "Featured" section on the home page
  const featuredProjects = allProjects.filter(p => p.featured);

  return (
    <section id="work" className="py-32 container mx-auto px-6">
      <motion.div 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={staggerContainer}
      >
        <motion.div variants={fadeInUp} className="flex items-center gap-4 mb-16">
          <span className="font-mono text-accent">02.</span>
          <h2 className="text-3xl md:text-4xl font-bold text-white">Selected Work</h2>
          <div className="h-[1px] bg-border flex-grow max-w-xs"></div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-x-8 gap-y-16">
          {featuredProjects.map((project, idx) => (
            <ProjectCard key={idx} project={project} index={idx} />
          ))}
        </div>
        
        <motion.div variants={fadeInUp} className="mt-16 text-center">
          <button 
            onClick={onOpenArchive}
            className="inline-flex items-center gap-2 text-accent font-medium hover:underline underline-offset-4 bg-transparent border-none cursor-pointer"
          >
            View Full Project Archive <ArrowRight size={16} />
          </button>
        </motion.div>
      </motion.div>
    </section>
  );
};


export default WorkSection
