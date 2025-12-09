import React from 'react';
import { Github, Mail } from 'lucide-react';
import { SectionId } from '../types';

export const Footer: React.FC = () => {
  return (
    <footer id={SectionId.CONTACT} className="bg-coffee-900 text-coffee-100 py-12">
      <div className="max-w-6xl mx-auto px-6 md:px-12 flex flex-col md:flex-row justify-between items-center gap-6">
        
        <div className="text-center md:text-left">
          <h2 className="text-2xl font-bold text-white mb-2">Thanks for stopping by.</h2>
          <p className="text-coffee-300">Constantly learning, building, and exploring.</p>
        </div>

        <div className="flex items-center gap-6">
          <a href="https://github.com/YesilayMustafa" target="_blank" rel="noopener noreferrer" className="p-3 bg-coffee-800 rounded-full hover:bg-coffee-700 transition-colors hover:text-white text-coffee-200">
            <Github size={20} />
          </a>
          <a href="mailto:yesillaymustafagg@gmail.com" className="p-3 bg-coffee-800 rounded-full hover:bg-coffee-700 transition-colors hover:text-white text-coffee-200">
            <Mail size={20} />
          </a>
        </div>

      </div>
      
      <div className="max-w-6xl mx-auto px-6 md:px-12 mt-12 pt-8 border-t border-coffee-800 text-center text-sm text-coffee-400 font-mono">
        <p>&copy; {new Date().getFullYear()} Mustafa Yeşilay Portfolio. Built with React & Tailwind.</p>
      </div>
    </footer>
  );
};