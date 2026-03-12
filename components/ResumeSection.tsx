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

function ResumeSection() {
 
  const downloadResume = () => {
    const link = document.createElement("a");
    link.href = "/resume.png"; // 👈 agar PDF ho to resume.pdf
    link.download = "Muhammad_Owais_Khan_Resume.png";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section id="resume" className="py-24 bg-surfaceHighlight/30">
      <div className="container mx-auto px-6">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
          className="max-w-4xl mx-auto text-center"
        >
          <div className="inline-block p-3 rounded-full bg-accent/10 text-accent mb-6">
            <Download size={24} />
          </div>

          <h2 className="text-3xl font-bold text-white mb-4">
            Download Resume
          </h2>

          <p className="text-secondary mb-8 max-w-lg mx-auto">
            Download my latest resume directly.
          </p>

          <div 
            onClick={downloadResume}
            className="bg-surface border border-border rounded-xl p-8 max-w-2xl mx-auto shadow-2xl relative overflow-hidden group hover:border-accent/40 transition-colors cursor-pointer"
          >
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-accent to-purple-500"></div>

            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="text-left">
                <h3 className="text-xl font-bold text-white">
                  Muhammad Owais Khan
                </h3>
                <p className="text-sm text-secondary font-mono">
                  Frontend_Developer.png
                </p>
              </div>

              <button 
                className="bg-white text-black px-6 py-3 rounded-lg font-bold flex items-center gap-2 hover:bg-accent hover:text-white transition-all"
              >
                Download Resume
                <Download size={18} />
              </button>
            </div>

            {/* Watermark */}
            <Code2 className="absolute -bottom-4 -right-4 text-white/5 w-32 h-32 transform rotate-12" />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ResumeSection
