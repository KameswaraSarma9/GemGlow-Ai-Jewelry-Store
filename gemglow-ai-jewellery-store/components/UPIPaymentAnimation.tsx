import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface UPIPaymentAnimationProps {
    onComplete: () => void;
}

const UPIPaymentAnimation: React.FC<UPIPaymentAnimationProps> = ({ onComplete }) => {
    const [status, setStatus] = useState<'processing' | 'success'>('processing');

    useEffect(() => {
        const processTimer = setTimeout(() => {
            setStatus('success');
        }, 2500); // Simulate processing time

        const completeTimer = setTimeout(() => {
            onComplete();
        }, 4000); // Close the animation after success

        return () => {
            clearTimeout(processTimer);
            clearTimeout(completeTimer);
        };
    }, [onComplete]);

    return (
        <div className="fixed inset-0 bg-black/80 flex flex-col items-center justify-center z-50">
            <AnimatePresence mode="wait">
                {status === 'processing' && (
                    <motion.div
                        key="processing"
                        initial={{ opacity: 0, scale: 0.5 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.5 }}
                        className="flex flex-col items-center"
                    >
                        <div className="relative w-20 h-20">
                            <motion.div
                                className="absolute inset-0 rounded-full border-4 border-blue-500"
                                animate={{
                                    scale: [1, 1.2, 1],
                                    opacity: [0.8, 0.2, 0.8],
                                }}
                                transition={{
                                    duration: 1.5,
                                    repeat: Infinity,
                                    ease: 'easeInOut',
                                }}
                            />
                            <div className="absolute inset-0 rounded-full border-4 border-blue-400 opacity-50" />
                        </div>
                        <p className="text-white mt-4 text-lg font-semibold">Processing Payment...</p>
                    </motion.div>
                )}

                {status === 'success' && (
                    <motion.div
                        key="success"
                        initial={{ opacity: 0, scale: 0.5 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.5 }}
                        className="flex flex-col items-center"
                    >
                        <div className="w-20 h-20 rounded-full bg-green-500 flex items-center justify-center">
                            <motion.svg
                                className="w-12 h-12"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="white"
                                strokeWidth="3"
                                initial={{ pathLength: 0 }}
                                animate={{ pathLength: 1 }}
                                transition={{ duration: 0.5, ease: 'easeOut', delay: 0.2 }}
                            >
                                <path d="M5 13l4 4L19 7" />
                            </motion.svg>
                        </div>
                        <p className="text-white mt-4 text-lg font-semibold">Payment Successful!</p>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default UPIPaymentAnimation;