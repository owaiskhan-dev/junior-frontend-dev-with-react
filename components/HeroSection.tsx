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


// --- Animations ---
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

function HeroSection() {
const scrollToWork = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const element = document.getElementById('work');
    if (element) {
      const offset = 100;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  const scrollToContact = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const element = document.getElementById('contact');
    if (element) {
      const offset = 100;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-bg">
      {/* Background Decor - clean and subtle */}
      <div className="absolute inset-0 bg-grid opacity-20 pointer-events-none"></div>
      
      <div className="container mx-auto px-6 lg:px-12 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          
          {/* Left Side: Content */}
          <motion.div 
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="flex flex-col items-start text-left order-1"
          >
            <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 text-accent border border-accent/20 mb-6">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-accent"></span>
              </span>
              <span className="text-sm font-mono font-medium tracking-wide">Available for Hire</span>
            </motion.div>
            
            <motion.h1 variants={fadeInUp} className="text-4xl md:text-6xl lg:text-7xl font-bold text-white tracking-tight leading-tight mb-6">
              Hi, I'm <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-secondary to-secondary/50">
                Muhammad Owais
              </span>
            </motion.h1>
            
            <motion.p variants={fadeInUp} className="text-lg text-secondary max-w-xl leading-relaxed mb-8">
              A professional <strong>Frontend React Developer</strong> focused on crafting clean, accessible, and high-performance web experiences. 
              I turn complex problems into simple, beautiful, and intuitive designs.
            </motion.p>
            
            <motion.div variants={fadeInUp} className="flex flex-wrap gap-4">
              <a 
                href="#work" 
                onClick={scrollToWork}
                className="bg-white text-black px-8 py-3.5 rounded-full font-semibold hover:bg-accent hover:text-white transition-all shadow-lg hover:shadow-accent/25 flex items-center gap-2 cursor-pointer"
              >
                View Projects <ArrowRight size={18} />
              </a>
              <a 
                href="#contact" 
                onClick={scrollToContact}
                className="px-8 py-3.5 rounded-full border border-border text-white font-medium hover:bg-surfaceHighlight transition-colors cursor-pointer"
              >
                Contact Me
              </a>
            </motion.div>
          </motion.div>

          {/* Right Side: Circular Profile Image */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="flex justify-center lg:justify-end relative order-2"
          >
             {/* Decorative Circles behind */}
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[140%] h-[140%] border border-white/5 rounded-full pointer-events-none"></div>
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[110%] h-[110%] border border-white/10 rounded-full pointer-events-none"></div>

             {/* Main Image Container */}
             <div className="relative w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 rounded-full p-2 border border-white/10 bg-surfaceHighlight/30 backdrop-blur-sm shadow-2xl">
                <div className="w-full h-full rounded-full overflow-hidden relative z-10 group">
                  <img 
                    src="/img.png" 
                    alt="Profile" 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                </div>
                
                {/* Optional floating badge attached to circle */}
                <div className="absolute bottom-4 right-4 md:bottom-10 md:right-0 bg-surface border border-border p-3 rounded-2xl shadow-xl flex items-center gap-3 z-20">
                   <div className="bg-accent/20 p-2 rounded-full">
                     <Code2 size={20} className="text-accent"/>
                   </div>
                   <div>
                     <div className="text-xs text-secondary font-mono">Stack</div>
                     <div className="text-sm font-bold text-white">React.js</div>
                   </div>
                </div>
             </div>
          </motion.div>
        </div>

        {/* Side Icons (WhatsApp & Email) */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 1.2, duration: 0.8 }}
          className="absolute right-0 lg:right-4 top-1/2 -translate-y-1/2 flex flex-col gap-4 z-20 hidden lg:flex"
        >
           <a 
             href="https://wa.me/923350293044" 
             target="_blank" 
             rel="noopener noreferrer"
             className="group p-3 bg-surfaceHighlight/50 backdrop-blur-md border border-white/10 rounded-full text-secondary hover:text-[#25D366] hover:bg-white/5 hover:border-[#25D366]/50 transition-all duration-300 shadow-lg"
             title="WhatsApp"
           >
             <MessageCircle size={20} className="group-hover:scale-110 transition-transform" />
           </a>
           <a 
             href="mailto:owaisdevil56@gmail.com" 
             className="group p-3 bg-surfaceHighlight/50 backdrop-blur-md border border-white/10 rounded-full text-secondary hover:text-accent hover:bg-white/5 hover:border-accent/50 transition-all duration-300 shadow-lg"
             title="Email"
           >
             <Mail size={20} className="group-hover:scale-110 transition-transform" />
           </a>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5, duration: 1, ease: "easeOut" }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 z-20 cursor-pointer"
          onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
        >
          <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-secondary/70">Scroll Down</span>
          
          {/* Animated Mouse/Scroll Icon */}
          <div className="w-6 h-10 rounded-full border-2 border-secondary/30 flex justify-center pt-2 p-1 relative shadow-[0_0_15px_rgba(59,130,246,0.2)]">
            <motion.div 
              animate={{ 
                y: [0, 12, 0],
                opacity: [1, 0, 1] 
              }}
              transition={{ 
                duration: 2, 
                repeat: Infinity, 
                ease: "easeInOut" 
              }}
              className="w-1 h-2 bg-accent rounded-full"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection
