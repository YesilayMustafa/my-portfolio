
import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Image as ImageIcon, Github, ExternalLink, RefreshCw } from 'lucide-react';
import { Project, SectionId } from '../types';
import { collection, getDocs, query, orderBy } from 'firebase/firestore';
import { db } from '../firebase-config';

export const Projects: React.FC = () => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchProjects = async () => {
    setLoading(true);
    setError(null);
    try {
      const projectsRef = collection(db, 'projects');
      // Sort by createdAt descending (newest first)
      const q = query(projectsRef, orderBy('createdAt', 'desc'));
      const querySnapshot = await getDocs(q);
      
      const fetchedProjects: Project[] = querySnapshot.docs.map(doc => {
        const data = doc.data();
        return {
          id: doc.id,
          title: data.title || 'Untitled Project',
          description: data.description || 'No description provided.',
          category: data.category || 'Software Engineering',
          techStack: data.techStack || [],
          imageUrl: data.imageUrl || '',
          githubLink: data.githubLink,
          demoLink: data.demoLink,
          createdAt: data.createdAt
        } as Project;
      });

      setProjects(fetchedProjects);
    } catch (err) {
      console.error("Error fetching projects:", err);
      setError("Unable to connect to the project database.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  // Skeleton Loader Component
  const ProjectSkeleton = () => (
    <div className="bg-white dark:bg-neutral-900 rounded-xl shadow-sm border border-coffee-100 dark:border-neutral-800 overflow-hidden flex flex-col h-full animate-pulse">
      <div className="h-48 w-full bg-coffee-100 dark:bg-neutral-800"></div>
      <div className="p-6 flex flex-col flex-grow space-y-4">
        <div className="flex justify-between items-center">
          <div className="h-6 w-1/2 bg-coffee-100 dark:bg-neutral-800 rounded"></div>
          <div className="h-4 w-20 bg-coffee-50 dark:bg-neutral-800 rounded"></div>
        </div>
        <div className="space-y-2">
          <div className="h-4 w-full bg-coffee-50 dark:bg-neutral-800 rounded"></div>
          <div className="h-4 w-5/6 bg-coffee-50 dark:bg-neutral-800 rounded"></div>
          <div className="h-4 w-4/6 bg-coffee-50 dark:bg-neutral-800 rounded"></div>
        </div>
        <div className="mt-auto flex gap-2">
          <div className="h-6 w-16 bg-coffee-50 dark:bg-neutral-800 rounded"></div>
          <div className="h-6 w-16 bg-coffee-50 dark:bg-neutral-800 rounded"></div>
        </div>
      </div>
    </div>
  );

  return (
    <section id={SectionId.PROJECTS} className="py-20">
      <div className="mb-12 flex items-end justify-between">
        <div>
          <h2 className="text-3xl font-bold text-coffee-900 dark:text-coffee-50 mb-2">Selected Works</h2>
          <div className="h-1 w-20 bg-coffee-500 rounded-full"></div>
        </div>
        {/* Refresh button for manual re-fetch if needed (dev convenience) */}
        {!loading && (
          <button 
            onClick={fetchProjects}
            className="text-coffee-400 dark:text-neutral-600 hover:text-coffee-600 dark:hover:text-neutral-400 transition-colors"
            title="Refresh Projects"
          >
            <RefreshCw size={18} />
          </button>
        )}
      </div>

      <div className="grid md:grid-cols-2 gap-8 min-h-[400px]">
        {loading ? (
          // Loading State
          <>
            <ProjectSkeleton />
            <ProjectSkeleton />
          </>
        ) : error ? (
          // Error State
          <div className="col-span-full flex flex-col items-center justify-center p-12 text-center border border-dashed border-red-200 dark:border-red-900/30 rounded-xl bg-red-50 dark:bg-red-900/10">
            <p className="text-red-500 dark:text-red-400 font-medium mb-2">Something went wrong</p>
            <p className="text-sm text-coffee-600 dark:text-neutral-400 mb-4">{error}</p>
            <button 
              onClick={fetchProjects}
              className="px-4 py-2 bg-white dark:bg-neutral-800 border border-coffee-200 dark:border-neutral-700 rounded-md text-sm font-medium hover:bg-coffee-50 dark:hover:bg-neutral-700 transition-colors"
            >
              Try Again
            </button>
          </div>
        ) : projects.length === 0 ? (
          // Empty State
          <div className="col-span-full flex flex-col items-center justify-center py-20 bg-coffee-50 dark:bg-neutral-900 rounded-xl border border-dashed border-coffee-200 dark:border-neutral-800">
            <div className="w-16 h-16 bg-coffee-100 dark:bg-neutral-800 rounded-full flex items-center justify-center mb-4 text-coffee-400 dark:text-neutral-600">
              <ImageIcon size={32} />
            </div>
            <p className="text-coffee-800 dark:text-coffee-200 font-bold text-lg mb-1">No Projects Found</p>
            <p className="text-coffee-600 dark:text-coffee-400 text-sm font-mono text-center max-w-md px-4">
              The portfolio is currently brewing. Check back soon for new case studies and experiments.
            </p>
          </div>
        ) : (
          // Data List
          projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="group bg-white dark:bg-neutral-900 rounded-xl shadow-sm hover:shadow-xl transition-all duration-300 border border-coffee-100 dark:border-neutral-800 overflow-hidden flex flex-col h-full"
            >
              <Link to={`/project/${project.id}`} className="flex flex-col h-full cursor-pointer">
              {/* Visual Header */}
              <div className="h-48 w-full overflow-hidden border-b border-coffee-100 dark:border-neutral-800 bg-coffee-50 dark:bg-neutral-950 relative">
                 {project.imageUrl ? (
                   <img 
                     src={project.imageUrl} 
                     alt={project.title} 
                     className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                   />
                 ) : (
                   <div className="w-full h-full flex items-center justify-center bg-coffee-100 dark:bg-neutral-800 text-coffee-300 dark:text-neutral-700">
                      <ImageIcon size={48} />
                   </div>
                 )}
                 
                 <div className="absolute inset-0 bg-coffee-900/10 dark:bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center z-10">
                    <span className="bg-white/90 dark:bg-neutral-800/90 text-coffee-900 dark:text-coffee-50 px-4 py-2 rounded-full font-medium text-sm shadow-lg transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                      View Case Study
                    </span>
                 </div>
              </div>

              {/* Content */}
              <div className="p-6 flex flex-col flex-grow">
                 <div className="flex justify-between items-start mb-2">
                   <h3 className="text-xl font-bold text-coffee-800 dark:text-coffee-100 group-hover:text-coffee-600 dark:group-hover:text-coffee-300 transition-colors flex items-center gap-2">
                     {project.title}
                     <ArrowRight size={16} className="opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 text-coffee-500" />
                   </h3>
                   {project.category && (
                     <span className="text-xs font-mono bg-coffee-100 dark:bg-neutral-800 text-coffee-700 dark:text-coffee-300 px-2 py-1 rounded">
                       {project.category}
                     </span>
                   )}
                 </div>
                 
                 <p className="text-coffee-600 dark:text-coffee-400 mb-6 text-sm leading-relaxed font-mono line-clamp-3">
                   {project.description}
                 </p>

                 <div className="mt-auto space-y-4">
                   {/* Tech Stack */}
                   <div className="flex flex-wrap gap-2">
                     {project.techStack?.slice(0, 4).map((tech, i) => (
                       <span key={i} className="text-xs font-medium text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-neutral-800 px-2 py-1 rounded border border-slate-200 dark:border-neutral-700">
                         {tech}
                       </span>
                     ))}
                     {project.techStack?.length > 4 && (
                       <span className="text-xs font-medium text-slate-400 px-1 py-1">+ {project.techStack.length - 4}</span>
                     )}
                   </div>

                   {/* Quick Links */}
                   <div className="flex gap-3 pt-2 border-t border-coffee-50 dark:border-neutral-800 opacity-60 group-hover:opacity-100 transition-opacity">
                      {project.githubLink && (
                        <a href={project.githubLink} onClick={(e) => e.stopPropagation()} target="_blank" rel="noopener noreferrer" className="text-coffee-400 hover:text-coffee-700 dark:hover:text-coffee-200">
                          <Github size={16} />
                        </a>
                      )}
                      {project.demoLink && (
                        <a href={project.demoLink} onClick={(e) => e.stopPropagation()} target="_blank" rel="noopener noreferrer" className="text-coffee-400 hover:text-coffee-700 dark:hover:text-coffee-200">
                          <ExternalLink size={16} />
                        </a>
                      )}
                   </div>
                 </div>
              </div>
              </Link>
            </motion.div>
          ))
        )}
      </div>
    </section>
  );
};
