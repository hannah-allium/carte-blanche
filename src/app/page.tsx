'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { useQuizState } from '@/hooks/useQuizState';
import { LandingScreen } from '@/components/LandingScreen';
import { InstructionsScreen } from '@/components/InstructionsScreen';
import { SwipeScreen } from '@/components/SwipeScreen';
import { TradeoffIntroScreen } from '@/components/TradeoffIntroScreen';
import { TradeoffScreen } from '@/components/TradeoffScreen';
import { EmailGateScreen } from '@/components/EmailGateScreen';
import { ResultsScreen } from '@/components/ResultsScreen';
import { CTAScreen } from '@/components/CTAScreen';

export default function Home() {
  const {
    state,
    currentCard,
    currentTradeoff,
    archetype,
    secondaryArchetype,
    tradeoffsTotal,
    startQuiz,
    beginSwiping,
    handleSwipe,
    beginTradeoffs,
    handleTradeoff,
    revealResults,
    goToCta,
    resetQuiz,
  } = useQuizState();

  const renderScreen = () => {
    switch (state.screen) {
      case 'landing':
        return <LandingScreen onStart={startQuiz} />;

      case 'instructions':
        return <InstructionsScreen onStart={beginSwiping} />;

      case 'swipe':
        return (
          <SwipeScreen
            cards={state.cards}
            currentIndex={state.currentCardIndex}
            onSwipe={handleSwipe}
          />
        );

      case 'tradeoff-intro':
        return <TradeoffIntroScreen onContinue={beginTradeoffs} />;

      case 'tradeoffs':
        return currentTradeoff ? (
          <TradeoffScreen
            tradeoff={currentTradeoff}
            currentIndex={state.currentTradeoffIndex}
            total={tradeoffsTotal}
            onSelect={handleTradeoff}
          />
        ) : null;

      case 'email-gate':
        if (!archetype) {
          return <div className="min-h-screen flex items-center justify-center text-[var(--text-muted)]">loading...</div>;
        }
        return (
          <EmailGateScreen
            archetype={archetype}
            onReveal={revealResults}
          />
        );

      case 'results':
        if (!archetype || !state.result) {
          return <div className="min-h-screen flex items-center justify-center text-[var(--text-muted)]">loading...</div>;
        }
        return (
          <ResultsScreen
            archetype={archetype}
            secondaryArchetype={secondaryArchetype}
            result={state.result}
            onContinue={goToCta}
          />
        );

      case 'cta':
        if (!archetype) {
          return <div className="min-h-screen flex items-center justify-center text-[var(--text-muted)]">loading...</div>;
        }
        return <CTAScreen archetype={archetype} onReset={resetQuiz} />;

      default:
        return null;
    }
  };

  return (
    <main className="min-h-screen min-h-dvh overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.div
          key={state.screen}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="min-h-screen min-h-dvh"
        >
          {renderScreen()}
        </motion.div>
      </AnimatePresence>
    </main>
  );
}
