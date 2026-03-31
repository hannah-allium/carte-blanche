'use client';

import { motion } from 'framer-motion';

const CARD_COUNT = 5;

export function CardFan() {
  return (
    <div className="relative w-64 h-40 mx-auto mb-12">
      {Array.from({ length: CARD_COUNT }).map((_, i) => {
        const rotation = (i - (CARD_COUNT - 1) / 2) * 12;
        const xOffset = (i - (CARD_COUNT - 1) / 2) * 20;
        const delay = i * 0.1;

        return (
          <motion.div
            key={i}
            className="absolute left-1/2 bottom-0 w-24 h-36 card"
            style={{
              transformOrigin: 'bottom center',
            }}
            initial={{
              x: '-50%',
              rotate: 0,
              opacity: 0,
              y: 50,
            }}
            animate={{
              x: `calc(-50% + ${xOffset}px)`,
              rotate: rotation,
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.8,
              delay: 0.3 + delay,
              ease: [0.34, 1.56, 0.64, 1], // Custom spring-like ease
            }}
          >
            {/* Card decoration */}
            <div className="absolute inset-3 border border-[var(--card-border)] rounded-lg opacity-30" />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-3 h-3 rounded-full border border-[var(--accent-blue)] opacity-40" />
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
