'use client';

import { useEffect } from 'react';
import { motion } from 'framer-motion';

interface InstructionsScreenProps {
  onStart: () => void;
}

export function InstructionsScreen({ onStart }: InstructionsScreenProps) {
  // Keyboard support for space/enter
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === ' ' || e.key === 'Enter') {
        e.preventDefault();
        onStart();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onStart]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 py-12">
      <motion.div
        className="flex flex-col items-center text-center max-w-sm"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        {/* Swipe indicators */}
        <div className="flex items-center justify-between w-full mb-12">
          <motion.div
            className="flex flex-col items-center"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
          >
            <div className="w-12 h-12 rounded-full border border-[var(--accent-dim)] flex items-center justify-center mb-2">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M12 4L6 10L12 16" stroke="#8A8A9A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <span className="text-xs text-[var(--text-muted)]">pass</span>
          </motion.div>

          <motion.div
            className="flex flex-col items-center"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <div className="w-12 h-12 rounded-full border border-[var(--accent-blue-light)] flex items-center justify-center mb-2">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M10 14L10 6M10 6L6 10M10 6L14 10" stroke="#A0C8FF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <span className="text-xs text-[var(--accent-blue-light)]">not sure</span>
          </motion.div>

          <motion.div
            className="flex flex-col items-center"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
          >
            <div className="w-12 h-12 rounded-full border border-[var(--accent-blue)] flex items-center justify-center mb-2">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M8 4L14 10L8 16" stroke="#2B7CFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <span className="text-xs text-[var(--accent-blue)]">want</span>
          </motion.div>
        </div>

        <motion.p
          className="text-lg text-[var(--text-primary)] mb-8 leading-relaxed"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          swipe toward what you want. away from what you don't. up if you're not sure yet.
        </motion.p>

        {/* Desktop keyboard hint */}
        <motion.p
          className="hidden md:block text-xs text-[var(--text-muted)] mb-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
        >
          desktop: → want · ← pass · ↑ not sure · space to continue
        </motion.p>

        <motion.button
          className="btn-primary"
          onClick={onStart}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          deal me in
        </motion.button>
      </motion.div>
    </div>
  );
}
