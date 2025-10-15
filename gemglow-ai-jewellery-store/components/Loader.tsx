import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { DiamondIcon } from './Icons';

interface LoaderProps {
    messages: string[];
}

const Loader: React.FC<LoaderProps> = ({ messages }) => {
    const [messageIndex, setMessageIndex] = React.useState(0);

    React.useEffect(() => {
        const interval = setInterval(() => {
            setMessageIndex((prev) => (prev + 1) % messages.length);
        }, 2000);
        return () => clearInterval(interval);
    }, [messages, messages.length]);


  return (
    <div className="flex flex-col items-center justify-center h-96">
      <div className="relative w-20 h-20 mb-4">
        <DiamondIcon className="w-full h-full text-brand-accent/50" />
        <motion.div
          className="absolute inset-0 flex items-center justify-center"
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{
            type: "spring",
            stiffness: 260,
            damping: 20,
            repeat: Infinity,
            repeatDelay: 1
          }}
        >
          <DiamondIcon className="w-12 h-12 text-brand-accent" />
        </motion.div>
      </div>
      <AnimatePresence mode="wait">
        <motion.p 
          key={messageIndex}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.5 }}
          className="text-lg text-brand-text-secondary text-center"
        >
          {messages[messageIndex]}
        </motion.p>
      </AnimatePresence>
    </div>
  );
};

export default Loader;