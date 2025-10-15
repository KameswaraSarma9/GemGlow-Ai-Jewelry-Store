import React, { useState } from 'react';
import { AnimatePresence, motion, Transition } from 'framer-motion';
import { Jewelry, CartItem } from './types';
import { VIRTUAL_TRY_ON_MESSAGES } from './constants';
import { virtualTryOn, customizeJewelry } from './services/geminiService';

import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './components/HomePage';
import UploadPage from './components/UploadPage';
import StyleFinderPage from './components/StyleFinderPage';
import MoodStylistPage from './components/MoodStylistPage';
import ResultsPage from './components/ResultsPage';
import Loader from './components/Loader';
import DashboardPage from './components/DashboardPage';
import CartModal from './components/CartModal';
import PaymentModal from './components/PaymentModal';
import Chatbot from './components/Chatbot';

type Page = 'home' | 'upload' | 'style-finder' | 'results' | 'dashboard' | 'loading' | 'mood-stylist';

const pageVariants = {
  initial: { opacity: 0, x: 30 },
  in: { opacity: 1, x: 0 },
  out: { opacity: 0, x: -30 },
};

const pageTransition: Transition = {
  type: 'spring',
  stiffness: 250,
  damping: 25,
};

const App: React.FC = () => {
  const [page, setPage] = useState<Page>('home');
  const [userPhoto, setUserPhoto] = useState<string | null>(null);
  const [generatedPhoto, setGeneratedPhoto] = useState<string | null>(null);
  const [selectedJewelry, setSelectedJewelry] = useState<Jewelry | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loadingMessages, setLoadingMessages] = useState<string[]>([]);
  
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isPaymentModalOpen, setPaymentModalOpen] = useState(false);
  const [isChatbotOpen, setChatbotOpen] = useState(false);

  const resetToHome = () => {
    setPage('home');
    setUserPhoto(null);
    setGeneratedPhoto(null);
    setSelectedJewelry(null);
    setError(null);
  };

  const handleStartTryOn = () => {
    setSelectedJewelry(null);
    setPage('upload');
  };

  const handleStartStyleFinder = () => {
    setPage('style-finder');
  };
  
  const handleStartMoodStylist = () => {
    setPage('mood-stylist');
  };

  const handleJewelrySelection = (jewelry: Jewelry) => {
    setSelectedJewelry(jewelry);
    setPage('upload');
  };

  const handleTryOn = async (photo: string, jewelry: Jewelry, backgroundUrl: string) => {
    setUserPhoto(photo);
    setSelectedJewelry(jewelry);
    setLoadingMessages(VIRTUAL_TRY_ON_MESSAGES);
    setPage('loading');
    setError(null);

    try {
      const resultImage = await virtualTryOn(photo, jewelry, backgroundUrl);
      setGeneratedPhoto(resultImage);
      setPage('results');
    } catch (e) {
      console.error("Error during virtual try-on:", e);
      setError("Sorry, we couldn't create your virtual look. The AI might be busy. Please try again.");
      setPage('upload');
    }
  };

  const handleCustomizeJewelry = async (customization: { gemstone: string; metal: string; engraving: string; }) => {
    if (!generatedPhoto || !selectedJewelry) return;
    
    setLoadingMessages(["Applying your custom touches...", "Our AI is crafting your design...", "Polishing the final piece..."]);
    setPage('loading');
    setError(null);

    try {
        const resultImage = await customizeJewelry(generatedPhoto, selectedJewelry, customization);
        setGeneratedPhoto(resultImage);
        setPage('results');
    } catch (e) {
        console.error("Error during jewelry customization:", e);
        setError("Sorry, we couldn't apply the customizations. Please try again.");
        setPage('results');
    }
  };
  
  const handleAddToCart = (itemToAdd: Jewelry) => {
    setCart(prevCart => {
        const existingItem = prevCart.find(item => item.id === itemToAdd.id);
        if (existingItem) {
            return prevCart.map(item =>
                item.id === itemToAdd.id ? { ...item, quantity: item.quantity + 1 } : item
            );
        }
        return [...prevCart, { ...itemToAdd, quantity: 1 }];
    });
    if(cart.length === 0) {
        setTimeout(() => setIsCartOpen(true), 500);
    }
  };
  
  const handleUpdateCartQuantity = (itemId: string, newQuantity: number) => {
    if (newQuantity <= 0) {
        handleRemoveFromCart(itemId);
    } else {
        setCart(prevCart =>
            prevCart.map(item =>
                item.id === itemId ? { ...item, quantity: newQuantity } : item
            )
        );
    }
  };
  
  const handleRemoveFromCart = (itemId: string) => {
      setCart(prevCart => prevCart.filter(item => item.id !== itemId));
  };
  
  const handleCheckout = () => {
      setIsCartOpen(false);
      setPaymentModalOpen(true);
  };

  const renderPage = () => {
    switch (page) {
      case 'home':
        return <HomePage onStartTryOn={handleStartTryOn} onStartStyleFinder={handleStartStyleFinder} onStartMoodStylist={handleStartMoodStylist} />;
      case 'upload':
        return <UploadPage onTryOn={handleTryOn} preselectedJewelry={selectedJewelry} />;
      case 'style-finder':
        return <StyleFinderPage onSelectJewelry={handleJewelrySelection} />;
      case 'mood-stylist':
        return <MoodStylistPage onSelectJewelry={handleJewelrySelection} />;
      case 'results':
        if (userPhoto && generatedPhoto && selectedJewelry) {
          return <ResultsPage 
            originalPhoto={userPhoto} 
            generatedPhoto={generatedPhoto} 
            jewelry={selectedJewelry}
            onTryAgain={() => setPage('upload')}
            onGoHome={resetToHome}
            onAddToCart={handleAddToCart}
            onCustomize={handleCustomizeJewelry}
            />;
        }
        resetToHome();
        return null;
      case 'dashboard':
        return <DashboardPage />;
      case 'loading':
        return <Loader messages={loadingMessages} />;
      default:
        return <HomePage onStartTryOn={handleStartTryOn} onStartStyleFinder={handleStartStyleFinder} onStartMoodStylist={handleStartMoodStylist} />;
    }
  };

  return (
    <div className="bg-brand-primary min-h-screen text-brand-text font-sans flex flex-col">
      <Header 
        onNavigateHome={resetToHome} 
        onNavigateToDashboard={() => setPage('dashboard')}
        onOpenCart={() => setIsCartOpen(true)}
        cartItemCount={cart.reduce((sum, item) => sum + item.quantity, 0)}
      />
      <main className="container mx-auto px-4 py-8 flex-grow flex items-center justify-center">
        {error && (page === 'upload' || page === 'results') && (
            <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="bg-red-900/50 text-red-200 p-4 rounded-lg mb-4 text-center"
            >
                {error}
            </motion.div>
        )}
        <AnimatePresence mode="wait">
          <motion.div
            key={page}
            initial="initial"
            animate="in"
            exit="out"
            variants={pageVariants}
            transition={pageTransition}
            className="w-full"
          >
            {renderPage()}
          </motion.div>
        </AnimatePresence>
      </main>
      <Footer />
      <CartModal 
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cart}
        onRemove={handleRemoveFromCart}
        onUpdateQuantity={handleUpdateCartQuantity}
        onCheckout={handleCheckout}
      />
      <PaymentModal
        isOpen={isPaymentModalOpen}
        onClose={() => setPaymentModalOpen(false)}
        items={cart}
      />
      <Chatbot isOpen={isChatbotOpen} onOpen={() => setChatbotOpen(true)} onClose={() => setChatbotOpen(false)} />
    </div>
  );
};

export default App;