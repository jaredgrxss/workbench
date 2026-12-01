// All 13 real published essays from Jared's Substack (https://jaredblogs.substack.com/).
// Add new Substack entries here, or publish native MDX math posts in src/content/writing/.

export interface SubstackEssay {
  title: string;
  date: string;
  year: number;
  topic: 'Systems' | 'Engineering' | 'Building' | 'Craft';
  summary: string;
  url: string;
  featured?: boolean;
}

export const substackEssays: SubstackEssay[] = [
  {
    title: 'Attention Protection',
    date: 'Jul 2026',
    year: 2026,
    topic: 'Craft',
    summary:
      'On guarding deep focus and being deliberate about where mental bandwidth actually goes.',
    url: 'https://jaredblogs.substack.com/p/attention-protection',
  },
  {
    title: 'Insatiable Curiosity',
    date: 'Apr 2026',
    year: 2026,
    topic: 'Craft',
    summary:
      'Defining each year by a single operating theme — and following technical curiosity all the way down.',
    url: 'https://jaredblogs.substack.com/p/insatiable-curiosity',
  },
  {
    title: 'A Technical Journey into Solo SaaS',
    date: 'Oct 2025',
    year: 2025,
    topic: 'Building',
    summary:
      'Diving headfirst into building and shipping a real SaaS product from scratch — architecture tradeoffs, velocity, and lessons learned.',
    url: 'https://jaredblogs.substack.com/p/a-technical-journey-into-solo-saas',
    featured: true,
  },
  {
    title: "You're Just Guessing",
    date: 'Aug 2025',
    year: 2025,
    topic: 'Craft',
    summary:
      'A dose of realism on goal setting and iterating under uncertainty instead of waiting for perfection.',
    url: 'https://jaredblogs.substack.com/p/youre-just-guessing',
  },
  {
    title: 'One Week, One Discord Bot',
    date: 'Aug 2025',
    year: 2025,
    topic: 'Building',
    summary:
      'Building Amplify — a TypeScript Discord bot wired to Spotify OAuth, YouTube voice streaming, and OpenAI — in seven days.',
    url: 'https://jaredblogs.substack.com/p/one-week-one-discord-bot',
  },
  {
    title: 'The Rule of 12',
    date: 'Aug 2025',
    year: 2025,
    topic: 'Craft',
    summary:
      'A mental model for structuring long-term goals and compounding small technical wins across a year.',
    url: 'https://jaredblogs.substack.com/p/the-rule-of-12',
  },
  {
    title: 'Ruby and Rails — The First 6 Months',
    date: 'Jul 2025',
    year: 2025,
    topic: 'Engineering',
    summary:
      'First impressions, surprises, and production lessons from six months shipping backend Rails systems.',
    url: 'https://jaredblogs.substack.com/p/ruby-and-rails-the-first-6-months',
    featured: true,
  },
  {
    title: 'Get More Things Done',
    date: 'Jun 2025',
    year: 2025,
    topic: 'Engineering',
    summary:
      'Cutting through software engineering clichés like dogmatic "clean code" in favor of shipping reliable work.',
    url: 'https://jaredblogs.substack.com/p/get-more-things-done',
  },
  {
    title: 'Things I Wish I Knew Sooner',
    date: 'May 2025',
    year: 2025,
    topic: 'Engineering',
    summary:
      'Short, high-signal lessons on software careers, ownership, and technical growth.',
    url: 'https://jaredblogs.substack.com/p/things-i-wish-i-knew-sooner',
  },
  {
    title: 'Becoming a Better Engineer',
    date: 'May 2025',
    year: 2025,
    topic: 'Engineering',
    summary:
      'Answering the most common question in software engineering: what actually compounds engineering skill?',
    url: 'https://jaredblogs.substack.com/p/becoming-a-better-engineer',
  },
  {
    title: 'Switching From VSCode to Neovim',
    date: 'Apr 2025',
    year: 2025,
    topic: 'Systems',
    summary:
      'Rebuilding my daily development environment in Lua and Neovim for speed, ergonomics, and terminal-native flow.',
    url: 'https://jaredblogs.substack.com/p/switching-from-vscode-to-neovim',
  },
  {
    title: 'In Defense of Leetcode',
    date: 'Mar 2025',
    year: 2025,
    topic: 'Engineering',
    summary:
      'A deliberately biased defense of algorithmic problem solving and the current state of technical interviews.',
    url: 'https://jaredblogs.substack.com/p/in-defense-of-leetcode',
  },
  {
    title: 'Writing a Chess Engine in Go',
    date: 'Feb 2025',
    year: 2025,
    topic: 'Systems',
    summary:
      'A chronicle into bitboards, alpha-beta search, Zobrist hashing, transposition tables, and pruning 92% of the search tree in Mockfish.',
    url: 'https://jaredblogs.substack.com/p/writing-a-chess-engine-in-go',
    featured: true,
  },
];
