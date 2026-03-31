'use client';

import { motion } from 'framer-motion';
import { CardFan } from './CardFan';

interface LandingScreenProps {
  onStart: () => void;
}

export function LandingScreen({ onStart }: LandingScreenProps) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 py-12">
      <motion.div
        className="flex flex-col items-center text-center max-w-md"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <CardFan />

        <motion.h1
          className="text-4xl md:text-5xl font-serif tracking-wide mb-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          style={{ fontFamily: 'var(--font-platypi), Georgia, serif' }}
        >
          carte blanche
        </motion.h1>

        <motion.p
          className="text-[var(--text-muted)] mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.0 }}
        >
          42 cards · 2 minutes
        </motion.p>

        <motion.p
          className="text-sm text-[var(--text-muted)] italic mb-10 max-w-xs"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.2 }}
        >
          <span className="text-[var(--text-primary)]">carte blanche</span> (n.) — complete freedom to act as one wishes or thinks best.
        </motion.p>

        <motion.button
          className="btn-primary"
          onClick={onStart}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.4 }}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          shuffle the deck
        </motion.button>

        <motion.p
          className="text-xs text-[var(--text-muted)] mt-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 1.8 }}
        >
          by hannah zhang
        </motion.p>
      </motion.div>
    </div>
  );
}
