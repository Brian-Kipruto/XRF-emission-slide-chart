import React from 'react';
import { Github, Linkedin, Globe, Instagram, Mail, ChevronRight } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0f0f0f] text-slate-400 border-t border-slate-800/50 pt-16 pb-8 text-sm">
      <div className="container mx-auto px-6 max-w-6xl">
        
        {/* Top Section: The 3 Columns */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          
          {/* Column 1: Brand & About (Takes up 2 columns on desktop) */}
          <div className="md:col-span-2 space-y-4">
            <h4 className="text-white text-xl font-bold tracking-tight">Brian Kipruto</h4>
            <p className="text-slate-500 leading-relaxed max-w-sm">
              MSc. Nuclear Science & Technology student specializing in computational physics 
              and radiation simulation. Building tools to bridge the gap between theory and application.
            </p>
            <div className="flex gap-4 pt-2">
              <SocialIcon href="https://github.com/Brian-Kipruto" icon={<Github size={18} />} />
              <SocialIcon href="https://www.linkedin.com/in/brian-kipruto/" icon={<Linkedin size={18} />} />
              <SocialIcon href="https://www.instagram.com/brian__kipruto/" icon={<Instagram size={18} />} />
              <SocialIcon href="https://brian-kipruto.byteanza.com/" icon={<Globe size={18} />} />
            </div>
          </div>

          
          <div className="space-y-4">
            <h5 className="text-white font-semibold text-base">Explore</h5>
            <ul className="space-y-3">
              <FooterLink text="" />
              <FooterLink text="" />
              <FooterLink text="" />
              <FooterLink text="" />
            </ul>
          </div>

          {/* Column 3: Contact Action */}
          <div className="space-y-4">
            <h5 className="text-white font-semibold text-base">Let's Connect</h5>
            <p className="text-slate-500 text-sm">
              Open to collaborations on Geant4 simulations and nuclear engineering projects.
            </p>
            <a 
              href="#"
              className="inline-flex items-center gap-2 bg-purple-600 hover:bg-purple-500 text-white px-6 py-3 rounded-lg font-medium transition-all transform hover:scale-105 shadow-lg shadow-purple-500/20"
            >
              <Mail size={16} />
              Contact Me
            </a>
          </div>

        </div>

        {/* Bottom Section: Separator & Copyright */}
        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-slate-600 text-xs">
            © {currentYear} Brian Kipruto. All rights reserved.
          </p>
          <p className="text-slate-700 text-xs flex items-center gap-1">
            Built with React & Tailwind
          </p>
        </div>

      </div>
    </footer>
  );
};

// --- Helper Components ---

// 1. Social Icon Circle
const SocialIcon = ({ href, icon }) => (
  <a 
    href={href} 
    target="_blank" 
    rel="noopener noreferrer"
    className="w-8 h-8 flex items-center justify-center rounded-full bg-slate-800 text-slate-400 hover:bg-purple-600 hover:text-white transition-all duration-300"
  >
    {icon}
  </a>
);

// 2. Text Link with subtle arrow effect
const FooterLink = ({ text }) => (
  <li>
    <a href="#" className="group flex items-center gap-2 hover:text-purple-400 transition-colors duration-200">
      <ChevronRight size={12} className="text-slate-600 group-hover:text-purple-500 transition-colors" />
      {text}
    </a>
  </li>
);

export default Footer;