# StartupBuddy — Astro Theme

A dark, mint-accented landing-page theme for a developer CLI product, built from
the `startupbuddy-homepage.jpeg` mockup. Static output, zero client-side
JavaScript (the mobile nav is CSS-only).

## Commands

| Command           | Action                                    |
| ----------------- | ----------------------------------------- |
| `npm install`     | Install dependencies                      |
| `npm run dev`     | Start dev server at `localhost:4321`      |
| `npm run build`   | Build the production site to `./dist/`    |
| `npm run preview` | Preview the production build locally      |

## Structure

```
src/
├── data/site.ts          # All copy, nav links, and CTAs — edit content here
├── styles/global.css     # Design tokens (colors, type, radii) + base styles
├── layouts/
│   └── BaseLayout.astro  # <head>, Header, Footer wrapper
├── components/
│   ├── Header.astro      # Sticky nav with CSS-only mobile menu
│   ├── Hero.astro        # Gradient hero band
│   ├── HeroIllustration.astro  # Placeholder SVG art — swap for final artwork
│   ├── Features.astro    # "Why StartupBuddy?" three-up grid
│   ├── Showcase.astro    # Terminal demo + selling points + download CTA card
│   ├── Terminal.astro    # macOS-style terminal window
│   ├── TechStack.astro   # Tech badge row
│   ├── FeatureIcon.astro # Inline SVG icon set
│   ├── Logo.astro
│   └── Footer.astro
└── pages/
    ├── index.astro       # Homepage (the mockup)
    ├── docs.astro        # Placeholder — replace with your docs layout
    └── blog.astro        # Placeholder — replace with a content-collection blog
```

## Theming

Every color, radius, and font lives as a CSS custom property at the top of
`src/styles/global.css` (`--color-accent`, `--color-bg`, …). Change the tokens
and the whole theme follows. Page copy and links live in `src/data/site.ts`.
