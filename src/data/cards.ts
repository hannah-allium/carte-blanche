export type ArchetypeKey = 'architect' | 'narrator' | 'conductor' | 'cartographer' | 'alchemist';

export interface CardWeights {
  architect: number;
  narrator: number;
  conductor: number;
  cartographer: number;
  alchemist: number;
}

export interface Card {
  id: number;
  text: string;
  category: string;
  weights: CardWeights;
}

export const cards: Card[] = [
  // Operations & Building (8 cards)
  {
    id: 1,
    text: "build a system from scratch that makes an entire team more efficient",
    category: "operations_building",
    weights: { architect: 2.0, narrator: 0, conductor: 0, cartographer: 0, alchemist: 0 }
  },
  {
    id: 2,
    text: "be the person a company brings in to figure out where AI fits into their workflow",
    category: "operations_building",
    weights: { architect: 1.5, narrator: 0, conductor: 0, cartographer: 0, alchemist: 0.5 }
  },
  {
    id: 3,
    text: "own the budget for a department and know exactly where every dollar goes",
    category: "operations_building",
    weights: { architect: 1.5, narrator: 0, conductor: 0, cartographer: 0.5, alchemist: 0 }
  },
  {
    id: 4,
    text: "run the post mortem when something breaks and make sure it never breaks that way again",
    category: "operations_building",
    weights: { architect: 2.0, narrator: 0, conductor: 0, cartographer: 0, alchemist: 0 }
  },
  {
    id: 5,
    text: "automate something so well it feels like magic to the people who used to do it by hand",
    category: "operations_building",
    weights: { architect: 1.5, narrator: 0, conductor: 0, cartographer: 0, alchemist: 0.5 }
  },
  {
    id: 6,
    text: "build the dashboard the entire company checks every morning",
    category: "operations_building",
    weights: { architect: 1.5, narrator: 0, conductor: 0, cartographer: 0.5, alchemist: 0 }
  },
  {
    id: 7,
    text: "design how an entire company operates — who owns what, how decisions get made, how information flows",
    category: "operations_building",
    weights: { architect: 2.0, narrator: 0, conductor: 0, cartographer: 0.5, alchemist: 0 }
  },
  {
    id: 8,
    text: "build an internal tool over a weekend that solves a problem your team's been complaining about for months",
    category: "operations_building",
    weights: { architect: 1.0, narrator: 0, conductor: 0, cartographer: 0, alchemist: 1.0 }
  },

  // Narrative & Creative (7 cards)
  {
    id: 9,
    text: "write copy that makes a stranger feel like you've been reading their journal",
    category: "narrative_creative",
    weights: { architect: 0, narrator: 2.0, conductor: 0, cartographer: 0, alchemist: 0 }
  },
  {
    id: 10,
    text: "build a brand so distinct people recognize it before they see the name",
    category: "narrative_creative",
    weights: { architect: 0, narrator: 1.5, conductor: 0.5, cartographer: 0, alchemist: 0 }
  },
  {
    id: 11,
    text: "be the person in the room who looks at ten options and knows which one is right before anyone can explain why",
    category: "narrative_creative",
    weights: { architect: 0, narrator: 1.5, conductor: 0, cartographer: 0.5, alchemist: 0 }
  },
  {
    id: 12,
    text: "become the voice behind someone powerful, shaping what the world hears from them",
    category: "narrative_creative",
    weights: { architect: 0, narrator: 2.0, conductor: 0, cartographer: 0, alchemist: 0 }
  },
  {
    id: 13,
    text: "name things — products, companies, campaigns — and make each one feel inevitable",
    category: "narrative_creative",
    weights: { architect: 0, narrator: 1.5, conductor: 0, cartographer: 0, alchemist: 0.5 }
  },
  {
    id: 14,
    text: "write the landing page that turns a visitor into a customer",
    category: "narrative_creative",
    weights: { architect: 0, narrator: 1.5, conductor: 0.5, cartographer: 0, alchemist: 0 }
  },
  {
    id: 15,
    text: "turn a company's messy story into a clear, compelling narrative that everyone can repeat",
    category: "narrative_creative",
    weights: { architect: 0, narrator: 1.5, conductor: 0, cartographer: 0.5, alchemist: 0 }
  },

  // Sales, Partnerships & Growth (7 cards)
  {
    id: 16,
    text: "close a deal where both sides leave feeling like they got the better end",
    category: "sales_partnerships_growth",
    weights: { architect: 0, narrator: 0, conductor: 2.0, cartographer: 0, alchemist: 0 }
  },
  {
    id: 17,
    text: "figure out why nobody's buying the thing and overhaul the whole approach",
    category: "sales_partnerships_growth",
    weights: { architect: 0.5, narrator: 0, conductor: 0.5, cartographer: 1.0, alchemist: 0 }
  },
  {
    id: 18,
    text: "grow something from 100 users to 10,000",
    category: "sales_partnerships_growth",
    weights: { architect: 0, narrator: 0, conductor: 1.0, cartographer: 0, alchemist: 1.0 }
  },
  {
    id: 19,
    text: "pitch a room of investors or clients and walk out with a yes",
    category: "sales_partnerships_growth",
    weights: { architect: 0, narrator: 1.0, conductor: 1.0, cartographer: 0, alchemist: 0 }
  },
  {
    id: 20,
    text: "build a partnership between two companies that makes both of them more money",
    category: "sales_partnerships_growth",
    weights: { architect: 0, narrator: 0, conductor: 2.0, cartographer: 0, alchemist: 0 }
  },
  {
    id: 21,
    text: "run a marketing campaign that moves the actual revenue number",
    category: "sales_partnerships_growth",
    weights: { architect: 0, narrator: 1.0, conductor: 1.0, cartographer: 0, alchemist: 0 }
  },
  {
    id: 22,
    text: "build a referral network where people send you business without you asking",
    category: "sales_partnerships_growth",
    weights: { architect: 0, narrator: 0, conductor: 2.0, cartographer: 0, alchemist: 0 }
  },

  // People & Leadership (7 cards)
  {
    id: 23,
    text: "walk into a room of strangers and leave knowing three people you'll keep in touch with",
    category: "people_leadership",
    weights: { architect: 0, narrator: 0, conductor: 2.0, cartographer: 0, alchemist: 0 }
  },
  {
    id: 24,
    text: "build a community where the members actually know each other — not just a group chat or a follower count",
    category: "people_leadership",
    weights: { architect: 0, narrator: 0.5, conductor: 1.5, cartographer: 0, alchemist: 0 }
  },
  {
    id: 25,
    text: "lead a team of people smarter than you and make them better",
    category: "people_leadership",
    weights: { architect: 0.5, narrator: 0, conductor: 1.5, cartographer: 0, alchemist: 0 }
  },
  {
    id: 26,
    text: "make the final call on a hard decision when your team is split and the deadline isn't moving",
    category: "people_leadership",
    weights: { architect: 0, narrator: 0, conductor: 1.0, cartographer: 1.0, alchemist: 0 }
  },
  {
    id: 27,
    text: "put twelve interesting strangers at a dinner table and make the conversation electric",
    category: "people_leadership",
    weights: { architect: 0, narrator: 0, conductor: 2.0, cartographer: 0, alchemist: 0 }
  },
  {
    id: 28,
    text: "mentor someone early in their path and watch them make moves you didn't expect",
    category: "people_leadership",
    weights: { architect: 0, narrator: 0.5, conductor: 1.5, cartographer: 0, alchemist: 0 }
  },
  {
    id: 29,
    text: "get five people who disagree to leave a room aligned on a plan they'll actually follow",
    category: "people_leadership",
    weights: { architect: 0.5, narrator: 0, conductor: 1.5, cartographer: 0, alchemist: 0 }
  },

  // Strategy & Insight (7 cards)
  {
    id: 30,
    text: "be the person a CEO calls when they can't sleep over a decision",
    category: "strategy_insight",
    weights: { architect: 0, narrator: 0, conductor: 0.5, cartographer: 1.5, alchemist: 0 }
  },
  {
    id: 31,
    text: "find the gap in a market nobody else has noticed",
    category: "strategy_insight",
    weights: { architect: 0, narrator: 0, conductor: 0, cartographer: 2.0, alchemist: 0 }
  },
  {
    id: 32,
    text: "reframe a problem so completely that the whole room changes their mind about what to do next",
    category: "strategy_insight",
    weights: { architect: 0, narrator: 0.5, conductor: 0, cartographer: 1.5, alchemist: 0 }
  },
  {
    id: 33,
    text: "take ten conflicting data points and turn them into one clear answer",
    category: "strategy_insight",
    weights: { architect: 0.5, narrator: 0, conductor: 0, cartographer: 1.5, alchemist: 0 }
  },
  {
    id: 34,
    text: "look at fifty companies in a month and know which three are going to matter",
    category: "strategy_insight",
    weights: { architect: 0, narrator: 0, conductor: 0, cartographer: 1.5, alchemist: 0.5 }
  },
  {
    id: 35,
    text: "advise multiple companies instead of giving all your insight to just one",
    category: "strategy_insight",
    weights: { architect: 0, narrator: 0, conductor: 0, cartographer: 2.0, alchemist: 0 }
  },
  {
    id: 36,
    text: "map out a three-year plan for a business entering a new market",
    category: "strategy_insight",
    weights: { architect: 0.5, narrator: 0, conductor: 0, cartographer: 1.5, alchemist: 0 }
  },

  // Ventures & Independence (6 cards)
  {
    id: 37,
    text: "start a company where every decision is yours — the product, the people, the bet",
    category: "ventures_independence",
    weights: { architect: 0, narrator: 0, conductor: 0, cartographer: 0, alchemist: 2.0 }
  },
  {
    id: 38,
    text: "build a consulting practice around your specific expertise and work with 5-10 clients",
    category: "ventures_independence",
    weights: { architect: 0, narrator: 0, conductor: 0.5, cartographer: 1.0, alchemist: 0.5 }
  },
  {
    id: 39,
    text: "be employee #3 at a startup and wear every hat until you figure out what sticks",
    category: "ventures_independence",
    weights: { architect: 0.5, narrator: 0, conductor: 0, cartographer: 0, alchemist: 1.5 }
  },
  {
    id: 40,
    text: "build a newsletter or community that generates revenue while you sleep",
    category: "ventures_independence",
    weights: { architect: 0, narrator: 1.0, conductor: 0, cartographer: 0, alchemist: 1.0 }
  },
  {
    id: 41,
    text: "build something online that's yours — an audience, a newsletter, a reputation — and turn it into a business",
    category: "ventures_independence",
    weights: { architect: 0, narrator: 1.0, conductor: 0, cartographer: 0, alchemist: 1.0 }
  },
  {
    id: 42,
    text: "build a small, profitable agency with a team of four and no investors",
    category: "ventures_independence",
    weights: { architect: 0.5, narrator: 0, conductor: 0, cartographer: 0, alchemist: 1.5 }
  }
];

// Function to shuffle and interleave cards by category
export function getShuffledCards(): Card[] {
  const categories = [
    'operations_building',
    'narrative_creative',
    'sales_partnerships_growth',
    'people_leadership',
    'strategy_insight',
    'ventures_independence'
  ];

  // Group cards by category
  const cardsByCategory: Record<string, Card[]> = {};
  categories.forEach(cat => {
    cardsByCategory[cat] = cards
      .filter(c => c.category === cat)
      .sort(() => Math.random() - 0.5); // Shuffle within category
  });

  // Interleave categories
  const result: Card[] = [];
  const maxLength = Math.max(...Object.values(cardsByCategory).map(arr => arr.length));

  for (let i = 0; i < maxLength; i++) {
    // Shuffle category order for each round
    const shuffledCategories = [...categories].sort(() => Math.random() - 0.5);
    for (const cat of shuffledCategories) {
      if (cardsByCategory[cat][i]) {
        result.push(cardsByCategory[cat][i]);
      }
    }
  }

  return result;
}
