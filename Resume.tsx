import React from 'react';
import { PERSONAL_DATA, HARD_SKILLS } from '../constants';

const Resume: React.FC = () => (
  <section id="resume" className="py-24 bg-gray-950/50">
    <div className="max-w-3xl mx-auto px-6">
      <div className="text-center mb-10">
        <h2 className="text-sm font-bold text-indigo-500 uppercase tracking-widest mb-4">Career profile</h2>
        <h3 className="text-4xl md:text-5xl font-bold">Resume</h3>
      </div>
      <article className="glass-card rounded-3xl p-8 space-y-6">
        <div>
          <h4 className="text-3xl font-bold">{PERSONAL_DATA.name}</h4>
          <p className="text-indigo-400 mt-2">Aspiring Web Developer</p>
          <p className="text-gray-300 mt-3">{PERSONAL_DATA.shortIntro}</p>
        </div>
        <div className="border-t border-white/10 pt-5">
          <h5 className="text-xl font-bold mb-2">Education</h5>
          <p>Diploma in Computer Science and Engineering</p>
          <p className="text-gray-400">Acharya Institute of Technology · 2026</p>
        </div>
        <div className="border-t border-white/10 pt-5">
          <h5 className="text-xl font-bold mb-2">Internship &amp; On-the-job Training</h5>
          <p>CALLOC Technologies Pvt Ltd · 3 months</p>
          <p className="text-gray-400 mt-2">Training projects: FreshGrocery, portfolio website and Firebase quiz application.</p>
        </div>
        <div className="border-t border-white/10 pt-5">
          <h5 className="text-xl font-bold mb-3">Technical Skills</h5>
          <div className="flex flex-wrap gap-2">{HARD_SKILLS.map(skill => <span key={skill.name} className="px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-200 text-sm">{skill.name}</span>)}</div>
        </div>
        <div className="flex flex-wrap gap-4 pt-2">
          <a href={PERSONAL_DATA.github} target="_blank" rel="noopener noreferrer" className="text-indigo-400 font-semibold hover:text-white">GitHub Profile</a>
          <a href="#contact" className="text-indigo-400 font-semibold hover:text-white">Contact Me</a>
        </div>
        <p className="text-sm text-gray-400">Online resume summary.</p>
      </article>
    </div>
  </section>
);
export default Resume;
