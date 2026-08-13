/**
 * Central theme configuration.
 * Edit the copy, nav, and links here — the components read from this file.
 */

export const site = {
  name: 'StartupBuddy',
  tagline: 'StartupBuddy for entrepreneurs',
  description:
    'The ultimate CLI tool for Indie Developers and First-Time Entrepreneurs to hone business ideas, generate winning pitches, and launch signup pages instantly.',
};

export const nav = [
  { label: 'Features', href: '/#features' },
  { label: 'Docs', href: '/docs' },
  { label: 'Blog', href: '/blog' },
];

export const hero = {
  headingTop: 'Turn Your Idea Into a',
  headingAccent: 'Validated Startup. Faster.',
  body: site.description,
  cta: { label: 'Get StartupBuddy for $49 (One-Time)', href: '#pricing' },
};

export const features = {
  title: 'Why StartupBuddy?',
  items: [
    {
      icon: 'validate',
      title: 'Idea Honing & Validation',
      body: 'Analyze your idea with proven frameworks to refine your value proposition.',
    },
    {
      icon: 'pitch',
      title: 'Pitch Generation',
      body: 'Instantly create concise pitches for investors, partners, or customers.',
    },
    {
      icon: 'launch',
      title: 'One-Command Landing Pages',
      body: 'Deploy a sleek signup landing page to gauge real interest in minutes.',
    },
  ],
};

export const showcase = {
  title: 'Built for the Vibe Coder & Modern Entrepreneur',
  terminalLines: [
    { prompt: true, text: 'startupbuddy new-project' },
    { prompt: false, text: '✔ Scaffolding a secure project for entrepreneurs…' },
    { prompt: true, text: 'startupbuddy generate-pitch' },
    { prompt: false, text: '✔ Winning pitch ready — pitch.md' },
    { prompt: true, text: 'startupbuddy launch-page' },
    { prompt: false, text: '✔ Signup page live at your-idea.startupbuddy.dev' },
  ],
  points: [
    {
      title: 'Simple CLI Interface',
      body: 'Analyze your idea with proven frameworks — right from your terminal.',
    },
    {
      title: 'Focus on Traction, Not Code',
      body: 'It takes care of the initial setup so you can test your idea quickly.',
    },
    {
      title: 'Developer-Friendly',
      body: 'Built on the tools of popular tech stacks, with easy integrations.',
      showStack: true,
    },
  ],
  cta: {
    title: 'Stop Dreaming.',
    subtitle: 'Start Building.',
    button: { label: 'Download Now', href: '#pricing' },
  },
};

export const footer = {
  links: [
    { label: 'Features', href: '/#features' },
    { label: 'Docs', href: '/docs' },
    { label: 'Blog', href: '/blog' },
  ],
  socials: [
    { label: 'Twitter', href: 'https://twitter.com', icon: 'twitter' },
    { label: 'GitHub', href: 'https://github.com', icon: 'github' },
    { label: 'Instagram', href: 'https://instagram.com', icon: 'instagram' },
  ],
};
