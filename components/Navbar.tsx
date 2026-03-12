import React, { useState, useEffect } from 'react';

import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';

import { 
  
  Code2, 
  
  Menu,
  X
} from 'lucide-react';

function Navbar({ onOpenArchive }: { onOpenArchive?: () => void }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    setMobileMenuOpen(false); // Close mobile menu if open
    
    // Check if we are in archive mode (id passed as prop?)
    // If element exists, scroll to it.
    const element = document.getElementById(id);
    if (element) {
      const offset = 100; // Offset for fixed header
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    } else if (id === 'hero') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const navLinks = [
    { name: 'Home', id: 'hero' },
    { name: 'About', id: 'about' },
    { name: 'Work', id: 'work' },
    { name: 'Resume', id: 'resume' },
  ];

  return (
    <div className="fixed top-4 left-0 right-0 z-50 flex justify-center px-4">
      <nav 
        className={`transition-all duration-300 w-full max-w-6xl flex items-center justify-between ${
          scrolled || mobileMenuOpen
            ? 'py-4 px-8 glass-nav rounded-2xl shadow-2xl shadow-black/50' 
            : 'py-6 px-10 bg-transparent'
        }`}
      >
        {/* Logo */}
        <a href="#hero" onClick={(e) => scrollToSection(e, 'hero')} className="text-xl font-bold tracking-tight text-white flex items-center gap-3 group relative z-50">
          <div className="p-2 bg-white/10 rounded-lg group-hover:bg-accent transition-colors">
             <Code2 size={28} className="text-accent group-hover:text-white transition-colors" />
          </div>
          <span className="font-mono text-white group-hover:text-accent transition-colors hidden sm:inline-block">Frontend Developer</span>
        </a>
        
        {/* Desktop Navigation */}
        <div className="hidden md:flex gap-10 text-base font-medium text-secondary items-center">
          {navLinks.map((link) => (
            <a 
              key={link.name}
              href={`#${link.id}`} 
              onClick={(e) => scrollToSection(e, link.id)} 
              className="hover:text-white transition-colors cursor-pointer"
            >
              {link.name}
            </a>
          ))}
          
          <div className="w-[1px] h-6 bg-white/20"></div>

          <a href="#contact" onClick={(e) => scrollToSection(e, 'contact')} className="text-base font-bold bg-white text-black px-6 py-3 rounded-xl hover:bg-accent hover:text-white transition-colors cursor-pointer shadow-lg hover:shadow-accent/50">
            Contact Me
          </a>
        </div>

        {/* Mobile Menu Toggle Button */}
        <button 
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)} 
          className="md:hidden text-white p-2 relative z-50 hover:bg-white/10 rounded-lg transition-colors"
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>

        {/* Mobile Menu Overlay */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="absolute top-0 left-0 right-0 bg-surfaceHighlight/95 backdrop-blur-xl border border-white/10 p-8 pt-24 rounded-2xl shadow-2xl flex flex-col items-center gap-8 md:hidden"
            >
              {navLinks.map((link) => (
                <a 
                  key={link.name}
                  href={`#${link.id}`} 
                  onClick={(e) => scrollToSection(e, link.id)} 
                  className="text-xl font-medium text-secondary hover:text-white transition-colors"
                >
                  {link.name}
                </a>
              ))}
              <div className="w-12 h-[1px] bg-white/20 my-2"></div>
              <a 
                href="#contact" 
                onClick={(e) => scrollToSection(e, 'contact')} 
                className="text-xl font-bold text-white hover:text-accent transition-colors"
              >
                Contact Me
              </a>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </div>
  );
};
export default Navbar
