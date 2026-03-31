import { Card, CardWeights, ArchetypeKey } from '@/data/cards';
import { Tradeoff } from '@/data/tradeoffs';
import { archetypes, tiebreakOrder } from '@/data/archetypes';

export type SwipeDirection = 'want' | 'pass' | 'notyet';

export interface SwipeResponse {
  cardId: number;
  response: SwipeDirection;
}

export interface TradeoffResponse {
  pairId: number;
  selected: 'optionA' | 'optionB';
}

export interface Scores {
  architect: number;
  narrator: number;
  conductor: number;
  cartographer: number;
  alchemist: number;
}

export interface Result {
  primary: ArchetypeKey;
  secondary: ArchetypeKey | null;
  hasStrongSecondary: boolean;
  scores: Scores;
  percentages: Scores;
  tradeoffSummary: string;
}

const initialScores: Scores = {
  architect: 0,
  narrator: 0,
  conductor: 0,
  cartographer: 0,
  alchemist: 0
};

export function calculateScores(
  swipeResponses: SwipeResponse[],
  tradeoffResponses: TradeoffResponse[],
  cards: Card[],
  tradeoffs: Tradeoff[]
): Scores {
  const scores = { ...initialScores };

  // Process swipe responses
  for (const response of swipeResponses) {
    const card = cards.find(c => c.id === response.cardId);
    if (!card) continue;

    let multiplier = 0;
    if (response.response === 'want') multiplier = 1;
    else if (response.response === 'notyet') multiplier = 0.5;
    // 'pass' = 0

    for (const [archetype, weight] of Object.entries(card.weights)) {
      scores[archetype as ArchetypeKey] += weight * multiplier;
    }
  }

  // Process tradeoff responses
  for (const response of tradeoffResponses) {
    const tradeoff = tradeoffs.find(t => t.id === response.pairId);
    if (!tradeoff) continue;

    const selectedOption = tradeoff[response.selected];
    for (const [archetype, weight] of Object.entries(selectedOption.weights)) {
      if (weight) {
        scores[archetype as ArchetypeKey] += weight;
      }
    }
  }

  return scores;
}

export function calculateResult(scores: Scores): Result {
  const total = Object.values(scores).reduce((a, b) => a + b, 0);

  // Calculate percentages
  const percentages: Scores = {
    architect: total > 0 ? (scores.architect / total) * 100 : 0,
    narrator: total > 0 ? (scores.narrator / total) * 100 : 0,
    conductor: total > 0 ? (scores.conductor / total) * 100 : 0,
    cartographer: total > 0 ? (scores.cartographer / total) * 100 : 0,
    alchemist: total > 0 ? (scores.alchemist / total) * 100 : 0
  };

  // Sort archetypes by score, using tiebreak order for equal scores
  const sortedArchetypes = (Object.keys(scores) as ArchetypeKey[]).sort((a, b) => {
    if (scores[b] !== scores[a]) {
      return scores[b] - scores[a];
    }
    // Tiebreak: earlier in tiebreakOrder wins
    return tiebreakOrder.indexOf(a) - tiebreakOrder.indexOf(b);
  });

  const primary = sortedArchetypes[0];
  const secondary = sortedArchetypes[1];

  // Check if top two are within 5%
  const hasStrongSecondary = Math.abs(percentages[primary] - percentages[secondary]) <= 5;

  return {
    primary,
    secondary: hasStrongSecondary ? secondary : null,
    hasStrongSecondary,
    scores,
    percentages,
    tradeoffSummary: '' // Will be generated separately
  };
}

export function generateTradeoffSummary(
  tradeoffResponses: TradeoffResponse[],
  tradeoffs: Tradeoff[],
  primaryArchetype: ArchetypeKey
): string {
  // Analyze the tradeoff choices to generate a personalized summary
  const choices: string[] = [];

  // Key tradeoff patterns to look for
  const patterns = {
    autonomy: tradeoffResponses.find(r => r.pairId === 6)?.selected === 'optionB',
    riskTaker: tradeoffResponses.find(r => r.pairId === 4)?.selected === 'optionA',
    builder: tradeoffResponses.find(r => r.pairId === 5)?.selected === 'optionA',
    leader: tradeoffResponses.find(r => r.pairId === 9)?.selected === 'optionB',
    independent: tradeoffResponses.find(r => r.pairId === 7)?.selected === 'optionB',
    sprints: tradeoffResponses.find(r => r.pairId === 3)?.selected === 'optionA',
    remote: tradeoffResponses.find(r => r.pairId === 8)?.selected === 'optionA',
    specialist: tradeoffResponses.find(r => r.pairId === 10)?.selected === 'optionA',
    visible: tradeoffResponses.find(r => r.pairId === 2)?.selected === 'optionA',
    fulfillment: tradeoffResponses.find(r => r.pairId === 1)?.selected === 'optionB',
  };

  // Generate archetype-specific summaries based on patterns
  switch (primaryArchetype) {
    case 'alchemist':
      if (patterns.independent && patterns.riskTaker) {
        return "you'd rather build from nothing than optimize someone else's thing. you chose sprints over steady. you chose to work for yourself. you're not being reckless — you just stopped pretending that predictable was the same as good.";
      }
      if (patterns.autonomy && patterns.builder) {
        return "you want to make the thing, not sell the thing. you chose your own rules over someone else's structure. the gap between what exists and what could exist is what keeps you moving.";
      }
      return "you're drawn to building new things from scratch. you chose autonomy over structure, sprints over steady. you're not afraid of starting fresh — you're afraid of staying still.";

    case 'cartographer':
      if (patterns.specialist && !patterns.autonomy) {
        return "you want depth over breadth. a clear role over total autonomy. you chose to stay close to the details, to go all in on one company. you want to be the person who sees the whole board while everyone else is staring at their one piece.";
      }
      if (patterns.leader) {
        return "you see patterns others miss. you chose to lead when the time comes, but you want depth first. you'd rather be right about the big picture than busy with the small one.";
      }
      return "you want to understand the full picture before you act. you chose depth over breadth, strategy over chaos. you're not just processing information — you're mapping what comes next.";

    case 'conductor':
      if (patterns.visible && patterns.leader) {
        return "you come alive around other people. you chose to lead the room. you chose the office over working alone. you'd rather spend your days getting people to want the product than making the product yourself. the energy in the room is yours.";
      }
      if (!patterns.remote && patterns.leader) {
        return "you need other people to do your best work. you chose to build a public profile, to lead teams, to be in rooms that matter. the invisible lines between people — you see them and you know which ones to pull.";
      }
      return "you read rooms the way other people read spreadsheets. you chose people over isolation, leadership over deep work. the relationships you build are the product.";

    case 'narrator':
      if (patterns.fulfillment && patterns.visible) {
        return "you'd trade stability for work that means something. you chose to be visible, to build a voice people recognize. you make people feel things they couldn't name before you said it.";
      }
      if (patterns.autonomy && patterns.independent) {
        return "you want to own your voice. you chose your own rules, your own schedule. you spent years making other people's words land — now you want to point that skill at something that's yours.";
      }
      return "words are your medium. you chose meaning over money, autonomy over structure. you've always been able to make the complicated feel obvious — now you want to do it for something you care about.";

    case 'architect':
      if (!patterns.autonomy && patterns.specialist) {
        return "you want structure, depth, and systems you can build inside. you chose to go all in on one company, to master one domain. you don't need the spotlight — you need the whiteboard.";
      }
      if (patterns.builder && !patterns.riskTaker) {
        return "you'd rather build the system than sell the dream. you chose steady over sprints, depth over dabbling. you see how things connect when nobody else is paying attention.";
      }
      return "you're wired to build systems that work. you chose structure over chaos, depth over breadth. the broken machine that nobody else wants to touch — that's yours.";

    default:
      return "your choices reveal someone who knows what they want — even if they haven't fully named it yet.";
  }
}
