'use client';

import { useState, useCallback, useEffect } from 'react';
import { Card, getShuffledCards } from '@/data/cards';
import { tradeoffs, Tradeoff } from '@/data/tradeoffs';
import { archetypes } from '@/data/archetypes';
import {
  SwipeResponse,
  TradeoffResponse,
  Result,
  SwipeDirection,
  calculateScores,
  calculateResult,
  generateTradeoffSummary
} from '@/lib/scoring';

export type Screen =
  | 'landing'
  | 'instructions'
  | 'swipe'
  | 'tradeoff-intro'
  | 'tradeoffs'
  | 'email-gate'
  | 'results'
  | 'cta';

export interface QuizState {
  screen: Screen;
  cards: Card[];
  currentCardIndex: number;
  swipeResponses: SwipeResponse[];
  currentTradeoffIndex: number;
  tradeoffResponses: TradeoffResponse[];
  email: string;
  result: Result | null;
}

const getInitialState = (): QuizState => ({
  screen: 'landing',
  cards: getShuffledCards(),
  currentCardIndex: 0,
  swipeResponses: [],
  currentTradeoffIndex: 0,
  tradeoffResponses: [],
  email: '',
  result: null
});

export function useQuizState() {
  const [state, setState] = useState<QuizState>(getInitialState);

  const goToScreen = useCallback((screen: Screen) => {
    setState(prev => ({ ...prev, screen }));
  }, []);

  const startQuiz = useCallback(() => {
    setState(prev => ({
      ...prev,
      screen: 'instructions',
      cards: getShuffledCards() // Reshuffle on start
    }));
  }, []);

  const beginSwiping = useCallback(() => {
    setState(prev => ({ ...prev, screen: 'swipe' }));
  }, []);

  const handleSwipe = useCallback((direction: SwipeDirection) => {
    setState(prev => {
      const currentCard = prev.cards[prev.currentCardIndex];

      // Guard against undefined card
      if (!currentCard) {
        console.error('No card at index', prev.currentCardIndex);
        return prev;
      }

      const newResponses = [
        ...prev.swipeResponses,
        { cardId: currentCard.id, response: direction }
      ];

      const nextIndex = prev.currentCardIndex + 1;
      const isComplete = nextIndex >= prev.cards.length;

      return {
        ...prev,
        swipeResponses: newResponses,
        currentCardIndex: nextIndex,
        screen: isComplete ? 'tradeoff-intro' : 'swipe'
      };
    });
  }, []);

  const beginTradeoffs = useCallback(() => {
    setState(prev => ({ ...prev, screen: 'tradeoffs' }));
  }, []);

  const handleTradeoff = useCallback((selected: 'optionA' | 'optionB') => {
    setState(prev => {
      const currentTradeoff = tradeoffs[prev.currentTradeoffIndex];

      // Guard against undefined tradeoff
      if (!currentTradeoff) {
        console.error('No tradeoff at index', prev.currentTradeoffIndex);
        return prev;
      }

      const newResponses = [
        ...prev.tradeoffResponses,
        { pairId: currentTradeoff.id, selected }
      ];

      const nextIndex = prev.currentTradeoffIndex + 1;
      const isComplete = nextIndex >= tradeoffs.length;

      if (isComplete) {
        try {
          // Calculate results
          const scores = calculateScores(
            prev.swipeResponses,
            newResponses,
            prev.cards,
            tradeoffs
          );
          const result = calculateResult(scores);
          result.tradeoffSummary = generateTradeoffSummary(
            newResponses,
            tradeoffs,
            result.primary
          );

          return {
            ...prev,
            tradeoffResponses: newResponses,
            currentTradeoffIndex: nextIndex,
            screen: 'email-gate',
            result
          };
        } catch (error) {
          console.error('Error calculating results:', error);
          // Return a fallback result
          return {
            ...prev,
            tradeoffResponses: newResponses,
            currentTradeoffIndex: nextIndex,
            screen: 'email-gate',
            result: {
              primary: 'alchemist',
              secondary: null,
              hasStrongSecondary: false,
              scores: { architect: 0, narrator: 0, conductor: 0, cartographer: 0, alchemist: 0 },
              percentages: { architect: 20, narrator: 20, conductor: 20, cartographer: 20, alchemist: 20 },
              tradeoffSummary: ''
            }
          };
        }
      }

      return {
        ...prev,
        tradeoffResponses: newResponses,
        currentTradeoffIndex: nextIndex
      };
    });
  }, []);

  const setEmail = useCallback((email: string) => {
    setState(prev => ({ ...prev, email }));
  }, []);

  const submitEmail = useCallback(async () => {
    if (!state.email || !state.result) return false;

    try {
      // Send to ConvertKit API
      await fetch('/api/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: state.email,
          archetype: state.result.primary,
          scores: state.result.scores,
        }),
      });

      setState(prev => ({ ...prev, screen: 'results' }));
      return true;
    } catch (error) {
      console.error('Email submission failed:', error);
      // Still proceed to results even if email fails
      setState(prev => ({ ...prev, screen: 'results' }));
      return false;
    }
  }, [state.email, state.result]);

  const revealResults = useCallback(() => {
    setState(prev => ({ ...prev, screen: 'results' }));
  }, []);

  const goToCta = useCallback(() => {
    setState(prev => ({ ...prev, screen: 'cta' }));
  }, []);

  const resetQuiz = useCallback(() => {
    setState(getInitialState());
  }, []);

  const currentCard = state.cards[state.currentCardIndex] || null;
  const currentTradeoff = tradeoffs[state.currentTradeoffIndex] || null;
  const archetype = state.result?.primary ? archetypes[state.result.primary] ?? null : null;
  const secondaryArchetype = state.result?.secondary
    ? archetypes[state.result.secondary] ?? null
    : null;

  return {
    state,
    currentCard,
    currentTradeoff,
    archetype,
    secondaryArchetype,
    tradeoffsTotal: tradeoffs.length,
    cardsTotal: state.cards.length,
    goToScreen,
    startQuiz,
    beginSwiping,
    handleSwipe,
    beginTradeoffs,
    handleTradeoff,
    revealResults,
    goToCta,
    resetQuiz
  };
}
