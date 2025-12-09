import React, { useEffect, useState } from 'react';
import { Project } from '../types';
import { ArrowLeft, Github, ExternalLink } from 'lucide-react';
import { motion } from 'framer-motion';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '../firebase-config';

interface ProjectDetailProps {
  projectId: string;
  onBack: () => void;
}

export const ProjectDetail: React.FC<ProjectDetailProps> = ({ projectId, onBack }) => {
  const [project, setProject] = useState<Project | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchProject = async () => {
      setLoading(true);
      setError(null);
      try {
        const projectDoc = await getDoc(doc(db, 'projects', projectId));
        if (projectDoc.exists()) {
          const data = projectDoc.data();
          setProject({
            id: projectDoc.id,
            title: data.title || 'Untitled Project',
            description: data.description || 'No description provided.',
            category: data.category || 'Software Engineering',
            techStack: data.techStack || [],
            imageUrl: data.imageUrl || '',
            githubLink: data.githubLink,
            demoLink: data.demoLink,
            detailedDescription: data.detailedDescription,
            learnedItems: data.learnedItems || [],
            createdAt: data.createdAt
          } as Project);
        } else {
          setError('Project not found');
        }
      } catch (err) {
        console.error("Error fetching project:", err);
        setError("Unable to load project details.");
      } finally {
        setLoading(false);
      }
    };

    fetchProject();
  }, [projectId]);

  if (loading) {
    return (
      <div className="pt-32 pb-20 max-w-4xl mx-auto px-6 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-coffee-600 mx-auto mb-4"></div>
          <p className="text-coffee-600 dark:text-coffee-400">Loading project...</p>
        </div>
      </div>
    );
  }

  if (error || !project) {
    return (
      <div className="pt-32 pb-20 max-w-4xl mx-auto px-6 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-500 dark:text-red-400 mb-4">{error || 'Project not found'}</p>
          <button
            onClick={onBack}
            className="px-4 py-2 bg-coffee-600 text-white rounded-md hover:bg-coffee-700 transition-colors"
          >
            Go Back
          </button>
        </div>
      </div>
    );
  }
  return (
    <div className="pt-32 pb-20 max-w-4xl mx-auto px-6 min-h-screen">
      <motion.button 
        initial={{ x: -10, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        onClick={onBack}
        className="flex items-center gap-2 text-coffee-600 dark:text-coffee-300 hover:text-coffee-900 dark:hover:text-coffee-50 mb-8 transition-colors group"
      >
        <div className="p-2 rounded-full bg-white dark:bg-neutral-900 border border-coffee-200 dark:border-neutral-700 group-hover:border-coffee-400 dark:group-hover:border-neutral-500 transition-colors">
            <ArrowLeft size={20} />
        </div>
        <span className="font-mono text-sm font-medium">Back to Works</span>
      </motion.button>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="space-y-8"
      >
        {/* Header */}
        <div>
           <div className="flex flex-wrap gap-2 mb-4">
             <span className="px-3 py-1 bg-coffee-100 dark:bg-neutral-800 text-coffee-800 dark:text-coffee-200 rounded-full text-xs font-mono uppercase tracking-wider">
               {project.category}
             </span>
           </div>
           <h1 className="text-4xl md:text-5xl font-bold text-coffee-900 dark:text-coffee-50 mb-6">{project.title}</h1>
           <div className="flex gap-4">
              {project.githubLink && (
                <a 
                  href={project.githubLink} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2 bg-coffee-800 text-white rounded-md text-sm hover:bg-coffee-700 transition-colors shadow-md"
                >
                  <Github size={16} /> Source Code
                </a>
              )}
              {project.demoLink && (
                <a 
                  href={project.demoLink} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2 border border-coffee-200 dark:border-neutral-700 bg-white dark:bg-neutral-900 text-coffee-800 dark:text-coffee-200 rounded-md text-sm hover:bg-coffee-50 dark:hover:bg-neutral-800 transition-colors"
                >
                  <ExternalLink size={16} /> Live Demo
                </a>
              )}
           </div>
        </div>

        {/* Visual Hero */}
        <div className="w-full aspect-video bg-coffee-50 dark:bg-neutral-900 border border-coffee-100 dark:border-neutral-800 rounded-2xl overflow-hidden shadow-sm relative">
           {project.visualComponent}
           {/* Fallback for visual component if not present, use image */}
           {project.imageUrl && !project.visualComponent && (
             <img src={project.imageUrl} alt={project.title} className="w-full h-full object-cover" />
           )}
        </div>

        {/* Content */}
        <div className="grid md:grid-cols-3 gap-8">
           <div className="md:col-span-2 space-y-8">
              <section>
                <h3 className="text-xl font-bold text-coffee-900 dark:text-coffee-50 mb-4 flex items-center gap-2">
                    <span className="w-1 h-6 bg-coffee-400 rounded-full"></span>
                    Overview
                </h3>
                <p className="text-coffee-700 dark:text-coffee-300 leading-relaxed text-lg">
                    {project.description}
                </p>
                {project.detailedDescription && (
                  <div className="text-coffee-700 dark:text-coffee-300 leading-relaxed mt-4 whitespace-pre-line">
                    {project.detailedDescription}
                  </div>
                )}
              </section>
              
              {project.learnedItems && project.learnedItems.length > 0 && (
                <section>
                  <h3 className="text-xl font-bold text-coffee-900 dark:text-coffee-50 mb-4 flex items-center gap-2">
                      <span className="w-1 h-6 bg-coffee-400 rounded-full"></span>
                      What I Learned
                  </h3>
                  <ul className="grid gap-3">
                      {project.learnedItems.map((item, i) => (
                          <li key={i} className="flex items-start gap-3 text-coffee-700 dark:text-coffee-300">
                              <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-coffee-500 shrink-0"></span>
                              {item}
                          </li>
                      ))}
                  </ul>
                </section>
              )}
           </div>

           <div className="md:col-span-1 space-y-6">
             <div className="bg-white dark:bg-neutral-900 p-6 rounded-xl border border-coffee-100 dark:border-neutral-800 shadow-sm sticky top-24">
               <h4 className="text-sm font-bold text-coffee-900 dark:text-coffee-100 uppercase tracking-widest mb-4 border-b border-coffee-100 dark:border-neutral-800 pb-2">Tech Stack</h4>
               <div className="flex flex-wrap gap-2">
                 {project.techStack.map(t => (
                   <span key={t} className="px-3 py-1.5 bg-slate-50 dark:bg-neutral-800 text-slate-600 dark:text-slate-300 text-sm rounded-md border border-slate-200 dark:border-neutral-700 font-medium">
                     {t}
                   </span>
                 ))}
               </div>
               
               <h4 className="text-sm font-bold text-coffee-900 dark:text-coffee-100 uppercase tracking-widest mt-8 mb-4 border-b border-coffee-100 dark:border-neutral-800 pb-2">Status</h4>
               <p className="text-sm text-coffee-600 dark:text-coffee-400 font-mono">
                   Learning / Prototype
               </p>
             </div>
           </div>
        </div>
      </motion.div>
    </div>
  );
}