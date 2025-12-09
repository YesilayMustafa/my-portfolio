import React from 'react';

export interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  detailedDescription?: string; // Detailed content for project detail page
  learnedItems?: string[]; // List of things learned (for "What I Learned" section)
  techStack: string[];
  visualComponent?: React.ReactNode; // Optional now, as we might use imageUrl
  imageUrl?: string; // URL from Firestore
  githubLink?: string;
  demoLink?: string;
  createdAt?: any; // Timestamp
}

export interface AboutItem {
  id: string;
  title: string;
  icon: string; // Name of the icon (e.g., 'Scissors', 'Cpu')
  description: string;
  detailedDescription?: string; // Detailed content for about detail page
}

export enum SectionId {
  HERO = 'hero',
  PROJECTS = 'projects',
  ABOUT = 'about',
  CONTACT = 'contact'
}