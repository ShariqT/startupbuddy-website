/**
 * Blog listing content — categories, featured post, article cards,
 * and the popular-articles sidebar. Edit here, the page renders it.
 */

export const blogHeader = {
  title: 'StartupBuddy Blog',
  subtitle:
    'Insights, guides, and strategies for Indie Developers and founders building the next big thing.',
  searchPlaceholder: 'Search articles, guides, tips…',
};

export const categories = [
  'All',
  // 'Startup Validation',
  // 'Product Development',
  // 'Growth & Marketing',
  // 'Fundraising',
  // 'Success Stories',
];

export type ThumbVariant = 'code' | 'team' | 'chart' | 'deal';

export const featuredPost = {
  category: 'Startup Validation',
  title: '10 Ways to Validate Your Startup Idea Before Writing a Single Line of Code',
  excerpt:
    'Before you build your business, learn how to validate demand, gather honest feedback from potential customers, and refine your idea so you build with confidence.',
  date: 'Apr 12, 2025',
  author: 'Alex Chen',
  href: '#',
  thumb: 'code' as ThumbVariant,
};

export const posts = [
  {
    category: 'Product Development',
    title: 'Building Your MVP in Record Time With StartupBuddy CLI',
    date: 'Apr 08, 2025',
    href: '#',
    thumb: 'team' as ThumbVariant,
  },
  {
    category: 'Growth & Marketing',
    title: 'How to Launch Your Landing Page and Get Your First 100 Signups',
    date: 'Apr 06, 2025',
    href: '#',
    thumb: 'chart' as ThumbVariant,
  },
  {
    category: 'Fundraising',
    title: 'Crafting the Perfect Pitch Deck for Angel Investors',
    date: 'Apr 02, 2025',
    href: '#',
    thumb: 'deal' as ThumbVariant,
  },
];

export const popularArticles = {
  title: 'Popular Articles',
  items: [
    // { label: 'How to Validate Your Startup Idea in 2025', href: '#' },
    // { label: 'Top 10 CLI Tools for Indie Developers', href: '#' },
    // { label: 'What Founders Get Wrong About Early Traction', href: '#' },
    // { label: 'From Idea to MVP: A Step-by-Step Guide', href: '#' },
    // { label: 'How to Get Your First 100 Users', href: '#' },
  ],
};
