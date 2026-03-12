import React, { useState, useEffect } from 'react';

import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';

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

function ProjectArchive({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
 useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
    return () => { document.body.style.overflow = 'auto'; };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <motion.div 
      initial={{ opacity: 0, y: "100%" }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: "100%" }}
      transition={{ duration: 0.5, ease: "easeInOut" }}
      className="fixed inset-0 z-[100] bg-bg overflow-y-auto"
    >
      <div className="min-h-screen container mx-auto px-6 py-12">
        <div className="flex items-center justify-between mb-16">
           <button 
             onClick={onClose}
             className="flex items-center gap-2 text-secondary hover:text-accent transition-colors group"
           >
             <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
             <span className="font-mono text-sm">Back to Home</span>
           </button>
           <div className="font-mono text-xs text-secondary/50 uppercase tracking-widest">
              Archive
           </div>
        </div>

        <div className="max-w-4xl mb-16">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">Project Archive</h1>
          <p className="text-xl text-secondary">
             A complete list of things I've built, learned from, and shipped.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 pb-20">
          {allProjects.map((project, idx) => (
             <motion.div
               key={idx}
               initial={{ opacity: 0, y: 20 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ delay: idx * 0.05 }}
               className="group flex flex-col bg-surfaceHighlight/20 border border-white/5 rounded-xl overflow-hidden hover:border-accent/30 transition-colors h-full"
             >
                <div className="relative aspect-[4/3] overflow-hidden bg-surfaceHighlight">
                   <img 
                      src={project.image} 
                      alt={project.title} 
                      className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700" 
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-bg to-transparent opacity-80"></div>
                </div>

                <div className="p-6 flex flex-col flex-grow">
                   <div className="flex items-center justify-between mb-4">
                      <h3 className="text-xl font-bold text-white group-hover:text-accent transition-colors">{project.title}</h3>
                      <div className="flex gap-3">
                         <a href={project.github} className="text-secondary hover:text-white transition-colors" title="GitHub"><Github size={18} /></a>
                         <a href={project.live} className="text-secondary hover:text-white transition-colors" title="Live Link"><ExternalLink size={18} /></a>
                      </div>
                   </div>
                   
                   <p className="text-secondary text-sm leading-relaxed mb-6 flex-grow">
                      {project.desc}
                   </p>

                   <div className="flex flex-wrap gap-2 mt-auto">
                      {project.stack.map((tech, i) => (
                        <span key={i} className="text-xs font-mono text-accent/80 bg-accent/5 px-2 py-1 rounded">
                           {tech}
                        </span>
                      ))}
                   </div>
                </div>
             </motion.div>
          ))}
        </div>

        <div className="text-center pt-20 border-t border-white/5">
           <p className="text-secondary text-sm">End of Archive</p>
        </div>
      </div>
    </motion.div>
  );
};

export default ProjectArchive
