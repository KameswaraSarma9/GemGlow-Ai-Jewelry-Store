import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Jewelry, Recommendation } from '../types';
import { LOADING_MESSAGES } from '../constants';
import { getMoodRecommendations } from '../services/geminiService';
import Loader from './Loader';
import { CameraIcon } from './Icons';

interface MoodStylistPageProps {
  onSelectJewelry: (jewelry: Jewelry) => void;
}

const MoodStylistPage: React.FC<MoodStylistPageProps> = ({ onSelectJewelry }) => {
  const [recommendations, setRecommendations] = useState<Recommendation[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [cameraError, setCameraError] = useState<string | null>(null);
  const [isCameraReady, setCameraReady] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    let stream: MediaStream;
    const enableCamera = async () => {
      try {
        stream = await navigator.mediaDevices.getUserMedia({ video: true });
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          setCameraReady(true);
        }
      } catch (err) {
        console.error("Camera access denied:", err);
        setCameraError("Camera access is required for Mood Stylist. Please enable it in your browser settings.");
      }
    };

    enableCamera();

    return () => {
      stream?.getTracks().forEach(track => track.stop());
    };
  }, []);
  
  const handleAnalysis = async () => {
    if (!videoRef.current || !canvasRef.current) return;
    
    const video = videoRef.current;
    const canvas = canvasRef.current;
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    canvas.getContext('2d')?.drawImage(video, 0, 0, video.videoWidth, video.videoHeight);
    
    const photoDataUrl = canvas.toDataURL('image/jpeg');

    setIsLoading(true);
    setError(null);
    try {
      const result = await getMoodRecommendations(photoDataUrl);
      setRecommendations(result);
    } catch (e) {
      console.error("Error getting mood recommendations:", e);
      setError("Our AI stylist is taking a short break. Please try again later.");
    } finally {
      setIsLoading(false);
    }
  };
  
  const reset = () => {
      setRecommendations([]);
      setError(null);
      setIsLoading(false);
  }

  const renderContent = () => {
    if (isLoading) {
      return <Loader messages={LOADING_MESSAGES} />;
    }
    if (error) {
        return (
          <div className="text-center">
            <p className="text-red-400 p-4">{error}</p>
            <button onClick={reset} className="mt-4 text-brand-text-secondary hover:text-brand-accent">
                Try Again
            </button>
          </div>
        );
    }
    if (recommendations.length > 0) {
        return (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center">
                <h2 className="text-3xl font-bold mb-2">Based On Your Mood...</h2>
                <p className="text-brand-text-secondary mb-6">Our AI stylist thinks these pieces capture your vibe.</p>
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
                 <button onClick={reset} className="mt-8 text-brand-text-secondary hover:text-brand-accent">
                    Analyze Again
                </button>
            </motion.div>
        );
    }

    return (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center flex flex-col items-center">
          <h2 className="text-3xl font-bold mb-2">AI Mood Stylist</h2>
          <p className="text-brand-text-secondary mb-6 max-w-md">Let our AI detect your mood and find jewelry that resonates with you. Simply look at the camera and smile!</p>
          <div className="w-full max-w-md aspect-square rounded-lg bg-brand-secondary overflow-hidden relative mb-6 border-2 border-brand-secondary">
              <video ref={videoRef} autoPlay playsInline className="w-full h-full object-cover scale-x-[-1]" />
              <AnimatePresence>
                {!isCameraReady && (
                    <motion.div 
                        className="absolute inset-0 bg-brand-primary/80 backdrop-blur-sm flex flex-col items-center justify-center p-4"
                        exit={{ opacity: 0 }}
                    >
                       {cameraError ? <p className="text-red-400">{cameraError}</p> : <p>Starting camera...</p>}
                    </motion.div>
                )}
              </AnimatePresence>
          </div>
          <canvas ref={canvasRef} className="hidden" />
          <motion.button
            onClick={handleAnalysis}
            disabled={!isCameraReady}
            className="bg-brand-accent text-brand-primary font-bold py-3 px-8 rounded-full text-lg shadow-lg shadow-brand-accent/30 disabled:bg-gray-500 flex items-center gap-2"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <CameraIcon className="w-6 h-6" />
            Analyze My Mood
          </motion.button>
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

export default MoodStylistPage;
