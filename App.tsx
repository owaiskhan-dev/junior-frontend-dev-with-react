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
import { createRoot } from 'react-dom/client';

import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import WorkSection from './components/WorkSection'; 
import ResumeSection from './components/ResumeSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import ProjectArchive from './components/ProjectArchive';



function App() {
 const [archiveOpen, setArchiveOpen] = useState(false);

  return (
    <div className="bg-bg min-h-screen text-primary font-sans selection:bg-accent/30 selection:text-white overflow-x-hidden">
      <Navbar onOpenArchive={() => setArchiveOpen(true)} />
      
      <main>
        <HeroSection />
        <AboutSection />
        <WorkSection onOpenArchive={() => setArchiveOpen(true)} />
        <ResumeSection />
        <ContactSection />
      </main>

      <Footer />
      
      <AnimatePresence>
        {archiveOpen && (
          <ProjectArchive isOpen={archiveOpen} onClose={() => setArchiveOpen(false)} />
        )}
      </AnimatePresence>
      
      <div className="fixed left-8 bottom-0 w-[1px] h-32 bg-border hidden lg:block z-40"></div>
      <div className="fixed right-8 bottom-0 w-[1px] h-32 bg-border hidden lg:block z-40"></div>
    </div>
  );
};

export default App


