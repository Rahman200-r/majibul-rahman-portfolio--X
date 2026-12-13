import React from 'react';
import { motion } from 'framer-motion';
import { Github } from 'lucide-react';
import { PROJECTS } from '../constants';

const Projects: React.FC = () => (
  <section id="projects" className="py-24">
    <div className="max-w-7xl mx-auto px-6">
      <div className="text-center mb-12"><h2 className="text-sm font-bold text-indigo-500 uppercase tracking-widest mb-4">My Work</h2><h3 className="text-4xl md:text-5xl font-bold">Selected Projects</h3></div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {PROJECTS.map(project => <motion.article key={project.name} initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true}} className="glass-card p-6 rounded-2xl flex flex-col gap-4">
          <h4 className="text-xl font-bold">{project.name}</h4><p className="text-gray-400">{project.description}</p>
          <div className="flex flex-wrap gap-2">{project.stack.map(tech => <span key={tech} className="text-xs text-indigo-300 bg-indigo-500/10 rounded-full px-3 py-1">{tech}</span>)}</div>
          <a href={project.url} target="_blank" rel="noopener noreferrer" className="mt-auto flex items-center gap-2 text-indigo-400 font-semibold hover:text-white"><Github className="w-5 h-5" /> View source <span className="sr-only">for {project.name}</span></a>
        </motion.article>)}
      </div>
    </div>
  </section>
);
export default Projects;
