'use client';

import { motion } from 'framer-motion';
import { Archetype } from '@/data/archetypes';

interface EmailGateScreenProps {
  archetype: Archetype;
  onReveal: () => void;
}

export function EmailGateScreen({
  archetype,
  onReveal,
}: EmailGateScreenProps) {
  const readingPreview = archetype.reading.split('\n\n')[0].substring(0, 280);

  const handleReveal = () => {
    window.open('https://nonlinearnews.com', '_blank');
    onReveal();
  };

  return (
    <div className="fixed inset-0 overflow-y-auto bg-[var(--background)]">
      <div className="min-h-full flex flex-col items-center px-6 py-8 pb-12">
        <motion.div
          className="flex flex-col items-center text-center max-w-md w-full"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          {/* Archetype reveal teaser */}
          <motion.p
            className="text-base text-[var(--text-muted)] mb-1"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            you drew
          </motion.p>

          <motion.h1
            className="text-2xl md:text-4xl mb-2"
            style={{ fontFamily: 'var(--font-platypi), Georgia, serif' }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            {archetype.name}
          </motion.h1>

          <motion.p
            className="text-[var(--text-muted)] italic mb-4 text-sm md:text-base"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          >
            &ldquo;{archetype.tagline}&rdquo;
          </motion.p>

          {/* Visible reading preview that fades into blur */}
          <motion.div
            className="w-full text-left mb-3"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
          >
            <p className="text-sm text-[var(--text-primary)] leading-relaxed">
              {readingPreview}...
            </p>
            <div
              className="h-6 -mt-6 relative"
              style={{
                background: 'linear-gradient(to bottom, transparent, var(--background))'
              }}
            />
          </motion.div>

          {/* Blurred roles preview */}
          <motion.div
            className="w-full text-left mb-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.0 }}
          >
            <p className="text-sm text-[var(--accent-blue)] mb-2">roles for you:</p>
            <div className="blur-reveal space-y-1">
              <p className="text-sm text-[var(--text-muted)]">1. ████████████████████</p>
              <p className="text-sm text-[var(--text-muted)]">2. ████████████████████</p>
              <p className="text-sm text-[var(--text-muted)]">3. ████████████████████</p>
            </div>
          </motion.div>

          {/* Reveal button */}
          <motion.button
            className="btn-primary w-full max-w-sm"
            onClick={handleReveal}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2 }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            see your card
          </motion.button>
        </motion.div>
      </div>
    </div>
  );
}
