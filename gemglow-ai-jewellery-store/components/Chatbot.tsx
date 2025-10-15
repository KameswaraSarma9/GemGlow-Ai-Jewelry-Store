import React, { useState, useEffect, useRef, FormEvent } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChatIcon, CloseIcon, SparklesIcon, RupeeIcon } from './Icons';
import { sendMessageToChat } from '../services/geminiService';
import { Jewelry } from '../types';
import { JEWELRY_ITEMS } from '../constants';

type MessagePart = { type: 'text'; content: string } | { type: 'image'; jewelry: Jewelry };

interface Message {
  role: 'user' | 'model';
  parts: MessagePart[];
}

interface ChatbotProps {
    isOpen: boolean;
    onOpen: () => void;
    onClose: () => void;
}

const parseMessageContent = (text: string): MessagePart[] => {
    const parts: MessagePart[] = [];
    const regex = /\[SHOW_JEWELRY:(.*?)]/g;
    let lastIndex = 0;
    let match;

    while ((match = regex.exec(text)) !== null) {
        if (match.index > lastIndex) {
            parts.push({ type: 'text', content: text.substring(lastIndex, match.index) });
        }

        const jewelryId = match[1];
        const jewelry = JEWELRY_ITEMS.find(item => item.id === jewelryId);
        if (jewelry) {
            parts.push({ type: 'image', jewelry });
        }

        lastIndex = regex.lastIndex;
    }

    if (lastIndex < text.length) {
        parts.push({ type: 'text', content: text.substring(lastIndex) });
    }
    
    // If no tags were found, return the whole text as a single part.
    return parts.length > 0 ? parts : [{ type: 'text', content: text }];
};


const Chatbot: React.FC<ChatbotProps> = ({ isOpen, onOpen, onClose }) => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(scrollToBottom, [messages]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage: Message = { role: 'user', parts: [{ type: 'text', content: input }] };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
        const stream = await sendMessageToChat(input);
        
        let modelResponse = '';
        setMessages(prev => [...prev, { role: 'model', parts: [] }]);

        for await (const chunk of stream) {
            modelResponse += chunk.text;
            setMessages(prev => {
                const newMessages = [...prev];
                newMessages[newMessages.length - 1] = { role: 'model', parts: parseMessageContent(modelResponse) };
                return newMessages;
            });
        }
    } catch (error) {
        console.error("Chat error:", error);
        const errorPart = { type: 'text' as const, content: "Sorry, I'm having trouble connecting right now." };
        setMessages(prev => [...prev, { role: 'model', parts: [errorPart] }]);
    } finally {
        setIsLoading(false);
    }
  };

  return (
    <>
      <div className="fixed bottom-6 right-6 z-50">
        <motion.button
          onClick={isOpen ? onClose : onOpen}
          className="bg-brand-accent text-brand-primary w-16 h-16 rounded-full flex items-center justify-center shadow-lg"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          <AnimatePresence>
            {isOpen ? <motion.div key="close" initial={{ rotate: -90, opacity: 0}} animate={{ rotate: 0, opacity: 1}} exit={{rotate: 90, opacity: 0}}><CloseIcon className="w-8 h-8" /></motion.div> : <motion.div key="chat" initial={{ rotate: -90, opacity: 0}} animate={{ rotate: 0, opacity: 1}} exit={{rotate: 90, opacity: 0}}><ChatIcon className="w-8 h-8" /></motion.div>}
          </AnimatePresence>
        </motion.button>
      </div>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            className="fixed bottom-24 right-6 w-[calc(100%-3rem)] max-w-sm h-[60vh] bg-brand-secondary rounded-2xl shadow-2xl flex flex-col border border-brand-accent/20 z-50"
          >
            <header className="p-4 border-b border-brand-primary/50 flex items-center space-x-2">
                <SparklesIcon className="w-6 h-6 text-brand-accent" />
                <h3 className="font-bold text-lg">AI Stylist</h3>
            </header>
            <div className="flex-1 p-4 overflow-y-auto">
              <div className="space-y-4">
                {messages.map((msg, index) => (
                  <div key={index} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <div className={`max-w-xs md:max-w-md rounded-2xl px-4 py-2 ${msg.role === 'user' ? 'bg-brand-accent text-brand-primary rounded-br-none' : 'bg-brand-primary text-brand-text rounded-bl-none'}`}>
                      {msg.parts.map((part, i) => {
                          if (part.type === 'text') {
                              return <p key={i} className="whitespace-pre-wrap text-sm">{part.content}</p>;
                          }
                          if (part.type === 'image') {
                              return (
                                  <motion.div 
                                      key={i} 
                                      className="my-2 p-2 bg-brand-secondary/80 rounded-lg flex items-center gap-3"
                                      initial={{ opacity: 0, y: 10 }}
                                      animate={{ opacity: 1, y: 0 }}
                                  >
                                      <img src={part.jewelry.imageUrl} alt={part.jewelry.name} className="w-12 h-12 object-contain rounded-md bg-white/10" />
                                      <div className="text-left">
                                          <p className="font-bold text-sm text-brand-text">{part.jewelry.name}</p>
                                          <p className="text-xs text-brand-text-secondary flex items-center">
                                              <RupeeIcon className="w-3 h-3 mr-0.5"/>
                                              {part.jewelry.price.toLocaleString('en-IN')}
                                          </p>
                                      </div>
                                  </motion.div>
                              );
                          }
                          return null;
                      })}
                    </div>
                  </div>
                ))}
                {isLoading && messages[messages.length-1]?.role === 'user' && (
                     <div className="flex justify-start">
                        <div className="max-w-xs md:max-w-md rounded-2xl px-4 py-2 bg-brand-primary text-brand-text rounded-bl-none flex items-center space-x-2">
                           <motion.div className="w-2 h-2 bg-brand-accent rounded-full" animate={{ y: [0, -4, 0]}} transition={{duration: 0.8, repeat: Infinity}} />
                           <motion.div className="w-2 h-2 bg-brand-accent rounded-full" animate={{ y: [0, -4, 0]}} transition={{duration: 0.8, delay: 0.1, repeat: Infinity}} />
                           <motion.div className="w-2 h-2 bg-brand-accent rounded-full" animate={{ y: [0, -4, 0]}} transition={{duration: 0.8, delay: 0.2, repeat: Infinity}} />
                        </div>
                    </div>
                )}
                <div ref={messagesEndRef} />
              </div>
            </div>
            <form onSubmit={handleSubmit} className="p-4 border-t border-brand-primary/50">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask for styling advice..."
                className="w-full p-2 bg-brand-primary rounded-full border border-brand-text-secondary/50 focus:ring-brand-accent focus:border-brand-accent pl-4"
                disabled={isLoading}
              />
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Chatbot;