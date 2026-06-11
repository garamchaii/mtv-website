"use client";
import React from 'react';
import { motion } from 'framer-motion';
import { Heart, ShieldCheck, Stars, Target } from 'lucide-react';

export default function WhoWeAre() {
  const highlights = [
    { icon: <Stars size={16} className="text-blue-600" />, label: 'CBSE Curriculum' },
    { icon: <ShieldCheck size={16} className="text-blue-600" />, label: 'Values & Discipline' },
    { icon: <Target size={16} className="text-blue-600" />, label: 'Future Ready' },
    { icon: <Heart size={16} className="text-blue-600" />, label: 'Holistic Care' },
  ];

  return (
    <section className="bg-white py-20 sm:py-28 overflow-hidden font-sans antialiased">
      <div className="mx-auto max-w-6xl px-6 sm:px-8 lg:px-12">
        <div className="grid items-center gap-16 lg:grid-cols-2">
          
          {/* Left Visual Composition (Layered Premium Images) */}
          <div className="relative flex justify-center lg:justify-start">
            {/* Soft decorative background shape */}
            <div className="absolute -top-6 -left-6 w-48 h-48 bg-blue-50/70 rounded-full blur-2xl pointer-events-none" />
            
            {/* Main School/Learning Image */}
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, type: 'spring', stiffness: 60 }}
              className="relative w-full max-w-[440px] aspect-[4/3] rounded-[32px] overflow-hidden border-4 border-white shadow-xl shadow-slate-200/80 z-10"
            >
              <img
                src="https://images.unsplash.com/photo-1544717305-2782549b5136?w=800&q=80"
                alt="Mother Teresa Vidyapeeth Classroom Environment"
                className="w-full h-full object-cover"
              />
            </motion.div>

            {/* Accent Floating Image (Students Collaborating) */}
            <motion.div 
              initial={{ opacity: 0, y: 40, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: 0.2, type: 'spring' }}
              className="absolute -bottom-10 -right-4 sm:right-4 w-[45%] aspect-square rounded-[24px] overflow-hidden border-4 border-white bg-white shadow-lg shadow-slate-300/50 z-20 hidden xs:block"
            >
              <img
                src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400&q=80"
                alt="Students collaborating"
                className="w-full h-full object-cover"
              />
            </motion.div>
          </div>

          {/* Right Text Content Column */}
          <div className="flex flex-col space-y-5">
            {/* Section Small Badge */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <p className="inline-block text-xs font-bold uppercase tracking-widest text-blue-600 bg-blue-50/60 px-3 py-1 rounded-full border border-blue-100/50">
                Who We Are
              </p>
            </motion.div>

            {/* Section Heading */}
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-3xl sm:text-4xl font-serif tracking-tight text-slate-800 leading-tight"
            >
              Nurturing Potential,{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-700 to-sky-600 font-semibold">
                Inspiring Excellence
              </span>
            </motion.h2>

            {/* Description Copy tailored to Mother Teresa Vidyapeeth */}
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-base text-slate-600 leading-relaxed font-light"
            >
              At Mother Teresa Vidyapeeth, our foundation is built upon deep rooted values, academic 
              rigor, and global perspectives. We believe that every child is unique, and our mission 
              is to provide a safe, encouraging space where intellectual curiosity flourishes and moral 
              character is thoughtfully built.
            </motion.p>

            {/* Soft, Elegant Highlight Tags */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="pt-3 flex flex-wrap gap-3"
            >
              {highlights.map((item, index) => (
                <div 
                  key={index}
                  className="flex items-center space-x-2 rounded-full bg-slate-50 border border-slate-100 px-4 py-2 text-sm font-medium text-slate-700 shadow-sm"
                >
                  <span className="p-0.5 bg-white rounded-full shadow-sm border border-slate-100">
                    {item.icon}
                  </span>
                  <span>{item.label}</span>
                </div>
              ))}
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}