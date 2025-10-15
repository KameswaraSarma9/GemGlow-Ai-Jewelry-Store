
import React from 'react';
import { motion } from 'framer-motion';
import { GithubIcon, TwitterIcon, InstagramIcon } from './Icons';

const SocialIcon: React.FC<{ href: string; children: React.ReactNode }> = ({ href, children }) => (
  <motion.a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    whileHover={{ scale: 1.2, rotate: 5 }}
    whileTap={{ scale: 0.9 }}
    className="text-brand-text-secondary hover:text-brand-accent transition-colors"
  >
    {children}
  </motion.a>
);

const Footer: React.FC = () => {
  return (
    <footer className="w-full p-4 flex flex-col items-center justify-center space-y-2 bg-brand-primary/80 backdrop-blur-sm">
      <div className="flex items-center space-x-6">
        <SocialIcon href="https://github.com">
          <GithubIcon className="w-6 h-6" />
        </SocialIcon>
        <SocialIcon href="https://twitter.com">
          <TwitterIcon className="w-6 h-6" />
        </SocialIcon>
        <SocialIcon href="https://instagram.com">
          <InstagramIcon className="w-6 h-6" />
        </SocialIcon>
      </div>
      <p className="text-xs text-brand-text-secondary">
        © {new Date().getFullYear()} GemGlow AI. All Rights Reserved.
      </p>
    </footer>
  );
};

export default Footer;
