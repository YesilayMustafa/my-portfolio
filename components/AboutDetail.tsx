import React, { useEffect, useState } from 'react';
import { AboutItem } from '../types';
import { ArrowLeft, Scissors, Cpu, Heart, Terminal, Globe, Database, Zap, Coffee, Layers, Monitor } from 'lucide-react';
import { motion } from 'framer-motion';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '../firebase-config';

// Duplicate map or import if infrastructure allowed, keeping self-contained here for simplicity in this context
const iconMap: Record<string, React.ElementType> = {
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

interface AboutDetailProps {
  itemId: string;
  onBack: () => void;
}

export const AboutDetail: React.FC<AboutDetailProps> = ({ itemId, onBack }) => {
  const [item, setItem] = useState<AboutItem | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchItem = async () => {
      setLoading(true);
      setError(null);
      try {
        const itemDoc = await getDoc(doc(db, 'about', itemId));
        if (itemDoc.exists()) {
          const data = itemDoc.data();
          setItem({
            id: itemDoc.id,
            title: data.title || '',
            icon: data.icon || 'Heart',
            description: data.description || '',
            detailedDescription: data.detailedDescription
          } as AboutItem);
        } else {
          setError('Item not found');
        }
      } catch (err) {
        console.error("Error fetching about item:", err);
        setError("Unable to load item details.");
      } finally {
        setLoading(false);
      }
    };

    fetchItem();
  }, [itemId]);

  if (loading) {
    return (
      <div className="pt-32 pb-20 max-w-3xl mx-auto px-6 min-h-[80vh] flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-coffee-600 mx-auto mb-4"></div>
          <p className="text-coffee-600 dark:text-coffee-400">Loading...</p>
        </div>
      </div>
    );
  }

  if (error || !item) {
    return (
      <div className="pt-32 pb-20 max-w-3xl mx-auto px-6 min-h-[80vh] flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-500 dark:text-red-400 mb-4">{error || 'Item not found'}</p>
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

  const IconComponent = iconMap[item.icon] || Heart;

  return (
    <div className="pt-32 pb-20 max-w-3xl mx-auto px-6 min-h-[80vh]">
       <motion.button 
        initial={{ x: -10, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        onClick={onBack}
        className="flex items-center gap-2 text-coffee-600 dark:text-coffee-300 hover:text-coffee-900 dark:hover:text-coffee-50 mb-8 transition-colors group"
      >
        <div className="p-2 rounded-full bg-white dark:bg-neutral-900 border border-coffee-200 dark:border-neutral-700 group-hover:border-coffee-400 dark:group-hover:border-neutral-500 transition-colors">
            <ArrowLeft size={20} />
        </div>
        <span className="font-mono text-sm font-medium">Back to About</span>
      </motion.button>

      <motion.div 
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4 }}
        className="bg-white dark:bg-neutral-900 p-8 md:p-12 rounded-2xl shadow-sm border border-coffee-100 dark:border-neutral-800"
      >
         <div className="w-16 h-16 bg-coffee-50 dark:bg-neutral-800 text-coffee-600 dark:text-coffee-300 rounded-full flex items-center justify-center mb-6">
            <IconComponent size={32} />
         </div>
         
         <h1 className="text-3xl md:text-4xl font-bold text-coffee-900 dark:text-coffee-50 mb-6">{item.title}</h1>
         
         <div className="prose prose-coffee dark:prose-invert text-coffee-700 dark:text-coffee-300 max-w-none">
            <p className="text-xl leading-relaxed mb-6 font-light text-coffee-800 dark:text-coffee-200">
              {item.description}
            </p>
            {item.detailedDescription && (
              <>
                <div className="h-px w-20 bg-coffee-200 dark:bg-neutral-700 my-8"></div>
                <div className="whitespace-pre-line text-coffee-700 dark:text-coffee-300">
                  {item.detailedDescription}
                </div>
              </>
            )}
         </div>
      </motion.div>
    </div>
  );
}