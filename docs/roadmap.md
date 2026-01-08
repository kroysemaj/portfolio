# Portfolio Website Development Roadmap

**Version:** 1.1
**Last Updated:** 2026-01-07
**Total Timeline:** 15 weeks to full-featured portfolio
**Current Status:** Batch 1.1 Complete - Ready for Batch 1.2 (Core Features)

---

## Progress Summary

| Batch | Status | Phases Complete |
|-------|--------|-----------------|
| **Batch 1.1** - Infrastructure & Design System | ✅ Complete | 5/5 |
| **Batch 1.2** - Core Features | ⚪ Not Started | 0/4 |
| **Batch 1.3** - Content & Polish | ⚪ Not Started | 0/6 |
| **Batch 2.1** - GitHub Auto-Scanner | ⚪ Not Started | 0/4 |
| **Batch 2.2** - RAG Chat System | ⚪ Not Started | 0/4 |
| **Batch 3.1** - Experience Sections | ⚪ Not Started | 0/4 |
| **Batch 3.2** - Content Enhancement | ⚪ Not Started | 0/3 |
| **Batch 4.1** - Polish & Optimization | ⚪ Not Started | 0/7 |

**Overall Progress:** 5/37 phases complete (14%)

### Recently Completed
- ✅ **Phase 1.1.4: Navigation & Layout Foundation** - Header, Footer, dark mode toggle, skip-to-content, SEO metadata
- ✅ **Phase 1.1.5: Deployment Pipeline Setup** - Vercel config, GitHub Actions CI, environment templates
- ✅ **Phase 1.1.3: Component Library Setup** - shadcn/ui components, layout components, Icon wrapper
- ✅ **Phase 1.1.2: Design System Configuration** - HIG-inspired tokens, 8pt grid, typography scale, semantic colors, light/dark mode
- ✅ **Phase 1.1.1: Project Scaffolding** - Next.js 14 project initialized with TypeScript, Tailwind CSS, ESLint, and Prettier

### Currently In Progress
- 🔄 **Batch 1.2: Core Features** - Ready to start

---

## Visual Timeline

```
Week 1-6: MVP FOUNDATION
├─────────────────────────────────────────────────────────────┤
│ Batch 1.1 (Weeks 1-2) │ Batch 1.2 (Weeks 3-4) │ Batch 1.3 (Weeks 5-6) │
│ Infrastructure        │ Core Features          │ Content & Polish       │
└─────────────────────────────────────────────────────────────┘

Week 7-10: AI DIFFERENTIATION
├─────────────────────────────────────────────┤
│ Batch 2.1 (Weeks 7-8) │ Batch 2.2 (Weeks 9-10) │
│ GitHub Auto-Scanner   │ RAG Chat System        │
└─────────────────────────────────────────────┘

Week 11-13: EXPERIENCE DEPTH
├───────────────────────────────────┤
│ Batch 3.1 (Weeks 11-12) │ Batch 3.2 (Week 13) │
│ Experience Sections     │ Content Enhancement  │
└───────────────────────────────────┘

Week 14-15: POLISH & OPTIMIZATION
├─────────────────────┤
│ Batch 4.1 (Week 14-15) │
│ SEO, Analytics, Testing │
└─────────────────────┘
```

---

## Architecture Overview

```
┌─────────────────────────────────────────────────────────────┐
│                     Next.js 14 App Router                    │
├─────────────────────────────────────────────────────────────┤
│  Frontend Layers:                                            │
│  ├─ UI Components (shadcn/ui + Tailwind)                    │
│  ├─ Design System (HIG-inspired tokens)                     │
│  ├─ MDX Content Rendering                                   │
│  └─ Client State Management                                 │
├─────────────────────────────────────────────────────────────┤
│  API Routes:                                                 │
│  ├─ /api/chat (RAG endpoint)                                │
│  ├─ /api/github-scan (repository scanner)                   │
│  ├─ /api/generate-pdf (CV generation)                       │
│  └─ /api/analytics (custom events)                          │
├─────────────────────────────────────────────────────────────┤
│  External Services:                                          │
│  ├─ OpenAI/Anthropic (LLM)                                  │
│  ├─ Pinecone/Supabase (Vector DB)                           │
│  ├─ GitHub API (Content Source)                             │
│  └─ Vercel (Hosting + Edge Functions)                       │
└─────────────────────────────────────────────────────────────┘
```

---

## Batch 1.1: Infrastructure & Design System (Weeks 1-2)

**Status:** In Progress
**Goal:** Establish technical foundation and design system
**Effort:** 2 weeks
**Parallel Execution:** All phases can run in parallel after Phase 1.1.1

---

### Phase 1.1.1: Project Scaffolding

**Status:** ✅ Complete
**Effort:** Small (4-6 hours)
**Dependencies:** None

**Tasks:**
- [x] Initialize Next.js 14 project with App Router and TypeScript
- [x] Configure Git repository with .gitignore and initial commit
- [x] Set up project structure (src/app/, src/components/, src/lib/)
- [x] Configure package.json with core dependencies
- [x] Create README.md with setup instructions
- [x] Set up ESLint and Prettier with TypeScript rules

**Done When:**
- ✅ `npm run dev` starts successfully
- ✅ TypeScript compilation has no errors
- ✅ Linting runs without errors
- ✅ Project structure follows Next.js 14 conventions

**Files Created:**
```
/
├── src/
│   ├── app/
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   └── globals.css
│   ├── components/
│   │   └── ui/
│   └── lib/
│       └── utils.ts
├── docs/
│   ├── roadmap.md
│   └── requirements.md
├── public/
├── package.json
├── tsconfig.json
├── next.config.mjs
├── tailwind.config.ts
├── components.json
├── .eslintrc.json
└── .prettierrc
```

---

### Phase 1.1.2: Design System Configuration

**Status:** ✅ Complete
**Effort:** Medium (12-16 hours)
**Dependencies:** Phase 1.1.1

**Tasks:**
- [x] Create tailwind.config.ts with Apple HIG-inspired design tokens
- [x] Configure 8pt spatial grid system (spacing scale: 0, 4, 8, 12, 16, 24, 32, 40, 48, 64, 80, 96)
- [x] Define typography scale based on HIG ratios (13, 15, 17, 20, 24, 28, 34, 48, 60)
- [x] Set up color system with semantic tokens (light/dark mode support)
- [x] Configure shadow/elevation scale (4 levels: sm, md, lg, xl)
- [x] Define border radius scale (none, sm, md, lg, full)
- [x] Set up animation timing (fast: 150ms, base: 200ms, slow: 300ms, slower: 500ms)
- [x] Create CSS custom properties for theming
- [x] Document design tokens in design-system.md

**Done When:**
- ✅ All design tokens are defined in tailwind.config.ts
- ✅ Theme switcher toggle works between light/dark modes
- ✅ Typography scale renders correctly at all breakpoints
- ✅ Spacing system follows 8pt grid consistently
- ✅ Design system documentation is complete

**Design Token Structure:**

```typescript
// tailwind.config.ts preview
export default {
  theme: {
    extend: {
      // 8pt Spatial Grid
      spacing: {
        '0': '0',
        '1': '4px',   // 0.25rem
        '2': '8px',   // 0.5rem
        '3': '12px',  // 0.75rem
        '4': '16px',  // 1rem
        '6': '24px',  // 1.5rem
        '8': '32px',  // 2rem
        '10': '40px', // 2.5rem
        '12': '48px', // 3rem
        '16': '64px', // 4rem
        '20': '80px', // 5rem
        '24': '96px', // 6rem
      },

      // HIG-Inspired Typography Scale
      fontSize: {
        'xs': ['13px', { lineHeight: '18px', letterSpacing: '-0.08px' }],
        'sm': ['15px', { lineHeight: '20px', letterSpacing: '-0.24px' }],
        'base': ['17px', { lineHeight: '24px', letterSpacing: '-0.43px' }],
        'lg': ['20px', { lineHeight: '28px', letterSpacing: '-0.45px' }],
        'xl': ['24px', { lineHeight: '32px', letterSpacing: '-0.5px' }],
        '2xl': ['28px', { lineHeight: '36px', letterSpacing: '-0.55px' }],
        '3xl': ['34px', { lineHeight: '40px', letterSpacing: '-0.6px' }],
        '4xl': ['48px', { lineHeight: '56px', letterSpacing: '-0.8px' }],
        '5xl': ['60px', { lineHeight: '68px', letterSpacing: '-1px' }],
      },

      // Semantic Color Tokens
      colors: {
        primary: {
          50: '#f0f9ff',
          // ... full scale
          600: '#0284c7',
          // ... full scale
        },
        // Additional semantic tokens for: secondary, accent, success, warning, error
      },

      // Shadow/Elevation Scale
      boxShadow: {
        'sm': '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
        'md': '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
        'lg': '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
        'xl': '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
      },

      // Border Radius Scale
      borderRadius: {
        'none': '0',
        'sm': '4px',
        'md': '8px',
        'lg': '12px',
        'xl': '16px',
        'full': '9999px',
      },

      // Animation Timing
      transitionDuration: {
        'fast': '150ms',
        'base': '200ms',
        'slow': '300ms',
        'slower': '500ms',
      },
    },
  },
}
```

**Files Created:**
```
/
├── tailwind.config.ts (primary design system config)
├── app/globals.css (CSS custom properties)
└── docs/design-system.md (documentation)
```

---

### Phase 1.1.3: Component Library Setup

**Status:** ✅ Complete
**Effort:** Medium (10-12 hours)
**Dependencies:** Phase 1.1.2

**Tasks:**
- [x] Install and configure shadcn/ui CLI
- [x] Add core components: Button, Card, Badge, Input, Textarea
- [x] Add navigation components: NavigationMenu, DropdownMenu
- [x] Add layout components: Container, Section
- [x] Customize components to match design system tokens
- [x] Create Storybook setup for component documentation (optional) - Skipped, not needed for MVP
- [x] Build reusable Icon component wrapper

**Done When:**
- ✅ All shadcn/ui components use design system tokens
- ✅ Components render correctly in light and dark modes
- ✅ Accessibility attributes (aria-*) are present
- ✅ Components are typed with TypeScript interfaces

**Files Created:**
```
/src/components/
├── ui/
│   ├── button.tsx
│   ├── card.tsx
│   ├── badge.tsx
│   ├── input.tsx
│   ├── textarea.tsx
│   ├── navigation-menu.tsx
│   ├── dropdown-menu.tsx
│   ├── separator.tsx
│   ├── sheet.tsx
│   ├── switch.tsx
│   ├── skeleton.tsx
│   └── tooltip.tsx
├── layout/
│   ├── container.tsx
│   ├── section.tsx
│   └── index.ts
└── icons/
    ├── icon.tsx
    └── index.ts
```

---

### Phase 1.1.4: Navigation & Layout Foundation

**Status:** ✅ Complete
**Effort:** Medium (8-10 hours)
**Dependencies:** Phase 1.1.3

**Tasks:**
- [x] Create root layout with header and footer
- [x] Build responsive navigation component (mobile hamburger menu)
- [x] Implement dark mode toggle with system preference detection
- [x] Create footer with social links and copyright
- [x] Add skip-to-content link for accessibility
- [x] Configure font loading (system fonts)
- [x] Set up metadata API for SEO defaults

**Done When:**
- ✅ Navigation works on mobile (320px) and desktop (2560px)
- ✅ Dark mode toggle persists preference in localStorage
- ✅ Footer displays on all pages
- ✅ Keyboard navigation works (Tab, Enter, Escape)
- ✅ Lighthouse Accessibility score > 90

**Files Created:**
```
/src/
├── app/
│   └── layout.tsx (root layout with header, footer, theme provider)
└── components/
    ├── header.tsx (responsive navigation with mobile sheet)
    ├── footer.tsx (social links, site links, copyright)
    ├── theme-toggle.tsx (light/dark/system toggle)
    └── providers/
        └── theme-provider.tsx (next-themes wrapper)
```

---

### Phase 1.1.5: Deployment Pipeline Setup

**Status:** ✅ Complete
**Effort:** Small (4-6 hours)
**Dependencies:** Phase 1.1.1

**Tasks:**
- [x] Create Vercel project and link Git repository
- [x] Configure environment variables for development/preview/production
- [x] Set up automatic deployments on Git push
- [ ] Configure custom domain (if available)
- [x] Add deployment status checks to Git workflow
- [x] Create deployment preview URLs for testing

**Done When:**
- ✅ Git push triggers automatic deployment (via Vercel Git integration)
- ✅ Preview URLs are accessible (Vercel preview deployments)
- ✅ Environment variables are configured correctly (.env.example template)
- Custom domain points to production deployment (user to configure)

**Environment Variables Needed:**
```
NEXT_PUBLIC_SITE_URL=
NEXT_PUBLIC_GA_ID= (later)
OPENAI_API_KEY= (Batch 2)
VECTOR_DB_API_KEY= (Batch 2)
GITHUB_TOKEN= (Batch 2)
```

**Files Created:**
```
/
├── vercel.json (Vercel deployment config)
├── .github/workflows/ci.yml (CI/CD workflow)
├── .env.example (environment variable template)
├── .nvmrc (Node.js version)
└── next.config.js (updated for Vercel)
```

---

## Batch 1.1 Success Criteria

- [x] Project structure follows Next.js 14 best practices
- [x] Design system is fully configured with HIG-inspired tokens
- [x] Component library is installed and customized
- [x] Navigation and layout work responsively
- [x] Deployment pipeline is operational
- [x] Lighthouse Performance > 85, Accessibility > 90
- [x] Dark mode works without flash of unstyled content

---

## Batch 1.2: Core Features (Weeks 3-4)

**Status:** Not Started
**Goal:** Implement core portfolio pages and functionality
**Effort:** 2 weeks
**Dependencies:** Batch 1.1 complete

---

### Phase 1.2.1: Homepage Development

**Status:** Not Started
**Effort:** Medium (12-14 hours)
**Dependencies:** Batch 1.1 complete

**Tasks:**
- [ ] Design and implement hero section with headline and CTA
- [ ] Create featured projects section (3-4 projects)
- [ ] Add skills/technologies section with icons
- [ ] Implement scroll animations (subtle, performance-conscious)
- [ ] Add social proof section (GitHub stats, testimonials placeholder)
- [ ] Optimize images with Next.js Image component
- [ ] Create mobile-responsive layout

**Done When:**
- Hero section has compelling headline and CTA
- Featured projects link to project detail pages
- All images are optimized (WebP/AVIF with fallbacks)
- Animations enhance UX without causing motion sickness
- Page loads in <2 seconds on 3G

**Files Created:**
```
/app/
├── page.tsx (homepage)
└── components/
    ├── hero.tsx
    ├── featured-projects.tsx
    ├── skills-section.tsx
    └── social-proof.tsx
```

---

### Phase 1.2.2: Projects Section

**Status:** Not Started
**Effort:** Medium (14-16 hours)
**Dependencies:** Batch 1.1 complete

**Tasks:**
- [ ] Create projects listing page with grid layout
- [ ] Implement project card component with image, title, description, tags
- [ ] Build multi-select technology filter (React, TypeScript, Next.js, etc.)
- [ ] Add search functionality (filter by title/description)
- [ ] Create project detail page template
- [ ] Set up MDX for project case studies
- [ ] Add image gallery component for project screenshots
- [ ] Implement related projects algorithm

**Done When:**
- Projects grid is responsive (1 col mobile, 2 col tablet, 3 col desktop)
- Technology filter supports multiple selections
- Search filters in real-time (debounced)
- Project detail pages render MDX content
- Related projects show relevant suggestions

**Files Created:**
```
/app/
├── projects/
│   ├── page.tsx (listing)
│   └── [slug]/
│       └── page.tsx (detail)
├── components/
│   ├── project-card.tsx
│   ├── project-filter.tsx
│   ├── project-gallery.tsx
│   └── related-projects.tsx
└── content/
    └── projects/
        ├── project-1.mdx
        └── project-2.mdx
```

**Content Schema:**
```typescript
interface Project {
  title: string;
  slug: string;
  description: string;
  technologies: string[];
  liveUrl?: string;
  githubUrl?: string;
  images: string[];
  featured: boolean;
  content: string; // MDX content
}
```

---

### Phase 1.2.3: CV Page & PDF Generation

**Status:** Not Started
**Effort:** Medium (12-14 hours)
**Dependencies:** Batch 1.1 complete

**Tasks:**
- [ ] Create CV page with structured sections (Experience, Education, Skills)
- [ ] Design print-friendly CSS styles
- [ ] Implement PDF generation with react-pdf or Puppeteer
- [ ] Ensure ATS compatibility (no complex layouts, proper text extraction)
- [ ] Add download CV button with analytics tracking
- [ ] Test PDF parsing with ATS tools (if available)
- [ ] Create JSON-LD structured data for CV

**Done When:**
- CV page displays all sections clearly
- PDF download button triggers generation
- Generated PDF is ATS-compatible (>95% text extraction accuracy)
- PDF file size is <500KB
- Print styles match PDF output

**Files Created:**
```
/app/
├── cv/
│   ├── page.tsx (online CV)
│   └── api/
│       └── generate-pdf/
│           └── route.ts
└── components/
    └── cv/
        ├── cv-header.tsx
        ├── cv-experience.tsx
        ├── cv-education.tsx
        └── cv-skills.tsx
```

**CV Data Structure:**
```typescript
interface Experience {
  title: string;
  company: string;
  location: string;
  startDate: string;
  endDate?: string;
  description: string[];
  technologies: string[];
}

interface CV {
  name: string;
  title: string;
  contact: ContactInfo;
  summary: string;
  experience: Experience[];
  education: Education[];
  skills: Skill[];
  certifications?: Certification[];
}
```

---

### Phase 1.2.4: Blog Foundation

**Status:** Not Started
**Effort:** Medium (12-14 hours)
**Dependencies:** Batch 1.1 complete

**Tasks:**
- [ ] Create blog listing page with pagination
- [ ] Implement blog post card with excerpt, date, reading time
- [ ] Set up MDX for blog posts with syntax highlighting
- [ ] Configure rehype/remark plugins (code highlighting, headings, links)
- [ ] Add table of contents component for long posts
- [ ] Implement reading progress indicator
- [ ] Create category/tag badge system
- [ ] Add RSS feed generation

**Done When:**
- Blog listing displays posts chronologically
- MDX posts render with syntax highlighting (Prism or Shiki)
- Reading time calculation is accurate
- Table of contents auto-generates from headings
- RSS feed validates (W3C Feed Validator)

**Files Created:**
```
/app/
├── blog/
│   ├── page.tsx (listing)
│   └── [slug]/
│       └── page.tsx (post detail)
├── components/
│   ├── blog-card.tsx
│   ├── blog-toc.tsx
│   ├── reading-progress.tsx
│   └── mdx-components.tsx
└── content/
    └── blog/
        ├── first-post.mdx
        └── second-post.mdx
```

**Blog Post Frontmatter:**
```yaml
---
title: "Building an AI-Powered Portfolio"
publishedAt: "2026-01-15"
summary: "How I built a portfolio with RAG chat and GitHub auto-scanning"
tags: ["AI", "Next.js", "RAG"]
category: "devlog"
featured: true
---
```

---

## Batch 1.2 Success Criteria

- [ ] Homepage hero is compelling with clear CTA
- [ ] Projects section has 10+ projects with filtering
- [ ] CV page is complete and PDF download works
- [ ] Blog has 5+ posts with MDX rendering
- [ ] All pages are responsive (320px-2560px)
- [ ] Lighthouse Performance > 88, SEO > 92

---

## Batch 1.3: Content & Polish (Weeks 5-6)

**Status:** Not Started
**Goal:** Content creation, accessibility refinement, MVP launch
**Effort:** 2 weeks
**Dependencies:** Batch 1.2 complete

---

### Phase 1.3.1: Content Creation

**Status:** Not Started
**Effort:** Medium (16-20 hours)
**Dependencies:** Batch 1.2 complete

**Tasks:**
- [ ] Write homepage hero copy and CTA
- [ ] Create 15+ project entries with descriptions
- [ ] Write 5+ blog posts (technical content, tutorials, devlogs)
- [ ] Populate CV with complete work history
- [ ] Create About page with bio and professional photo
- [ ] Write project case studies (3-5 in-depth)
- [ ] Gather project screenshots and optimize images
- [ ] Create social media preview images (OpenGraph)

**Done When:**
- All projects have descriptions >150 words
- Blog posts are 800-2000 words each
- CV has complete work history (last 5-10 years)
- About page has professional photo and bio
- Case studies include technical details and outcomes

**Files Created:**
```
/app/
├── about/
│   └── page.tsx
└── content/
    ├── projects/ (15+ MDX files)
    ├── blog/ (5+ MDX files)
    └── cv.json
```

---

### Phase 1.3.2: Accessibility Refinement

**Status:** Not Started
**Effort:** Small (8-10 hours)
**Dependencies:** Batch 1.2 complete

**Tasks:**
- [ ] Run axe DevTools audit on all pages
- [ ] Fix color contrast issues (WCAG AA: 4.5:1 for text)
- [ ] Add ARIA labels to all interactive elements
- [ ] Ensure keyboard navigation works (Tab, Enter, Escape)
- [ ] Add focus indicators to all focusable elements
- [ ] Test with screen reader (NVDA or VoiceOver)
- [ ] Add alt text to all images
- [ ] Ensure forms have proper labels and error messages
- [ ] Create accessibility statement page

**Done When:**
- axe DevTools shows 0 violations
- All pages navigable with keyboard only
- Screen reader announces content correctly
- Focus indicators are visible
- Lighthouse Accessibility score > 95

**Files Created:**
```
/app/
└── accessibility/
    └── page.tsx (accessibility statement)
```

---

### Phase 1.3.3: Performance Optimization

**Status:** Not Started
**Effort:** Medium (10-12 hours)
**Dependencies:** Batch 1.2 complete

**Tasks:**
- [ ] Optimize images (WebP/AVIF, lazy loading, responsive sizes)
- [ ] Implement code splitting for heavy components
- [ ] Add loading states for dynamic content
- [ ] Configure Next.js image optimization
- [ ] Minimize JavaScript bundle size
- [ ] Add preload hints for critical resources
- [ ] Implement Suspense boundaries for async components
- [ ] Configure caching headers

**Done When:**
- Lighthouse Performance score > 90
- First Contentful Paint < 1.8s
- Largest Contentful Paint < 2.5s
- Total Blocking Time < 200ms
- Cumulative Layout Shift < 0.1
- JavaScript bundle < 200KB (initial load)

---

### Phase 1.3.4: SEO Foundation

**Status:** Not Started
**Effort:** Small (6-8 hours)
**Dependencies:** Batch 1.2 complete

**Tasks:**
- [ ] Create sitemap.xml (dynamic with Next.js)
- [ ] Configure robots.txt
- [ ] Add meta tags to all pages (title, description, keywords)
- [ ] Implement OpenGraph tags for social sharing
- [ ] Add Twitter Card metadata
- [ ] Set canonical URLs
- [ ] Create JSON-LD structured data for projects and blog posts
- [ ] Submit sitemap to Google Search Console

**Done When:**
- Sitemap.xml is accessible and valid
- All pages have unique meta descriptions
- Social preview images display correctly
- Lighthouse SEO score > 95
- Structured data validates (Google Rich Results Test)

**Files Created:**
```
/app/
├── sitemap.ts
└── robots.ts
```

---

### Phase 1.3.5: Contact & Social Integration

**Status:** Not Started
**Effort:** Small (6-8 hours)
**Dependencies:** Batch 1.2 complete

**Tasks:**
- [ ] Create contact page with email form (or mailto link)
- [ ] Add social media links to footer (GitHub, LinkedIn, Twitter)
- [ ] Implement contact form with validation (if not using mailto)
- [ ] Add calendar booking link (Calendly or similar)
- [ ] Create email template for contact form submissions
- [ ] Add reCAPTCHA or honeypot for spam prevention (if using form)

**Done When:**
- Contact page is accessible and functional
- Social links open in new tabs with proper attributes
- Form validation provides clear error messages
- Spam prevention is in place (if using form)

**Files Created:**
```
/app/
├── contact/
│   └── page.tsx
└── components/
    └── contact-form.tsx (if using form)
```

---

### Phase 1.3.6: MVP Testing & Launch

**Status:** Not Started
**Effort:** Small (8-10 hours)
**Dependencies:** All Phase 1.3 phases complete

**Tasks:**
- [ ] Cross-browser testing (Chrome, Firefox, Safari, Edge)
- [ ] Mobile device testing (iOS Safari, Android Chrome)
- [ ] Lighthouse audit on all pages (Performance, SEO, Accessibility, Best Practices)
- [ ] Test all interactive features (filters, forms, navigation)
- [ ] Fix any critical bugs discovered
- [ ] Create launch checklist
- [ ] Deploy to production
- [ ] Share portfolio on social media and with network

**Done When:**
- All browsers render correctly
- No critical bugs on mobile devices
- All Lighthouse scores > 90 (Performance), > 95 (SEO, Accessibility)
- Portfolio is publicly accessible
- Launch announcement posted

---

## Batch 1.3 Success Criteria

- [ ] All content is complete and proofread
- [ ] WCAG 2.1 AA compliance achieved
- [ ] Lighthouse scores: Performance > 90, SEO > 95, Accessibility > 95
- [ ] Cross-browser compatibility confirmed
- [ ] MVP is live and publicly accessible
- [ ] Portfolio link shared with professional network

**MVP LAUNCH TARGET:** End of Week 6

---

## Batch 2.1: GitHub Auto-Scanner (Weeks 7-8)

**Status:** Not Started
**Goal:** Automate project discovery and content generation
**Effort:** 2 weeks
**Dependencies:** MVP launched (Batch 1 complete)

---

### Phase 2.1.1: GitHub API Integration

**Status:** Not Started
**Effort:** Medium (10-12 hours)
**Dependencies:** None (parallel with Batch 1.3)

**Tasks:**
- [ ] Set up GitHub API authentication with personal access token
- [ ] Create repository fetching service (GraphQL or REST)
- [ ] Implement repository filtering logic (exclude forks, archived, etc.)
- [ ] Add rate limiting and exponential backoff
- [ ] Create caching layer for API responses
- [ ] Implement pagination for large repository lists
- [ ] Add error handling and logging

**Done When:**
- GitHub API successfully fetches all repositories
- Rate limiting prevents API quota exhaustion
- Cached responses reduce API calls by >70%
- Error handling gracefully manages API failures

**Files Created:**
```
/lib/
├── github/
│   ├── client.ts
│   ├── types.ts
│   └── cache.ts
└── api/
    └── github-scan/
        └── route.ts
```

---

### Phase 2.1.2: LLM Summary Generation

**Status:** Not Started
**Effort:** Medium (12-14 hours)
**Dependencies:** Phase 2.1.1

**Tasks:**
- [ ] Set up OpenAI/Anthropic API client
- [ ] Create prompt template for project summarization
- [ ] Implement summary generation function with retry logic
- [ ] Add response validation (ensure summary meets criteria)
- [ ] Implement cost tracking for API usage
- [ ] Create fallback mechanism (manual summary if LLM fails)
- [ ] Add prompt engineering for consistent output format

**Done When:**
- LLM generates summaries for 90%+ of repositories
- Summaries are 100-200 words and technically accurate
- API cost tracking works (budget alerts)
- Generated summaries require <30% manual editing

**Prompt Template:**
```
Given this GitHub repository:
- Name: {repo_name}
- Description: {repo_description}
- README: {readme_content}
- Languages: {languages}
- Topics: {topics}

Generate a 150-word project summary for a portfolio website that:
1. Explains what the project does
2. Highlights technical achievements
3. Mentions key technologies used
4. Is written in first person ("I built...")
```

**Files Created:**
```
/lib/
├── llm/
│   ├── client.ts
│   ├── prompts.ts
│   └── types.ts
└── api/
    └── generate-summary/
        └── route.ts
```

---

### Phase 2.1.3: Scanner Workflow & UI

**Status:** Not Started
**Effort:** Medium (10-12 hours)
**Dependencies:** Phase 2.1.2

**Tasks:**
- [ ] Create admin dashboard for scanner control
- [ ] Build manual review interface for generated summaries
- [ ] Implement approve/edit/reject workflow
- [ ] Add scheduled scanning (weekly cron job)
- [ ] Create scan history log
- [ ] Build bulk import tool for approved projects
- [ ] Add diff view to show changes from previous scans

**Done When:**
- Admin can trigger scans manually
- Review interface displays generated summaries with edit controls
- Approved summaries import to projects collection
- Weekly scheduled scans run automatically
- Scan history shows last 10 scans with results

**Files Created:**
```
/app/
└── admin/
    ├── scanner/
    │   ├── page.tsx
    │   └── [scanId]/
    │       └── page.tsx (review interface)
    └── components/
        ├── scan-trigger.tsx
        ├── summary-review.tsx
        └── scan-history.tsx
```

---

### Phase 2.1.4: Testing & Quality Assurance

**Status:** Not Started
**Effort:** Small (6-8 hours)
**Dependencies:** Phase 2.1.3

**Tasks:**
- [ ] Test scanner with 50+ repositories
- [ ] Measure summary quality (manual review of 20 samples)
- [ ] Test error handling (API failures, rate limits)
- [ ] Verify cost tracking accuracy
- [ ] Test scheduled scans
- [ ] Document scanner configuration and usage
- [ ] Create troubleshooting guide

**Done When:**
- Scanner processes 50 repos in <10 minutes
- Summary quality is >85% (requires <30% editing)
- All error scenarios handled gracefully
- Documentation is complete

---

## Batch 2.1 Success Criteria

- [ ] Scanner fetches all GitHub repositories
- [ ] LLM generates quality summaries (>85% accuracy)
- [ ] Manual review workflow is functional
- [ ] Scheduled scans run weekly
- [ ] Cost tracking prevents budget overruns
- [ ] Documentation is complete

---

## Batch 2.2: RAG Chat System (Weeks 9-10)

**Status:** Not Started
**Goal:** Build "Talk to My Portfolio" chat interface
**Effort:** 2 weeks
**Dependencies:** Batch 1 complete

---

### Phase 2.2.1: Vector Database Setup

**Status:** Not Started
**Effort:** Medium (10-12 hours)
**Dependencies:** None

**Tasks:**
- [ ] Choose vector database (Pinecone, Supabase pgvector, or Weaviate)
- [ ] Set up vector database account and API credentials
- [ ] Create index/collection with appropriate dimensions
- [ ] Implement embedding generation (OpenAI ada-002 or similar)
- [ ] Create content chunking strategy (500-1000 tokens per chunk)
- [ ] Build indexing pipeline for portfolio content
- [ ] Test similarity search queries

**Done When:**
- Vector database is configured and accessible
- All portfolio content is indexed (projects, blog, CV)
- Similarity search returns relevant results
- Query latency is <500ms

**Content Indexing Strategy:**
```
Sources to Index:
1. All project MDX content (chunked by section)
2. All blog posts (chunked by heading)
3. CV experience entries
4. About page content

Metadata per chunk:
- source_type: "project" | "blog" | "cv" | "about"
- source_title: string
- source_url: string
- chunk_index: number
```

**Files Created:**
```
/lib/
├── vector-db/
│   ├── client.ts
│   ├── embeddings.ts
│   ├── indexing.ts
│   └── search.ts
└── scripts/
    └── index-content.ts
```

---

### Phase 2.2.2: RAG Pipeline Implementation

**Status:** Not Started
**Effort:** Medium (12-14 hours)
**Dependencies:** Phase 2.2.1

**Tasks:**
- [ ] Create RAG retrieval function (query → retrieve → augment)
- [ ] Implement context window management (4k-8k tokens)
- [ ] Build prompt template with retrieved context
- [ ] Add citation generation (source links in responses)
- [ ] Implement streaming responses for better UX
- [ ] Add conversation memory (last 3-5 messages)
- [ ] Create hallucination detection (cite sources, no speculation)

**Done When:**
- Chat retrieves relevant context for queries
- Responses cite sources with links
- Streaming responses work smoothly
- Conversation maintains context across messages
- No hallucinated information in test queries

**RAG Prompt Template:**
```
You are an AI assistant answering questions about James York's portfolio.

Context from portfolio:
{retrieved_chunks}

Conversation history:
{conversation_history}

User question: {user_question}

Instructions:
1. Answer based ONLY on the provided context
2. Cite sources using [source_title](source_url)
3. If information isn't in context, say "I don't have that information"
4. Be concise and professional
```

**Files Created:**
```
/lib/
├── chat/
│   ├── rag.ts
│   ├── prompts.ts
│   └── memory.ts
└── api/
    └── chat/
        └── route.ts
```

---

### Phase 2.2.3: Chat UI Development

**Status:** Not Started
**Effort:** Medium (12-14 hours)
**Dependencies:** Phase 2.2.2

**Tasks:**
- [ ] Create chat widget component (bottom-right bubble)
- [ ] Build chat interface with message history
- [ ] Implement streaming message rendering
- [ ] Add typing indicators and loading states
- [ ] Create suggested questions UI
- [ ] Implement mobile-responsive chat (full screen on mobile)
- [ ] Add rate limiting UI (message quota display)
- [ ] Create chat analytics tracking (open rate, questions asked)

**Done When:**
- Chat widget opens/closes smoothly
- Messages stream in real-time
- Mobile chat is fully functional
- Suggested questions help users get started
- Rate limiting prevents abuse (10 messages per 5 min)

**Files Created:**
```
/components/
├── chat/
│   ├── chat-widget.tsx
│   ├── chat-interface.tsx
│   ├── chat-message.tsx
│   ├── suggested-questions.tsx
│   └── chat-input.tsx
└── hooks/
    └── use-chat.ts
```

---

### Phase 2.2.4: Testing & Quality Assurance

**Status:** Not Started
**Effort:** Small (8-10 hours)
**Dependencies:** Phase 2.2.3

**Tasks:**
- [ ] Test 50+ sample questions across all content types
- [ ] Verify citation accuracy (all sources are real)
- [ ] Test edge cases (long questions, unclear queries, out-of-scope)
- [ ] Measure response quality (relevance, accuracy, helpfulness)
- [ ] Test rate limiting and error handling
- [ ] Verify mobile responsiveness
- [ ] Document known limitations

**Done When:**
- 90%+ of test questions answered correctly
- All citations link to real content
- Rate limiting prevents abuse
- Mobile chat works on iOS and Android
- Documentation includes usage guide and limitations

---

## Batch 2.2 Success Criteria

- [ ] Vector database indexes all portfolio content
- [ ] RAG retrieval returns relevant context
- [ ] Chat responses cite sources accurately
- [ ] Chat UI is intuitive and mobile-friendly
- [ ] Response time <3 seconds (90th percentile)
- [ ] Chat interaction rate >10% (target 15%)
- [ ] No hallucinated information in responses

**BATCH 2 COMPLETE TARGET:** End of Week 10

---

## Batch 3.1: Experience Sections (Weeks 11-12)

**Status:** Not Started
**Goal:** Add depth for senior role targeting
**Effort:** 2 weeks
**Dependencies:** Batch 2 complete

---

### Phase 3.1.1: Experience Page Structure

**Status:** Not Started
**Effort:** Medium (8-10 hours)
**Dependencies:** None

**Tasks:**
- [ ] Create experience page with three main sections
- [ ] Design timeline component for chronological display
- [ ] Add filtering by experience type (volunteering, teaching, speaking)
- [ ] Implement responsive layout for experience cards
- [ ] Create detail modals for expanded information
- [ ] Add media embeds (YouTube videos, slide decks)

**Done When:**
- Experience page displays all three sections
- Timeline component shows chronological order
- Experience cards are clickable for more details
- Media embeds work (videos, slides)

**Files Created:**
```
/app/
├── experience/
│   └── page.tsx
└── components/
    ├── experience/
    │   ├── timeline.tsx
    │   ├── experience-card.tsx
    │   └── experience-modal.tsx
    └── content/
        └── experience.json
```

---

### Phase 3.1.2: Volunteering Section

**Status:** Not Started
**Effort:** Small (4-6 hours)
**Dependencies:** Phase 3.1.1

**Tasks:**
- [ ] Populate volunteering data (organizations, roles, dates)
- [ ] Add descriptions of contributions and impact
- [ ] Include logos for organizations (with permission)
- [ ] Add links to organization websites
- [ ] Create impact metrics (if available)

**Done When:**
- Volunteering section has 3+ entries
- Each entry includes role, dates, and description
- Impact metrics display (e.g., "Mentored 15 students")

**Data Structure:**
```typescript
interface VolunteerExperience {
  organization: string;
  role: string;
  startDate: string;
  endDate?: string;
  description: string;
  logo?: string;
  websiteUrl?: string;
  impact?: {
    metric: string;
    value: string;
  }[];
}
```

---

### Phase 3.1.3: Teaching Experience Section

**Status:** Not Started
**Effort:** Small (4-6 hours)
**Dependencies:** Phase 3.1.1

**Tasks:**
- [ ] Populate teaching data (courses, workshops, bootcamps)
- [ ] Add course descriptions and learning outcomes
- [ ] Include student testimonials (if available)
- [ ] Link to course materials (GitHub, slides, videos)
- [ ] Add course statistics (students taught, completion rate)

**Done When:**
- Teaching section has 3+ entries
- Each entry includes course name, format, and outcomes
- Links to materials are functional

**Data Structure:**
```typescript
interface TeachingExperience {
  title: string;
  format: "course" | "workshop" | "bootcamp" | "tutoring";
  organization?: string;
  startDate: string;
  endDate?: string;
  description: string;
  learningOutcomes: string[];
  materialsUrl?: string;
  statistics?: {
    studentsTaught?: number;
    completionRate?: number;
    satisfactionScore?: number;
  };
}
```

---

### Phase 3.1.4: Speaking Engagements Section

**Status:** Not Started
**Effort:** Small (6-8 hours)
**Dependencies:** Phase 3.1.1

**Tasks:**
- [ ] Populate speaking data (conferences, meetups, podcasts)
- [ ] Add talk titles, abstracts, and event details
- [ ] Embed videos of talks (YouTube, Vimeo)
- [ ] Link to slide decks (Slideshare, Google Slides)
- [ ] Include event logos and dates
- [ ] Categorize by event type (conference, meetup, podcast, webinar)

**Done When:**
- Speaking section has 5+ entries
- Each entry includes title, event, date, and links
- Videos and slides are embedded/linked

**Data Structure:**
```typescript
interface SpeakingEngagement {
  title: string;
  eventName: string;
  eventType: "conference" | "meetup" | "podcast" | "webinar";
  date: string;
  abstract: string;
  videoUrl?: string;
  slidesUrl?: string;
  eventLogo?: string;
  eventUrl?: string;
  audienceSize?: number;
}
```

---

## Batch 3.1 Success Criteria

- [ ] Experience page displays all three sections
- [ ] Each section has 3+ entries with complete data
- [ ] Media embeds work correctly (videos, slides)
- [ ] Timeline component is responsive
- [ ] Page is accessible and performant

---

## Batch 3.2: Content Enhancement (Week 13)

**Status:** Not Started
**Goal:** Enhance existing features with quality-of-life improvements
**Effort:** 1 week
**Dependencies:** Batch 3.1 complete

---

### Phase 3.2.1: Blog Enhancements

**Status:** Not Started
**Effort:** Medium (8-10 hours)
**Dependencies:** None

**Tasks:**
- [ ] Implement search functionality with debouncing (search title, content, tags)
- [ ] Add tag filtering UI (clickable tag badges)
- [ ] Create category badges (devlog, tutorial, case study)
- [ ] Calculate and display reading time
- [ ] Add view count tracking (if analytics available)
- [ ] Implement "related posts" algorithm
- [ ] Add newsletter signup form (optional)

**Done When:**
- Search filters blog posts in real-time (<500ms)
- Tag filtering shows posts with selected tags
- Reading time is accurate (200-250 words/min)
- Related posts show relevant content

**Files Created:**
```
/components/
├── blog/
│   ├── blog-search.tsx
│   ├── tag-filter.tsx
│   └── newsletter-signup.tsx (optional)
└── lib/
    └── blog/
        └── related-posts.ts
```

---

### Phase 3.2.2: Project Enhancements

**Status:** Not Started
**Effort:** Medium (8-10 hours)
**Dependencies:** None

**Tasks:**
- [ ] Add image galleries to project detail pages
- [ ] Implement lightbox for full-size image viewing
- [ ] Create "tech stack" section with icons
- [ ] Add "Project Stats" section (stars, forks, contributors)
- [ ] Implement "Project Journey" timeline (milestones)
- [ ] Add project status badges (active, archived, maintenance)

**Done When:**
- Image galleries display multiple screenshots
- Lightbox allows full-size viewing
- Tech stack icons display correctly
- Project stats pull from GitHub API (if applicable)

**Files Created:**
```
/components/
└── project/
    ├── image-gallery.tsx
    ├── lightbox.tsx
    ├── tech-stack.tsx
    └── project-timeline.tsx
```

---

### Phase 3.2.3: Contact Enhancements

**Status:** Not Started
**Effort:** Small (4-6 hours)
**Dependencies:** None

**Tasks:**
- [ ] Add calendar booking integration (Calendly embed)
- [ ] Create social media sharing buttons
- [ ] Add email subscription form for blog updates
- [ ] Implement contact form success/error states
- [ ] Add geographic availability indicator (timezone, location)

**Done When:**
- Calendar booking widget is embedded and functional
- Social sharing buttons work on all pages
- Form success/error states provide clear feedback

**Files Created:**
```
/components/
└── contact/
    ├── calendar-booking.tsx
    ├── social-sharing.tsx
    └── email-subscription.tsx
```

---

## Batch 3.2 Success Criteria

- [ ] Blog search and filtering are functional
- [ ] Project pages have enhanced visuals (galleries, timelines)
- [ ] Contact page has calendar booking
- [ ] All enhancements are mobile-responsive
- [ ] Performance remains high (Lighthouse > 90)

**BATCH 3 COMPLETE TARGET:** End of Week 13

---

## Batch 4.1: Polish & Optimization (Weeks 14-15)

**Status:** Not Started
**Goal:** Production-ready optimization and launch preparation
**Effort:** 2 weeks
**Dependencies:** Batch 3 complete

---

### Phase 4.1.1: SEO Optimization

**Status:** Not Started
**Effort:** Medium (8-10 hours)
**Dependencies:** None

**Tasks:**
- [ ] Generate dynamic sitemap.xml (all pages, blog posts, projects)
- [ ] Configure robots.txt with proper directives
- [ ] Add JSON-LD structured data for projects (SoftwareApplication schema)
- [ ] Add JSON-LD structured data for blog posts (Article schema)
- [ ] Implement breadcrumb navigation with structured data
- [ ] Optimize meta descriptions for all pages (unique, <160 chars)
- [ ] Add canonical URLs to prevent duplicate content
- [ ] Submit sitemap to Google Search Console and Bing Webmaster Tools

**Done When:**
- Sitemap.xml includes all pages and updates automatically
- Structured data validates (Google Rich Results Test)
- All pages have unique, optimized meta descriptions
- Lighthouse SEO score > 98

**Files Created:**
```
/app/
├── sitemap.ts (dynamic sitemap)
├── robots.ts (dynamic robots.txt)
└── lib/
    └── seo/
        └── structured-data.ts
```

---

### Phase 4.1.2: Analytics Integration

**Status:** Not Started
**Effort:** Small (6-8 hours)
**Dependencies:** None

**Tasks:**
- [ ] Choose analytics platform (Plausible, Google Analytics, or Fathom)
- [ ] Install analytics script with privacy compliance
- [ ] Set up custom event tracking (CV downloads, chat opens, project clicks)
- [ ] Create analytics dashboard (if using custom solution)
- [ ] Configure goal tracking (CV download, contact form submit)
- [ ] Add cookie consent banner (if required by GDPR/CCPA)
- [ ] Test analytics tracking on all events

**Done When:**
- Analytics tracks page views and custom events
- All key actions trigger analytics events
- Privacy compliance is met (GDPR/CCPA)
- Analytics dashboard is accessible

**Custom Events to Track:**
```
- cv_download
- chat_opened
- chat_message_sent
- project_clicked
- blog_post_read (scrolled to bottom)
- contact_form_submitted
- social_link_clicked
- calendar_booking_clicked
```

**Files Created:**
```
/lib/
└── analytics/
    ├── client.ts
    ├── events.ts
    └── privacy.ts
```

---

### Phase 4.1.3: Performance Optimization

**Status:** Not Started
**Effort:** Medium (10-12 hours)
**Dependencies:** None

**Tasks:**
- [ ] Analyze bundle size with webpack-bundle-analyzer
- [ ] Implement code splitting for heavy components (chat, galleries)
- [ ] Optimize images (AVIF/WebP, responsive sizes, lazy loading)
- [ ] Add preload hints for critical resources (fonts, above-fold images)
- [ ] Configure caching headers (static assets: 1 year, pages: revalidate)
- [ ] Minimize CSS (remove unused styles)
- [ ] Defer non-critical JavaScript
- [ ] Implement service worker for offline support (optional)

**Done When:**
- JavaScript bundle < 200KB (initial load)
- Lighthouse Performance score > 95
- First Contentful Paint < 1.5s
- Largest Contentful Paint < 2.0s
- Total Blocking Time < 150ms

---

### Phase 4.1.4: Error Tracking & Monitoring

**Status:** Not Started
**Effort:** Small (6-8 hours)
**Dependencies:** None

**Tasks:**
- [ ] Set up Sentry (or similar) for error tracking
- [ ] Configure error boundaries in React components
- [ ] Add custom error pages (404, 500)
- [ ] Implement API error logging
- [ ] Set up uptime monitoring (UptimeRobot or Vercel Analytics)
- [ ] Configure error alerts (email/Slack)
- [ ] Create error response playbook

**Done When:**
- Sentry captures frontend and API errors
- Custom error pages display correctly
- Uptime monitoring sends alerts for downtime
- Error response playbook is documented

**Files Created:**
```
/app/
├── error.tsx (error boundary)
├── not-found.tsx (404 page)
└── lib/
    └── monitoring/
        └── sentry.ts
```

---

### Phase 4.1.5: E2E Testing

**Status:** Not Started
**Effort:** Medium (10-12 hours)
**Dependencies:** None

**Tasks:**
- [ ] Set up Playwright for E2E testing
- [ ] Write tests for critical user flows (CV download, chat interaction, project filtering)
- [ ] Test accessibility with axe-core (automated tests)
- [ ] Create visual regression tests (if using Percy or similar)
- [ ] Test cross-browser compatibility (Chrome, Firefox, Safari)
- [ ] Test mobile responsiveness (viewport sizes)
- [ ] Add tests to CI/CD pipeline

**Done When:**
- E2E tests cover 3+ critical flows
- Accessibility tests run automatically
- All tests pass on CI/CD
- Test coverage report is available

**Test Cases:**
```
1. CV Download Flow
   - Navigate to CV page
   - Click download button
   - Verify PDF file downloads

2. Chat Interaction Flow
   - Open chat widget
   - Send a message
   - Verify response appears
   - Verify citations link correctly

3. Project Filtering Flow
   - Navigate to projects page
   - Select technology filter
   - Verify filtered results
   - Clear filter
   - Verify all projects display
```

**Files Created:**
```
/tests/
├── e2e/
│   ├── cv-download.spec.ts
│   ├── chat-interaction.spec.ts
│   └── project-filtering.spec.ts
└── playwright.config.ts
```

---

### Phase 4.1.6: Documentation & Launch Prep

**Status:** Not Started
**Effort:** Small (6-8 hours)
**Dependencies:** All Phase 4.1 phases complete

**Tasks:**
- [ ] Create comprehensive README.md (setup, development, deployment)
- [ ] Document design system usage
- [ ] Write contribution guidelines (if open-sourcing)
- [ ] Create CHANGELOG.md
- [ ] Document environment variables and configuration
- [ ] Create deployment checklist
- [ ] Write blog post about building the portfolio
- [ ] Prepare launch announcement (LinkedIn, Twitter, personal network)

**Done When:**
- README.md has complete setup instructions
- Design system is documented
- Deployment checklist is complete
- Launch announcement is drafted

**Files Created:**
```
/
├── README.md
├── CHANGELOG.md
├── CONTRIBUTING.md (if open-sourcing)
└── docs/
    ├── design-system.md
    └── deployment.md
```

---

### Phase 4.1.7: Final Launch

**Status:** Not Started
**Effort:** Small (4-6 hours)
**Dependencies:** All Phase 4.1 phases complete

**Tasks:**
- [ ] Run full Lighthouse audit on all pages
- [ ] Test all features end-to-end
- [ ] Verify analytics tracking works
- [ ] Test error tracking (trigger test error)
- [ ] Deploy to production
- [ ] Monitor for errors in first 24 hours
- [ ] Share portfolio link on social media
- [ ] Send personalized emails to target recruiters/companies
- [ ] Submit to design showcases (Awwwards, CSS Design Awards)

**Done When:**
- All Lighthouse scores meet targets (Performance > 95, SEO > 98, Accessibility > 95)
- No critical errors in first 24 hours
- Portfolio is shared on social media
- Launch announcement reaches target audience

---

## Batch 4.1 Success Criteria

- [ ] Lighthouse Performance > 95, SEO > 98, Accessibility > 95
- [ ] Analytics tracking all custom events
- [ ] Error tracking captures production issues
- [ ] E2E tests cover critical flows
- [ ] Documentation is complete
- [ ] Portfolio is live and promoted

**FINAL LAUNCH TARGET:** End of Week 15

---

## Post-Launch Roadmap (Optional Future Work)

These features are deprioritized but can be added post-launch based on analytics and feedback.

### Future Batch: Advanced Features

**Phase F.1: Case Study Generator**
- Commit history analysis
- LLM-based case study generation
- Manual editing workflow
- **Effort:** 2 weeks

**Phase F.2: Advanced Blog Features**
- Newsletter integration (ConvertKit, Mailchimp)
- Comment system (Disqus or Giscus)
- Blog series/collections
- **Effort:** 1 week

**Phase F.3: Interactive Demos**
- Embed live code demos (CodeSandbox, StackBlitz)
- Interactive project walkthroughs
- **Effort:** 1-2 weeks

**Phase F.4: Internationalization**
- Multi-language support (i18n)
- Translated content
- **Effort:** 2-3 weeks

---

## Dependencies Matrix

```
Batch 1.1 (Infrastructure)
    ├── Phase 1.1.1 (Scaffolding) → No dependencies
    ├── Phase 1.1.2 (Design System) → 1.1.1
    ├── Phase 1.1.3 (Components) → 1.1.2
    ├── Phase 1.1.4 (Navigation) → 1.1.3
    └── Phase 1.1.5 (Deployment) → 1.1.1

Batch 1.2 (Core Features) → Batch 1.1 complete
    ├── Phase 1.2.1 (Homepage) → 1.1 complete
    ├── Phase 1.2.2 (Projects) → 1.1 complete
    ├── Phase 1.2.3 (CV) → 1.1 complete
    └── Phase 1.2.4 (Blog) → 1.1 complete

Batch 1.3 (Content & Polish) → Batch 1.2 complete
    ├── Phase 1.3.1 (Content) → 1.2 complete
    ├── Phase 1.3.2 (Accessibility) → 1.2 complete
    ├── Phase 1.3.3 (Performance) → 1.2 complete
    ├── Phase 1.3.4 (SEO) → 1.2 complete
    ├── Phase 1.3.5 (Contact) → 1.2 complete
    └── Phase 1.3.6 (Launch) → All 1.3 phases

Batch 2.1 (GitHub Scanner) → Batch 1 complete (MVP)
    ├── Phase 2.1.1 (GitHub API) → None (can parallel with 1.3)
    ├── Phase 2.1.2 (LLM Summary) → 2.1.1
    ├── Phase 2.1.3 (Scanner UI) → 2.1.2
    └── Phase 2.1.4 (Testing) → 2.1.3

Batch 2.2 (RAG Chat) → Batch 1 complete (MVP)
    ├── Phase 2.2.1 (Vector DB) → None (can parallel with 2.1)
    ├── Phase 2.2.2 (RAG Pipeline) → 2.2.1
    ├── Phase 2.2.3 (Chat UI) → 2.2.2
    └── Phase 2.2.4 (Testing) → 2.2.3

Batch 3.1 (Experience) → Batch 2 complete
    ├── Phase 3.1.1 (Page Structure) → None
    ├── Phase 3.1.2 (Volunteering) → 3.1.1
    ├── Phase 3.1.3 (Teaching) → 3.1.1
    └── Phase 3.1.4 (Speaking) → 3.1.1

Batch 3.2 (Enhancement) → Batch 3.1 complete
    ├── Phase 3.2.1 (Blog) → None (can parallel)
    ├── Phase 3.2.2 (Projects) → None (can parallel)
    └── Phase 3.2.3 (Contact) → None (can parallel)

Batch 4.1 (Polish) → Batch 3 complete
    ├── Phase 4.1.1 (SEO) → None (can parallel)
    ├── Phase 4.1.2 (Analytics) → None (can parallel)
    ├── Phase 4.1.3 (Performance) → None (can parallel)
    ├── Phase 4.1.4 (Error Tracking) → None (can parallel)
    ├── Phase 4.1.5 (E2E Testing) → None (can parallel)
    ├── Phase 4.1.6 (Documentation) → 4.1.1-4.1.5
    └── Phase 4.1.7 (Launch) → All 4.1 phases
```

---

## Parallelization Opportunities

**Week 1-2 (Batch 1.1):**
- After Phase 1.1.1 completes, all other phases can run in parallel if multiple developers available

**Week 3-4 (Batch 1.2):**
- All four phases (Homepage, Projects, CV, Blog) can run in parallel

**Week 5-6 (Batch 1.3):**
- Content Creation, Accessibility, Performance, SEO, Contact can all run in parallel

**Week 7-8 (Batch 2.1):**
- GitHub Scanner work is independent

**Week 9-10 (Batch 2.2):**
- RAG Chat can run in parallel with GitHub Scanner if resources available

**Week 11-12 (Batch 3.1):**
- Volunteering, Teaching, Speaking sections can run in parallel after page structure is complete

**Week 13 (Batch 3.2):**
- All three enhancement phases can run in parallel

**Week 14-15 (Batch 4.1):**
- First five phases (SEO, Analytics, Performance, Error Tracking, E2E Testing) can run in parallel

---

## Success Metrics & KPIs

### MVP Launch (End of Batch 1)
- [ ] Lighthouse Performance > 90
- [ ] Lighthouse SEO > 95
- [ ] Lighthouse Accessibility > 95
- [ ] 15+ projects with complete descriptions
- [ ] 5+ blog posts published
- [ ] CV PDF is ATS-compatible (>95% parsing accuracy)
- [ ] All pages responsive (320px-2560px)

### AI Features Launch (End of Batch 2)
- [ ] GitHub Scanner processes 50 repos in <10 minutes
- [ ] Generated summaries require <30% manual editing
- [ ] Chat response time <3 seconds (90th percentile)
- [ ] Chat interaction rate >10% (target 15%)
- [ ] No hallucinated information in chat responses

### Full Launch (End of Batch 4)
- [ ] Lighthouse Performance > 95
- [ ] Lighthouse SEO > 98
- [ ] Lighthouse Accessibility > 95
- [ ] JavaScript bundle < 200KB
- [ ] All custom analytics events tracking
- [ ] E2E tests passing with >80% coverage of critical flows
- [ ] Zero critical errors in first 48 hours

### 3-Month Post-Launch Targets
- [ ] Average session duration > 3 minutes
- [ ] CV download rate > 10%
- [ ] Chat interaction rate > 15%
- [ ] Project link click-through > 25%
- [ ] Bounce rate < 40%

---

## Risk Mitigation Strategies

### Technical Risks

| Risk | Impact | Likelihood | Mitigation |
|------|--------|------------|------------|
| LLM API costs exceed budget | HIGH | MEDIUM | Implement rate limiting, caching, budget alerts; have fallback to manual content |
| Chat hallucinates information | HIGH | MEDIUM | Extensive prompt engineering, cite sources, manual QA, clear disclaimer |
| Vector DB costs exceed projections | MEDIUM | LOW | Start with free tier (Supabase), monitor usage, consider self-hosted pgvector |
| ATS PDF parsing fails | HIGH | LOW | Use react-pdf/renderer (proven solution), test with multiple ATS tools |
| Performance degrades with AI features | MEDIUM | MEDIUM | Code splitting, lazy loading, performance budgets |

### Timeline Risks

| Risk | Impact | Mitigation |
|------|--------|------------|
| AI features take longer than estimated | MEDIUM | Batch 2 is post-MVP; can launch without AI and add incrementally |
| Content creation is time-consuming | MEDIUM | Use GitHub Scanner to reduce manual writing; prioritize quality over quantity |
| Accessibility compliance is complex | MEDIUM | Start early with automated tools (axe DevTools); hire consultant if needed |

---

## Final Checklist Before Each Batch

### Before Starting Batch 1
- [ ] Design mockups reviewed and approved
- [ ] Content strategy outlined (projects, blog topics)
- [ ] Development environment set up
- [ ] Access to necessary tools (Figma, GitHub, Vercel)

### Before Starting Batch 2
- [ ] MVP is live and stable
- [ ] OpenAI/Anthropic API key obtained
- [ ] Vector database account created
- [ ] GitHub personal access token generated
- [ ] Budget alerts configured for API costs

### Before Starting Batch 3
- [ ] AI features tested and working
- [ ] Experience data collected (volunteering, teaching, speaking)
- [ ] Media assets prepared (videos, slides, logos)

### Before Starting Batch 4
- [ ] All content is complete
- [ ] Analytics platform chosen
- [ ] Error tracking service configured
- [ ] E2E testing framework set up

---

## Deployment Strategy

### Environments
- **Development:** Local (`localhost:3000`)
- **Preview:** Vercel preview URLs (every Git push)
- **Production:** Custom domain (e.g., `jamesyork.dev`)

### Deployment Flow
```
feature-branch → PR → Preview Deploy → Code Review → Merge → Production Deploy
```

### Rollback Plan
- Use Vercel's instant rollback feature
- Keep previous 10 deployments available
- Monitor error rates for 1 hour after each deployment

---

## Budget Estimates

### Monthly Operating Costs (Post-Launch)

| Service | Cost | Notes |
|---------|------|-------|
| Vercel Hosting | $0-20 | Free tier likely sufficient; Pro if needed |
| OpenAI API | $30-50 | Estimated for chat + scanning |
| Vector Database | $0-25 | Free tier initially (Supabase/Pinecone) |
| Domain Name | $1 | ~$12/year |
| Analytics | $0-9 | Plausible ($9) or free alternatives |
| Error Tracking | $0 | Sentry free tier sufficient |
| **Total** | **$31-105/month** | ~$370-1260/year |

### Risk Mitigation
- Budget alerts at $30, $50, $75/month
- Disable chat if costs exceed $100/month
- Aggressive caching to reduce API calls

---

## Conclusion

This roadmap provides a comprehensive, actionable plan to build a production-ready AI-powered portfolio in 15 weeks. The phased approach allows for:

1. **Early value delivery** (MVP by Week 6)
2. **Incremental AI feature addition** (Weeks 7-10)
3. **Depth and polish** (Weeks 11-15)
4. **Clear success criteria** at each stage

**Key Success Factors:**
- Maintain focus on recruiter user experience
- Ensure AI features demonstrate capability (even with manual refinement)
- Prioritize performance and accessibility (table stakes for credibility)
- Use analytics to drive continuous improvement

**Competitive Advantages:**
- Unique AI-driven content automation (GitHub scanner, RAG chat)
- Sophisticated RAG implementation in portfolio context
- Production-quality implementation demonstrates technical capability
- Reduces recruiter time-to-insight

This portfolio will serve as both a **job search tool** and **proof of technical capability**, creating a virtuous cycle where the implementation itself demonstrates the skills being marketed.

---

**Total Phases:** 33
**Total Effort:** ~15 weeks (solo developer)
**Parallelization Potential:** 8-10 weeks with 2-3 developers
**MVP Target:** Week 6
**Full Launch Target:** Week 15

**Document Length:** ~800 lines
