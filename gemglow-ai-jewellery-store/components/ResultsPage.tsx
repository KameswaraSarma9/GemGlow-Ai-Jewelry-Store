import React, { useState, useRef } from 'react';
import { motion, AnimatePresence, useMotionValue } from 'framer-motion';
import { Jewelry, FullLookAnalysis } from '../types';
import { RupeeIcon, SparklesIcon, ShareIcon, CartIcon, PlusIcon, PlayIcon, CloseIcon } from './Icons';
import Loader from './Loader';
import { generateFullLook } from '../services/geminiService';
import { FULL_LOOK_MESSAGES } from '../constants';

interface ResultsPageProps {
  originalPhoto: string;
  generatedPhoto: string;
  jewelry: Jewelry;
  onTryAgain: () => void;
  onGoHome: () => void;
  onAddToCart: (jewelry: Jewelry) => void;
  onCustomize: (customization: { gemstone: string; metal: string; engraving: string; }) => void;
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.15 } },
};

const ResultsPage: React.FC<ResultsPageProps> = ({ originalPhoto, generatedPhoto, jewelry, onTryAgain, onGoHome, onAddToCart, onCustomize }) => {
    const [isAnalyzingLook, setIsAnalyzingLook] = useState(false);
    const [analysisError, setAnalysisError] = useState<string | null>(null);
    const [fullLookResult, setFullLookResult] = useState<FullLookAnalysis | null>(null);
    const [isSharing, setIsSharing] = useState(false);
    const [isSharingFullLook, setIsSharingFullLook] = useState(false);
    const [isAddedToCart, setIsAddedToCart] = useState(false);
    const [isCustomizeOpen, setCustomizeOpen] = useState(false);
    const [showVideo, setShowVideo] = useState(false);
    
    // Customization form state
    const [gemstone, setGemstone] = useState('');
    const [metal, setMetal] = useState('');
    const [engraving, setEngraving] = useState('');
    
    const containerRef = useRef<HTMLDivElement>(null);
    const sliderX = useMotionValue(0);
    const [isDragging, setIsDragging] = useState(false);

    React.useEffect(() => {
        if (containerRef.current) {
            sliderX.set(containerRef.current.offsetWidth / 2);
        }
    }, []);
    
    const handleStylistAnalysis = async () => {
        setIsAnalyzingLook(true);
        setAnalysisError(null);
        setFullLookResult(null);
        try {
            const result = await generateFullLook(originalPhoto, jewelry);
            setFullLookResult(result);
        } catch(e) {
            console.error(e);
            setAnalysisError("Our AI stylist couldn't complete the look. Please try again.");
        } finally {
            setIsAnalyzingLook(false);
        }
    };
    
    const handleAddToCartClick = () => {
        onAddToCart(jewelry);
        setIsAddedToCart(true);
        setTimeout(() => setIsAddedToCart(false), 2000);
    };

    const handleCustomizeSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onCustomize({ gemstone, metal, engraving });
    };

    const handleShare = async () => {
        if (!navigator.share) {
            alert("Sharing is not supported on this browser.");
            return;
        }

        setIsSharing(true);

        try {
            const response = await fetch(generatedPhoto);
            const blob = await response.blob();
            const file = new File([blob], 'gemglow-try-on.jpg', { type: 'image/jpeg' });
            
            const shareData = {
                files: [file],
                title: 'Check out my new look from GemGlow AI!',
                text: `I just virtually tried on the ${jewelry.name}. What do you think? Try it yourself!`,
                url: window.location.href,
            };

            if (navigator.canShare && navigator.canShare(shareData)) {
                await navigator.share(shareData);
            } else {
                await navigator.share({
                    title: shareData.title,
                    text: shareData.text,
                    url: shareData.url,
                });
            }
        } catch (error) {
            console.error("Sharing failed:", error);
            alert("Could not prepare image for sharing.");
        } finally {
            setIsSharing(false);
        }
    };
    
    const handleShareFullLook = async () => {
        if (!fullLookResult || !fullLookResult.generatedImageUrl) return;
        if (!navigator.share) {
          alert("Sharing is not supported on this browser.");
          return;
        }
    
        setIsSharingFullLook(true);
        try {
          const response = await fetch(fullLookResult.generatedImageUrl);
          const blob = await response.blob();
          const file = new File([blob], 'gemglow-full-look.jpg', { type: blob.type || 'image/jpeg' });
    
          const shareData = {
            files: [file],
            title: 'My AI-Styled Look from GemGlow AI!',
            text: `GemGlow's AI stylist created this complete look for me with the ${jewelry.name}. What do you think?`,
            url: window.location.href,
          };
    
          if (navigator.canShare && navigator.canShare(shareData)) {
            await navigator.share(shareData);
          } else {
             await navigator.share({ title: shareData.title, text: shareData.text, url: shareData.url });
          }
        } catch (error) {
          if (error instanceof Error && error.name !== 'AbortError') {
            console.error("Sharing failed:", error);
            alert("Could not share the look. Please try again.");
          }
        } finally {
          setIsSharingFullLook(false);
        }
      };


  return (
    <>
      <motion.div 
        className="w-full max-w-5xl mx-auto p-4 flex flex-col items-center"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.div variants={itemVariants} className="text-center mb-8">
            <h2 className="text-4xl font-bold">Your Virtual Try-On is Ready!</h2>
            <p className="text-brand-text-secondary mt-2">Drag the slider to see the magic of {jewelry.name}.</p>
        </motion.div>
        
        <motion.div 
            ref={containerRef}
            variants={itemVariants} 
            className="w-full max-w-xl aspect-square rounded-lg shadow-2xl relative overflow-hidden select-none mx-auto mb-8 cursor-grab"
        >
            <img 
                src={generatedPhoto} 
                alt="User with jewelry" 
                className="absolute inset-0 w-full h-full object-cover pointer-events-none"
            />
            <motion.div
                className="absolute inset-0 h-full overflow-hidden pointer-events-none"
                style={{ width: sliderX }}
            >
                <img 
                    src={originalPhoto} 
                    alt="Original user" 
                    className="absolute inset-0 w-full h-full object-cover pointer-events-none max-w-none"
                    style={{ width: containerRef.current?.offsetWidth }}
                />
            </motion.div>
            <motion.div
                className="absolute top-0 bottom-0 w-1 bg-white/50 backdrop-blur-sm z-10"
                style={{ x: sliderX }}
                drag="x"
                dragConstraints={containerRef}
                dragElastic={0}
                dragMomentum={false}
                onDragStart={() => setIsDragging(true)}
                onDragEnd={() => setIsDragging(false)}
            >
                <motion.div 
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/80 backdrop-blur-sm shadow-lg flex items-center justify-center cursor-grab"
                    animate={{ scale: isDragging ? 1.2 : 1 }}
                >
                    <svg className="w-6 h-6 text-brand-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 9l4-4 4 4m0 6l-4 4-4-4" />
                    </svg>
                </motion.div>
            </motion.div>
            {jewelry.videoUrl && (
                <motion.button
                    onClick={() => setShowVideo(true)}
                    className="absolute top-4 right-4 bg-black/50 text-white w-12 h-12 rounded-full flex items-center justify-center backdrop-blur-sm z-20 border border-white/20"
                    whileHover={{ scale: 1.1, backgroundColor: 'rgba(0,0,0,0.7)' }}
                    whileTap={{ scale: 0.95 }}
                    aria-label="Play video preview"
                >
                    <PlayIcon className="w-6 h-6 ml-1" />
                </motion.button>
            )}
        </motion.div>

        <motion.div variants={itemVariants} className="bg-brand-secondary/50 p-6 rounded-lg w-full max-w-xl text-center mb-8">
            <h3 className="text-2xl font-bold">{jewelry.name}</h3>
            <p className="text-brand-text-secondary my-2">{jewelry.description}</p>
            <div className="flex items-center justify-center gap-6 mt-4">
                <p className="text-3xl font-bold text-brand-accent flex items-center justify-center">
                    <RupeeIcon className="w-7 h-7 mr-1" />
                    {jewelry.price.toLocaleString('en-IN')}
                </p>
                <motion.button
                    onClick={handleStylistAnalysis}
                    disabled={isAnalyzingLook}
                    className="bg-brand-primary text-brand-accent font-bold py-2 px-6 rounded-full text-md border-2 border-brand-accent flex items-center gap-2 disabled:opacity-50"
                    whileHover={{ scale: 1.05, backgroundColor: 'rgba(212, 175, 55, 0.1)' }}
                    whileTap={{ scale: 0.95 }}
                >
                    <SparklesIcon className="w-5 h-5" />
                    AI Stylist Analysis
                </motion.button>
            </div>
        </motion.div>
        
        <motion.div variants={itemVariants} className="bg-brand-secondary/50 p-6 rounded-lg w-full max-w-xl text-center mb-8">
            <button onClick={() => setCustomizeOpen(!isCustomizeOpen)} className="w-full flex justify-between items-center font-bold text-lg">
                <span>Customize Your Jewelry</span>
                <motion.div animate={{ rotate: isCustomizeOpen ? 45 : 0 }}>
                    <PlusIcon />
                </motion.div>
            </button>
            <AnimatePresence>
            {isCustomizeOpen && (
                <motion.form 
                    onSubmit={handleCustomizeSubmit}
                    initial={{ height: 0, opacity: 0, marginTop: 0 }}
                    animate={{ height: 'auto', opacity: 1, marginTop: '24px' }}
                    exit={{ height: 0, opacity: 0, marginTop: 0 }}
                    className="overflow-hidden"
                >
                    <div className="space-y-4">
                        <input type="text" value={gemstone} onChange={e => setGemstone(e.target.value)} placeholder="e.g., Blue Sapphire" className="w-full p-2 bg-brand-primary rounded border border-brand-text-secondary/50 focus:ring-brand-accent focus:border-brand-accent" />
                        <input type="text" value={metal} onChange={e => setMetal(e.target.value)} placeholder="e.g., Platinum" className="w-full p-2 bg-brand-primary rounded border border-brand-text-secondary/50 focus:ring-brand-accent focus:border-brand-accent" />
                        <input type="text" value={engraving} onChange={e => setEngraving(e.target.value)} placeholder="e.g., Engrave 'Amor Fati'" className="w-full p-2 bg-brand-primary rounded border border-brand-text-secondary/50 focus:ring-brand-accent focus:border-brand-accent" />
                    </div>
                    <motion.button
                        type="submit"
                        className="mt-4 bg-brand-accent text-brand-primary font-bold py-2 px-6 rounded-full text-md"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                    >
                        Update Look
                    </motion.button>
                </motion.form>
            )}
            </AnimatePresence>
        </motion.div>


        <AnimatePresence>
            {isAnalyzingLook && <Loader messages={FULL_LOOK_MESSAGES} />}
            {analysisError && <p className="text-red-400">{analysisError}</p>}
            {fullLookResult && (
                 <motion.div 
                    className="w-full max-w-5xl mx-auto p-4 flex flex-col items-center mt-8"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                 >
                    <h2 className="text-3xl font-bold mb-4 text-center">Your Complete Look by AI</h2>
                    <div className="grid md:grid-cols-2 gap-4 w-full">
                        <div className="text-center">
                             <img src={originalPhoto} alt="Original" className="rounded-lg shadow-lg w-full aspect-square object-cover" />
                             <p className="font-semibold mt-2">Original</p>
                        </div>
                        <div className="text-center">
                             <img src={fullLookResult.generatedImageUrl} alt="AI Generated Full Look" className="rounded-lg shadow-lg w-full aspect-square object-cover" />
                             <p className="font-semibold mt-2">Your New Style</p>
                        </div>
                    </div>
                    <div className="mt-6 p-4 bg-brand-secondary/50 rounded-lg w-full max-w-2xl">
                         <h4 className="font-bold text-lg text-brand-accent">AI Stylist's Note:</h4>
                         <p className="text-brand-text-secondary">{fullLookResult.outfitDescription}</p>
                    </div>
                    <motion.button
                        onClick={handleShareFullLook}
                        disabled={isSharingFullLook}
                        className="mt-6 bg-transparent text-brand-accent font-bold py-3 px-8 rounded-full text-lg border-2 border-brand-accent flex items-center justify-center gap-2 disabled:opacity-50"
                        whileHover={{ scale: 1.05, backgroundColor: 'rgba(212, 175, 55, 0.1)' }}
                        whileTap={{ scale: 0.95 }}
                    >
                        {isSharingFullLook ? 'Sharing...' : <><ShareIcon className="w-5 h-5" /> Share Look</>}
                    </motion.button>
                 </motion.div>
            )}
        </AnimatePresence>

        <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4 mt-8">
             <motion.button
                onClick={handleAddToCartClick}
                disabled={isAddedToCart}
                className="bg-brand-accent text-brand-primary font-bold py-3 px-8 rounded-full text-lg shadow-lg shadow-brand-accent/30 border-2 border-brand-accent flex items-center justify-center gap-2 w-48"
                whileHover={{ scale: 1.05, boxShadow: '0 0 20px rgba(212, 175, 55, 0.7)' }}
                whileTap={{ scale: 0.95 }}
            >
                <AnimatePresence mode="wait">
                {isAddedToCart ? (
                    <motion.span key="added" initial={{y:10, opacity: 0}} animate={{y:0, opacity: 1}} exit={{y:-10, opacity:0}}>
                        Added ✓
                    </motion.span>
                ) : (
                    <motion.span key="add" initial={{y:10, opacity: 0}} animate={{y:0, opacity: 1}} exit={{y:-10, opacity:0}} className="flex items-center gap-2">
                        <CartIcon className="w-5 h-5"/> Add to Cart
                    </motion.span>
                )}
                </AnimatePresence>
            </motion.button>
            <motion.button
                onClick={handleShare}
                disabled={isSharing}
                className="bg-transparent text-brand-accent font-bold py-3 px-8 rounded-full text-lg border-2 border-brand-accent flex items-center justify-center gap-2 disabled:opacity-50"
                whileHover={{ scale: 1.05, backgroundColor: 'rgba(212, 175, 55, 0.1)' }}
                whileTap={{ scale: 0.95 }}
            >
                {isSharing ? 'Preparing...' : <><ShareIcon className="w-5 h-5" /> Share</>}
            </motion.button>
            <motion.button
                onClick={onTryAgain}
                className="bg-transparent text-brand-accent font-bold py-3 px-8 rounded-full text-lg border-2 border-brand-accent"
                whileHover={{ scale: 1.05, backgroundColor: 'rgba(212, 175, 55, 0.1)' }}
                whileTap={{ scale: 0.95 }}
            >
                Try Another Piece
            </motion.button>
        </motion.div>
         <button onClick={onGoHome} className="mt-8 text-brand-text-secondary hover:text-brand-accent">
            Back to Home
        </button>
      </motion.div>

      <AnimatePresence>
        {showVideo && jewelry.videoUrl && (
          <motion.div
            className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowVideo(false)}
          >
            <motion.div
              className="relative w-full max-w-2xl aspect-video bg-black rounded-lg overflow-hidden shadow-2xl"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{type: 'spring', damping: 20, stiffness: 200}}
              onClick={(e) => e.stopPropagation()}
            >
              <video
                src={jewelry.videoUrl}
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-full object-contain"
              />
              <motion.button
                onClick={() => setShowVideo(false)}
                className="absolute top-2 right-2 bg-white/20 text-white p-1 rounded-full backdrop-blur-sm"
                whileHover={{ scale: 1.1, backgroundColor: 'rgba(255,255,255,0.3)' }}
                whileTap={{ scale: 0.9 }}
                aria-label="Close video"
              >
                <CloseIcon className="w-6 h-6" />
              </motion.button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default ResultsPage;