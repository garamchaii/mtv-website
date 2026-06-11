"use client";
import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Play, Award, Users, BookOpen, GraduationCap } from 'lucide-react';

export default function HeroSection() {
  const stats = [
    { icon: <Award className="text-blue-600" size={24} />, text: '20+ Years of Excellence' },
    { icon: <Users className="text-blue-600" size={24} />, text: '1000+ Students' },
    { icon: <GraduationCap className="text-blue-600" size={24} />, text: 'Experienced Faculty' },
    { icon: <BookOpen className="text-blue-600" size={24} />, text: 'CBSE Curriculum' },
  ];

  return (
    <div className="relative min-h-screen w-full bg-gradient-to-b from-[#f3f7fa] via-[#fbfcfd] to-white overflow-hidden font-sans antialiased selection:bg-blue-100">
      
      {/* Background Decorative Accents */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gradient-to-b from-blue-100/40 to-transparent rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 left-0 w-[300px] h-[300px] bg-gradient-to-r from-sky-100/30 to-transparent rounded-full blur-2xl pointer-events-none" />

      {/* Main Container */}
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 pt-24 pb-16 md:pt-32 md:pb-24 lg:pt-36">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Content Column */}
          <div className="lg:col-span-6 flex flex-col space-y-6 text-left">
            
            {/* Admission Badge */}
            <motion.div 
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ type: 'spring', stiffness: 80, damping: 20, delay: 0.1 }}
              className="inline-flex self-start"
            >
              <span className="inline-flex items-center px-4 py-1.5 rounded-full text-xs font-semibold tracking-wide uppercase bg-blue-50 text-blue-700 border border-blue-100/80 shadow-sm shadow-blue-100/50">
                <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse mr-2"></span>
                Admissions Open 2026-27
              </span>
            </motion.div>

            {/* School Title */}
            <motion.h2 
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ type: 'spring', stiffness: 80, damping: 20, delay: 0.2 }}
              className="text-sm font-bold tracking-widest text-slate-500 uppercase mt-2"
            >
              Mother Teresa Vidyapeeth
            </motion.h2>

            {/* Main Catchy Subheading */}
            <motion.h1 
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ type: 'spring', stiffness: 80, damping: 20, delay: 0.3 }}
              className="text-4xl sm:text-5xl lg:text-5xl xl:text-6xl font-serif text-slate-800 tracking-tight leading-[1.15]"
            >
              Shaping Future Leaders Through{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-700 to-sky-600 font-semibold">
                Excellence, Values
              </span>{' '}
              and Innovation
            </motion.h1>

            {/* Supporting Descriptive Text */}
            <motion.p 
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ type: 'spring', stiffness: 80, damping: 20, delay: 0.4 }}
              className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl font-light"
            >
              Providing quality education in a nurturing environment where academic excellence, 
              character development, and holistic growth go hand in hand.
            </motion.p>

            {/* Call to Actions */}
            <motion.div 
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ type: 'spring', stiffness: 80, damping: 20, delay: 0.5 }}
              className="flex flex-col sm:flex-row gap-4 pt-4"
            >
              <button className="inline-flex items-center justify-center px-8 py-4 rounded-full font-medium text-white bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 shadow-md shadow-blue-200 transition-all duration-300 transform hover:-y-0.5 group">
                Apply for Admission
                <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
              </button>
              
              <button className="inline-flex items-center justify-center px-8 py-4 rounded-full font-medium text-slate-700 bg-white hover:bg-slate-50 border border-slate-200/80 shadow-sm transition-all duration-300 transform hover:-y-0.5 group">
                Explore Campus
                <Play className="ml-2 w-3.5 h-3.5 text-slate-400 fill-slate-400 group-hover:text-blue-600 group-hover:fill-blue-600 transition-colors" />
              </button>
            </motion.div>
          </div>

          {/* Right Premium Visual Composition */}
          <div className="lg:col-span-6 relative flex items-center justify-center lg:justify-end mt-12 lg:mt-0">
            <div className="absolute inset-0 bg-gradient-to-tr from-blue-50 to-sky-100/50 rounded-full filter blur-2xl opacity-60 transform scale-95 pointer-events-none" />
            
            <div className="relative w-full max-w-[500px] h-[450px] sm:h-[500px]">
              
              {/* Back Card: School Infrastructure */}
              <motion.div 
                className="absolute top-4 left-4 w-[65%] h-[55%] rounded-[32px] overflow-hidden border border-white/60 bg-white shadow-lg shadow-slate-200/50 z-10"
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                <img 
                  src="https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=600&q=80" 
                  alt="Mother Teresa Vidyapeeth Campus Building" 
                  className="w-full h-full object-cover grayscale-[15%] hover:grayscale-0 transition-all duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/20 to-transparent" />
              </motion.div>

              {/* Main Card: Happy Students Learning */}
              <motion.div 
                className="absolute bottom-6 left-12 w-[70%] h-[55%] rounded-[32px] overflow-hidden border-4 border-white bg-white shadow-xl shadow-slate-300/40 z-30"
                initial={{ opacity: 0, scale: 0.95, y: 30 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
              >
                <img 
                  src="https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&w=600&q=80" 
                  alt="Students learning and smiling" 
                  className="w-full h-full object-cover"
                />
              </motion.div>

              {/* Side Card: Active Classroom Environment */}
              <motion.div 
                className="absolute top-1/4 right-2 w-[45%] h-[42%] rounded-[24px] overflow-hidden border border-white/80 bg-white shadow-lg shadow-slate-200/60 z-20"
                initial={{ opacity: 0, scale: 0.9, x: 20 }}
                animate={{ opacity: 1, scale: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
              >
                <img 
                  src="https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?auto=format&fit=crop&w=500&q=80" 
                  alt="Modern classroom environment" 
                  className="w-full h-full object-cover opacity-95"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-blue-500/10 to-transparent" />
              </motion.div>

              {/* Floating Element 1 */}
              <motion.div 
                className="absolute -top-4 right-16 p-3 bg-white/90 backdrop-blur-sm border border-blue-50 rounded-2xl shadow-md z-40 hidden sm:block"
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              >
                <div className="w-6 h-6 rounded-full bg-sky-100 flex items-center justify-center">
                  <div className="w-2 h-2 rounded-full bg-blue-500" />
                </div>
              </motion.div>

              {/* Floating Element 2 */}
              <motion.div 
                className="absolute bottom-1/3 -left-4 p-4 bg-white/90 backdrop-blur-sm border border-slate-100 rounded-2xl shadow-md z-40 hidden sm:block"
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
              >
                <span className="text-xs font-serif italic text-blue-700 font-medium">✨ Values First Education</span>
              </motion.div>

            </div>
          </div>

        </div>

        {/* Floating Statistics Section */}
        <div className="mt-20 md:mt-24 lg:mt-28 grid grid-cols-2 md:grid-cols-4 gap-4 lg:gap-6">
          {stats.map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ type: 'spring', stiffness: 80, damping: 20, delay: idx * 0.1 }}
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
              className="flex items-center space-x-4 p-5 rounded-[24px] bg-white border border-slate-100/90 shadow-sm shadow-slate-100/40 hover:shadow-md hover:shadow-slate-200/50 transition-shadow duration-300"
            >
              <div className="flex-shrink-0 p-3 bg-blue-50/70 rounded-2xl">
                {stat.icon}
              </div>
              <p className="text-sm md:text-base font-medium text-slate-700 tracking-tight leading-snug">
                {stat.text}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </div>
  );
}