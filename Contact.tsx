
import React from 'react';
import { motion } from 'framer-motion';
import { PERSONAL_DATA } from '../constants';
import { Mail, Github } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-sm font-bold text-indigo-500 uppercase tracking-widest mb-4">Contact</h2>
            <h3 className="text-4xl font-bold mb-6">Let's work together.</h3>
            <p className="text-gray-400 text-lg mb-10 max-w-md mx-auto">
              Whether you have a question or just want to say hi, I'll try my best to get back to you!
            </p>

            <div className="space-y-6 flex justify-center">
              <a 
                href={`mailto:${PERSONAL_DATA.email}`}
                className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/5 hover:border-indigo-500/50 transition-all group w-full sm:w-fit"
              >
                <div className="p-3 bg-indigo-500/10 text-indigo-500 rounded-xl group-hover:bg-indigo-500 group-hover:text-white transition-all">
                  <Mail className="w-6 h-6" />
                </div>
                <div className="pr-4 text-left">
                  <p className="text-xs text-gray-500 uppercase font-bold tracking-tight">Email Me</p>
                  <p className="text-gray-200 font-medium break-all">{PERSONAL_DATA.email}</p>
                </div>
              </a>
            </div>

            <div className="mt-12 flex items-center justify-center gap-4">
              <a href={PERSONAL_DATA.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile" className="p-3 rounded-xl bg-gray-900 text-gray-400 hover:text-white border border-white/5 transition-colors flex items-center gap-2">
                <Github className="w-5 h-5" /> GitHub
              </a>
            </div>
          </motion.div>


        </div>
      </div>
    </section>
  );
};

export default Contact;
