'use client';

import { motion } from 'framer-motion';
import { Archetype } from '@/data/archetypes';
import { Result } from '@/lib/scoring';
import { ArchetypeSymbol } from './ArchetypeSymbol';

interface ResultsScreenProps {
  archetype: Archetype;
  secondaryArchetype: Archetype | null;
  result: Result;
  onContinue: () => void;
}

export function ResultsScreen({
  archetype,
  secondaryArchetype,
  result,
  onContinue,
}: ResultsScreenProps) {
  return (
    <div className="fixed inset-0 overflow-y-auto bg-[var(--background)]">
      <div className="px-6 py-12 max-w-2xl mx-auto pb-24">
        {/* Symbol */}
        <motion.div
          className="flex justify-center mb-8"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
        >
          <div className="card-flip">
            <ArchetypeSymbol archetype={archetype.key} size={140} />
          </div>
        </motion.div>

        {/* Archetype name */}
        <motion.h1
          className="text-4xl md:text-5xl text-center mb-4"
          style={{ fontFamily: 'var(--font-platypi), Georgia, serif' }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          {archetype.name}
        </motion.h1>

        {/* Secondary archetype */}
        {secondaryArchetype && (
          <motion.p
            className="text-center text-[var(--text-muted)] mb-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            with strong {secondaryArchetype.name.replace('the ', '')} energy
          </motion.p>
        )}

        {/* Tagline */}
        <motion.p
          className="text-xl text-center text-[var(--accent-blue)] italic mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          "{archetype.tagline}"
        </motion.p>

        {/* Reading */}
        <motion.div
          className="card p-8 mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <h2 className="text-lg text-[var(--accent-blue)] mb-4">your reading</h2>
          <div className="space-y-4">
            {archetype.reading.split('\n\n').map((paragraph, i) => (
              <p key={i} className="text-[var(--text-primary)] leading-relaxed">
                {paragraph}
              </p>
            ))}
          </div>
        </motion.div>

        {/* Roles */}
        <motion.div
          className="card p-8 mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
        >
          <h2 className="text-lg text-[var(--accent-blue)] mb-6">roles that fit your hand</h2>
          <div className="space-y-6">
            {archetype.roles.map((role, i) => (
              <div key={i}>
                <h3 className="font-medium text-[var(--text-primary)] mb-2">{role.title}</h3>
                <p className="text-sm text-[var(--text-muted)] leading-relaxed">
                  {role.description}
                </p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Tradeoff Summary */}
        {result.tradeoffSummary && (
          <motion.div
            className="card p-8 mb-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.0 }}
          >
            <h2 className="text-lg text-[var(--accent-blue)] mb-4">your choices</h2>
            <p className="text-[var(--text-primary)] leading-relaxed italic">
              {result.tradeoffSummary}
            </p>
          </motion.div>
        )}

        {/* Continue button */}
        <motion.div
          className="flex justify-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
        >
          <button className="btn-primary" onClick={onContinue}>
            continue
          </button>
        </motion.div>
      </div>
    </div>
  );
}
