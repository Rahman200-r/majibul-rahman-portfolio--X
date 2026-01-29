
import React from 'react';
import { motion } from 'framer-motion';
import { TENTH_GRADES, SEMESTER_GRADES } from '../constants';
import { BookOpen, GraduationCap, Award } from 'lucide-react';

const Education: React.FC = () => {
  return (
    <section id="education" className="py-24 bg-gray-950/50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm font-bold text-indigo-500 uppercase tracking-widest mb-4"
          >
            Academics
          </motion.h2>
          <h3 className="text-4xl md:text-5xl font-bold">Educational Journey</h3>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-12">
          {/* 10th Standard Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="rounded-3xl glass-card p-8 border border-white/5"
          >
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-indigo-500/20 text-indigo-500 rounded-2xl">
                  <BookOpen className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-xl font-bold">10th Standard</h4>
                  <p className="text-gray-400 text-sm">Overall: 86.7% | 433/500</p>
                </div>
              </div>
              <div className="px-4 py-2 rounded-xl bg-emerald-500/10 text-emerald-400 font-bold border border-emerald-500/20">
                86.7%
              </div>
            </div>

            <div className="overflow-hidden rounded-2xl border border-white/5">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-white/5">
                    <th className="p-4 text-sm font-semibold text-gray-300">Subject</th>
                    <th className="p-4 text-sm font-semibold text-gray-300 text-right">Grade/Score</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {TENTH_GRADES.map((grade) => (
                    <tr key={grade.subject} className="hover:bg-white/5 transition-colors">
                      <td className="p-4 text-gray-400">{grade.subject}</td>
                      <td className="p-4 text-right font-bold text-gray-200">{grade.score}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>

          {/* Semester Progress Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="rounded-3xl glass-card p-8 border border-white/5"
          >
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-emerald-500/20 text-emerald-500 rounded-2xl">
                  <GraduationCap className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-xl font-bold">Semester Grades</h4>
                  <p className="text-gray-400 text-sm">Undergraduate Performance</p>
                </div>
              </div>
              <div className="p-3 bg-white/5 text-gray-400 rounded-full">
                <Award className="w-5 h-5" />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {SEMESTER_GRADES.map((sem, idx) => (
                <div 
                  key={sem.semester}
                  className="p-5 rounded-2xl bg-white/5 flex items-center justify-between hover:bg-white/10 transition-colors"
                >
                  <span className="text-gray-400 font-medium">{sem.semester}</span>
                  <span className={`text-xl font-black ${sem.cgpa === 'NA' ? 'text-gray-600' : 'text-gradient'}`}>
                    {sem.cgpa}
                  </span>
                </div>
              ))}
            </div>

            {/*
            <div className="mt-8 p-4 rounded-xl bg-indigo-500/5 border border-indigo-500/10">
              <p className="text-xs text-indigo-400/80 leading-relaxed text-center font-medium">
                "Education is the most powerful weapon which you can use to change the world."
              </p>
            </div> 
            */}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Education;
