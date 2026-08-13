/**
 * Docs page content — sidebar navigation, installation steps,
 * and "next steps" cards. Edit here, the components render it.
 */

export const docsHero = {
  headingTop: 'StartupBuddy',
  headingAccent: 'Documentation',
  subtitle:
    'Everything you need to know to build, launch, and grow your startup with the CLI.',
};

export interface DocsNavSection {
  title: string;
  icon: 'rocket' | 'star' | 'wrench' | 'book' | 'headset';
  items: { label: string; href: string; active?: boolean; id: string }[];
}

export const docsNav: DocsNavSection[] = [
  {
    title: 'Getting Started',
    icon: 'rocket',
    items: [
      { label: 'First Run', href: '/docs', id: "firstrun" },
      // { label: 'Quick Start', href: '#quick-start' },
    ],
  },
  {
    title: 'Core Features',
    icon: 'star',
    items: [
      { label: 'Idea Validation', href: '/docs/idea', id: "idea" },
      { label: 'Pitch Generation', href: '/docs/pitch', id: "pitch" },
      { label: 'Landing Page Deployment', href: '/docs/landing-page', id: "landing" }
    ],
  },
  {
    title: 'Resources',
    icon: 'book',
    items: [
      { label: 'FAQs', href: '#faqs', id: "faq" },
      { label: 'Changelog', href: '#changelog', id:"changelog" },
    ],
  },
  {
    title: 'Support',
    icon: 'headset',
    items: [
      { label: 'Contact Us', href: '#contact', id: "contact"},
    ],
  },
];

export const installation = {
  title: 'First Run',
  lede: 'Start your first project with StartupBuddy',
  steps: [
    {
      title: 'Prerequisites',
      body: 'Get a Wavespeed API key.',
    },
    {
      title: 'Download the program',
      body: 'Save the program in any folder that you want. Double-click it to run.',
    },
    {
      title: 'Enter your Wavespeed API key',
      body: 'On your first start, StartupBuddy will show a red banner telling you put in your Wavespeed API key. Go to the "Settings Panel" option to do this.',
    },
    {
      title: 'Initialize a New Project',
      body: 'Press the escape key to return back to the main menu. Select "Start a New Project" from the dropdown menu and select a folder where StartupBuddy will save its work.',
    },
  ],
  tip: {
    prefix: 'Tip: Use',
    code: 'startupbuddy --help',
    suffix: 'to see all available commands at any time.',
  },
};

export const nextSteps = {
  title: 'Next Steps',
  cards: [
    {
      icon: 'validate',
      title: 'Idea Validation',
      body: 'Test your startup idea against proven frameworks to refine your value proposition.',
      href: '/docs/idea',
    },
    {
      icon: 'pitch',
      title: 'Pitch Generation',
      body: 'Generate concise, investor-ready pitches in seconds to share your vision.',
      href: '/docs/pitch',
    },
    {
      icon: 'launch',
      title: 'Landing Pages',
      body: 'Deploy a sleek signup landing page to validate user interest in minutes.',
      href: '/docs/landing-page',
    },
  ],
};
