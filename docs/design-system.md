# Design System Documentation

**Version:** 1.0
**Last Updated:** 2026-01-07

This document describes the design system used in the portfolio website, inspired by Apple's Human Interface Guidelines (HIG).

---

## Table of Contents

1. [Design Principles](#design-principles)
2. [Spacing System](#spacing-system)
3. [Typography](#typography)
4. [Colors](#colors)
5. [Shadows & Elevation](#shadows--elevation)
6. [Border Radius](#border-radius)
7. [Animation](#animation)
8. [Usage Examples](#usage-examples)

---

## Design Principles

The design system follows these core principles:

1. **Clarity** - Text is legible, icons are precise, and adornments are subtle
2. **Deference** - UI helps people understand and interact with content without competing with it
3. **Depth** - Visual layers and realistic motion convey hierarchy and facilitate understanding

---

## Spacing System

We use an **8pt grid system** for consistent spacing throughout the application. All spacing values are multiples of 4px.

### Spacing Scale

| Token | Value | rem | Use Case |
|-------|-------|-----|----------|
| `0` | 0px | 0 | Reset spacing |
| `0.5` | 2px | 0.125rem | Micro adjustments |
| `1` | 4px | 0.25rem | Tight spacing, icon gaps |
| `1.5` | 6px | 0.375rem | Small internal padding |
| `2` | 8px | 0.5rem | Default small gap |
| `3` | 12px | 0.75rem | Internal component padding |
| `4` | 16px | 1rem | Standard spacing |
| `6` | 24px | 1.5rem | Section gaps |
| `8` | 32px | 2rem | Large gaps |
| `12` | 48px | 3rem | Section padding |
| `16` | 64px | 4rem | Large section margins |
| `20` | 80px | 5rem | Page section spacing |
| `24` | 96px | 6rem | Hero spacing |

### Usage

```tsx
// Tailwind classes
<div className="p-4">      {/* 16px padding */}
<div className="mt-8">     {/* 32px margin top */}
<div className="gap-6">    {/* 24px gap in flex/grid */}
```

---

## Typography

Typography follows Apple's HIG with a custom scale optimized for screen reading.

### Font Families

```css
/* Sans-serif (default) */
font-family: -apple-system, BlinkMacSystemFont, 'SF Pro Text',
             'SF Pro Display', 'Helvetica Neue', Helvetica, Arial, sans-serif;

/* Monospace */
font-family: 'SF Mono', Monaco, Inconsolata, 'Fira Code',
             'Fira Mono', 'Droid Sans Mono', Consolas, monospace;
```

### Type Scale

| Token | Size | Line Height | Letter Spacing | Use Case |
|-------|------|-------------|----------------|----------|
| `text-xs` | 13px | 18px | -0.08px | Labels, captions |
| `text-sm` | 15px | 20px | -0.24px | Secondary text |
| `text-base` | 17px | 26px | -0.43px | Body text |
| `text-lg` | 20px | 28px | -0.45px | Lead paragraphs |
| `text-xl` | 24px | 32px | -0.5px | H4 headings |
| `text-2xl` | 28px | 36px | -0.55px | H3 headings |
| `text-3xl` | 34px | 42px | -0.6px | H2 headings |
| `text-4xl` | 48px | 56px | -0.8px | H1 headings |
| `text-5xl` | 60px | 68px | -1px | Hero headings |
| `text-6xl` | 72px | 80px | -1.2px | Display headings |

### Font Weights

| Token | Value | Use Case |
|-------|-------|----------|
| `font-normal` | 400 | Body text |
| `font-medium` | 500 | Emphasized text |
| `font-semibold` | 600 | Subheadings |
| `font-bold` | 700 | Headings |

### Usage

```tsx
<h1 className="text-4xl font-bold">Page Title</h1>
<p className="text-base text-muted-foreground">Body text</p>
<span className="text-xs text-muted-foreground">Caption</span>
```

---

## Colors

The color system uses CSS custom properties (HSL format) for seamless light/dark mode switching.

### Semantic Colors

| Token | Light Mode | Dark Mode | Use Case |
|-------|------------|-----------|----------|
| `background` | White (#fff) | Near-black (#121212) | Page background |
| `foreground` | Near-black (#171717) | Off-white (#f2f2f2) | Primary text |
| `primary` | Blue (#0080ff) | Bright blue (#1a8cff) | CTAs, links |
| `secondary` | Light gray (#f5f5f5) | Dark gray (#262626) | Secondary surfaces |
| `muted` | Light gray (#f5f5f5) | Dark gray (#262626) | Subdued backgrounds |
| `muted-foreground` | Gray (#737373) | Gray (#999) | Secondary text |
| `accent` | Light gray (#f5f5f5) | Dark gray (#262626) | Highlighted elements |
| `destructive` | Red (#ef4444) | Red (#dc2626) | Error states |
| `success` | Green (#16a34a) | Green (#22c55e) | Success states |
| `warning` | Orange (#f59e0b) | Orange (#f59e0b) | Warning states |
| `border` | Light gray (#e6e6e6) | Dark gray (#333) | Borders |
| `ring` | Blue (#0080ff) | Bright blue (#1a8cff) | Focus rings |

### Usage

```tsx
{/* Background colors */}
<div className="bg-background">        {/* Page background */}
<div className="bg-card">              {/* Card surface */}
<div className="bg-muted">             {/* Subdued background */}

{/* Text colors */}
<p className="text-foreground">        {/* Primary text */}
<p className="text-muted-foreground">  {/* Secondary text */}
<p className="text-primary">           {/* Link/accent text */}

{/* Component colors */}
<button className="bg-primary text-primary-foreground">
<button className="bg-destructive text-destructive-foreground">
```

### Dark Mode

Dark mode is enabled by adding the `dark` class to the root element:

```tsx
<html className="dark">
```

---

## Shadows & Elevation

Shadows create visual hierarchy through depth. Use sparingly.

### Shadow Scale

| Token | Value | Use Case |
|-------|-------|----------|
| `shadow-sm` | `0 1px 2px rgba(0,0,0,0.05)` | Subtle lift (buttons) |
| `shadow` | `0 1px 3px rgba(0,0,0,0.1)` | Default cards |
| `shadow-md` | `0 4px 6px rgba(0,0,0,0.1)` | Raised cards |
| `shadow-lg` | `0 10px 15px rgba(0,0,0,0.1)` | Modals, dropdowns |
| `shadow-xl` | `0 20px 25px rgba(0,0,0,0.1)` | Popovers |
| `shadow-2xl` | `0 25px 50px rgba(0,0,0,0.25)` | High emphasis |
| `shadow-inner` | `inset 0 2px 4px rgba(0,0,0,0.05)` | Inset elements |

### Usage

```tsx
<div className="shadow-sm">      {/* Subtle elevation */}
<div className="shadow-md">      {/* Cards */}
<div className="shadow-lg">      {/* Modals */}
```

---

## Border Radius

Rounded corners soften the interface. Match radius to component size.

### Radius Scale

| Token | Value | Use Case |
|-------|-------|----------|
| `rounded-none` | 0px | Sharp corners |
| `rounded-sm` | 4px | Small elements, tags |
| `rounded` | 6px | Inputs, small buttons |
| `rounded-md` | 8px | Cards, default |
| `rounded-lg` | 12px | Large cards, modals |
| `rounded-xl` | 16px | Hero sections |
| `rounded-2xl` | 20px | Large containers |
| `rounded-3xl` | 24px | Feature cards |
| `rounded-full` | 9999px | Avatars, pills |

### Usage

```tsx
<button className="rounded-md">    {/* Standard button */}
<div className="rounded-lg">       {/* Card */}
<img className="rounded-full">     {/* Avatar */}
```

---

## Animation

Animations follow Apple's principle of purposeful motion.

### Duration Scale

| Token | Value | Use Case |
|-------|-------|----------|
| `duration-fast` | 150ms | Micro-interactions (hover) |
| `duration-DEFAULT` | 200ms | Standard transitions |
| `duration-slow` | 300ms | Page transitions |
| `duration-slower` | 500ms | Complex animations |

### Easing Functions

| Token | Curve | Use Case |
|-------|-------|----------|
| `ease-DEFAULT` | `cubic-bezier(0.4, 0, 0.2, 1)` | General purpose |
| `ease-in` | `cubic-bezier(0.4, 0, 1, 1)` | Exit animations |
| `ease-out` | `cubic-bezier(0, 0, 0.2, 1)` | Enter animations |
| `ease-in-out` | `cubic-bezier(0.4, 0, 0.2, 1)` | Symmetric moves |
| `ease-spring` | `cubic-bezier(0.175, 0.885, 0.32, 1.275)` | Bouncy feel |

### Pre-built Animations

| Class | Description |
|-------|-------------|
| `animate-fade-in` | Fade in |
| `animate-fade-out` | Fade out |
| `animate-slide-in-from-top` | Slide from top |
| `animate-slide-in-from-bottom` | Slide from bottom |
| `animate-slide-in-from-left` | Slide from left |
| `animate-slide-in-from-right` | Slide from right |
| `animate-scale-in` | Scale and fade in |
| `animate-spin` | Continuous rotation |
| `animate-accordion-down` | Accordion expand |
| `animate-accordion-up` | Accordion collapse |

### Usage

```tsx
{/* Hover transitions */}
<button className="transition-colors duration-fast hover:bg-primary">

{/* Entry animations */}
<div className="animate-fade-in">

{/* Custom transition */}
<div className="transition-all duration-slow ease-out">
```

### Reduced Motion

All animations respect `prefers-reduced-motion`:

```css
@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}
```

---

## Usage Examples

### Card Component

```tsx
<div className="bg-card rounded-lg shadow-md p-6 space-y-4">
  <h2 className="text-xl font-semibold text-foreground">Card Title</h2>
  <p className="text-base text-muted-foreground">
    Card description with secondary text styling.
  </p>
  <button className="bg-primary text-primary-foreground px-4 py-2 rounded-md
                     transition-colors duration-fast hover:bg-primary/90">
    Action
  </button>
</div>
```

### Hero Section

```tsx
<section className="py-24 px-6">
  <h1 className="text-5xl font-bold text-foreground text-balance">
    Welcome to My Portfolio
  </h1>
  <p className="mt-6 text-lg text-muted-foreground max-w-2xl">
    I build beautiful, performant web applications.
  </p>
</section>
```

### Form Input

```tsx
<input
  className="w-full px-4 py-3 rounded-md border border-input bg-background
             text-foreground placeholder:text-muted-foreground
             focus:outline-none focus:ring-2 focus:ring-ring"
  placeholder="Enter your email"
/>
```

---

## Files Reference

| File | Purpose |
|------|---------|
| `tailwind.config.ts` | Design token definitions |
| `src/app/globals.css` | CSS custom properties, base styles |
| `docs/design-system.md` | This documentation |

---

## Changelog

### v1.0 (2026-01-07)
- Initial design system implementation
- 8pt spatial grid
- HIG-inspired typography scale
- Semantic color system with light/dark mode
- Shadow and elevation scale
- Border radius scale
- Animation timing and keyframes
