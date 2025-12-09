import React, { useState, useEffect } from 'react';
import { Routes, Route, useNavigate, useParams } from 'react-router-dom';
import { Hero } from './components/Hero';
import { Projects } from './components/Projects';
import { About } from './components/About';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { ProjectDetail } from './components/ProjectDetail';
import { AboutDetail } from './components/AboutDetail';

const App: React.FC = () => {
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    // Check local storage or system preference on mount
    if (localStorage.theme === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
      setIsDarkMode(true);
      document.documentElement.classList.add('dark');
    } else {
      setIsDarkMode(false);
      document.documentElement.classList.remove('dark');
    }
  }, []);

  const toggleTheme = () => {
    setIsDarkMode(prev => {
      const newMode = !prev;
      if (newMode) {
        document.documentElement.classList.add('dark');
        localStorage.theme = 'dark';
      } else {
        document.documentElement.classList.remove('dark');
        localStorage.theme = 'light';
      }
      return newMode;
    });
  };

  return (
    <div className="min-h-screen bg-coffee-50 dark:bg-neutral-950 transition-colors duration-300 selection:bg-coffee-200 selection:text-coffee-900 font-sans flex flex-col">
      <Navbar isDarkMode={isDarkMode} toggleTheme={toggleTheme} />
      
      <main className="flex-grow max-w-6xl mx-auto px-6 md:px-12 w-full">
        <Routes>
          <Route path="/" element={
            <div className="animate-in fade-in duration-500">
              <Hero />
              <Projects />
              <About />
            </div>
          } />
          <Route path="/project/:id" element={<ProjectDetailWrapper />} />
          <Route path="/about/:id" element={<AboutDetailWrapper />} />
        </Routes>
      </main>

      <Footer />
    </div>
  );
};

// Wrapper component for ProjectDetail to handle routing
const ProjectDetailWrapper: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const goHome = () => {
    navigate('/');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return <ProjectDetail projectId={id!} onBack={goHome} />;
};

// Wrapper component for AboutDetail to handle routing
const AboutDetailWrapper: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const goHome = () => {
    navigate('/');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return <AboutDetail itemId={id!} onBack={goHome} />;
};

export default App;