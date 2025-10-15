import React from 'react';
import { motion, AnimatePresence, Variants } from 'framer-motion';
import { CartItem } from '../types';
import { CloseIcon, RupeeIcon, TrashIcon, PlusIcon, MinusIcon } from './Icons';

interface CartModalProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onRemove: (id: string) => void;
  onUpdateQuantity: (id: string, newQuantity: number) => void;
  onCheckout: () => void;
}

const backdropVariants: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
};

const modalVariants: Variants = {
  hidden: { x: '100%' },
  visible: { x: 0, transition: { type: 'spring', stiffness: 400, damping: 40 } },
  exit: { x: '100%', transition: { type: 'spring', stiffness: 400, damping: 40 } },
};

const CartModal: React.FC<CartModalProps> = ({ isOpen, onClose, items, onRemove, onUpdateQuantity, onCheckout }) => {
  const subtotal = items.reduce((total, item) => total + item.price * item.quantity, 0);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          variants={backdropVariants}
          initial="hidden"
          animate="visible"
          exit="hidden"
          className="fixed inset-0 bg-black/70 flex justify-end z-50"
          onClick={onClose}
        >
          <motion.div
            variants={modalVariants}
            className="bg-brand-primary w-full max-w-md h-full flex flex-col shadow-2xl border-l border-brand-secondary"
            onClick={(e) => e.stopPropagation()}
          >
            <header className="p-4 flex items-center justify-between border-b border-brand-secondary">
              <h2 className="text-xl font-bold">Your Cart</h2>
              <button onClick={onClose} className="p-1 rounded-full text-brand-text-secondary hover:text-brand-accent">
                <CloseIcon className="w-6 h-6" />
              </button>
            </header>
            
            <div className="flex-grow p-4 overflow-y-auto">
              {items.length === 0 ? (
                <div className="text-center text-brand-text-secondary h-full flex flex-col items-center justify-center">
                  <p className="text-lg">Your cart is empty.</p>
                  <p className="text-sm">Find something brilliant to add!</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {items.map(item => (
                    <motion.div 
                        key={item.id} 
                        layout
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, x: -20, transition: { duration: 0.2 } }}
                        className="flex items-center space-x-4 bg-brand-secondary p-3 rounded-lg"
                    >
                      <img src={item.imageUrl} alt={item.name} className="w-20 h-20 object-contain rounded-md bg-white/5 p-1" />
                      <div className="flex-grow">
                        <h3 className="font-semibold text-sm">{item.name}</h3>
                        <p className="text-xs text-brand-text-secondary flex items-center">
                            <RupeeIcon className="w-3 h-3 mr-0.5" />
                            {item.price.toLocaleString('en-IN')}
                        </p>
                        <div className="flex items-center space-x-2 mt-2">
                            <button onClick={() => onUpdateQuantity(item.id, item.quantity - 1)} className="p-1 rounded-full bg-brand-primary hover:bg-brand-accent/20"><MinusIcon className="w-4 h-4" /></button>
                            <span className="font-bold text-sm w-6 text-center">{item.quantity}</span>
                            <button onClick={() => onUpdateQuantity(item.id, item.quantity + 1)} className="p-1 rounded-full bg-brand-primary hover:bg-brand-accent/20"><PlusIcon className="w-4 h-4" /></button>
                        </div>
                      </div>
                      <button onClick={() => onRemove(item.id)} className="p-2 text-brand-text-secondary hover:text-red-500">
                        <TrashIcon className="w-5 h-5" />
                      </button>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>

            <footer className="p-4 border-t border-brand-secondary space-y-4">
              <div className="flex justify-between items-center text-lg">
                <span className="font-semibold">Subtotal</span>
                <span className="font-bold text-brand-accent flex items-center">
                    <RupeeIcon className="w-5 h-5 mr-1" />
                    {subtotal.toLocaleString('en-IN')}
                </span>
              </div>
              <button
                onClick={onCheckout}
                disabled={items.length === 0}
                className="w-full bg-brand-accent text-brand-primary font-bold py-3 rounded-full text-lg disabled:bg-gray-500 disabled:cursor-not-allowed shadow-lg shadow-brand-accent/30 hover:scale-105 transition-transform"
              >
                Checkout
              </button>
            </footer>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default CartModal;
