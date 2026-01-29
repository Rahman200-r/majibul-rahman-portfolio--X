
import React from 'react';
import { motion } from 'framer-motion';
import { PERSONAL_DATA } from '../constants';
import { Mail, Phone, Send, Github, Linkedin, Twitter } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-sm font-bold text-indigo-500 uppercase tracking-widest mb-4">Contact</h2>
            <h3 className="text-4xl font-bold mb-6">Let's work together.</h3>
            <p className="text-gray-400 text-lg mb-10 max-w-md">
              Whether you have a question or just want to say hi, I'll try my best to get back to you!
            </p>

            <div className="space-y-6">
              <a 
                href={`mailto:${PERSONAL_DATA.email}`}
                className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/5 hover:border-indigo-500/50 transition-all group w-full sm:w-fit"
              >
                <div className="p-3 bg-indigo-500/10 text-indigo-500 rounded-xl group-hover:bg-indigo-500 group-hover:text-white transition-all">
                  <Mail className="w-6 h-6" />
                </div>
                <div className="pr-4">
                  <p className="text-xs text-gray-500 uppercase font-bold tracking-tight">Email Me</p>
                  <p className="text-gray-200 font-medium">{PERSONAL_DATA.email}</p>
                </div>
              </a>

              {/*
              <a 
                href={`tel:${PERSONAL_DATA.mobile}`}
                className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/5 hover:border-emerald-500/50 transition-all group w-full sm:w-fit"
              >
                <div className="p-3 bg-emerald-500/10 text-emerald-500 rounded-xl group-hover:bg-emerald-500 group-hover:text-white transition-all">
                  <Phone className="w-6 h-6" />
                </div>
                <div className="pr-4">
                  <p className="text-xs text-gray-500 uppercase font-bold tracking-tight">Call Me</p>
                  <p className="text-gray-200 font-medium">{PERSONAL_DATA.mobile}</p>
                </div>
              </a>
              */}
            </div>

            <div className="mt-12 flex items-center gap-4">
              <button className="p-3 rounded-xl bg-gray-900 text-gray-400 hover:text-white border border-white/5 transition-colors">
                <Github className="w-5 h-5" />
              </button>
              <button className="p-3 rounded-xl bg-gray-900 text-gray-400 hover:text-white border border-white/5 transition-colors">
                <Linkedin className="w-5 h-5" />
              </button>
              <button className="p-3 rounded-xl bg-gray-900 text-gray-400 hover:text-white border border-white/5 transition-colors">
                <Twitter className="w-5 h-5" />
              </button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="rounded-3xl glass-card p-8 border border-white/5"
          >
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-400 mb-2">Full Name</label>
                  <input 
                    type="text" 
                    className="w-full bg-gray-950/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500/50 transition-all"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-400 mb-2">Email Address</label>
                  <input 
                    type="email" 
                    className="w-full bg-gray-950/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500/50 transition-all"
                    placeholder="john@example.com"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-400 mb-2">Subject</label>
                <input 
                  type="text" 
                  className="w-full bg-gray-950/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500/50 transition-all"
                  placeholder="Inquiry about project"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-400 mb-2">Message</label>
                <textarea 
                  rows={5}
                  className="w-full bg-gray-950/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500/50 transition-all resize-none"
                  placeholder="Tell me more about what you're looking for..."
                />
              </div>
              <button 
                className="w-full py-4 bg-indigo-600 text-white rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-indigo-500 transition-all shadow-lg active:scale-[0.98]"
              >
                Send Message
                <Send className="w-4 h-4" />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
