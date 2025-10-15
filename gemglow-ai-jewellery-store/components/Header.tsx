import React from 'react';
import { DiamondIcon, DashboardIcon, CartIcon } from './Icons';
import { motion } from 'framer-motion';

interface HeaderProps {
  onNavigateHome: () => void;
  onNavigateToDashboard: () => void;
  onOpenCart: () => void;
  cartItemCount: number;
}

const Header: React.FC<HeaderProps> = ({ onNavigateHome, onNavigateToDashboard, onOpenCart, cartItemCount }) => {
  return (
    <header className="w-full p-4 flex items-center justify-between bg-brand-primary/80 backdrop-blur-sm sticky top-0 z-50">
      <motion.div
        className="flex items-center space-x-2 cursor-pointer"
        onClick={onNavigateHome}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        <DiamondIcon className="w-8 h-8 text-brand-accent" />
        <h1 className="text-2xl font-bold text-brand-text tracking-tight">GemGlow AI</h1>
      </motion.div>
      <div className="flex items-center space-x-2">
        <motion.button
          onClick={onNavigateToDashboard}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className="p-2 rounded-full text-brand-text-secondary hover:text-brand-accent transition-colors"
          aria-label="Open Dashboard"
        >
          <DashboardIcon className="w-6 h-6" />
        </motion.button>
        <motion.button
          onClick={onOpenCart}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className="p-2 relative rounded-full text-brand-text-secondary hover:text-brand-accent transition-colors"
          aria-label="Open Cart"
        >
          <CartIcon className="w-6 h-6" />
          {cartItemCount > 0 && (
            <motion.span 
              className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 500, damping: 20 }}
            >
              {cartItemCount}
            </motion.span>
          )}
        </motion.button>
      </div>
    </header>
  );
};

export default Header;
