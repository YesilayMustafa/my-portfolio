import React from 'react';
import { motion } from 'framer-motion';
import { Terminal, Coffee, ArrowDown } from 'lucide-react';
import { SectionId } from '../types';

export const Hero: React.FC = () => {
  
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id={SectionId.HERO} className="min-h-[90vh] flex flex-col justify-center pt-20">
      <div className="grid md:grid-cols-2 gap-12 items-center">
        
        {/* Text Content */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-coffee-100 dark:bg-neutral-800 text-coffee-700 dark:text-coffee-200 text-sm font-mono mb-6 border border-coffee-200 dark:border-neutral-700">
            <span className="w-2 h-2 rounded-full bg-yellow-500 animate-pulse"></span>
            Always learning
          </div>
          
          <h1 className="text-4xl md:text-6xl font-bold text-coffee-900 dark:text-coffee-50 leading-tight mb-6">
            Mustafa Yeşilay <br/>
            <span className="text-coffee-500 dark:text-coffee-400 italic font-serif text-3xl md:text-5xl">Student Portfolio.</span>
          </h1>
          
          <p className="text-lg text-coffee-600 dark:text-coffee-300 mb-8 max-w-lg leading-relaxed">
            I love to learn and experiment. Currently exploring Game Development with Unity & C#, creating 2D Pixel Art, and diving into Mobile Apps and Machine Learning (ANN).
          </p>

          <div className="flex flex-wrap gap-4">
            <button 
              onClick={() => scrollToSection(SectionId.PROJECTS)}
              className="flex items-center gap-2 px-6 py-3 bg-coffee-800 text-white rounded-lg hover:bg-coffee-700 transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5"
            >
              <Terminal size={18} />
              <span>See What I'm Building</span>
            </button>
            <button 
              onClick={() => scrollToSection(SectionId.CONTACT)}
              className="flex items-center gap-2 px-6 py-3 bg-white dark:bg-neutral-900 border border-coffee-200 dark:border-neutral-700 text-coffee-800 dark:text-coffee-200 rounded-lg hover:bg-coffee-50 dark:hover:bg-neutral-800 transition-all"
            >
              <Coffee size={18} />
              <span>Let's Chat</span>
            </button>
          </div>
        </motion.div>

        {/* Visual Content */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative"
        >
          <div className="aspect-square rounded-2xl overflow-hidden bg-coffee-200 dark:bg-neutral-800 relative shadow-2xl rotate-2 hover:rotate-0 transition-transform duration-500">
             <img 
               src="https://picsum.photos/600/600?grayscale" 
               alt="Workspace with laptop and coffee" 
               className="object-cover w-full h-full opacity-80 mix-blend-multiply dark:mix-blend-normal dark:opacity-60"
             />
             <div className="absolute inset-0 bg-gradient-to-t from-coffee-900/40 to-transparent dark:from-neutral-900/60"></div>
             
             {/* Floating Code Badge */}
             <motion.div 
               animate={{ y: [0, -10, 0] }}
               transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
               className="absolute bottom-8 left-8 bg-code-bg p-4 rounded-lg shadow-xl border border-slate-700 max-w-[200px]"
             >
               <div className="flex gap-1.5 mb-2">
                 <div className="w-2.5 h-2.5 rounded-full bg-red-500"></div>
                 <div className="w-2.5 h-2.5 rounded-full bg-yellow-500"></div>
                 <div className="w-2.5 h-2.5 rounded-full bg-green-500"></div>
               </div>
               <div className="space-y-1">
                 <div className="h-2 w-3/4 bg-slate-600 rounded"></div>
                 <div className="h-2 w-1/2 bg-slate-600 rounded"></div>
               </div>
               <p className="text-code-text text-xs font-mono mt-3">
                 <span className="text-pink-400">const</span> status = <span className="text-yellow-300">"Learning..."</span>;
               </p>
             </motion.div>
          </div>

          {/* Decorative Elements */}
          <div className="absolute -top-4 -right-4 w-24 h-24 bg-coffee-300 dark:bg-coffee-900 rounded-full -z-10 opacity-50 dark:opacity-20 blur-xl"></div>
          <div className="absolute -bottom-8 -left-4 w-32 h-32 bg-coffee-400 dark:bg-coffee-800 rounded-full -z-10 opacity-30 dark:opacity-10 blur-2xl"></div>
        </motion.div>
      </div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-2 text-coffee-400 dark:text-coffee-600"
      >
        <span className="text-xs uppercase tracking-widest">Scroll</span>
        <ArrowDown size={16} className="animate-bounce" />
      </motion.div>
    </section>
  );
};