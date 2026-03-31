'use client';

import { useState, useRef, useCallback } from 'react';
import { motion } from 'framer-motion';
import html2canvas from 'html2canvas';
import { Archetype } from '@/data/archetypes';
import { ArchetypeSymbol } from './ArchetypeSymbol';

interface CTAScreenProps {
  archetype: Archetype;
  onReset: () => void;
}

export function CTAScreen({ archetype, onReset }: CTAScreenProps) {
  const [isGeneratingShare, setIsGeneratingShare] = useState(false);
  const [shareStatus, setShareStatus] = useState<string>('');
  const [email, setEmail] = useState('');
  const [emailStatus, setEmailStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const shareCardRef = useRef<HTMLDivElement>(null);

  const handleShare = useCallback(async () => {
    if (!shareCardRef.current) return;

    setIsGeneratingShare(true);
    setShareStatus('generating image...');

    try {
      const canvas = await html2canvas(shareCardRef.current, {
        backgroundColor: '#0A0A0F',
        scale: 2,
        useCORS: true,
        logging: false,
      });

      const blob = await new Promise<Blob>((resolve, reject) => {
        canvas.toBlob((b) => {
          if (b) resolve(b);
          else reject(new Error('Failed to create blob'));
        }, 'image/png', 1.0);
      });

      const file = new File([blob], `carte-blanche-${archetype.key}.png`, { type: 'image/png' });

      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        setShareStatus('opening share...');
        await navigator.share({
          files: [file],
          title: `my carte blanche: ${archetype.name}`,
          text: `discover yours at carteblanche.careerhannah.com`,
        });
        setShareStatus('');
      } else {
        setShareStatus('downloading...');
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `carte-blanche-${archetype.key}.png`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        setShareStatus('saved to downloads!');
        setTimeout(() => setShareStatus(''), 2000);
      }
    } catch (error) {
      console.error('Share failed:', error);
      setShareStatus('');
    }

    setIsGeneratingShare(false);
  }, [archetype]);

  const handleEmailSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || emailStatus === 'sending') return;

    setEmailStatus('sending');
    try {
      await fetch('/api/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email,
          archetype: archetype.key,
        }),
      });
      setEmailStatus('sent');
    } catch {
      setEmailStatus('error');
      setTimeout(() => setEmailStatus('idle'), 3000);
    }
  };

  return (
    <div className="fixed inset-0 overflow-y-auto bg-[var(--background)]">
      <div className="min-h-full flex flex-col items-center justify-center px-6 py-12">
        <motion.div
          className="flex flex-col items-center text-center max-w-md w-full"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <motion.p
            className="text-xl md:text-2xl text-[var(--text-primary)] mb-8 leading-relaxed"
            style={{ fontFamily: 'var(--font-platypi), Georgia, serif' }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            now you know what you want. let&apos;s get there.
          </motion.p>

          {/* Primary CTA */}
          <motion.a
            href="https://nonlinearnews.com"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary mb-4 w-full max-w-xs text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            subscribe to nonlinear
          </motion.a>

          {/* Share button */}
          <motion.button
            className="btn-primary mb-4 w-full max-w-xs bg-transparent"
            onClick={handleShare}
            disabled={isGeneratingShare}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            style={{
              background: 'transparent',
              borderColor: 'var(--card-border)',
              color: 'var(--text-primary)',
            }}
          >
            {isGeneratingShare ? 'generating...' : 'share your reading'}
          </motion.button>

          {/* Reset button */}
          <motion.button
            className="text-sm text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors mb-8"
            onClick={onReset}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          >
            reshuffle the deck
          </motion.button>

          {/* Status message */}
          {shareStatus && (
            <motion.p
              className="text-sm text-[var(--accent-blue)] mb-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              {shareStatus}
            </motion.p>
          )}

          {/* Optional email to get results */}
          <motion.div
            className="w-full max-w-xs"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
          >
            <div className="border-t border-[var(--card-border)] pt-6">
              {emailStatus === 'sent' ? (
                <p className="text-sm text-[var(--accent-blue)]">sent! check your inbox.</p>
              ) : (
                <>
                  <p className="text-xs text-[var(--text-muted)] mb-3">
                    want a copy of your results? drop your email.
                  </p>
                  <form onSubmit={handleEmailSubmit} className="flex gap-2">
                    <input
                      type="email"
                      placeholder="your email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      className="flex-1 text-sm"
                      autoComplete="email"
                    />
                    <button
                      type="submit"
                      className="btn-primary text-sm px-4"
                      disabled={emailStatus === 'sending' || !email}
                    >
                      {emailStatus === 'sending' ? '...' : 'send'}
                    </button>
                  </form>
                  {emailStatus === 'error' && (
                    <p className="text-xs text-red-400 mt-2">something went wrong. try again.</p>
                  )}
                </>
              )}
            </div>
          </motion.div>

          {/* Hidden share card for generation */}
          <div
            ref={shareCardRef}
            className="fixed -left-[9999px]"
            style={{
              width: '540px',
              height: '960px',
              backgroundColor: '#0A0A0F',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '60px',
              fontFamily: 'Georgia, serif',
              letterSpacing: '0.02em',
              wordSpacing: '0.1em',
            }}
          >
            <p style={{
              fontSize: '20px',
              color: '#8A8A9A',
              marginBottom: '50px',
              letterSpacing: '0.15em',
              textTransform: 'lowercase',
            }}>
              my carte blanche
            </p>
            <ArchetypeSymbol archetype={archetype.key} size={180} animate={false} />
            <h2 style={{
              fontSize: '42px',
              color: '#FFFBF3',
              marginTop: '50px',
              marginBottom: '24px',
              textAlign: 'center',
              fontWeight: 'normal',
              lineHeight: '1.2',
            }}>
              {archetype.name}
            </h2>
            <p style={{
              fontSize: '22px',
              color: '#2B7CFF',
              fontStyle: 'italic',
              textAlign: 'center',
              marginBottom: '80px',
              maxWidth: '420px',
              lineHeight: '1.5',
              padding: '0 20px',
            }}>
              &ldquo;{archetype.tagline}&rdquo;
            </p>
            <p style={{
              fontSize: '16px',
              color: '#6A6A7A',
              letterSpacing: '0.05em',
            }}>
              carteblanche.careerhannah.com
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
