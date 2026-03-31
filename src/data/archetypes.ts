import { ArchetypeKey } from './cards';

export interface Role {
  title: string;
  description: string;
}

export interface Archetype {
  key: ArchetypeKey;
  name: string;
  tagline: string;
  reading: string;
  roles: Role[];
  symbol: string; // SVG path or description
}

export const archetypes: Record<ArchetypeKey, Archetype> = {
  architect: {
    key: 'architect',
    name: 'the architect',
    tagline: 'you see how things connect when nobody else is paying attention.',
    reading: `where other people see a mess, you see a system that hasn't been built yet. this has always been your forte. in school you were the one reorganizing the group project while everyone else argued about the thesis. at work you rebuilt the team's entire workflow on a random tuesday, and nobody noticed for three weeks because everything just started working.

you spent years building infrastructure inside companies that had no idea what they had. staying up late to fix processes no one else cared about. making things efficient for people who would never know your name. and the thing is, you didn't even mind the work. you minded that the canvas was so small.

you don't need the title. you need the whiteboard. you need someone to hand you a broken machine and get out of the way while you take it apart and put it back together better.`,
    roles: [
      {
        title: 'chief of staff (startup)',
        description: "the CEO's second brain. you build the operating system that lets the company scale without catching fire. no two days the same. closest thing to running the show without your name on the door."
      },
      {
        title: 'AI implementation consulting',
        description: "companies know they need AI but have no idea how to make it stick. you design the rollout, build the workflows, stay until it works. one of the fastest-growing roles of 2026 and barely anyone is doing it well."
      },
      {
        title: 'revenue operations',
        description: "the connective tissue between sales, marketing, and product. you own the data, the systems, the strategy that drives the number. startups are desperate for this and don't know how to title the job listing."
      },
      {
        title: 'fractional COO',
        description: "you work with 2-3 companies at once, building their operational backbone without being tethered to one org. you get bored with one problem. this fixes that."
      },
      {
        title: 'process design consulting',
        description: "you help organizations redesign how they work, from team structure to tool stack to how decisions get made. especially relevant now, when most companies are trying to restructure around AI but still running the same playbook from 2019."
      }
    ],
    symbol: 'architect'
  },
  narrator: {
    key: 'narrator',
    name: 'the narrator',
    tagline: "you know exactly what something should feel like before it exists.",
    reading: `you've always been the person who could take something tangled and make it land. in a meeting, you say the thing everyone was thinking but couldn't articulate. in a doc, you rewrite the whole thing at midnight because the original wasn't saying what it actually meant. you look at ten options and know which one is right in a way that feels like instinct but is actually years of pattern recognition.

you spent years doing this for other people. writing talking points for partners who got the credit. making decks persuasive for deals you didn't care about. picking the right reference, the right frame, the right word — for companies whose mission statement was "unlocking synergies." you were good at it. that was the problem.

your skill isn't just writing or creating. it's taste. knowing what belongs and what doesn't, what's good enough and what's actually good. in 2026, everyone is drowning in AI-generated noise. the person who can tell the difference — and make other people see it too — is worth more than ever.`,
    roles: [
      {
        title: 'brand strategy / consulting',
        description: "you help companies figure out who they are, not just what they say. freelance or agency-side. one of the most portable, high-demand skills in the market right now."
      },
      {
        title: 'content marketing, startup',
        description: "you own the whole narrative: positioning, voice, channels, audience. at a startup this isn't a support function, you're shaping how the market sees the entire company."
      },
      {
        title: 'personal brand business',
        description: "you build your own platform: newsletter, social, community. monetize through courses, consulting, partnerships, cohorts. the creator economy isn't just for dance videos. it's for people who think in frameworks and write like humans."
      },
      {
        title: 'ghostwriting for executives & founders',
        description: "CEOs and VCs need to be visible and don't have the time or the talent to write. you become their voice. high trust, high pay, completely location-independent. this field barely existed five years ago."
      },
      {
        title: 'creative direction, boutique agency',
        description: "you lead the vision for campaigns and brand work at a small, selective shop. less bureaucracy. more control. clients who care about the work."
      }
    ],
    symbol: 'narrator'
  },
  conductor: {
    key: 'conductor',
    name: 'the conductor',
    tagline: "you don't build things. you build the room where things get built.",
    reading: `people underestimate what you do because it looks effortless. you read a room the way other people read spreadsheets — instantly, intuitively, with a plan forming before you've finished your first drink. you know who needs to sit next to whom. you know when to push a conversation forward and when to let it breathe.

you've always been the one people called when something needed to come together. the dinner that needed to be great. the partnership that was stalling. the community that existed on paper but had no pulse. you create energy between people. you build trust faster than anyone you know. and you've been doing this your whole life without a job title that actually describes it.

you're not a "people person" — that's reductive. you understand how groups work, what they need, and how to make them do things they couldn't do without you in the room. that's not soft skill. that's leverage.`,
    roles: [
      {
        title: 'partnerships & business development, startup',
        description: "you build the relationships that unlock distribution, revenue, and strategic advantage. your network is the product."
      },
      {
        title: 'community building',
        description: "you build and run a community around a brand, product, or idea. one of the most important and underleveraged roles in startups and the creator economy. companies are starting to get that community isn't optional."
      },
      {
        title: 'fractional CMO',
        description: "you work with 2-3 companies as their marketing leader. strategy, taste, your network, without the full-time tether."
      },
      {
        title: 'client success, startup',
        description: "you're the reason clients stay and expand. you manage relationships, solve problems, turn customers into people who sell for you. at a startup this has direct P&L impact."
      },
      {
        title: 'event production & experience design',
        description: "conferences, intimate dinners, brand activations, retreats. you design experiences that make people remember where they were. growing fast as companies go back to in-person everything."
      }
    ],
    symbol: 'conductor'
  },
  cartographer: {
    key: 'cartographer',
    name: 'the cartographer',
    tagline: "you see the whole board when everyone else is staring at their one piece.",
    reading: `your brain won't stop mapping what happens next. you don't just process information — you pull it apart and reassemble it into something nobody else in the room can see. at work, you were the analyst who kept telling leadership what was going to happen in six months. they nodded. then it happened. then they asked you to build a deck about it.

you're tired of producing clarity for people who don't act on it. you're tired of being the sharpest person in a room that doesn't reward that. you want depth, but you also want to be the one who makes the call — not just the one who presents the options.

you don't need more data. you need better problems to solve and people who listen when you tell them what's coming.`,
    roles: [
      {
        title: 'independent strategy consulting',
        description: "you advise companies on their hardest questions: market entry, positioning, what to kill and what to double down on. on your terms, at your rate, with clients you choose."
      },
      {
        title: 'venture scouting / analysis',
        description: "you help VCs find and evaluate deals. part research, part pattern recognition, part relationship. a way into the startup world without founding anything or taking a comp cut you can't stomach."
      },
      {
        title: 'strategy, AI company',
        description: "AI companies are scaling faster than they can think. they need someone who can zoom out and see where the market is going. your analytical background is rare in these rooms."
      },
      {
        title: 'fractional chief strategy officer',
        description: "you serve as the strategic brain for 2-3 smaller companies that are making decisions in the dark without someone like you."
      },
      {
        title: 'market intelligence & research',
        description: "you build the insight engine that a company's decisions run on. increasingly critical as markets move faster and everyone's trying to figure out what AI changes about their industry."
      }
    ],
    symbol: 'cartographer'
  },
  alchemist: {
    key: 'alchemist',
    name: 'the alchemist',
    tagline: 'the gap between what is and what could be keeps you up at night.',
    reading: `you can't stop building things. you see something that doesn't exist and you physically cannot rest until it does. this has been true since you were a kid — projects nobody asked for, side things you stayed up late working on even though nobody was paying you. ideas you pitched at work that got politely tabled and then launched by someone else six months later.

your actual job bored you. the thing you were building on the side at 11pm was the most alive you've felt in years. you know this. you just haven't given yourself permission to take it seriously.

2026 is one of the most fertile moments in a generation to build new things. new tools, new businesses, new categories that didn't exist two years ago. you already know this too. the risk for you was never failure — it's spending another year not starting.`,
    roles: [
      {
        title: 'product management, AI startup',
        description: "you define what gets built and why. at a startup, this isn't bureaucratic. you're shaping a product in a market that's being written in real time. if you can handle ambiguity, this is where it pays."
      },
      {
        title: 'niche agency or studio founder',
        description: "content studio, consulting practice, design shop, AI implementation firm. built around your specific expertise. lean, selective, profitable. no investors needed."
      },
      {
        title: 'creator business',
        description: "newsletter, course, community, cohort. you build a media company around your knowledge. not \"influencer.\" media company of one with multiple revenue streams and no boss."
      },
      {
        title: 'startup operator (early employee)',
        description: "you wear every hat at an early-stage company. part product, part ops, part whatever's on fire today. high chaos, high ownership, equity upside."
      },
      {
        title: 'innovation & new ventures',
        description: "inside a larger company, you're the person who builds the new things: products, business lines, experiments. startup energy without personally funding the runway."
      }
    ],
    symbol: 'alchemist'
  }
};

// Tiebreak order: alchemist > narrator > conductor > cartographer > architect
export const tiebreakOrder: ArchetypeKey[] = ['alchemist', 'narrator', 'conductor', 'cartographer', 'architect'];
