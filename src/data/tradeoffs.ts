import { CardWeights } from './cards';

export interface TradeoffOption {
  text: string;
  weights: Partial<CardWeights>;
}

export interface Tradeoff {
  id: number;
  optionA: TradeoffOption;
  optionB: TradeoffOption;
}

export const tradeoffs: Tradeoff[] = [
  {
    id: 1,
    optionA: {
      text: "make $200k at a job that's fine",
      weights: { architect: 3, cartographer: 3 }
    },
    optionB: {
      text: "make $90k at a job that lights you up",
      weights: { alchemist: 3, narrator: 3 }
    }
  },
  {
    id: 2,
    optionA: {
      text: "build a public profile around your work and expertise",
      weights: { narrator: 3, conductor: 3 }
    },
    optionB: {
      text: "do great work that speaks for itself without ever being online",
      weights: { architect: 3, cartographer: 3 }
    }
  },
  {
    id: 3,
    optionA: {
      text: "work in intense sprints with real time off between them",
      weights: { alchemist: 3, cartographer: 3 }
    },
    optionB: {
      text: "work consistent hours with a paycheck you never think about",
      weights: { architect: 3, conductor: 3 }
    }
  },
  {
    id: 4,
    optionA: {
      text: "start fresh in an industry that excites you",
      weights: { alchemist: 3, cartographer: 3 }
    },
    optionB: {
      text: "keep building on the seniority you already have",
      weights: { architect: 3, narrator: 3 }
    }
  },
  {
    id: 5,
    optionA: {
      text: "spend your days making the product",
      weights: { architect: 3, alchemist: 3 }
    },
    optionB: {
      text: "spend your days getting people to want it",
      weights: { conductor: 3, narrator: 3 }
    }
  },
  {
    id: 6,
    optionA: {
      text: "have a clear role with a team and a structure around you",
      weights: { architect: 3, conductor: 3 }
    },
    optionB: {
      text: "set your own schedule, your own priorities, your own rules",
      weights: { alchemist: 3, narrator: 3 }
    }
  },
  {
    id: 7,
    optionA: {
      text: "go all in on one company with no outside distractions",
      weights: { architect: 3, cartographer: 3 }
    },
    optionB: {
      text: "work for yourself and own every part of it",
      weights: { alchemist: 3, narrator: 3 }
    }
  },
  {
    id: 8,
    optionA: {
      text: "live anywhere in the world but work alone most days",
      weights: { narrator: 3, alchemist: 3 }
    },
    optionB: {
      text: "go into an office with people you like",
      weights: { conductor: 3, architect: 3 }
    }
  },
  {
    id: 9,
    optionA: {
      text: "do the work yourself and stay close to the details",
      weights: { architect: 3, narrator: 3 }
    },
    optionB: {
      text: "lead the team and decide what matters",
      weights: { conductor: 3, cartographer: 3 }
    }
  },
  {
    id: 10,
    optionA: {
      text: "be the best at one specific thing",
      weights: { cartographer: 3, architect: 3 }
    },
    optionB: {
      text: "be pretty good at five things and never stop switching",
      weights: { conductor: 3, alchemist: 3 }
    }
  }
];
