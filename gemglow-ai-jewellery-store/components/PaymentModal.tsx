import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, Variants } from 'framer-motion';
import { CartItem } from '../types';
import { CloseIcon, RupeeIcon, WalletIcon, ShieldCheckIcon } from './Icons';

interface PaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
}

type PaymentStep = 'summary' | 'payment' | 'success';

const backdropVariants: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
};

const modalVariants: Variants = {
  hidden: { opacity: 0, y: -50, scale: 0.95 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { type: 'spring', stiffness: 300, damping: 30 } },
  exit: { opacity: 0, y: 50, scale: 0.95, transition: { duration: 0.2 } },
};

const stepVariants: Variants = {
  hidden: { opacity: 0, x: 50 },
  visible: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: -50 },
}

const ConfettiPiece: React.FC<{ initialX: number, initialY: number, rotate: number, color: string }> = ({ initialX, initialY, rotate, color }) => {
    return (
        <motion.div
            className="absolute w-2 h-4"
            style={{ backgroundColor: color, left: `${initialX}%`, top: `${initialY}%` }}
            initial={{ opacity: 1, y: 0, rotate: 0 }}
            animate={{ opacity: 0, y: 200, rotate: rotate }}
            transition={{ duration: 1.5, ease: "easeOut" }}
        />
    );
};

const PaymentModal: React.FC<PaymentModalProps> = ({ isOpen, onClose, items }) => {
  const [step, setStep] = useState<PaymentStep>('summary');
  const [selectedMethod, setSelectedMethod] = useState('Card');
  
  // Reset step when modal is opened
  useEffect(() => {
    if (isOpen) {
      setStep('summary');
    }
  }, [isOpen]);

  if (items.length === 0) return null;

  const totalPrice = items.reduce((total, item) => total + item.price * item.quantity, 0);
  
  const confettiColors = ["#d4af37", "#f0f0f0", "#a0a0a0", "#ffffff"];
  const confettiPieces = Array.from({ length: 50 }).map((_, i) => ({
    id: i,
    initialX: Math.random() * 100,
    initialY: Math.random() * -50,
    rotate: Math.random() * 360,
    color: confettiColors[Math.floor(Math.random() * confettiColors.length)],
  }));

  const renderStep = () => {
    switch (step) {
      case 'summary':
        return (
          <motion.div key="summary" variants={stepVariants}>
            <div className="p-4 bg-brand-primary/50 rounded-lg mb-6 max-h-48 overflow-y-auto">
              {items.map(item => (
                <div key={item.id} className="flex items-center justify-between py-2 border-b border-brand-secondary last:border-b-0">
                  <div className="flex items-center space-x-3">
                    <img src={item.imageUrl} alt={item.name} className="w-10 h-10 object-contain rounded-md" />
                    <div>
                      <h4 className="font-semibold text-sm">{item.name}</h4>
                      <p className="text-xs text-brand-text-secondary">Qty: {item.quantity}</p>
                    </div>
                  </div>
                  <p className="font-semibold text-sm flex items-center"><RupeeIcon className="w-3.5 h-3.5 mr-0.5" />{(item.price * item.quantity).toLocaleString('en-IN')}</p>
                </div>
              ))}
            </div>
            <div className="flex justify-between items-center mb-6">
                <h3 className="font-semibold text-lg">Total</h3>
                <p className="text-2xl font-bold text-brand-accent flex items-center">
                  <RupeeIcon className="w-6 h-6 mr-1" />
                  {totalPrice.toLocaleString('en-IN')}
                </p>
            </div>
            <button
              onClick={() => setStep('payment')}
              className="w-full bg-brand-accent text-brand-primary font-bold py-3 rounded-full text-lg shadow-lg shadow-brand-accent/30 hover:scale-105 transition-transform"
            >
              Proceed to Pay
            </button>
          </motion.div>
        );
      case 'payment':
        return (
          <motion.div key="payment" variants={stepVariants}>
            <h3 className="text-lg font-semibold text-center mb-4">Select Payment Method</h3>
            <div className="space-y-3">
                {['Card', 'UPI', 'Netbanking'].map(method => (
                    <button key={method} onClick={() => setSelectedMethod(method)} className={`w-full text-left p-3 rounded-lg border-2 transition-colors flex items-center ${selectedMethod === method ? 'bg-brand-accent/20 border-brand-accent' : 'bg-brand-primary/50 border-transparent hover:border-brand-text-secondary'}`}>
                        <div className={`w-5 h-5 rounded-full border-2 mr-3 flex items-center justify-center ${selectedMethod === method ? 'border-brand-accent' : 'border-brand-text-secondary'}`}>
                            {selectedMethod === method && <div className="w-2.5 h-2.5 bg-brand-accent rounded-full" />}
                        </div>
                        {method}
                    </button>
                ))}
            </div>
             <button
              onClick={() => {
                // Simulate payment processing
                setTimeout(() => setStep('success'), 500);
              }}
              className="mt-6 w-full bg-brand-accent text-brand-primary font-bold py-3 rounded-full text-lg shadow-lg shadow-brand-accent/30 hover:scale-105 transition-transform"
            >
              Pay Securely
            </button>
          </motion.div>
        );
      case 'success':
        return (
           <motion.div key="success" variants={stepVariants} className="text-center relative overflow-hidden">
                {confettiPieces.map(p => <ConfettiPiece key={p.id} {...p} />)}
                <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', stiffness: 200, damping: 10, delay: 0.2 }}
                    className="w-24 h-24 bg-green-500/20 rounded-full mx-auto flex items-center justify-center mb-4"
                >
                     <ShieldCheckIcon className="w-16 h-16 text-green-400" />
                </motion.div>
                <h2 className="text-2xl font-bold text-green-400 mb-2">Payment Successful!</h2>
                <p className="text-brand-text-secondary">Your order has been placed and is on its way.</p>
                <button
                    onClick={onClose}
                    className="mt-6 w-full bg-brand-primary/80 text-brand-text font-semibold py-3 rounded-full text-lg hover:bg-brand-primary"
                >
                    Close
                </button>
           </motion.div>
        );
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          variants={backdropVariants}
          initial="hidden"
          animate="visible"
          exit="hidden"
          className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4"
          onClick={onClose}
        >
          <motion.div
            variants={modalVariants}
            exit="exit"
            className="bg-brand-secondary w-full max-w-sm rounded-2xl p-6 shadow-2xl border border-brand-accent/20 relative"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center space-x-2">
                <WalletIcon className="w-7 h-7 text-brand-accent" />
                <h2 className="text-2xl font-bold text-brand-text">Checkout</h2>
              </div>
              <button onClick={onClose} className="p-1 rounded-full text-brand-text-secondary hover:text-brand-accent transition-colors">
                <CloseIcon className="w-6 h-6" />
              </button>
            </div>
            <AnimatePresence mode="wait">
              {renderStep()}
            </AnimatePresence>
             <div className="flex items-center justify-center space-x-2 mt-4 text-xs text-brand-text-secondary">
                <ShieldCheckIcon className="w-4 h-4" />
                <span>Secure Payments by Razorpay</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default PaymentModal;
