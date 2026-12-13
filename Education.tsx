import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap } from 'lucide-react';

const Education: React.FC = () => (
  <section id="education" className="py-24 bg-gray-950/50">
    <div className="max-w-7xl mx-auto px-6">
      <div className="text-center mb-12">
        <h2 className="text-sm font-bold text-indigo-500 uppercase tracking-widest mb-4">Academics</h2>
        <h3 className="text-4xl md:text-5xl font-bold">Educational Journey</h3>
      </div>
      <motion.article initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true}} className="max-w-3xl mx-auto rounded-3xl glass-card p-8 border border-white/5">
        <div className="flex items-start gap-4">
          <div className="p-3 bg-emerald-500/20 text-emerald-500 rounded-2xl"><GraduationCap className="w-6 h-6" /></div>
          <div><h4 className="text-xl font-bold">Diploma in Computer Science and Engineering</h4>
          <p className="text-gray-300 mt-2">Acharya Institute of Technology</p>
          <p className="text-gray-400 mt-2">Completed in 2026</p></div>
        </div>
      </motion.article>
      <motion.article initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true}} className="max-w-3xl mx-auto mt-6 rounded-3xl glass-card p-8 border border-white/5">
        <h4 className="text-xl font-bold">Internship &amp; On-the-job Training</h4>
        <p className="text-gray-300 mt-2">CALLOC Technologies Pvt Ltd · 3 months</p>
        <p className="text-gray-400 mt-2">Training projects: FreshGrocery, portfolio website and Firebase quiz application.</p>
      </motion.article>
    </div>
  </section>
);
export default Education;
