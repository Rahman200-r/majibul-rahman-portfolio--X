
import React from 'react';
import { motion } from 'framer-motion';
import { PERSONAL_DATA } from '../constants';
import { User, Mail, Phone, Calendar, MapPin } from 'lucide-react';

const About: React.FC = () => {
  const infoItems = [
    { icon: <User className="text-indigo-500" />, label: 'Full Name', value: PERSONAL_DATA.name },
    { icon: <Calendar className="text-indigo-500" />, label: 'Age', value: PERSONAL_DATA.age },
    { icon: <Calendar className="text-indigo-500" />, label: 'Birth Date', value: PERSONAL_DATA.dob },
    { icon: <Mail className="text-indigo-500" />, label: 'Email', value: PERSONAL_DATA.email },
    {/*
    { icon: <Phone className="text-indigo-500" />, label: 'Phone', value: PERSONAL_DATA.mobile },
    { icon: <MapPin className="text-indigo-500" />, label: 'Location', value: 'Bangalore, India' },
    */}
  ];

  return (
    <section id="about" className="py-24 bg-gray-950/50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Enhanced Image Section */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative flex justify-center lg:justify-start"
          >
            {/* Outer Wrapper for 3D perspective */}
            <div className="relative group perspective-1000">
              <motion.div
                whileHover={{ 
                  y: -12,
                  rotateX: 5,
                  rotateY: 5,
                  scale: 1.02,
                  transition: { duration: 0.4, ease: "easeOut" }
                }}
                className="relative z-10 w-64 h-64 md:w-80 md:h-80 rounded-full p-1 bg-gradient-to-tr from-indigo-500 via-purple-500 to-emerald-500 shadow-[0_20px_50px_rgba(0,0,0,0.5)] flex items-center justify-center"
              >
                {/* Inner Container for Border/Padding effect */}
                <div className="w-full h-full rounded-full bg-gray-950 p-1.5 overflow-hidden">
                  <img 
                    src="/profile.jpeg" 
                    alt="Profile" 
                    className="w-full h-full object-cover object-top rounded-full"

                  />
                </div>
              </motion.div>

              {/* Dynamic Glow/Shadow Ring behind the image */}
              <div className="absolute -inset-2 bg-indigo-500/20 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
              
              {/* Decorative accent element */}
              <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-indigo-600 rounded-full -z-10 blur-3xl opacity-40 group-hover:opacity-60 transition-opacity" />
            </div>
          </motion.div>

          {/* Right Side Content (Unchanged) */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-sm font-bold text-indigo-500 uppercase tracking-widest mb-4">About Me</h2>
            <h3 className="text-4xl font-bold mb-8">Crafting digital experiences with precision and passion.</h3>
            
            <p className="text-gray-400 mb-10 text-lg leading-relaxed">
              Hello, I'm {PERSONAL_DATA.name}. At {PERSONAL_DATA.age}, I am dedicated to mastering the art of web development. 
              My journey is fueled by a curiosity for how things work under the hood and a drive to create interfaces that are 
              both functional and visually stunning.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-6 gap-x-12">
              {infoItems.map((item, idx) => (
                <div key={idx} className="flex items-start gap-4">
                  <div className="mt-1">{item.icon}</div>
                  <div>
                    <p className="text-xs text-gray-500 font-bold uppercase tracking-tight">{item.label}</p>
                    <p className="text-gray-200 font-medium">{item.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
