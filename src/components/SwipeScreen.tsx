'use client';

import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SwipeCard } from './SwipeCard';
import { Card } from '@/data/cards';
import { SwipeDirection } from '@/lib/scoring';

interface SwipeScreenProps {
  cards: Card[];
  currentIndex: number;
  onSwipe: (direction: SwipeDirection) => void;
}

export function SwipeScreen({ cards, currentIndex, onSwipe }: SwipeScreenProps) {
  const [showHints, setShowHints] = useState(true);
  const currentCard = cards[currentIndex];

  // Hide hints after first 5 cards
  useEffect(() => {
    if (currentIndex >= 5) {
      setShowHints(false);
    }
  }, [currentIndex]);

  const handleSwipe = useCallback((direction: SwipeDirection) => {
    onSwipe(direction);
  }, [onSwipe]);

  // Keyboard controls for desktop
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowRight':
          e.preventDefault();
          handleSwipe('want');
          break;
        case 'ArrowLeft':
          e.preventDefault();
          handleSwipe('pass');
          break;
        case 'ArrowUp':
          e.preventDefault();
          handleSwipe('notyet');
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleSwipe]);

  return (
    <div className="min-h-screen flex flex-col px-6 py-8">
      {/* Progress indicator */}
      <div className="flex items-center justify-between mb-8">
        <div className="flex gap-1">
          {Array.from({ length: Math.min(10, cards.length) }).map((_, i) => {
            const segmentSize = Math.ceil(cards.length / 10);
            const segmentIndex = Math.floor(currentIndex / segmentSize);
            return (
              <div
                key={i}
                className={`progress-dot ${
                  i < segmentIndex ? 'completed' : i === segmentIndex ? 'active' : ''
                }`}
              />
            );
          })}
        </div>
        <span className="text-sm text-[var(--text-muted)]">
          {currentIndex + 1} / {cards.length}
        </span>
      </div>

      {/* Card stack */}
      <div className="flex-1 flex items-center justify-center">
        <AnimatePresence mode="wait">
          {currentCard && (
            <motion.div
              key={currentCard.id}
              className="w-full"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <SwipeCard
                text={currentCard.text}
                onSwipe={handleSwipe}
                showHints={showHints}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

    </div>
  );
}
