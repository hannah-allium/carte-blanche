'use client';

import { useState, useCallback } from 'react';
import { motion, useMotionValue, useTransform, PanInfo } from 'framer-motion';
import { SwipeDirection } from '@/lib/scoring';

interface SwipeCardProps {
  text: string;
  onSwipe: (direction: SwipeDirection) => void;
  showHints: boolean;
}

const SWIPE_THRESHOLD = 100;
const SWIPE_UP_THRESHOLD = -80;

// Corner ornament component
function CornerOrnament({ position }: { position: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right' }) {
  const isTop = position.includes('top');
  const isLeft = position.includes('left');
  const rotation = isTop && isLeft ? 0 : isTop && !isLeft ? 90 : !isTop && isLeft ? 270 : 180;

  return (
    <div
      className={`absolute ${isTop ? 'top-4' : 'bottom-4'} ${isLeft ? 'left-4' : 'right-4'}`}
      style={{ transform: `rotate(${rotation}deg)` }}
    >
      <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
        <path d="M6 0L7.5 4.5L12 6L7.5 7.5L6 12L4.5 7.5L0 6L4.5 4.5L6 0Z" fill="rgba(43, 124, 255, 0.2)" />
      </svg>
    </div>
  );
}

export function SwipeCard({ text, onSwipe, showHints }: SwipeCardProps) {
  const [exitDirection, setExitDirection] = useState<SwipeDirection | null>(null);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Transform values based on drag
  const rotate = useTransform(x, [-200, 0, 200], [-15, 0, 15]);

  // Glow colors based on direction
  const rightGlow = useTransform(x, [0, 100], [0, 1]);
  const leftGlow = useTransform(x, [-100, 0], [1, 0]);
  const upGlow = useTransform(y, [-80, 0], [1, 0]);

  const handleDragEnd = useCallback(
    (_: unknown, info: PanInfo) => {
      const { offset, velocity } = info;

      // Check for swipe up first
      if (offset.y < SWIPE_UP_THRESHOLD || (velocity.y < -200 && offset.y < -40)) {
        setExitDirection('notyet');
        setTimeout(() => onSwipe('notyet'), 200);
        return;
      }

      // Check for swipe right (want)
      if (offset.x > SWIPE_THRESHOLD || velocity.x > 300) {
        setExitDirection('want');
        setTimeout(() => onSwipe('want'), 200);
        return;
      }

      // Check for swipe left (pass)
      if (offset.x < -SWIPE_THRESHOLD || velocity.x < -300) {
        setExitDirection('pass');
        setTimeout(() => onSwipe('pass'), 200);
        return;
      }
    },
    [onSwipe]
  );

  // Get exit animation based on direction
  const getExitAnimation = () => {
    switch (exitDirection) {
      case 'want':
        return { x: 500, rotate: 20, opacity: 0 };
      case 'pass':
        return { x: -500, rotate: -20, opacity: 0 };
      case 'notyet':
        return { y: -400, opacity: 0 };
      default:
        return {};
    }
  };

  return (
    <div className="relative w-full max-w-sm mx-auto">
      {/* Swipe hints - shown during drag */}
      {showHints && (
        <>
          <motion.div
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-full px-4 text-sm"
            style={{ opacity: leftGlow, color: '#8A8A9A' }}
          >
            pass
          </motion.div>
          <motion.div
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-full px-4 text-sm"
            style={{ opacity: rightGlow, color: '#2B7CFF' }}
          >
            want
          </motion.div>
          <motion.div
            className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-full py-4 text-sm"
            style={{ opacity: upGlow, color: '#A0C8FF' }}
          >
            not sure
          </motion.div>
        </>
      )}

      {/* Card */}
      <motion.div
        className="relative cursor-grab active:cursor-grabbing touch-none"
        style={{
          x,
          y,
          rotate,
          aspectRatio: '2.5/3',
          background: '#141420',
          border: '1px solid rgba(43, 124, 255, 0.2)',
          borderRadius: '16px',
          boxShadow: '0 8px 32px rgba(0, 0, 0, 0.4), 0 2px 8px rgba(0, 0, 0, 0.3)',
        }}
        drag
        dragConstraints={{ top: 0, bottom: 0, left: 0, right: 0 }}
        dragElastic={0.9}
        onDragEnd={handleDragEnd}
        initial={{ scale: 0.9, opacity: 0, y: 50 }}
        animate={
          exitDirection
            ? getExitAnimation()
            : { scale: 1, opacity: 1, y: 0 }
        }
        transition={{
          type: 'spring',
          stiffness: 300,
          damping: 25,
        }}
      >
        {/* Subtle noise texture overlay */}
        <div
          className="absolute inset-0 rounded-2xl pointer-events-none opacity-30"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.08'/%3E%3C/svg%3E")`,
          }}
        />

        {/* Corner ornaments */}
        <CornerOrnament position="top-left" />
        <CornerOrnament position="top-right" />
        <CornerOrnament position="bottom-left" />
        <CornerOrnament position="bottom-right" />

        {/* Card glow overlay - blue for want */}
        <motion.div
          className="absolute inset-0 rounded-2xl pointer-events-none"
          style={{
            opacity: rightGlow,
            boxShadow: '0 0 40px rgba(43, 124, 255, 0.4), inset 0 0 20px rgba(43, 124, 255, 0.1)',
          }}
        />
        {/* Light blue for not sure */}
        <motion.div
          className="absolute inset-0 rounded-2xl pointer-events-none"
          style={{
            opacity: upGlow,
            boxShadow: '0 0 40px rgba(160, 200, 255, 0.4), inset 0 0 20px rgba(160, 200, 255, 0.1)',
          }}
        />
        {/* Dim for pass */}
        <motion.div
          className="absolute inset-0 rounded-2xl pointer-events-none"
          style={{
            opacity: leftGlow,
            background: 'rgba(0,0,0,0.3)',
          }}
        />

        {/* Card content */}
        <div className="absolute inset-0 flex items-center justify-center p-8">
          <p
            className="text-xl md:text-2xl leading-relaxed text-center text-[#FFFBF3]"
            style={{ fontFamily: 'var(--font-platypi), Georgia, serif' }}
          >
            {text}
          </p>
        </div>
      </motion.div>

      {/* Swipe direction hints below card */}
      <div className="flex justify-between items-center mt-6 px-4 text-xs">
        <span className="text-[#8A8A9A]">← pass</span>
        <span className="text-[#A0C8FF]">↑ not sure</span>
        <span className="text-[#2B7CFF]">want →</span>
      </div>
    </div>
  );
}
