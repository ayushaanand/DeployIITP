import { Variants } from 'framer-motion';

export const ANIMATION: Record<string, Variants> = {
  // Used for wrapping main sections as they scroll into view
  fadeUp: {
    hidden: { opacity: 0, y: 15 }, // Only 15px travel distance (subtle)
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.4, ease: "easeOut" } 
    }
  },
  // Used for the Products Timeline staggering
  staggerChildren: {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  }
};
