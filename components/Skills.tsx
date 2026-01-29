
import React from 'react';
import { motion } from 'framer-motion';
import { HARD_SKILLS, SOFT_SKILLS } from '../constants';

const Skills: React.FC = () => {
  return (
    <section id="skills" className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm font-bold text-indigo-500 uppercase tracking-widest mb-4"
          >
            Expertise
          </motion.h2>
          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold"
          >
            Skills & Capabilities
          </motion.h3>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Hard Skills */}
          <div>
            <h4 className="text-xl font-bold mb-8 flex items-center gap-2 text-white">
              <span className="w-8 h-8 rounded-lg bg-indigo-500/20 flex items-center justify-center text-indigo-500 text-sm">01</span>
              Technical Proficiency
            </h4>
            <div className="space-y-6">
              {HARD_SKILLS.map((skill, idx) => (
                <motion.div
                  key={skill.name}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                >
                  <div className="flex justify-between mb-2">
                    <span className="font-semibold text-gray-300 flex items-center gap-3">
                      {skill.icon}
                      {skill.name}
                    </span>
                    <span className="text-gray-500 font-mono text-sm">{skill.level}%</span>
                  </div>
                  <div className="h-1.5 w-full bg-gray-800 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: 0.2 }}
                      className="h-full bg-gradient-to-r from-indigo-600 to-emerald-500 rounded-full"
                    />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Soft Skills */}
          <div>
            <h4 className="text-xl font-bold mb-8 flex items-center gap-2 text-white">
              <span className="w-8 h-8 rounded-lg bg-emerald-500/20 flex items-center justify-center text-emerald-500 text-sm">02</span>
              Core Competencies
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {SOFT_SKILLS.map((skill, idx) => (
                <motion.div
                  key={skill.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.2 }}
                  className="p-6 rounded-2xl glass-card hover:border-white/20 transition-colors"
                >
                  <div className="mb-4 p-3 w-fit rounded-xl bg-gray-800 text-emerald-500">
                    {skill.icon}
                  </div>
                  <h5 className="font-bold text-lg mb-3">{skill.name}</h5>
                  <ul className="space-y-2">
                    {skill.details.map((detail, i) => (
                      <li key={i} className="text-sm text-gray-400 flex items-start gap-2">
                        <span className="mt-1.5 w-1 h-1 rounded-full bg-indigo-500 shrink-0" />
                        {detail}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
