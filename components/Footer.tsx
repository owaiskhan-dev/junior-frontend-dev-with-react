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

function Footer() {
  return (
      <footer className="py-8 bg-black text-center text-sm text-secondary font-mono">
        <p className="mb-2">Designed & Built by Muhammad Owais Khan</p>
        <div className="flex justify-center gap-4 mt-4">
          <a href="https://github.com/owaiskhan-dev" target="_blank" rel="noreferrer" className="hover:text-accent transition-colors"><Github size={16} /></a>
          <a href="https://www.linkedin.com/in/owais-khan-a87533264/" target="_blank" rel="noreferrer" className="hover:text-accent transition-colors"><Linkedin size={16} /></a>
          <a href="mailto:owaisdevil56@gmail.com" className="hover:text-accent transition-colors"><Mail size={16} /></a>
          <a href="https://wa.me/923350293044" target="_blank" rel="noreferrer" className="hover:text-accent transition-colors"><MessageCircle size={16} /></a>
        </div>
      </footer>
    );
  };
export default Footer
