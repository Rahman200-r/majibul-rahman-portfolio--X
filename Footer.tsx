
import React from 'react';
import { PERSONAL_DATA } from '../constants';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-12 border-t border-white/5 bg-gray-950">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
        <div>
          <span className="text-xl font-bold text-white tracking-tight">
            MR
          </span>
        </div>
        
        <p className="text-gray-500 text-sm">
          © {currentYear} {PERSONAL_DATA.name}. Built with React & Tailwind CSS.
        </p>

        <div className="flex flex-wrap justify-center items-center gap-6">
          <a href="#about" className="text-xs font-bold uppercase tracking-widest text-gray-500 hover:text-white transition-colors">About</a>
          <a href="#skills" className="text-xs font-bold uppercase tracking-widest text-gray-500 hover:text-white transition-colors">Skills</a>
          <a href="#projects" className="text-xs font-bold uppercase tracking-widest text-gray-500 hover:text-white transition-colors">Projects</a>
          <a href="#contact" className="text-xs font-bold uppercase tracking-widest text-gray-500 hover:text-white transition-colors">Contact</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
