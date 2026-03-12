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

function ContactSection() {
  const contactLinks = [
    {
      text: 'Contact on WhatsApp',
      href: 'https://wa.me/923350293044',
      icon: <MessageCircle size={28} />
    },
    {
      text: 'Mail me',
      href: 'mailto:owaisdevil56@gmail.com',
      icon: <Mail size={28} />
    },
    {
      text: 'Check my LinkedIn',
      href: 'https://www.linkedin.com/in/owais-khan-a87533264/',
      icon: <Linkedin size={28} />
    },
    {
      text: 'See my GitHub',
      href: 'https://github.com/owaiskhan-dev',
      icon: <Github size={28} />
    }
  ];

  return (
    <section id="contact" className="py-32 container mx-auto px-6">
      <motion.div 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={staggerContainer}
        className="max-w-4xl mx-auto text-center"
      >
        <motion.div variants={fadeInUp}>
          <span className="font-mono text-accent mb-4 block">04. What's Next?</span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Get In Touch</h2>
          <p className="text-secondary text-lg mb-12 leading-relaxed max-w-2xl mx-auto">
            I'm currently available for freelance work and full-time positions. 
            Feel free to reach out via any of the platforms below.
          </p>
          
          <div className="grid md:grid-cols-2 gap-6">
            {contactLinks.map((link, idx) => (
              <a 
                key={idx}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between p-6 rounded-xl bg-surfaceHighlight/20 border border-white/5 hover:bg-surfaceHighlight hover:border-accent/40 transition-all duration-300 hover:-translate-y-1 shadow-lg hover:shadow-accent/5"
              >
                <div className="flex items-center gap-5">
                    <div className="w-14 h-14 flex-shrink-0 flex items-center justify-center rounded-full bg-white/5 text-white group-hover:bg-accent group-hover:text-white transition-all duration-300">
                        {link.icon}
                    </div>
                    <span className="text-xl font-bold text-white group-hover:text-accent transition-colors text-left">
                        {link.text}
                    </span>
                </div>
                
                <div className="text-secondary group-hover:text-accent opacity-0 group-hover:opacity-100 transform translate-x-[-10px] group-hover:translate-x-0 transition-all duration-300">
                  <ArrowRight size={24} />
                </div>
              </a>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default ContactSection
