'use client';

import { motion } from 'framer-motion';
import { ArchetypeKey } from '@/data/cards';

interface ArchetypeSymbolProps {
  archetype: ArchetypeKey;
  size?: number;
  animate?: boolean;
}

export function ArchetypeSymbol({ archetype, size = 120, animate = true }: ArchetypeSymbolProps) {
  const variants = {
    hidden: { pathLength: 0, opacity: 0 },
    visible: {
      pathLength: 1,
      opacity: 1,
      transition: { duration: 2, ease: 'easeInOut' as const },
    },
  };

  const renderSymbol = () => {
    switch (archetype) {
      case 'architect':
        // Interlocking geometric shapes
        return (
          <svg width={size} height={size} viewBox="0 0 100 100" fill="none">
            <motion.rect
              x="20" y="20" width="30" height="30"
              stroke="var(--accent-blue)"
              strokeWidth="1.5"
              variants={variants}
              initial={animate ? 'hidden' : 'visible'}
              animate="visible"
            />
            <motion.rect
              x="50" y="50" width="30" height="30"
              stroke="var(--accent-blue)"
              strokeWidth="1.5"
              variants={variants}
              initial={animate ? 'hidden' : 'visible'}
              animate="visible"
              transition={{ delay: 0.3 }}
            />
            <motion.line
              x1="50" y1="35" x2="50" y2="50"
              stroke="var(--accent-blue)"
              strokeWidth="1.5"
              variants={variants}
              initial={animate ? 'hidden' : 'visible'}
              animate="visible"
              transition={{ delay: 0.6 }}
            />
            <motion.line
              x1="35" y1="50" x2="50" y2="50"
              stroke="var(--accent-blue)"
              strokeWidth="1.5"
              variants={variants}
              initial={animate ? 'hidden' : 'visible'}
              animate="visible"
              transition={{ delay: 0.6 }}
            />
          </svg>
        );

      case 'narrator':
        // Open book / quill abstraction
        return (
          <svg width={size} height={size} viewBox="0 0 100 100" fill="none">
            <motion.path
              d="M50 25 L50 75"
              stroke="var(--accent-blue)"
              strokeWidth="1.5"
              variants={variants}
              initial={animate ? 'hidden' : 'visible'}
              animate="visible"
            />
            <motion.path
              d="M50 25 Q30 30 25 50 Q30 70 50 75"
              stroke="var(--accent-blue)"
              strokeWidth="1.5"
              fill="none"
              variants={variants}
              initial={animate ? 'hidden' : 'visible'}
              animate="visible"
              transition={{ delay: 0.3 }}
            />
            <motion.path
              d="M50 25 Q70 30 75 50 Q70 70 50 75"
              stroke="var(--accent-blue)"
              strokeWidth="1.5"
              fill="none"
              variants={variants}
              initial={animate ? 'hidden' : 'visible'}
              animate="visible"
              transition={{ delay: 0.3 }}
            />
            <motion.circle
              cx="50" cy="22" r="3"
              stroke="var(--accent-blue)"
              strokeWidth="1.5"
              variants={variants}
              initial={animate ? 'hidden' : 'visible'}
              animate="visible"
              transition={{ delay: 0.6 }}
            />
          </svg>
        );

      case 'conductor':
        // Concentric radiating lines
        return (
          <svg width={size} height={size} viewBox="0 0 100 100" fill="none">
            <motion.circle
              cx="50" cy="50" r="8"
              stroke="var(--accent-blue)"
              strokeWidth="1.5"
              variants={variants}
              initial={animate ? 'hidden' : 'visible'}
              animate="visible"
            />
            <motion.circle
              cx="50" cy="50" r="20"
              stroke="var(--accent-blue)"
              strokeWidth="1"
              opacity="0.7"
              variants={variants}
              initial={animate ? 'hidden' : 'visible'}
              animate="visible"
              transition={{ delay: 0.2 }}
            />
            <motion.circle
              cx="50" cy="50" r="32"
              stroke="var(--accent-blue)"
              strokeWidth="0.8"
              opacity="0.5"
              variants={variants}
              initial={animate ? 'hidden' : 'visible'}
              animate="visible"
              transition={{ delay: 0.4 }}
            />
            {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => (
              <motion.line
                key={angle}
                x1={50 + 35 * Math.cos((angle * Math.PI) / 180)}
                y1={50 + 35 * Math.sin((angle * Math.PI) / 180)}
                x2={50 + 45 * Math.cos((angle * Math.PI) / 180)}
                y2={50 + 45 * Math.sin((angle * Math.PI) / 180)}
                stroke="var(--accent-blue)"
                strokeWidth="1"
                opacity="0.6"
                variants={variants}
                initial={animate ? 'hidden' : 'visible'}
                animate="visible"
                transition={{ delay: 0.6 + i * 0.05 }}
              />
            ))}
          </svg>
        );

      case 'cartographer':
        // Constellation / star map
        return (
          <svg width={size} height={size} viewBox="0 0 100 100" fill="none">
            {/* Stars */}
            {[
              [30, 25], [70, 30], [50, 50], [25, 60], [75, 65], [45, 75], [65, 80]
            ].map(([cx, cy], i) => (
              <motion.circle
                key={i}
                cx={cx}
                cy={cy}
                r="3"
                fill="var(--accent-blue)"
                initial={animate ? { scale: 0, opacity: 0 } : { scale: 1, opacity: 1 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: i * 0.1 }}
              />
            ))}
            {/* Connections */}
            <motion.path
              d="M30 25 L50 50 L70 30 M50 50 L25 60 M50 50 L75 65 M25 60 L45 75 M75 65 L65 80"
              stroke="var(--accent-blue)"
              strokeWidth="0.8"
              opacity="0.5"
              fill="none"
              variants={variants}
              initial={animate ? 'hidden' : 'visible'}
              animate="visible"
              transition={{ delay: 0.7 }}
            />
          </svg>
        );

      case 'alchemist':
        // Overlapping circles becoming one
        return (
          <svg width={size} height={size} viewBox="0 0 100 100" fill="none">
            <motion.circle
              cx="40" cy="45" r="20"
              stroke="var(--accent-blue)"
              strokeWidth="1.5"
              variants={variants}
              initial={animate ? 'hidden' : 'visible'}
              animate="visible"
            />
            <motion.circle
              cx="60" cy="45" r="20"
              stroke="var(--accent-blue)"
              strokeWidth="1.5"
              variants={variants}
              initial={animate ? 'hidden' : 'visible'}
              animate="visible"
              transition={{ delay: 0.2 }}
            />
            <motion.circle
              cx="50" cy="60" r="20"
              stroke="var(--accent-blue)"
              strokeWidth="1.5"
              variants={variants}
              initial={animate ? 'hidden' : 'visible'}
              animate="visible"
              transition={{ delay: 0.4 }}
            />
            {/* Center point where all overlap */}
            <motion.circle
              cx="50" cy="50" r="4"
              fill="var(--accent-blue)"
              initial={animate ? { scale: 0 } : { scale: 1 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.8 }}
            />
          </svg>
        );

      default:
        return null;
    }
  };

  return (
    <div className="flex items-center justify-center">
      {renderSymbol()}
    </div>
  );
}
