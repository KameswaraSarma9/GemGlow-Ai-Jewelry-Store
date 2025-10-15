import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Jewelry, BackgroundEnvironment } from '../types';
import { JEWELRY_ITEMS, BACKGROUND_ENVIRONMENTS } from '../constants';
import { UploadIcon } from './Icons';

interface UploadPageProps {
  onTryOn: (photo: string, jewelry: Jewelry, backgroundUrl: string) => void;
  preselectedJewelry?: Jewelry | null;
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

const UploadPage: React.FC<UploadPageProps> = ({ onTryOn, preselectedJewelry }) => {
  const [photo, setPhoto] = useState<string | null>(null);
  const [selectedJewelry, setSelectedJewelry] = useState<Jewelry | null>(preselectedJewelry || null);
  const [selectedBackground, setSelectedBackground] = useState<BackgroundEnvironment>(BACKGROUND_ENVIRONMENTS[0]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
      if(preselectedJewelry) {
          setSelectedJewelry(preselectedJewelry);
      }
  }, [preselectedJewelry]);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files[0]) {
      const file = event.target.files[0];
      const reader = new FileReader();
      reader.onload = (e) => {
        setPhoto(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };
  
  const handleSubmit = () => {
    if (photo && selectedJewelry && selectedBackground) {
      onTryOn(photo, selectedJewelry, selectedBackground.imageUrl);
    }
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="w-full max-w-4xl mx-auto p-4 flex flex-col items-center"
    >
      <motion.h2 variants={itemVariants} className="text-3xl font-bold mb-2">Create Your Look</motion.h2>
      <motion.p variants={itemVariants} className="text-brand-text-secondary mb-8 text-center">1. Upload your photo. 2. Select your jewelry. 3. Choose your scene.</motion.p>
      
      <motion.div variants={itemVariants} className="w-full grid md:grid-cols-2 gap-8 items-start">
        <div className="flex flex-col items-center space-y-4">
          <h3 className="text-xl font-semibold mb-4 text-center">1. Upload Your Photo</h3>
          <motion.div 
            className="w-full max-w-sm h-96 rounded-lg bg-brand-secondary border-2 border-dashed border-brand-text-secondary flex items-center justify-center cursor-pointer overflow-hidden"
            onClick={handleUploadClick}
            whileHover={{ borderColor: '#d4af37', scale: 1.02 }}
          >
            {photo ? (
              <img src={photo} alt="User upload" className="w-full h-full object-cover" />
            ) : (
              <div className="text-center text-brand-text-secondary p-4">
                <UploadIcon className="w-12 h-12 mx-auto mb-2"/>
                <p>Click to upload a photo</p>
                <p className="text-xs">(Ideally a clear portrait)</p>
              </div>
            )}
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileChange}
              className="hidden"
              accept="image/*"
            />
          </motion.div>
        </div>
        
        <div className="flex flex-col items-center space-y-4">
            <div className="w-full max-w-sm">
                <h3 className="text-xl font-semibold mb-4 text-center">2. Select a Piece</h3>
                <div className="grid grid-cols-2 gap-4">
                    {JEWELRY_ITEMS.map((item) => (
                        <motion.div
                        key={item.id}
                        onClick={() => setSelectedJewelry(item)}
                        className={`p-2 rounded-lg cursor-pointer border-2 bg-brand-secondary transition-all ${
                            selectedJewelry?.id === item.id ? 'border-brand-accent ring-2 ring-brand-accent' : 'border-transparent'
                        }`}
                        whileHover={{ scale: 1.05, y: -5 }}
                        >
                        <img src={item.imageUrl} alt={item.name} className="w-full h-32 object-contain mb-2" />
                        <p className="text-xs text-center font-medium">{item.name}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
      </motion.div>
      
      <motion.div variants={itemVariants} className="w-full max-w-4xl mt-12">
        <h3 className="text-xl font-semibold mb-4 text-center">3. Choose Your Scene</h3>
        <div className="flex gap-4 overflow-x-auto pb-4 -mx-4 px-4">
            {BACKGROUND_ENVIRONMENTS.map((bg) => (
                <motion.div
                    key={bg.id}
                    onClick={() => setSelectedBackground(bg)}
                    className={`relative rounded-lg cursor-pointer border-2 transition-all flex-shrink-0 w-40 h-24 overflow-hidden ${
                        selectedBackground?.id === bg.id ? 'border-brand-accent ring-2 ring-brand-accent' : 'border-transparent'
                    }`}
                    whileHover={{ scale: 1.05 }}
                >
                    <img src={bg.imageUrl} alt={bg.name} className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-black/40 flex items-end p-2">
                        <p className="text-xs text-white font-medium">{bg.name}</p>
                    </div>
                </motion.div>
            ))}
        </div>
    </motion.div>

      <motion.button
        onClick={handleSubmit}
        disabled={!photo || !selectedJewelry}
        className="mt-12 bg-brand-accent text-brand-primary font-bold py-3 px-8 rounded-full text-lg disabled:bg-gray-500 disabled:cursor-not-allowed shadow-lg shadow-brand-accent/30"
        whileHover={photo && selectedJewelry ? { scale: 1.05, y: -2 } : {}}
        whileTap={photo && selectedJewelry ? { scale: 0.95 } : {}}
      >
        Virtually Try On
      </motion.button>
    </motion.div>
  );
};

export default UploadPage;
