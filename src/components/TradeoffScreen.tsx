'use client';

import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Tradeoff } from '@/data/tradeoffs';

interface TradeoffScreenProps {
  tradeoff: Tradeoff;
  currentIndex: number;
  total: number;
  onSelect: (selected: 'optionA' | 'optionB') => void;
}

export function TradeoffScreen({ tradeoff, currentIndex, total, onSelect }: TradeoffScreenProps) {
  const [selected, setSelected] = useState<'optionA' | 'optionB' | null>(null);

  const handleSelect = useCallback((option: 'optionA' | 'optionB') => {
    if (selected) return; // Prevent double selection
    setSelected(option);

    // Brief delay to show selection before transitioning
    setTimeout(() => {
      onSelect(option);
      setSelected(null);
    }, 400);
  }, [selected, onSelect]);

  // Keyboard controls for desktop
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (selected) return; // Don't allow input during transition

      switch (e.key) {
        case 'ArrowLeft':
          e.preventDefault();
          handleSelect('optionA');
          break;
        case 'ArrowRight':
          e.preventDefault();
          handleSelect('optionB');
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleSelect, selected]);

  return (
    <div className="min-h-screen flex flex-col px-6 py-8">
      {/* Progress */}
      <div className="flex items-center justify-end mb-8">
        <span className="text-sm text-[var(--text-muted)]">
          {currentIndex + 1} / {total}
        </span>
      </div>

      {/* Tradeoff cards */}
      <div className="flex-1 flex items-center justify-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={tradeoff.id}
            className="w-full max-w-lg"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
          >
            <div className="flex flex-col md:flex-row gap-4 md:gap-6">
              {/* Option A */}
              <motion.button
                className={`flex-1 card p-6 md:p-8 text-left transition-all duration-300 ${
                  selected === 'optionA'
                    ? 'card-glow-blue scale-105'
                    : selected === 'optionB'
                    ? 'opacity-40 scale-95'
                    : ''
                }`}
                onClick={() => handleSelect('optionA')}
                whileHover={!selected ? { scale: 1.02 } : {}}
                whileTap={!selected ? { scale: 0.98 } : {}}
              >
                <p
                  className="text-lg md:text-xl leading-relaxed"
                  style={{ fontFamily: 'var(--font-platypi), Georgia, serif' }}
                >
                  {tradeoff.optionA.text}
                </p>
              </motion.button>

              {/* VS indicator */}
              <div className="flex items-center justify-center py-2 md:py-0">
                <span className="text-[var(--text-muted)] text-sm">or</span>
              </div>

              {/* Option B */}
              <motion.button
                className={`flex-1 card p-6 md:p-8 text-left transition-all duration-300 ${
                  selected === 'optionB'
                    ? 'card-glow-blue scale-105'
                    : selected === 'optionA'
                    ? 'opacity-40 scale-95'
                    : ''
                }`}
                onClick={() => handleSelect('optionB')}
                whileHover={!selected ? { scale: 1.02 } : {}}
                whileTap={!selected ? { scale: 0.98 } : {}}
              >
                <p
                  className="text-lg md:text-xl leading-relaxed"
                  style={{ fontFamily: 'var(--font-platypi), Georgia, serif' }}
                >
                  {tradeoff.optionB.text}
                </p>
              </motion.button>
            </div>

            {/* Hint below cards */}
            <motion.div
              className="text-center text-sm text-[var(--text-muted)] mt-8"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              <span className="md:hidden">tap to choose</span>
              <span className="hidden md:flex justify-center items-center gap-6">
                <span className="flex items-center gap-2">
                  <span className="px-2 py-1 border border-[var(--card-border)] rounded text-xs">←</span>
                  <span>left</span>
                </span>
                <span className="text-[var(--accent-dim)]">or</span>
                <span className="flex items-center gap-2">
                  <span>right</span>
                  <span className="px-2 py-1 border border-[var(--card-border)] rounded text-xs">→</span>
                </span>
              </span>
            </motion.div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
