import React, { useState, useEffect } from 'react';
import { Menu, X, Sun, Moon, Download } from 'lucide-react';
import { SectionId } from '../types';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '../firebase-config';

interface NavbarProps {
  isDarkMode: boolean;
  toggleTheme: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ isDarkMode, toggleTheme }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [cvUrl, setCvUrl] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    
    // Fetch CV URL
    const fetchCvUrl = async () => {
      try {
        const docRef = doc(db, 'settings', 'profile');
        const docSnap = await getDoc(docRef);
        if (docSnap.exists() && docSnap.data().cvUrl) {
          setCvUrl(docSnap.data().cvUrl);
        }
      } catch (error) {
        console.error("Error fetching CV:", error);
      }
    };
    fetchCvUrl();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMobileMenuOpen(false);
    }
  };

  const handleDownloadCV = () => {
    if (cvUrl) {
      window.open(cvUrl, '_blank');
    } else {
      alert("CV is currently being updated. Please check back later!");
    }
  };

  const navLinks = [
    { label: 'Work', id: SectionId.PROJECTS },
    { label: 'About', id: SectionId.ABOUT },
    { label: 'Contact', id: SectionId.CONTACT },
  ];

  return (
    <nav 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-coffee-50/90 dark:bg-neutral-950/90 backdrop-blur-md shadow-sm border-b border-coffee-200 dark:border-neutral-800' 
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 md:px-12 h-20 flex items-center justify-between">
        <div 
          className="flex items-center gap-2 cursor-pointer group" 
          onClick={() => scrollTo(SectionId.HERO)}
        >
          <span className="font-mono font-bold text-coffee-900 dark:text-coffee-100 text-xl tracking-tight">Mustafa Yeşilay</span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => scrollTo(link.id)}
              className="text-coffee-600 dark:text-coffee-300 hover:text-coffee-900 dark:hover:text-coffee-50 font-medium transition-colors text-sm uppercase tracking-wide"
            >
              {link.label}
            </button>
          ))}
          
          <div className="h-6 w-px bg-coffee-200 dark:bg-neutral-700"></div>

          <button 
            onClick={toggleTheme}
            className="p-2 rounded-full text-coffee-600 dark:text-coffee-300 hover:bg-coffee-100 dark:hover:bg-neutral-800 transition-colors"
            aria-label="Toggle theme"
          >
            {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
          </button>

          <button 
            onClick={handleDownloadCV}
            className="flex items-center gap-2 px-5 py-2 bg-coffee-800 text-white rounded-md text-sm font-medium hover:bg-coffee-700 transition-colors shadow-md hover:shadow-lg"
          >
            <Download size={16} />
            <span>Download CV</span>
          </button>
        </div>

        {/* Mobile Toggle */}
        <div className="flex items-center gap-4 md:hidden">
          <button 
            onClick={toggleTheme}
            className="p-2 text-coffee-800 dark:text-coffee-200"
          >
             {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
          </button>
          <button 
            className="text-coffee-800 dark:text-coffee-200"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-coffee-50 dark:bg-neutral-900 border-b border-coffee-200 dark:border-neutral-800 p-6 flex flex-col gap-4 shadow-xl">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => scrollTo(link.id)}
              className="text-left text-coffee-800 dark:text-coffee-100 font-medium py-2"
            >
              {link.label}
            </button>
          ))}
           <button 
            onClick={handleDownloadCV}
            className="w-full py-3 bg-coffee-800 text-white rounded-md text-sm font-medium flex items-center justify-center gap-2"
           >
            <Download size={16} />
            Download CV
          </button>
        </div>
      )}
    </nav>
  );
};