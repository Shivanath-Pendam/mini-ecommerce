"use client";
import React from 'react';
import { motion } from 'framer-motion';

interface AnimatedWrapperProps {
  children: React.ReactNode;
  animation?: 'fade-in' | 'slide-up' | 'scale-up';
  delay?: number;
  className?: string;
  duration?: number;
}

export const AnimatedWrapper = ({ 
  children, 
  animation = 'fade-in', 
  delay = 0, 
  className = '',
  duration = 0.5 
}: AnimatedWrapperProps) => {
  const variants = {
    'fade-in': { 
      initial: { opacity: 0 }, 
      animate: { opacity: 1 } 
    },
    'slide-up': { 
      initial: { opacity: 0, y: 30 }, 
      animate: { opacity: 1, y: 0 } 
    },
    'scale-up': {
      initial: { opacity: 0, scale: 0.95 },
      animate: { opacity: 1, scale: 1 }
    }
  };

  const selectedVariant = variants[animation];

  return (
    <motion.div
      initial={selectedVariant.initial}
      whileInView={selectedVariant.animate}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration, delay, ease: 'easeOut' }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

// Reusable card hover wrapper for framer motion
export const HoverCardWrapper = ({ children, className = '' }: { children: React.ReactNode, className?: string }) => {
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: "spring", stiffness: 400, damping: 17 }}
      className={className}
    >
      {children}
    </motion.div>
  );
};
