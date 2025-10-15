import React from 'react';
import { motion, Variants } from 'framer-motion';
import { DiamondIcon } from './Icons';

interface HomePageProps {
  onStartTryOn: () => void;
  onStartStyleFinder: () => void;
  onStartMoodStylist: () => void;
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2, delayChildren: 0.3 },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 100 } },
};

const HomePage: React.FC<HomePageProps> = ({ onStartTryOn, onStartStyleFinder, onStartMoodStylist }) => {
  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="text-center flex flex-col items-center p-4"
    >
      <motion.div 
        variants={itemVariants} 
        className="relative mb-6"
      >
        <DiamondIcon className="w-24 h-24 text-brand-accent opacity-20" />
        <motion.div 
          className="absolute inset-0 flex items-center justify-center"
          animate={{ scale: [1, 1.1, 1], rotate: [0, 5, -5, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        >
          <DiamondIcon className="w-16 h-16 text-brand-accent" />
        </motion.div>
      </motion.div>
      <motion.h1 variants={itemVariants} className="text-5xl md:text-7xl font-black text-brand-text mb-4 tracking-tighter">
        Define Your Brilliance.
      </motion.h1>
      <motion.p variants={itemVariants} className="max-w-2xl text-lg md:text-xl text-brand-text-secondary mb-10">
        Instantly try on our exclusive jewelry collection with your photo, or let our AI stylist find the perfect pieces for any occasion.
      </motion.p>
      <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4">
        <motion.button
          onClick={onStartStyleFinder}
          className="bg-brand-accent text-brand-primary font-bold py-3 px-8 rounded-full text-lg shadow-lg shadow-brand-accent/30 border-2 border-brand-accent"
          whileHover={{ scale: 1.05, boxShadow: '0 0 20px rgba(212, 175, 55, 0.7)' }}
          whileTap={{ scale: 0.95 }}
          transition={{ type: 'spring', stiffness: 400, damping: 17 }}
        >
          ✨ Find Your Style
        </motion.button>
        <motion.button
          onClick={onStartMoodStylist}
          className="bg-brand-accent text-brand-primary font-bold py-3 px-8 rounded-full text-lg shadow-lg shadow-brand-accent/30 border-2 border-brand-accent"
          whileHover={{ scale: 1.05, boxShadow: '0 0 20px rgba(212, 175, 55, 0.7)' }}
          whileTap={{ scale: 0.95 }}
          transition={{ type: 'spring', stiffness: 400, damping: 17 }}
        >
          💁‍♀️ Mood Stylist
        </motion.button>
        <motion.button
          onClick={onStartTryOn}
          className="bg-transparent text-brand-accent font-bold py-3 px-8 rounded-full text-lg border-2 border-brand-accent"
          whileHover={{ scale: 1.05, backgroundColor: 'rgba(212, 175, 55, 0.1)' }}
          whileTap={{ scale: 0.95 }}
          transition={{ type: 'spring', stiffness: 400, damping: 17 }}
        >
          📸 Virtual Try-On
        </motion.button>
      </motion.div>
    </motion.div>
  );
};

export default HomePage;