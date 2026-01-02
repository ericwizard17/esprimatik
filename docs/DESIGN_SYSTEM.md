# EspriMatik Design System

## Philosophy

**"Late-night comedy club meets modern tech studio"**

This is NOT a meme app. This is a serious platform for discovering and growing comedians, while maintaining a playful, witty, and professional atmosphere.

---

## Color Palette

### Core Colors

```css
/* Background Hierarchy */
--bg-primary: #09090b;      /* zinc-950 - Main background */
--bg-secondary: #18181b;    /* zinc-900 - Cards, elevated surfaces */
--bg-tertiary: #27272a;     /* zinc-800 - Input fields, hover states */

/* Borders */
--border-subtle: #3f3f46;   /* zinc-700 - Default borders */
--border-medium: #52525b;   /* zinc-600 - Focused states */
--border-strong: #71717a;   /* zinc-500 - Active elements */

/* Text Hierarchy */
--text-primary: #fafafa;    /* zinc-50 - Headlines, primary text */
--text-secondary: #a1a1aa;  /* zinc-400 - Body text, descriptions */
--text-tertiary: #71717a;   /* zinc-500 - Subtle text, metadata */
--text-disabled: #52525b;   /* zinc-600 - Disabled states */

/* Accent Colors */
--accent-primary: #a855f7;  /* purple-500 - Primary actions */
--accent-secondary: #ec4899;/* pink-500 - Secondary accents */
--accent-gradient: linear-gradient(135deg, #a855f7 0%, #ec4899 100%);

/* Semantic Colors */
--success: #22c55e;         /* green-500 - Positive feedback */
--warning: #f59e0b;         /* amber-500 - Warnings */
--error: #ef4444;           /* red-500 - Errors */
--info: #3b82f6;            /* blue-500 - Information */
```

### Color Usage Rules

1. **Background**: Always start with `zinc-950`, use `zinc-900` for cards
2. **Accent**: Use purple-to-pink gradient sparingly (CTAs only)
3. **Text**: Never pure white (#fff), always `zinc-50` for readability
4. **Borders**: Subtle by default (`zinc-800`), stronger on focus

---

## Typography

### Font Stack

```css
/* Primary Font - Inter */
font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;

/* Monospace (for code/usernames) */
font-family: 'JetBrains Mono', 'Fira Code', monospace;
```

### Type Scale

```css
/* Display */
--text-display: 4rem;       /* 64px - Hero headlines */
--text-h1: 3rem;            /* 48px - Page titles */
--text-h2: 2.25rem;         /* 36px - Section headers */
--text-h3: 1.875rem;        /* 30px - Card titles */
--text-h4: 1.5rem;          /* 24px - Subsections */

/* Body */
--text-lg: 1.125rem;        /* 18px - Large body */
--text-base: 1rem;          /* 16px - Default body */
--text-sm: 0.875rem;        /* 14px - Small text */
--text-xs: 0.75rem;         /* 12px - Metadata */

/* Line Heights */
--leading-tight: 1.25;      /* Headlines */
--leading-normal: 1.5;      /* Body text */
--leading-relaxed: 1.75;    /* Long-form content */
```

### Font Weights

```css
--font-normal: 400;         /* Body text */
--font-medium: 500;         /* Emphasized text */
--font-semibold: 600;       /* Subheadings */
--font-bold: 700;           /* Headlines */
```

### Typography Rules

1. **Headlines**: Bold (700), tight line-height (1.25)
2. **Body**: Normal (400), relaxed line-height (1.75)
3. **Emphasis**: Medium (500), never italic
4. **Usernames**: Monospace, medium weight

---

## Spacing System

### Base Unit: 4px

```css
--space-1: 0.25rem;   /* 4px */
--space-2: 0.5rem;    /* 8px */
--space-3: 0.75rem;   /* 12px */
--space-4: 1rem;      /* 16px */
--space-6: 1.5rem;    /* 24px */
--space-8: 2rem;      /* 32px */
--space-12: 3rem;     /* 48px */
--space-16: 4rem;     /* 64px */
--space-24: 6rem;     /* 96px */
```

### Layout Spacing

```css
/* Container Max Widths */
--container-sm: 640px;    /* Forms, modals */
--container-md: 768px;    /* Content pages */
--container-lg: 1024px;   /* Main layout */
--container-xl: 1280px;   /* Wide layouts */

/* Section Padding */
--section-padding-y: 6rem;  /* Vertical spacing between sections */
--section-padding-x: 1.5rem;/* Horizontal padding */

/* Card Padding */
--card-padding: 2rem;       /* Internal card spacing */
```

---

## Components

### Joke Card

**Structure:**
```
┌─────────────────────────────────────┐
│ [Rank Badge]                        │
│                                     │
│ "Joke content here..."              │
│                                     │
│ @username · AI: 85/100              │
│                                     │
│ [↑ 342] [↓ 12] [💬 45]             │
└─────────────────────────────────────┘
```

**Visual Specs:**
- Background: `zinc-900/50` with `backdrop-blur-sm`
- Border: `1px solid zinc-800`
- Border Radius: `1rem` (16px)
- Padding: `1.5rem` (24px)
- Hover: Border changes to `purple-500/50`

**Interaction States:**
```css
/* Default */
background: rgba(24, 24, 27, 0.5);
border: 1px solid #27272a;

/* Hover */
border: 1px solid rgba(168, 85, 247, 0.5);
transform: translateY(-2px);
transition: all 0.3s ease;

/* Active (clicked) */
border: 1px solid #a855f7;
```

**Typography:**
- Joke text: `text-lg` (18px), `leading-relaxed` (1.75)
- Username: `text-sm` (14px), `text-zinc-400`, monospace
- AI Score: `text-xs` (12px), `bg-purple-500/20`, `text-purple-300`

---

### Button System

**Primary Button (CTA):**
```css
background: linear-gradient(135deg, #a855f7, #ec4899);
padding: 0.75rem 2rem;
border-radius: 0.5rem;
font-weight: 500;
transition: all 0.3s ease;

/* Hover */
background: linear-gradient(135deg, #9333ea, #db2777);
transform: translateY(-1px);
box-shadow: 0 10px 25px rgba(168, 85, 247, 0.3);
```

**Secondary Button:**
```css
background: rgba(255, 255, 255, 0.1);
border: 1px solid rgba(255, 255, 255, 0.2);
backdrop-filter: blur(10px);

/* Hover */
background: rgba(255, 255, 255, 0.15);
border-color: rgba(255, 255, 255, 0.3);
```

**Ghost Button:**
```css
background: transparent;
color: #a1a1aa;

/* Hover */
color: #fafafa;
```

---

### Input Fields

```css
background: #27272a;  /* zinc-800 */
border: 1px solid #3f3f46;  /* zinc-700 */
border-radius: 0.5rem;
padding: 0.75rem 1rem;
font-size: 1rem;

/* Focus */
border-color: #a855f7;
outline: none;
box-shadow: 0 0 0 3px rgba(168, 85, 247, 0.1);
```

---

## Layout System

### Page Structure

```
┌────────────────────────────────────────┐
│ Navigation (Sticky)                    │
├────────────────────────────────────────┤
│                                        │
│ ┌────────────────────────────────────┐ │
│ │                                    │ │
│ │  Content Container (max-w-4xl)    │ │
│ │                                    │ │
│ └────────────────────────────────────┘ │
│                                        │
└────────────────────────────────────────┘
```

### Grid System

```css
/* 12-column grid */
display: grid;
grid-template-columns: repeat(12, 1fr);
gap: 1.5rem;

/* Responsive breakpoints */
@media (max-width: 768px) {
  grid-template-columns: 1fr;
}
```

---

## Micro-Interactions

### Hover States

```css
/* Subtle lift */
transform: translateY(-2px);
transition: transform 0.2s ease;

/* Border glow */
border-color: rgba(168, 85, 247, 0.5);
transition: border-color 0.3s ease;
```

### Click Feedback

```css
/* Scale down slightly */
transform: scale(0.98);
transition: transform 0.1s ease;
```

### Loading States

```css
/* Skeleton shimmer */
background: linear-gradient(
  90deg,
  #18181b 0%,
  #27272a 50%,
  #18181b 100%
);
background-size: 200% 100%;
animation: shimmer 1.5s infinite;

@keyframes shimmer {
  0% { background-position: -200% 0; }
  100% { background-position: 200% 0; }
}
```

---

## Accessibility

### Contrast Ratios

- **Primary text on dark bg**: 15:1 (AAA)
- **Secondary text on dark bg**: 7:1 (AA)
- **Accent color on dark bg**: 4.5:1 (AA)

### Focus States

```css
/* Keyboard focus indicator */
outline: 2px solid #a855f7;
outline-offset: 2px;
```

### Screen Reader Text

```css
.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border-width: 0;
}
```

---

## Animation Principles

### Timing Functions

```css
--ease-out: cubic-bezier(0.16, 1, 0.3, 1);
--ease-in-out: cubic-bezier(0.65, 0, 0.35, 1);
--bounce: cubic-bezier(0.68, -0.55, 0.265, 1.55);
```

### Duration Scale

```css
--duration-fast: 150ms;    /* Micro-interactions */
--duration-base: 300ms;    /* Default transitions */
--duration-slow: 500ms;    /* Page transitions */
```

### Rules

1. **Never animate layout** (width, height) - use transform
2. **Prefer opacity and transform** for performance
3. **Keep durations under 500ms** for responsiveness
4. **Use ease-out for entrances**, ease-in for exits

---

## Design Principles

### 1. Content-First
- Jokes are the hero, UI is invisible
- Plenty of whitespace (min 24px between elements)
- Clear visual hierarchy

### 2. Quiet Confidence
- No flashy animations or explosions
- Subtle hover states (2px lift, border glow)
- Professional, not playful

### 3. Respectful Feedback
- AI scores feel informative, not judgmental
- Voting is light and respectful
- No gamified badges or explosions

### 4. Portfolio, Not Social Media
- User profiles feel like creative portfolios
- Focus on growth and potential
- Supportive, not competitive

---

## Usage Examples

### Good ✅
```jsx
<div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-6 
                hover:border-purple-500/50 transition-all duration-300">
  <p className="text-lg leading-relaxed mb-4">{joke.content}</p>
  <div className="flex items-center justify-between text-sm text-zinc-400">
    <span className="font-mono">@{username}</span>
    <span className="bg-purple-500/20 text-purple-300 px-2 py-1 rounded">
      AI: {score}/100
    </span>
  </div>
</div>
```

### Bad ❌
```jsx
<div className="bg-gradient-to-r from-pink-500 to-yellow-500 p-4 
                shadow-2xl animate-bounce">
  <p className="text-white font-comic-sans">{joke} 😂😂😂</p>
  <button className="bg-red-500 text-white">VOTE NOW!!!</button>
</div>
```

---

## Inspiration References

- **Dribbble** - Clean, minimal portfolio layouts
- **Linear** - Subtle animations, professional feel
- **Notion** - Content-first design
- **Spotify** - Dark mode excellence
- **Comedy club posters** - Bold typography, high contrast

---

**Remember:** This platform helps comedians build their identity. Every design decision should make users feel:

> "I'm not just posting jokes, I'm building my comedic career."
