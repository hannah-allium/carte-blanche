'use client';

import { motion } from 'framer-motion';

interface TradeoffIntroScreenProps {
  onContinue: () => void;
}

export function TradeoffIntroScreen({ onContinue }: TradeoffIntroScreenProps) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 py-12">
      <motion.div
        className="flex flex-col items-center text-center max-w-sm"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <motion.div
          className="mb-8"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          {/* Two cards icon */}
          <div className="relative w-24 h-16">
            <div className="absolute left-2 top-0 w-14 h-20 card transform -rotate-6" />
            <div className="absolute right-2 top-0 w-14 h-20 card transform rotate-6" />
          </div>
        </motion.div>

        <motion.p
          className="text-xl md:text-2xl text-[var(--text-primary)] mb-12 leading-relaxed"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          style={{ fontFamily: 'var(--font-playfair), Georgia, serif' }}
        >
          every path comes with tradeoffs. what choices would you make?
        </motion.p>

        <motion.button
          className="btn-primary"
          onClick={onContinue}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          choose
        </motion.button>
      </motion.div>
    </div>
  );
}
