import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Jewelry, Recommendation } from '../types';
import { STYLE_QUESTIONS, LOADING_MESSAGES } from '../constants';
import { getStyleRecommendations } from '../services/geminiService';
import Loader from './Loader';

interface StyleFinderPageProps {
  onSelectJewelry: (jewelry: Jewelry) => void;
}

const StyleFinderPage: React.FC<StyleFinderPageProps> = ({ onSelectJewelry }) => {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const [recommendations, setRecommendations] = useState<Recommendation[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleAnswer = async (answer: string) => {
    const newAnswers = [...answers, answer];
    setAnswers(newAnswers);

    if (step < STYLE_QUESTIONS.length - 1) {
      setStep(step + 1);
    } else {
      setIsLoading(true);
      setError(null);
      try {
        const result = await getStyleRecommendations(newAnswers);
        setRecommendations(result);
      } catch (e) {
        console.error("Error getting style recommendations:", e);
        setError("Our AI stylist is taking a short break. Please try again later.");
      } finally {
        setIsLoading(false);
        setStep(step + 1); // Move to results view
      }
    }
  };
  
  const resetQuiz = () => {
    setStep(0);
    setAnswers([]);
    setRecommendations([]);
    setError(null);
  }

  const renderContent = () => {
    if (isLoading) {
      return <Loader messages={LOADING_MESSAGES} />;
    }
    if (error) {
        return (
          <div className="text-center">
            <p className="text-red-400 p-4">{error}</p>
            <button onClick={resetQuiz} className="mt-4 text-brand-text-secondary hover:text-brand-accent">
                Start Over
            </button>
          </div>
        );
    }
    if (step < STYLE_QUESTIONS.length) {
      const currentQuestion = STYLE_QUESTIONS[step];
      return (
        <motion.div key={step} initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -50 }} className="text-center">
          <h2 className="text-3xl font-bold mb-6">{currentQuestion.question}</h2>
          <div className="grid grid-cols-2 gap-4">
            {currentQuestion.options.map((option) => (
              <motion.button
                key={option}
                onClick={() => handleAnswer(option)}
                className="p-4 bg-brand-secondary rounded-lg font-semibold text-brand-text border-2 border-transparent"
                whileHover={{ scale: 1.05, borderColor: '#d4af37' }}
                whileTap={{ scale: 0.95 }}
              >
                {option}
              </motion.button>
            ))}
          </div>
        </motion.div>
      );
    }
    // Results view
    return (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center">
            <h2 className="text-3xl font-bold mb-2">Your Style Profile Results</h2>
            <p className="text-brand-text-secondary mb-6">Our AI stylist recommends these pieces just for you.</p>
            <div className="grid md:grid-cols-3 gap-6">
                {recommendations.map((rec, index) => (
                    <motion.div 
                        key={rec.jewelry.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.2 }}
                        className="bg-brand-secondary p-4 rounded-lg flex flex-col"
                    >
                        <img src={rec.jewelry.imageUrl} alt={rec.jewelry.name} className="w-full h-40 object-contain mb-4" />
                        <h3 className="font-bold text-lg">{rec.jewelry.name}</h3>
                        <p className="text-sm text-brand-text-secondary flex-grow my-2">{rec.reason}</p>
                        <button 
                            onClick={() => onSelectJewelry(rec.jewelry)}
                            className="mt-auto bg-brand-accent text-brand-primary font-bold py-2 px-4 rounded-full text-sm hover:scale-105 transition-transform"
                        >
                            Try It On
                        </button>
                    </motion.div>
                ))}
            </div>
             <button onClick={resetQuiz} className="mt-8 text-brand-text-secondary hover:text-brand-accent">
                Start Over
            </button>
        </motion.div>
    );
  };

  return (
    <div className="w-full max-w-4xl mx-auto p-4 flex flex-col items-center justify-center min-h-[400px]">
        <AnimatePresence mode="wait">
            {renderContent()}
        </AnimatePresence>
    </div>
  );
};

export default StyleFinderPage;