import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Scissors, Cpu, Heart, ArrowRight, Terminal, Globe, Database, Zap, Coffee, Layers, Monitor } from 'lucide-react';
import { SectionId, AboutItem } from '../types';
import { collection, getDocs } from 'firebase/firestore';
import { db } from '../firebase-config';

// Map string names to Lucide components
export const iconMap: Record<string, React.ElementType> = {
  Scissors,
  Cpu,
  Heart,
  Terminal,
  Globe,
  Database,
  Zap,
  Coffee,
  Layers,
  Monitor
};

export const About: React.FC = () => {
  const [items, setItems] = useState<AboutItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAboutItems = async () => {
      try {
        const querySnapshot = await getDocs(collection(db, 'about'));
        const fetchedItems: AboutItem[] = querySnapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        } as AboutItem));
        setItems(fetchedItems);
      } catch (error) {
        console.error("Error fetching about items:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchAboutItems();
  }, []);

  const renderIcon = (iconName: string) => {
    const IconComponent = iconMap[iconName] || Heart; 
    return <IconComponent size={20} />;
  };

  return (
    <section id={SectionId.ABOUT} className="py-20 border-t border-coffee-200 dark:border-neutral-800">
      <div className="grid md:grid-cols-3 gap-12">
        
        <div className="md:col-span-1">
          <h2 className="text-3xl font-bold text-coffee-900 dark:text-coffee-50 mb-6">About Me</h2>
          <div className="relative">
             <div className="aspect-[3/4] rounded-lg overflow-hidden bg-coffee-800 rotate-1 shadow-lg">
                <img 
                  src="https://picsum.photos/400/500?grayscale" 
                  alt="Profile" 
                  className="object-cover w-full h-full opacity-90 hover:opacity-100 transition-opacity"
                />
             </div>
             
          </div>
        </div>

        <div className="md:col-span-2 flex flex-col justify-center">
          <p className="text-lg text-coffee-700 dark:text-coffee-200 leading-relaxed mb-4">
            I'm a Software Engineering student who enjoys the process of learning and creating. 
            My main focus right now is improving my skills in various domains rather than sticking to just one.
          </p>
          <p className="text-lg text-coffee-700 dark:text-coffee-200 leading-relaxed mb-8">
            Currently, I'm spending most of my time on <strong>Game Development with Unity & C#</strong> and getting creative with <strong>2D Pixel Art</strong>. 
            I'm also exploring Mobile Application development using <strong>React Native</strong> and diving into the world of AI with <strong>Artificial Neural Networks (ANN)</strong> and Machine Learning.
          </p>

          {loading ? (
             <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 animate-pulse">
                {[1, 2, 3].map(i => (
                  <div key={i} className="h-40 bg-coffee-50 dark:bg-neutral-800 rounded-xl border border-coffee-100 dark:border-neutral-800"></div>
                ))}
             </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
               {items.map((item) => (
                 <motion.div 
                   key={item.id}
                   whileHover={{ y: -5 }}
                   className="p-5 bg-white dark:bg-neutral-900 rounded-xl border border-coffee-100 dark:border-neutral-800 shadow-sm cursor-pointer group hover:border-coffee-300 dark:hover:border-neutral-600 transition-all"
                 >
                   <Link to={`/about/${item.id}`} className="block">
                    <div className="flex justify-between items-start">
                      <div className="w-10 h-10 bg-coffee-50 dark:bg-neutral-800 text-coffee-600 dark:text-coffee-300 rounded-full flex items-center justify-center mb-3 group-hover:bg-coffee-100 dark:group-hover:bg-neutral-700 transition-colors">
                         {renderIcon(item.icon)}
                      </div>
                      <ArrowRight size={16} className="text-coffee-300 dark:text-neutral-600 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                    <h3 className="font-bold text-coffee-900 dark:text-coffee-100 mb-2">{item.title}</h3>
                    <p className="text-sm text-coffee-600 dark:text-coffee-400 line-clamp-2">
                      {item.description}
                    </p>
                   </Link>
                 </motion.div>
               ))}
            </div>
          )}
        </div>

      </div>
    </section>
  );
};