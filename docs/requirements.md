# Personal Portfolio Website Requirements Specification

**Version:** 1.0
**Date:** 2026-01-07
**Status:** Draft
**Author:** Requirements Analyst
**Project:** AI-Driven Personal Portfolio Website

---

## Table of Contents

1. [Introduction](#1-introduction)
2. [Goals and Objectives](#2-goals-and-objectives)
3. [User Stories and Use Cases](#3-user-stories-and-use-cases)
4. [Functional Requirements](#4-functional-requirements)
5. [Non-Functional Requirements](#5-non-functional-requirements)
6. [Technical Requirements](#6-technical-requirements)
7. [Design Considerations](#7-design-considerations)
8. [Testing and Quality Assurance](#8-testing-and-quality-assurance)
9. [Deployment and Release](#9-deployment-and-release)
10. [Maintenance and Support](#10-maintenance-and-support)
11. [Future Considerations](#11-future-considerations)
12. [Appendix](#12-appendix)

---

## 1. Introduction

### 1.1 Purpose

This document specifies the requirements for an AI-driven personal portfolio website designed to serve as a comprehensive job search tool for a software developer. The application, referred to as "Portfolio AI," will showcase professional work, experience, and expertise while leveraging artificial intelligence to automate content generation and provide interactive visitor engagement through conversational AI.

The purpose of this specification is to:
- Define the functional and non-functional requirements for the portfolio website
- Establish clear acceptance criteria for development and testing
- Provide a comprehensive reference for developers, designers, and stakeholders
- Ensure alignment between business objectives and technical implementation

### 1.2 Scope

**In Scope:**
- Public-facing portfolio website showcasing developer work, projects, and experience
- Work/Projects section with filtering capabilities
- Full CV display with downloadable ATS-friendly PDF generation
- Experience sections (volunteering, teaching, public speaking)
- Blog section with MDX support and code syntax highlighting
- AI-driven features:
  - GitHub Auto-Scanner for automated project summary generation
  - Case Study Generator from repository metadata and commit history
  - "Talk to My Portfolio" RAG-based conversational AI
- SEO optimization and accessibility compliance (WCAG 2.1 AA)
- Responsive design with mobile-first approach
- CI/CD deployment pipeline via Vercel

**Out of Scope:**
- E-commerce functionality or payment processing
- User authentication and multi-user support (single portfolio owner)
- Admin dashboard (content managed via code/CMS integration)
- Real-time collaboration features
- Mobile native applications (web-only)
- Video hosting (external embedding only)
- Email campaign management
- Analytics beyond basic web analytics integration

### 1.3 Target Audience

This specification document is intended for:
- **Software Developers**: Full-stack developers implementing the Next.js application
- **UI/UX Designers**: Creating wireframes, mockups, and design systems
- **AI/ML Engineers**: Implementing the AI-driven features (GitHub scanner, case study generator, RAG chatbot)
- **QA Engineers**: Testing against functional and non-functional requirements
- **DevOps Engineers**: Setting up CI/CD pipelines and deployment infrastructure
- **Project Stakeholders**: Portfolio owner and potential technical reviewers

The technical detail level assumes intermediate to advanced knowledge of web development, Next.js, TypeScript, and AI/ML integration patterns.

### 1.4 Definitions and Acronyms

| Term | Definition |
|------|------------|
| **ATS** | Applicant Tracking System - software used by employers to manage job applications |
| **CI/CD** | Continuous Integration/Continuous Deployment - automated software delivery pipeline |
| **CV** | Curriculum Vitae - comprehensive document detailing professional history |
| **MDX** | Markdown Extended - markdown format supporting JSX components |
| **RAG** | Retrieval-Augmented Generation - AI technique combining retrieval and generation |
| **SEO** | Search Engine Optimization - techniques to improve search visibility |
| **WCAG** | Web Content Accessibility Guidelines - international accessibility standards |
| **shadcn/ui** | Collection of re-usable UI components built with Radix UI and Tailwind CSS |
| **App Router** | Next.js 13+ routing system using the app directory structure |
| **SSG** | Static Site Generation - pre-rendering pages at build time |
| **ISR** | Incremental Static Regeneration - updating static content after build |
| **LLM** | Large Language Model - AI model for natural language processing |
| **Vector Database** | Database optimized for storing and querying vector embeddings |

### 1.5 References

- [Next.js 14 Documentation](https://nextjs.org/docs) - Framework documentation
- [shadcn/ui Components](https://ui.shadcn.com/) - UI component library
- [WCAG 2.1 Guidelines](https://www.w3.org/WAI/WCAG21/quickref/) - Accessibility standards
- [Vercel Deployment Documentation](https://vercel.com/docs) - Hosting and CI/CD
- [MDX Documentation](https://mdxjs.com/) - MDX integration guide
- [Tailwind CSS Documentation](https://tailwindcss.com/docs) - Styling framework
- [TypeScript Documentation](https://www.typescriptlang.org/docs/) - Type system reference

---

## 2. Goals and Objectives

### 2.1 Business Goals

1. **Professional Visibility**: Establish a professional online presence that effectively showcases skills, experience, and projects to potential employers and collaborators.

2. **Job Search Effectiveness**: Create a compelling job search tool that differentiates the candidate through innovative AI features and comprehensive project documentation.

3. **Technical Credibility**: Demonstrate advanced technical capabilities through the implementation of cutting-edge technologies (Next.js 14, AI/ML integration, RAG systems).

4. **Content Automation**: Reduce manual effort in maintaining project documentation by 70% through AI-driven content generation from GitHub repositories.

5. **Engagement Metrics**: Achieve meaningful visitor engagement with target metrics:
   - Average session duration > 3 minutes
   - Portfolio chat interaction rate > 15% of visitors
   - CV download conversion rate > 10% of visitors

### 2.2 User Goals

**Primary Users: Recruiters and Hiring Managers**
- Quickly assess candidate qualifications and technical expertise
- Access downloadable CV in ATS-compatible format
- Understand project context through AI-generated case studies
- Navigate easily between work samples, experience, and blog content

**Secondary Users: Professional Connections and Collaborators**
- Explore detailed project work and technical approaches
- Stay updated on current projects through blog devlogs
- Engage with the portfolio conversationally to find specific information
- Access speaking engagements and teaching experience

**Tertiary Users: Portfolio Owner**
- Maintain portfolio content with minimal manual effort
- Automatically generate project summaries from GitHub activity
- Showcase expertise through high-quality, professional presentation
- Track visitor engagement and portfolio effectiveness

### 2.3 Success Metrics

| Metric Category | Metric | Target | Measurement Method |
|----------------|--------|--------|-------------------|
| **Performance** | Time to Interactive (TTI) | < 2.5 seconds | Lighthouse CI |
| **Performance** | First Contentful Paint (FCP) | < 1.5 seconds | Lighthouse CI |
| **Engagement** | Average Session Duration | > 3 minutes | Google Analytics |
| **Engagement** | Chat Interaction Rate | > 15% of visitors | Custom analytics event |
| **Conversion** | CV Download Rate | > 10% of visitors | Custom analytics event |
| **Conversion** | Project Link Click-Through | > 25% of visitors | Custom analytics event |
| **Accessibility** | WCAG 2.1 AA Compliance | 100% | axe DevTools |
| **SEO** | Lighthouse SEO Score | > 95/100 | Lighthouse CI |
| **AI Quality** | Project Summary Generation Success | > 90% | Manual review |
| **AI Quality** | Chat Response Accuracy | > 85% | User feedback + testing |
| **Availability** | Uptime | > 99.5% | Vercel Analytics |
| **Build** | Deployment Success Rate | > 98% | CI/CD metrics |

---

## 3. User Stories and Use Cases

### 3.1 User Stories

#### Epic 1: Portfolio Exploration

**US-001: View Project Portfolio**
- **As a** hiring manager
- **I want to** browse a filterable list of projects with summaries and tech stacks
- **So that** I can quickly assess the candidate's technical experience and expertise
- **Acceptance Criteria:**
  - Projects displayed in grid/list layout with thumbnails
  - Each project shows title, summary, technologies, and links
  - Filter by technology works in real-time without page reload
  - Responsive design works on mobile and desktop
- **Priority:** HIGH

**US-002: Read Project Case Studies**
- **As a** technical recruiter
- **I want to** read detailed case studies of selected projects
- **So that** I can understand the problem-solving approach and technical depth
- **Acceptance Criteria:**
  - Case study includes problem statement, approach, technologies, and outcomes
  - Content is well-formatted and easy to read
  - Links to GitHub repo and live demo are prominent
  - Case study is SEO-optimized with metadata
- **Priority:** HIGH

**US-003: Filter Projects by Technology**
- **As a** hiring manager looking for specific skills
- **I want to** filter projects by technology (e.g., React, TypeScript, Python)
- **So that** I can see relevant experience for the role I'm hiring for
- **Acceptance Criteria:**
  - Technology tags are visible on each project
  - Clicking a tag filters the project list immediately
  - Multiple filters can be applied simultaneously
  - Filter state is reflected in URL for sharing
  - Clear visual indication of active filters
- **Priority:** MEDIUM

#### Epic 2: Curriculum Vitae Access

**US-004: View Online CV**
- **As a** recruiter
- **I want to** view the candidate's full CV on the website
- **So that** I can review their complete professional history without downloading
- **Acceptance Criteria:**
  - CV is displayed in a clean, readable format
  - Sections are clearly organized (Education, Experience, Skills, etc.)
  - Responsive design maintains readability on all devices
  - Print-friendly CSS for browser printing
- **Priority:** HIGH

**US-005: Download ATS-Friendly CV**
- **As a** recruiter
- **I want to** download a PDF version of the CV
- **So that** I can submit it to our ATS and share with the hiring team
- **Acceptance Criteria:**
  - Download button is prominent and clearly labeled
  - PDF is ATS-compatible (parseable text, no complex formatting)
  - PDF filename is professional (e.g., "FirstName_LastName_CV.pdf")
  - PDF generation completes within 3 seconds
  - PDF maintains consistent formatting across viewers
- **Priority:** HIGH

#### Epic 3: Experience and Credibility

**US-006: Explore Teaching Experience**
- **As a** hiring manager for a senior role
- **I want to** see the candidate's teaching and mentoring experience
- **So that** I can assess their ability to lead and mentor junior developers
- **Acceptance Criteria:**
  - Teaching experience listed with course names, institutions, dates
  - Description of topics taught and audience size
  - Links to course materials or testimonials where available
  - Clear visual separation from professional work experience
- **Priority:** MEDIUM

**US-007: View Speaking Engagements**
- **As a** conference organizer or technical leader
- **I want to** see past public speaking engagements
- **So that** I can assess communication skills and community involvement
- **Acceptance Criteria:**
  - Speaking engagements listed with event name, date, topic
  - Links to slides, videos, or recordings where available
  - Clear categorization (conference, meetup, podcast, etc.)
  - Chronological ordering with most recent first
- **Priority:** MEDIUM

**US-008: Review Volunteering Experience**
- **As a** company with strong CSR values
- **I want to** see the candidate's volunteering and community contributions
- **So that** I can assess cultural fit and values alignment
- **Acceptance Criteria:**
  - Volunteering experiences listed with organization, role, dates
  - Description of contributions and impact
  - Clear visual presentation separate from professional experience
- **Priority:** LOW

#### Epic 4: Blog and Content

**US-009: Read Technical Blog Posts**
- **As a** developer interested in the candidate's work
- **I want to** read blog posts about projects, learnings, and technical topics
- **So that** I can understand their thought process and communication style
- **Acceptance Criteria:**
  - Blog posts listed with title, date, excerpt, tags
  - MDX rendering with proper code syntax highlighting
  - Responsive reading experience optimized for readability
  - SEO optimization with OpenGraph and Twitter cards
  - Estimated reading time displayed
- **Priority:** HIGH

**US-010: Follow Project Devlogs**
- **As a** technical peer or potential collaborator
- **I want to** read in-progress updates about current projects
- **So that** I can stay informed about ongoing work and approach
- **Acceptance Criteria:**
  - Devlog posts clearly labeled and categorized
  - Chronological ordering by publish date
  - Code snippets rendered with syntax highlighting
  - Images and diagrams properly embedded and optimized
- **Priority:** MEDIUM

**US-011: Search Blog Content**
- **As a** visitor looking for specific information
- **I want to** search blog posts by keyword or tag
- **So that** I can quickly find relevant content
- **Acceptance Criteria:**
  - Search functionality available on blog listing page
  - Results update as user types (debounced)
  - Tag filtering available alongside search
  - No results state clearly communicated
- **Priority:** LOW

#### Epic 5: AI-Driven Features

**US-012: Interact with Portfolio Chat**
- **As a** recruiter with limited time
- **I want to** ask questions about the candidate's experience through a chat interface
- **So that** I can quickly find specific information without browsing the entire site
- **Acceptance Criteria:**
  - Chat interface accessible from all pages (floating button or sidebar)
  - Chat responds to questions about experience, projects, skills within 3 seconds
  - Responses include links to relevant portfolio sections
  - Chat history persists during session
  - Graceful handling of out-of-scope questions
  - Mobile-friendly chat interface
- **Priority:** HIGH

**US-013: View Auto-Generated Project Summaries**
- **As a** portfolio owner
- **I want** project summaries automatically generated from my GitHub repositories
- **So that** I can maintain current project information without manual writing
- **Acceptance Criteria:**
  - GitHub scanner runs automatically on configured schedule
  - Summaries include purpose, technologies, key features
  - Generated content is reviewed before publishing
  - Manual override available for custom descriptions
  - Scanning process completes within 10 minutes for 50 repos
- **Priority:** HIGH

**US-014: Read AI-Generated Case Studies**
- **As a** hiring manager
- **I want to** read detailed case studies generated from repository history
- **So that** I can understand project evolution and technical decisions
- **Acceptance Criteria:**
  - Case studies include problem statement, approach, key commits, outcomes
  - Technical decisions extracted from commit messages and code
  - Case study structure follows consistent template
  - Generated content is factually accurate (>90% accuracy)
  - Manual editing and approval before publication
- **Priority:** MEDIUM

#### Epic 6: Accessibility and Usability

**US-015: Navigate with Keyboard**
- **As a** user with motor disabilities
- **I want to** navigate the entire site using only keyboard
- **So that** I can access all content without a mouse
- **Acceptance Criteria:**
  - All interactive elements are keyboard accessible
  - Focus indicators clearly visible on all focusable elements
  - Tab order is logical and follows visual layout
  - Skip-to-content link available at top of page
  - No keyboard traps
- **Priority:** HIGH

**US-016: Use with Screen Reader**
- **As a** blind user
- **I want to** navigate the site with a screen reader
- **So that** I can access all content and functionality
- **Acceptance Criteria:**
  - All images have descriptive alt text
  - Semantic HTML used throughout (headings, landmarks, lists)
  - ARIA labels on interactive elements where needed
  - Form inputs properly labeled
  - Dynamic content changes announced
- **Priority:** HIGH

**US-017: View on Mobile Device**
- **As a** recruiter browsing on mobile
- **I want** the portfolio to work seamlessly on my phone
- **So that** I can review the candidate while on the go
- **Acceptance Criteria:**
  - Responsive design works on screens from 320px to 2560px
  - Touch targets at least 44x44px
  - Navigation optimized for mobile (hamburger menu)
  - Text readable without zooming (minimum 16px)
  - Images and videos responsive and optimized
- **Priority:** HIGH

### 3.2 Use Cases

#### UC-001: Recruiter Evaluates Candidate

**Use Case Name:** Recruiter Evaluates Candidate Through Portfolio

**Actors:**
- Primary: Recruiter/Hiring Manager
- Secondary: Portfolio Website System, AI Chat System

**Preconditions:**
- Portfolio website is live and accessible
- Recruiter has received link to portfolio
- All content is published and indexed

**Basic Flow:**
1. Recruiter navigates to portfolio homepage
2. System displays hero section with name, title, and navigation
3. Recruiter scrolls to projects section
4. System displays project grid with filtering options
5. Recruiter filters projects by "TypeScript" tag
6. System updates project display to show only TypeScript projects
7. Recruiter clicks on a project card
8. System navigates to detailed project case study
9. Recruiter reads case study including technical approach and outcomes
10. Recruiter clicks "View CV" in navigation
11. System displays full CV page
12. Recruiter clicks "Download PDF" button
13. System generates and downloads ATS-friendly PDF CV
14. Recruiter receives PDF file and successfully uploads to ATS

**Alternative Flows:**

**A1: Recruiter Uses Chat to Find Information**
- At step 3, recruiter clicks chat button
- System opens chat interface
- Recruiter types: "What experience do you have with React?"
- System retrieves relevant information using RAG
- System responds with summary and links to React projects
- Recruiter clicks project link in chat response
- Continue from step 8

**A2: Recruiter Browses on Mobile**
- At step 1, recruiter accesses site on mobile device
- System displays mobile-optimized layout with hamburger menu
- Navigation and filtering adapted for touch interface
- Continue with adapted mobile UI

**A3: PDF Generation Fails**
- At step 13, PDF generation encounters error
- System displays error message with fallback option
- System offers alternative: "View printable version" link
- Recruiter can print CV using browser print function

**Postconditions:**
- Recruiter has reviewed relevant projects and experience
- Recruiter has obtained CV in usable format
- Analytics captured for recruiter's session and actions
- Recruiter has sufficient information to evaluate candidacy

**Frequency:** Expected daily during active job search periods

**Business Rules:**
- PDF must be ATS-compatible (parseable text, simple formatting)
- Chat responses must complete within 5 seconds
- All content must be accessible without JavaScript as fallback

---

#### UC-002: Portfolio Owner Updates Projects via GitHub Scanner

**Use Case Name:** Automated Project Summary Generation

**Actors:**
- Primary: Portfolio Owner
- Secondary: GitHub Auto-Scanner Service, GitHub API, Content Management System

**Preconditions:**
- Portfolio owner has GitHub repositories
- GitHub API authentication configured
- Auto-scanner scheduled job is active
- Content approval workflow is configured

**Basic Flow:**
1. Scheduled job triggers GitHub Auto-Scanner (weekly)
2. Scanner authenticates with GitHub API
3. Scanner fetches list of public repositories
4. Scanner filters repositories based on configuration (excludes forks, requires README)
5. For each repository, scanner extracts:
   - Repository name, description, topics/tags
   - README content
   - Primary language and language statistics
   - Creation date, last update date
   - Star count, fork count
6. Scanner sends repository data to LLM for summary generation
7. LLM generates project summary including:
   - Project purpose and overview
   - Key features and capabilities
   - Technologies used
   - Development approach
8. Scanner stores generated summary in content database
9. Scanner marks summary as "pending review"
10. Portfolio owner receives notification of new summaries
11. Owner reviews summaries in admin interface
12. Owner approves summaries for publication
13. System publishes approved projects to portfolio
14. Visitors see updated projects in portfolio

**Alternative Flows:**

**A1: Repository Lacks Sufficient Information**
- At step 6, scanner determines README is too brief (<100 words)
- Scanner marks repository as "insufficient data"
- Scanner logs repository for manual review
- Owner is notified to add manual description
- Flow ends

**A2: LLM Generation Fails**
- At step 7, LLM API returns error or timeout
- Scanner retries up to 3 times with exponential backoff
- If all retries fail, scanner logs error
- Scanner continues with next repository
- Owner notified of failed generations for manual handling

**A3: Owner Edits Generated Summary**
- At step 12, owner clicks "Edit" instead of "Approve"
- System displays summary in editable form
- Owner modifies content while preserving structure
- Owner saves edited version
- System marks as manually edited (future scans won't overwrite)
- Continue from step 13

**A4: Repository Has Manual Override**
- At step 5, scanner detects repository has manual override flag
- Scanner skips automatic generation for this repository
- Scanner preserves existing manual content
- Continue with next repository

**Postconditions:**
- New and updated projects appear on portfolio
- Project summaries are accurate and well-formatted
- Manual edits are preserved
- Audit log records all generations and approvals

**Frequency:** Weekly automated scan, on-demand manual trigger available

**Business Rules:**
- Only public repositories are scanned
- Private repositories require explicit inclusion
- Summaries must be reviewed before publication
- Manual edits take precedence over automated updates
- Generated content must credit AI assistance in metadata

---

#### UC-003: Visitor Interacts with Portfolio Chat

**Use Case Name:** RAG-Based Conversational Portfolio Query

**Actors:**
- Primary: Portfolio Visitor (Recruiter, Developer, Collaborator)
- Secondary: RAG Chat System, Vector Database, LLM

**Preconditions:**
- Chat system is initialized and loaded
- Portfolio content indexed in vector database
- LLM API is available and authenticated
- Visitor is on any portfolio page

**Basic Flow:**
1. Visitor clicks floating chat button on page
2. System opens chat interface with welcome message
3. System displays suggested questions:
   - "What experience do you have with [specific technology]?"
   - "Tell me about your most challenging project"
   - "What is your educational background?"
4. Visitor types question: "What Python projects have you worked on?"
5. System sends query to RAG system
6. RAG system generates embedding for user query
7. RAG system searches vector database for relevant content chunks
8. Vector database returns top 5 most relevant chunks with similarity scores
9. RAG system constructs prompt with:
   - User question
   - Retrieved context chunks
   - System instructions (answer from portfolio, be concise, include links)
10. RAG system sends prompt to LLM
11. LLM generates response based on retrieved context
12. System formats response with markdown and links
13. System displays response in chat interface (< 3 seconds total)
14. System provides source links to referenced projects/pages
15. Visitor clicks project link in response
16. System navigates to project page in same or new tab
17. Chat remains accessible for follow-up questions

**Alternative Flows:**

**A1: Question Outside Portfolio Scope**
- At step 7, vector database returns low similarity scores (< 0.5)
- RAG system determines insufficient context
- System responds: "I don't have specific information about that in the portfolio. I can help you with questions about [project categories], [experience areas], or [skills]."
- System suggests alternative questions related to portfolio content
- Visitor can ask new question
- Continue from step 4

**A2: LLM API Unavailable**
- At step 10, LLM API request fails or times out
- System retries once after 1 second delay
- If second attempt fails, system displays fallback message
- System offers alternative: "Chat temporarily unavailable. Try searching the site or browse projects."
- System logs error for monitoring
- Flow ends

**A3: Follow-up Question with Context**
- At step 17, visitor asks follow-up: "Tell me more about the first project"
- System maintains conversation context
- RAG system uses conversation history to understand "first project" reference
- System retrieves additional details about referenced project
- Continue from step 10 with enhanced context

**A4: Visitor Uses Suggested Question**
- At step 4, visitor clicks suggested question instead of typing
- System populates chat input with suggested question
- System automatically submits query
- Continue from step 5

**Postconditions:**
- Visitor has received accurate information from portfolio
- Conversation history is maintained during session
- Analytics captured for chat interaction (question type, satisfaction, follow-ups)
- Visitor can continue browsing with chat accessible

**Frequency:** Expected 15-20% of visitors will interact with chat

**Business Rules:**
- Responses must be factually grounded in portfolio content
- Chat must not hallucinate information not present in portfolio
- Response time target: < 3 seconds for 90th percentile
- Chat history persists for session duration only (no cross-session storage)
- PII not collected from chat interactions
- Rate limiting: 10 questions per 5 minutes per visitor

---

## 4. Functional Requirements

### 4.1 General Application Requirements

**REQ-0001: Single Page Application Architecture**
- **Description:** The application SHALL be built as a Next.js 14 App Router application with client-side navigation between pages
- **Priority:** HIGH
- **Testability:** Verify page transitions occur without full page reload; confirm App Router directory structure
- **Traceability:** US-001, US-009, US-017

**REQ-0002: TypeScript Type Safety**
- **Description:** All application code MUST be written in TypeScript with strict mode enabled
- **Priority:** HIGH
- **Testability:** Verify `strict: true` in tsconfig.json; confirm build fails on type errors
- **Traceability:** Technical Requirements

**REQ-0003: Responsive Design**
- **Description:** The application MUST render correctly on viewport widths from 320px to 2560px
- **Priority:** HIGH
- **Testability:** Test on mobile (320px, 375px, 414px), tablet (768px, 1024px), and desktop (1280px, 1920px, 2560px) viewports
- **Traceability:** US-017, NFR-5003

**REQ-0004: Browser Compatibility**
- **Description:** The application MUST support the latest two versions of Chrome, Firefox, Safari, and Edge
- **Priority:** HIGH
- **Testability:** Manual and automated testing on specified browsers
- **Traceability:** TR-6001

### 4.2 Navigation and Layout

**REQ-0100: Global Navigation Bar**
- **Description:** The application MUST display a persistent navigation bar with links to: Home, Projects, CV, Experience, Blog, Contact
- **Priority:** HIGH
- **Testability:** Verify navigation present on all pages; verify all links functional
- **Traceability:** US-001, US-004

**REQ-0101: Mobile Navigation**
- **Description:** On viewports < 768px, navigation MUST collapse into a hamburger menu
- **Priority:** HIGH
- **Testability:** Verify hamburger icon appears below 768px; verify menu opens/closes on tap
- **Traceability:** US-017

**REQ-0102: Skip to Content Link**
- **Description:** The application MUST provide a "Skip to main content" link as the first focusable element on each page
- **Priority:** HIGH
- **Testability:** Tab to first element and verify skip link; activate and verify focus moves to main content
- **Traceability:** US-015, NFR-5003

**REQ-0103: Footer Information**
- **Description:** The application MUST display a footer containing: copyright notice, social media links (GitHub, LinkedIn, Twitter), contact email
- **Priority:** MEDIUM
- **Testability:** Verify footer elements present and links functional
- **Traceability:** General requirement

### 4.3 Work/Projects Section

**REQ-0200: Project Grid Display**
- **Description:** The projects page MUST display projects in a responsive grid layout (1 column mobile, 2 columns tablet, 3 columns desktop)
- **Priority:** HIGH
- **Testability:** Verify grid layout adapts at 768px and 1024px breakpoints
- **Traceability:** US-001

**REQ-0201: Project Card Information**
- **Description:** Each project card MUST display: project thumbnail image, title, one-sentence summary, technology tags, links to GitHub repo and live demo (when available)
- **Priority:** HIGH
- **Testability:** Verify all elements present for sample project; verify links navigate correctly
- **Traceability:** US-001

**REQ-0202: Technology Filter**
- **Description:** The projects page MUST provide interactive technology filters that update the displayed projects in real-time without page reload
- **Priority:** HIGH
- **Testability:** Click technology tag; verify project list updates immediately; verify URL updates with filter state
- **Traceability:** US-003

**REQ-0203: Multi-Select Filtering**
- **Description:** The technology filter MUST support selecting multiple technologies simultaneously (AND logic: show projects matching ALL selected tags)
- **Priority:** MEDIUM
- **Testability:** Select two tags; verify only projects with both tags displayed
- **Traceability:** US-003

**REQ-0204: Filter State Persistence**
- **Description:** Technology filter state MUST be reflected in the URL query string to enable sharing and bookmarking filtered views
- **Priority:** MEDIUM
- **Testability:** Apply filter; copy URL; open in new tab; verify filter state restored
- **Traceability:** US-003

**REQ-0205: Clear Filters Action**
- **Description:** The filter interface MUST provide a "Clear All" button to reset all active filters
- **Priority:** LOW
- **Testability:** Apply multiple filters; click "Clear All"; verify all filters removed and all projects displayed
- **Traceability:** US-003

**REQ-0206: Project Detail Page**
- **Description:** Each project MUST have a dedicated detail page displaying: full case study, detailed description, problem statement, technical approach, technologies used, key features, challenges and solutions, outcomes, repository link, live demo link (when available)
- **Priority:** HIGH
- **Testability:** Navigate to project detail page; verify all sections present and populated
- **Traceability:** US-002

**REQ-0207: Project Image Gallery**
- **Description:** Project detail pages SHOULD include an image gallery or screenshots showcasing the project
- **Priority:** MEDIUM
- **Testability:** Verify images display; verify images are responsive and optimized
- **Traceability:** US-002

**REQ-0208: Related Projects**
- **Description:** Project detail pages MAY display a "Related Projects" section based on shared technologies
- **Priority:** LOW
- **Testability:** Verify related projects displayed; verify relatedness based on tags
- **Traceability:** US-001

### 4.4 Curriculum Vitae Section

**REQ-0300: Online CV Display**
- **Description:** The CV page MUST display the complete curriculum vitae in HTML format with sections: Summary/Objective, Work Experience, Education, Skills, Certifications, Awards
- **Priority:** HIGH
- **Testability:** Verify all sections present and properly formatted
- **Traceability:** US-004

**REQ-0301: CV Semantic Structure**
- **Description:** The CV MUST use semantic HTML elements (sections, headings hierarchy, lists) for proper structure
- **Priority:** HIGH
- **Testability:** Inspect HTML; verify proper heading hierarchy (h1, h2, h3); verify sections use semantic elements
- **Traceability:** US-004, NFR-5003

**REQ-0302: Print-Friendly CV**
- **Description:** The CV page MUST include print-specific CSS to optimize layout when printed via browser
- **Priority:** MEDIUM
- **Testability:** Print preview CV page; verify clean layout without navigation/footer
- **Traceability:** US-004

**REQ-0303: CV PDF Download**
- **Description:** The CV page MUST provide a "Download PDF" button that generates and downloads an ATS-friendly PDF version of the CV
- **Priority:** HIGH
- **Testability:** Click download button; verify PDF downloads within 3 seconds; verify PDF is parseable by ATS tools
- **Traceability:** US-005

**REQ-0304: ATS-Compatible PDF Format**
- **Description:** The generated CV PDF MUST use simple formatting compatible with ATS systems: single column layout, standard fonts (Arial, Helvetica, or similar), no headers/footers, no images in text flow, parseable text (no text as images)
- **Priority:** HIGH
- **Testability:** Upload PDF to ATS testing tool (e.g., Jobscan); verify parsing accuracy > 95%
- **Traceability:** US-005

**REQ-0305: PDF Filename Convention**
- **Description:** Downloaded CV PDF MUST be named following the pattern: `FirstName_LastName_CV.pdf`
- **Priority:** MEDIUM
- **Testability:** Download PDF; verify filename matches pattern
- **Traceability:** US-005

**REQ-0306: CV Content Synchronization**
- **Description:** CV content displayed online and in PDF MUST be synchronized from a single source to prevent discrepancies
- **Priority:** HIGH
- **Testability:** Update CV source; verify online and PDF versions both reflect update
- **Traceability:** US-004, US-005

### 4.5 Experience Sections

**REQ-0400: Volunteering Experience Display**
- **Description:** The Experience page MUST include a "Volunteering" section displaying: organization name, role/position, dates (start - end), description of contributions and impact
- **Priority:** MEDIUM
- **Testability:** Verify volunteering section present with required fields for each entry
- **Traceability:** US-008

**REQ-0401: Teaching Experience Display**
- **Description:** The Experience page MUST include a "Teaching" section displaying: course/workshop name, institution/organization, dates, topics taught, audience description (size, level)
- **Priority:** MEDIUM
- **Testability:** Verify teaching section present with required fields for each entry
- **Traceability:** US-006

**REQ-0402: Teaching Materials Links**
- **Description:** Teaching experience entries SHOULD include links to course materials, slides, or repositories where available
- **Priority:** LOW
- **Testability:** Verify links present for entries with available materials; verify links functional
- **Traceability:** US-006

**REQ-0403: Public Speaking Display**
- **Description:** The Experience page MUST include a "Speaking" section displaying: event name, event type (conference, meetup, podcast, etc.), date, topic/talk title, links to slides/video/recording where available
- **Priority:** MEDIUM
- **Testability:** Verify speaking section present with required fields for each entry
- **Traceability:** US-007

**REQ-0404: Speaking Engagement Categorization**
- **Description:** Speaking engagements MUST be categorized by type (Conference, Meetup, Podcast, Workshop, Panel) with visual distinction
- **Priority:** LOW
- **Testability:** Verify category labels/badges displayed; verify visual distinction (color, icon, etc.)
- **Traceability:** US-007

**REQ-0405: Chronological Ordering**
- **Description:** All experience sections MUST display entries in reverse chronological order (most recent first)
- **Priority:** MEDIUM
- **Testability:** Verify entries sorted by date descending
- **Traceability:** US-006, US-007, US-008

**REQ-0406: Visual Section Separation**
- **Description:** The three experience sections (Volunteering, Teaching, Speaking) MUST be visually distinct and clearly separated
- **Priority:** MEDIUM
- **Testability:** Visual review confirms clear separation and section headers
- **Traceability:** US-006, US-007, US-008

### 4.6 Blog Section

**REQ-0500: Blog Post Listing**
- **Description:** The blog page MUST display a list of blog posts with: title, publish date, excerpt/summary, tags, estimated reading time, thumbnail image (optional)
- **Priority:** HIGH
- **Testability:** Verify all elements present for sample posts
- **Traceability:** US-009

**REQ-0501: Blog Post Chronological Ordering**
- **Description:** Blog posts MUST be displayed in reverse chronological order (most recent first) by default
- **Priority:** HIGH
- **Testability:** Verify posts sorted by publish date descending
- **Traceability:** US-009

**REQ-0502: MDX Content Rendering**
- **Description:** Blog posts MUST support MDX format, allowing JSX components within markdown content
- **Priority:** HIGH
- **Testability:** Create test post with MDX components; verify components render correctly
- **Traceability:** US-009

**REQ-0503: Code Syntax Highlighting**
- **Description:** Code blocks in blog posts MUST render with syntax highlighting supporting at minimum: JavaScript, TypeScript, Python, HTML, CSS, Bash
- **Priority:** HIGH
- **Testability:** Create post with code blocks in each language; verify syntax highlighting applied
- **Traceability:** US-009, US-010

**REQ-0504: Code Block Features**
- **Description:** Code blocks SHOULD include: line numbers, language indicator, copy-to-clipboard button
- **Priority:** MEDIUM
- **Testability:** Verify features present on code blocks; test copy button functionality
- **Traceability:** US-009

**REQ-0505: Reading Time Calculation**
- **Description:** The system MUST calculate and display estimated reading time based on word count (assumption: 200 words per minute)
- **Priority:** LOW
- **Testability:** Verify reading time calculation accuracy for posts of known word count
- **Traceability:** US-009

**REQ-0506: Blog Post Tags**
- **Description:** Blog posts MUST support tagging with multiple tags for categorization
- **Priority:** MEDIUM
- **Testability:** Verify tags displayed on post listing and detail; verify tags stored in frontmatter
- **Traceability:** US-009

**REQ-0507: Tag Filtering**
- **Description:** The blog listing page MUST allow filtering posts by clicking on tags
- **Priority:** MEDIUM
- **Testability:** Click tag; verify blog list filtered to posts with that tag
- **Traceability:** US-011

**REQ-0508: Blog Search**
- **Description:** The blog page SHOULD provide a search input that filters posts by matching title or excerpt
- **Priority:** LOW
- **Testability:** Enter search term; verify posts filtered to matches; verify debounced input (300ms delay)
- **Traceability:** US-011

**REQ-0509: Devlog Categorization**
- **Description:** Blog posts MUST support categorization to distinguish devlogs, tutorials, learnings, and other content types
- **Priority:** MEDIUM
- **Testability:** Verify category field in post frontmatter; verify category displayed on posts
- **Traceability:** US-010

**REQ-0510: Blog Post SEO Metadata**
- **Description:** Blog posts MUST include SEO metadata: Open Graph tags (title, description, image), Twitter Card tags, canonical URL
- **Priority:** HIGH
- **Testability:** Inspect page source; verify OG and Twitter Card meta tags present and accurate
- **Traceability:** NFR-5001

**REQ-0511: Blog Post Permalinks**
- **Description:** Blog posts MUST have stable, SEO-friendly URLs following pattern: `/blog/[slug]` where slug is derived from title
- **Priority:** HIGH
- **Testability:** Verify URL structure; verify slugs are URL-safe and human-readable
- **Traceability:** NFR-5001

**REQ-0512: Responsive Images**
- **Description:** Images in blog posts MUST be responsive and optimized using Next.js Image component
- **Priority:** MEDIUM
- **Testability:** Verify images use Image component; verify multiple sizes generated; verify lazy loading
- **Traceability:** NFR-5002, US-017

### 4.7 AI-Driven Features: GitHub Auto-Scanner

**REQ-0600: GitHub Repository Scanning**
- **Description:** The system MUST implement an automated scanner that fetches public GitHub repositories via GitHub API on a scheduled basis (weekly)
- **Priority:** HIGH
- **Testability:** Configure scanner; trigger manual run; verify repositories fetched from GitHub API
- **Traceability:** US-013

**REQ-0601: Repository Filtering**
- **Description:** The scanner MUST filter repositories based on configurable criteria: exclude forks (configurable), exclude repositories without README, exclude archived repositories, include only repositories with minimum activity (configurable threshold)
- **Priority:** HIGH
- **Testability:** Configure filters; run scanner; verify filtered repositories match criteria
- **Traceability:** US-013

**REQ-0602: Repository Metadata Extraction**
- **Description:** For each repository, the scanner MUST extract: name, description, topics/tags, README content, primary language, language statistics, creation date, last update date, star count, fork count
- **Priority:** HIGH
- **Testability:** Run scanner on test repository; verify all metadata fields extracted accurately
- **Traceability:** US-013

**REQ-0603: Project Summary Generation**
- **Description:** The scanner MUST send repository metadata to an LLM API with a structured prompt to generate a project summary including: project purpose and overview (2-3 sentences), key features (bullet list, 3-5 items), technologies used (extracted from metadata), development approach or notable implementation details
- **Priority:** HIGH
- **Testability:** Generate summary for test repository; verify summary includes all required sections; manual review for quality
- **Traceability:** US-013

**REQ-0604: Summary Generation Prompt Template**
- **Description:** The LLM prompt for summary generation MUST use a consistent, version-controlled template to ensure output quality and structure
- **Priority:** MEDIUM
- **Testability:** Verify prompt template stored in configuration; verify version tracking
- **Traceability:** US-013

**REQ-0605: Generated Content Storage**
- **Description:** Generated summaries MUST be stored in the content database/filesystem with metadata: repository URL, generation timestamp, LLM model used, generation status (pending_review, approved, rejected), manual_override flag
- **Priority:** HIGH
- **Testability:** Verify database schema includes required fields; verify data persisted after generation
- **Traceability:** US-013

**REQ-0606: Manual Review Workflow**
- **Description:** Generated summaries MUST require manual review and approval before publication to the live portfolio
- **Priority:** HIGH
- **Testability:** Generate summary; verify not published until approved; approve summary; verify published
- **Traceability:** US-013

**REQ-0607: Manual Override Flag**
- **Description:** Project entries MUST support a manual override flag that prevents future automated updates from overwriting custom content
- **Priority:** HIGH
- **Testability:** Set override flag; run scanner; verify content not updated
- **Traceability:** US-013, UC-002

**REQ-0608: Scanner Error Handling**
- **Description:** The scanner MUST implement error handling for: GitHub API rate limiting (pause and retry), LLM API failures (retry with exponential backoff, max 3 attempts), network timeouts (configurable timeout, retry logic), invalid repository data (log and skip repository)
- **Priority:** HIGH
- **Testability:** Simulate each error condition; verify appropriate handling and logging
- **Traceability:** NFR-5004, UC-002

**REQ-0609: Scanner Notifications**
- **Description:** The scanner MUST send notification (email or dashboard alert) to the portfolio owner when: scanning completes with new summaries for review, errors occur during scanning, API rate limits are approached
- **Priority:** MEDIUM
- **Testability:** Configure notifications; trigger notification conditions; verify alerts sent
- **Traceability:** US-013, UC-002

**REQ-0610: On-Demand Scanner Trigger**
- **Description:** The portfolio owner MUST be able to manually trigger the scanner on-demand via an admin interface or CLI command
- **Priority:** MEDIUM
- **Testability:** Execute manual trigger; verify scanner runs immediately
- **Traceability:** UC-002

**REQ-0611: Incremental Scanning**
- **Description:** The scanner SHOULD only process repositories that have been updated since the last scan (based on last update date) to optimize performance
- **Priority:** MEDIUM
- **Testability:** Run scan twice without repo changes; verify second scan skips unchanged repos
- **Traceability:** NFR-5002

### 4.8 AI-Driven Features: Case Study Generator

**REQ-0700: Case Study Generation Trigger**
- **Description:** The system MUST support triggering case study generation for selected repositories either via admin interface or automatically for featured projects
- **Priority:** HIGH
- **Testability:** Select repository; trigger case study generation; verify process initiates
- **Traceability:** US-014

**REQ-0701: Commit History Analysis**
- **Description:** The case study generator MUST fetch and analyze commit history from the repository, extracting: key milestone commits (initial commit, major features, refactoring), commit message patterns and themes, development timeline and velocity
- **Priority:** HIGH
- **Testability:** Generate case study for test repository with known history; verify commit analysis accuracy
- **Traceability:** US-014

**REQ-0702: Code Analysis**
- **Description:** The case study generator SHOULD analyze code structure to identify: architectural patterns used, key libraries and dependencies, testing approach and coverage, notable technical implementations
- **Priority:** MEDIUM
- **Testability:** Generate case study for repository with known architecture; verify identified patterns
- **Traceability:** US-014

**REQ-0703: Case Study Structure**
- **Description:** Generated case studies MUST follow a consistent structure including sections: Problem Statement, Technical Approach, Key Technologies, Development Timeline, Challenges and Solutions, Outcomes and Results, Lessons Learned (optional)
- **Priority:** HIGH
- **Testability:** Generate case study; verify all required sections present
- **Traceability:** US-014

**REQ-0704: Case Study Generation Prompt**
- **Description:** The case study generation MUST use a structured LLM prompt that incorporates: repository metadata, commit history analysis, code analysis findings, template for desired output structure
- **Priority:** HIGH
- **Testability:** Verify prompt template; review generated output adheres to template
- **Traceability:** US-014

**REQ-0705: Technical Decision Extraction**
- **Description:** The generator SHOULD attempt to extract technical decisions from commit messages, PR descriptions, and code comments
- **Priority:** MEDIUM
- **Testability:** Prepare repository with documented decisions in commits; verify extraction in case study
- **Traceability:** US-014

**REQ-0706: Case Study Accuracy Validation**
- **Description:** Generated case studies MUST be flagged for manual accuracy review before publication, with success criteria of >90% factual accuracy
- **Priority:** HIGH
- **Testability:** Generate case studies for test repositories; manual review for factual accuracy
- **Traceability:** US-014

**REQ-0707: Case Study Editing**
- **Description:** The portfolio owner MUST be able to edit generated case studies before or after approval
- **Priority:** HIGH
- **Testability:** Generate case study; open in editor; modify content; save; verify changes persisted
- **Traceability:** US-014, UC-002

**REQ-0708: Case Study Metadata**
- **Description:** Case studies MUST include metadata: repository URL, generation date, last edited date, AI-generated flag (yes/no), manual edit flag (yes/no)
- **Priority:** MEDIUM
- **Testability:** Verify metadata fields present in database schema and content files
- **Traceability:** US-014

**REQ-0709: Case Study Regeneration**
- **Description:** The system SHOULD allow regenerating a case study from updated repository data while preserving manual edits in a separate section
- **Priority:** LOW
- **Testability:** Generate case study; edit manually; update repository; regenerate; verify manual edits preserved
- **Traceability:** US-014

### 4.9 AI-Driven Features: "Talk to My Portfolio" Chat

**REQ-0800: Chat Interface Display**
- **Description:** The system MUST provide a chat interface accessible from all pages via a floating button or sidebar toggle
- **Priority:** HIGH
- **Testability:** Verify chat button present on all pages; click button; verify chat interface opens
- **Traceability:** US-012, UC-003

**REQ-0801: Chat Welcome Message**
- **Description:** When opened, the chat interface MUST display a welcome message and 3-5 suggested questions relevant to portfolio content
- **Priority:** MEDIUM
- **Testability:** Open chat; verify welcome message and suggestions displayed
- **Traceability:** US-012, UC-003

**REQ-0802: Chat Input and Submission**
- **Description:** The chat interface MUST provide a text input field and submit button, with support for Enter key submission
- **Priority:** HIGH
- **Testability:** Type message; press Enter; verify message submitted; repeat with button click
- **Traceability:** US-012

**REQ-0803: Content Indexing for RAG**
- **Description:** The system MUST index all portfolio content (projects, CV, experience, blog posts) into a vector database for RAG retrieval, with content chunked into segments of 200-500 tokens with overlapping windows
- **Priority:** HIGH
- **Testability:** Verify content indexed; query vector database directly; verify chunks and embeddings stored
- **Traceability:** US-012, UC-003

**REQ-0804: Embedding Generation**
- **Description:** The system MUST generate vector embeddings for content chunks and user queries using a consistent embedding model (e.g., OpenAI text-embedding-3-small or similar)
- **Priority:** HIGH
- **Testability:** Generate embedding for test content; verify embedding vector dimensions and format
- **Traceability:** US-012, UC-003

**REQ-0805: Semantic Search Retrieval**
- **Description:** For each user query, the system MUST generate a query embedding, search the vector database for semantically similar content chunks, and retrieve the top 5 most relevant chunks with similarity scores >0.5
- **Priority:** HIGH
- **Testability:** Submit test query; verify relevant chunks retrieved; verify similarity scores
- **Traceability:** US-012, UC-003

**REQ-0806: RAG Response Generation**
- **Description:** The system MUST construct an LLM prompt that includes: user question, retrieved context chunks, system instructions (answer based on portfolio, be concise, include links, acknowledge limitations), and send to LLM for response generation
- **Priority:** HIGH
- **Testability:** Submit query; intercept prompt; verify structure includes all required components
- **Traceability:** US-012, UC-003

**REQ-0807: Response Display**
- **Description:** Chat responses MUST be displayed in the chat interface within 3 seconds (90th percentile), formatted with markdown support, including clickable links to relevant portfolio sections
- **Priority:** HIGH
- **Testability:** Submit query; measure response time; verify <3 seconds; verify markdown rendering; verify links functional
- **Traceability:** US-012, NFR-5002

**REQ-0808: Source Attribution**
- **Description:** Chat responses SHOULD include source links or references to the portfolio sections used to generate the answer
- **Priority:** MEDIUM
- **Testability:** Submit query; verify response includes source links to relevant pages/projects
- **Traceability:** US-012, UC-003

**REQ-0809: Out-of-Scope Handling**
- **Description:** When a query cannot be answered from portfolio content (similarity scores <0.5), the system MUST respond with a graceful message explaining limitations and suggesting alternative queries
- **Priority:** HIGH
- **Testability:** Submit out-of-scope query; verify graceful response; verify suggested alternatives
- **Traceability:** US-012, UC-003

**REQ-0810: Conversation Context**
- **Description:** The chat system MUST maintain conversation context during a session to handle follow-up questions and pronoun references
- **Priority:** MEDIUM
- **Testability:** Submit initial query; submit follow-up with pronoun reference; verify context maintained
- **Traceability:** US-012, UC-003

**REQ-0811: Chat History Display**
- **Description:** The chat interface MUST display the conversation history with clear visual distinction between user messages and system responses
- **Priority:** HIGH
- **Testability:** Submit multiple queries; verify all messages displayed; verify visual distinction
- **Traceability:** US-012

**REQ-0812: Chat History Persistence**
- **Description:** Chat history MUST persist during the user session (in memory or sessionStorage) and be cleared when the session ends
- **Priority:** MEDIUM
- **Testability:** Submit queries; refresh page; verify history persists; close browser; reopen; verify history cleared
- **Traceability:** US-012, NFR-5005

**REQ-0813: Chat Rate Limiting**
- **Description:** The chat system MUST implement rate limiting of 10 questions per 5 minutes per visitor to prevent abuse
- **Priority:** MEDIUM
- **Testability:** Submit 11 queries within 5 minutes; verify 11th query rejected with appropriate message
- **Traceability:** UC-003, NFR-5002

**REQ-0814: Chat Error Handling**
- **Description:** The chat system MUST handle errors gracefully: LLM API failures (retry once, then display error message), vector database unavailability (display maintenance message), timeout errors (display timeout message with retry option)
- **Priority:** HIGH
- **Testability:** Simulate each error condition; verify appropriate error messages and fallback behavior
- **Traceability:** UC-003, NFR-5004

**REQ-0815: Chat Mobile Optimization**
- **Description:** The chat interface MUST be optimized for mobile devices with: appropriate sizing for small screens, keyboard-aware positioning (shifts up when keyboard appears), touch-friendly interface elements
- **Priority:** HIGH
- **Testability:** Test on mobile devices (iOS, Android); verify interface adapts; verify keyboard interaction
- **Traceability:** US-017

**REQ-0816: Chat Accessibility**
- **Description:** The chat interface MUST be keyboard accessible and screen reader compatible with: keyboard navigation (Tab, Enter, Escape), ARIA labels on chat elements, screen reader announcements for new messages
- **Priority:** HIGH
- **Testability:** Navigate chat with keyboard only; verify all functions accessible; test with screen reader; verify announcements
- **Traceability:** US-015, US-016, NFR-5003

**REQ-0817: Chat Close/Minimize**
- **Description:** The chat interface MUST provide a close/minimize button to hide the chat and restore screen space
- **Priority:** MEDIUM
- **Testability:** Open chat; click close button; verify chat hidden; verify chat can be reopened
- **Traceability:** US-012

**REQ-0818: Suggested Question Interaction**
- **Description:** Users MUST be able to click suggested questions to automatically populate and submit them
- **Priority:** MEDIUM
- **Testability:** Click suggested question; verify input populated; verify query submitted automatically
- **Traceability:** UC-003

### 4.10 Contact and Interaction

**REQ-0900: Contact Information Display**
- **Description:** The site MUST display contact information including: email address, LinkedIn profile link, GitHub profile link, Twitter/X handle (optional)
- **Priority:** HIGH
- **Testability:** Verify contact information displayed in footer or dedicated contact section
- **Traceability:** General requirement

**REQ-0901: Email Link**
- **Description:** Email address MUST be clickable (mailto: link) to open user's default email client
- **Priority:** MEDIUM
- **Testability:** Click email link; verify email client opens with correct recipient
- **Traceability:** General requirement

**REQ-0902: Social Media Links**
- **Description:** Social media links MUST open in new tabs and include rel="noopener noreferrer" for security
- **Priority:** MEDIUM
- **Testability:** Click social links; verify new tab opens; inspect HTML for rel attribute
- **Traceability:** NFR-5002

**REQ-0903: Contact Form (Optional)**
- **Description:** The site MAY include a contact form as an alternative to email links
- **Priority:** LOW
- **Testability:** If implemented, submit test message; verify delivery; verify validation
- **Traceability:** General requirement

### 4.11 Analytics and Tracking

**REQ-1000: Web Analytics Integration**
- **Description:** The site MUST integrate web analytics (Google Analytics or privacy-focused alternative like Plausible) to track: page views, session duration, bounce rate, traffic sources
- **Priority:** HIGH
- **Testability:** Verify analytics script loaded; verify events tracked in analytics dashboard
- **Traceability:** Goals and Objectives (2.3)

**REQ-1001: Custom Event Tracking**
- **Description:** The site MUST track custom events for: CV download button clicks, project link clicks (GitHub, demo), chat interaction initiated, chat messages sent, technology filter interactions
- **Priority:** HIGH
- **Testability:** Trigger each event; verify event logged in analytics dashboard
- **Traceability:** Goals and Objectives (2.3)

**REQ-1002: Privacy Compliance**
- **Description:** Analytics implementation MUST comply with privacy regulations (GDPR, CCPA) including: no PII collection, cookie consent notice (if using cookies), opt-out mechanism
- **Priority:** HIGH
- **Testability:** Review data collected; verify no PII; verify consent mechanism; test opt-out
- **Traceability:** NFR-5011

**REQ-1003: Performance Monitoring**
- **Description:** The site SHOULD integrate performance monitoring (Vercel Analytics or similar) to track: Core Web Vitals (LCP, FID, CLS), page load times, error rates
- **Priority:** MEDIUM
- **Testability:** Verify monitoring active; review performance dashboards
- **Traceability:** NFR-5002

---

## 5. Non-Functional Requirements

### 5.1 Performance Requirements

**NFR-5001: Search Engine Optimization**
- **ID:** NFR-5001
- **Description:** The application MUST achieve a Lighthouse SEO score of at least 95/100
- **Acceptance Criteria:**
  - Proper meta tags (title, description, Open Graph, Twitter Cards) on all pages
  - Semantic HTML structure with proper heading hierarchy
  - Sitemap.xml generated and accessible
  - Robots.txt configured appropriately
  - Canonical URLs defined for all pages
  - Structured data (JSON-LD) for key content types
  - Alt text on all images
  - Fast page load times (contributes to SEO ranking)
- **Priority:** HIGH
- **Measurement:** Run Lighthouse SEO audit; verify score ≥95

**NFR-5002: Page Load Performance**
- **Description:** The application MUST meet the following Core Web Vitals targets:
  - **Largest Contentful Paint (LCP):** < 2.5 seconds
  - **First Input Delay (FID):** < 100ms
  - **Cumulative Layout Shift (CLS):** < 0.1
  - **Time to Interactive (TTI):** < 2.5 seconds
  - **First Contentful Paint (FCP):** < 1.5 seconds
- **Acceptance Criteria:**
  - Measured on 4G mobile connection simulation
  - Tested on multiple pages (homepage, project detail, blog post)
  - Consistent performance across different page types
- **Priority:** HIGH
- **Measurement:** Lighthouse Performance audit; Real User Monitoring (RUM) via Vercel Analytics
- **Traceability:** Goals and Objectives (2.3)

**NFR-5003: Accessibility Compliance**
- **Description:** The application MUST comply with WCAG 2.1 Level AA standards
- **Acceptance Criteria:**
  - Minimum contrast ratio 4.5:1 for normal text, 3:1 for large text
  - All functionality keyboard accessible
  - Focus indicators visible on all interactive elements
  - Proper semantic HTML (landmarks, headings, lists)
  - Alt text on all meaningful images, decorative images marked as such
  - Form inputs properly labeled
  - No keyboard traps
  - Skip-to-content link available
  - Captions/transcripts for audio/video content (if any)
  - Proper ARIA attributes where needed
  - Screen reader testing passes (NVDA, JAWS, VoiceOver)
- **Priority:** HIGH
- **Measurement:** axe DevTools audit shows 0 violations; manual testing with keyboard and screen reader
- **Traceability:** US-015, US-016

**NFR-5004: Reliability and Availability**
- **Description:** The application MUST maintain high availability and reliability:
  - **Uptime:** >99.5% (excluding planned maintenance)
  - **Error Rate:** <0.5% of requests
  - **Recovery:** Automatic recovery from transient failures
- **Acceptance Criteria:**
  - Deployment platform (Vercel) provides 99.5%+ uptime SLA
  - Error boundaries implemented to catch React errors
  - Graceful degradation when AI features unavailable
  - Static generation ensures availability even during build failures
- **Priority:** HIGH
- **Measurement:** Vercel uptime monitoring; error tracking via Sentry or similar
- **Traceability:** Goals and Objectives (2.1)

**NFR-5005: Scalability**
- **Description:** The application MUST handle traffic spikes without performance degradation:
  - Support 1,000 concurrent users
  - Support 10,000 page views per day
  - Chat system handles 100 concurrent conversations
- **Acceptance Criteria:**
  - Static pages served via CDN for horizontal scalability
  - API routes and chat system auto-scale with demand
  - Database/vector store can handle query volume
  - Rate limiting prevents abuse
- **Priority:** MEDIUM
- **Measurement:** Load testing with tools like k6 or Artillery

**NFR-5006: Response Time**
- **Description:** The application MUST meet response time targets:
  - **Static pages:** <500ms server response time
  - **API routes:** <1 second for 95th percentile
  - **Chat responses:** <3 seconds for 90th percentile
  - **PDF generation:** <3 seconds for CV download
- **Priority:** HIGH
- **Measurement:** Server monitoring; performance testing; Real User Monitoring

### 5.2 Security Requirements

**NFR-5007: HTTPS Enforcement**
- **Description:** The application MUST enforce HTTPS for all connections
- **Acceptance Criteria:**
  - HTTP requests automatically redirected to HTTPS
  - Valid SSL/TLS certificate (automatic via Vercel)
  - HSTS header configured (max-age ≥31536000)
- **Priority:** HIGH
- **Measurement:** Verify redirect behavior; inspect security headers

**NFR-5008: API Key Security**
- **Description:** All API keys and secrets MUST be securely managed:
  - Stored in environment variables, never in code
  - Different keys for development, staging, production
  - Secrets rotation capability
  - API keys not exposed to client-side code
- **Priority:** HIGH
- **Measurement:** Code review; environment variable verification; client-side bundle inspection

**NFR-5009: Content Security Policy**
- **Description:** The application SHOULD implement Content Security Policy headers to mitigate XSS attacks
- **Acceptance Criteria:**
  - CSP header configured to restrict script sources
  - Inline scripts avoided or nonce-based where necessary
  - External resources whitelisted
- **Priority:** MEDIUM
- **Measurement:** Security header audit; CSP Evaluator tool

**NFR-5010: Rate Limiting**
- **Description:** API endpoints and chat system MUST implement rate limiting to prevent abuse:
  - Chat: 10 messages per 5 minutes per IP
  - API routes: 100 requests per minute per IP
  - PDF generation: 5 downloads per 10 minutes per IP
- **Priority:** MEDIUM
- **Measurement:** Test exceeding limits; verify appropriate 429 responses

**NFR-5011: Privacy and Data Protection**
- **Description:** The application MUST comply with privacy regulations (GDPR, CCPA):
  - No collection of Personally Identifiable Information (PII) without consent
  - Clear privacy policy accessible from all pages
  - Cookie consent mechanism (if using cookies)
  - No tracking of chat conversation content beyond session
  - Analytics anonymization where possible
- **Priority:** HIGH
- **Measurement:** Privacy policy review; data flow audit; compliance checklist

### 5.3 Maintainability Requirements

**NFR-5012: Code Quality Standards**
- **Description:** The codebase MUST adhere to quality standards:
  - TypeScript strict mode enabled
  - ESLint configuration with no errors
  - Prettier code formatting enforced
  - Minimum 70% code coverage for critical features (chat, PDF generation, AI scanners)
  - No console.log statements in production builds
  - Consistent naming conventions and project structure
- **Priority:** HIGH
- **Measurement:** Linting and formatting checks in CI; code coverage reports

**NFR-5013: Documentation**
- **Description:** The project MUST include comprehensive documentation:
  - README with setup instructions, environment variables, deployment
  - Code comments for complex logic
  - API endpoint documentation
  - Component usage examples (Storybook or similar - OPTIONAL)
  - Architecture decision records (ADRs) for major technical choices
- **Priority:** MEDIUM
- **Measurement:** Documentation review; developer onboarding test

**NFR-5014: Testing Infrastructure**
- **Description:** The project MUST include automated testing:
  - Unit tests for utility functions and hooks
  - Integration tests for API routes
  - Component tests for critical UI components (React Testing Library)
  - E2E tests for critical user flows (Playwright or Cypress) - at minimum: CV download, chat interaction, project filtering
  - Visual regression tests (OPTIONAL)
- **Priority:** HIGH
- **Measurement:** Test suite execution; coverage reports

**NFR-5015: Dependency Management**
- **Description:** Project dependencies MUST be actively maintained:
  - Dependencies updated quarterly
  - Security vulnerabilities addressed within 1 week of disclosure
  - Dependency audit passes (npm audit or yarn audit)
  - Deprecated packages replaced
- **Priority:** MEDIUM
- **Measurement:** Dependency audit tools; Dependabot alerts

### 5.4 Portability Requirements

**NFR-5016: Browser Compatibility**
- **ID:** NFR-5016
- **Description:** The application MUST support:
  - Chrome (latest 2 versions)
  - Firefox (latest 2 versions)
  - Safari (latest 2 versions)
  - Edge (latest 2 versions)
  - Mobile browsers: Safari iOS 14+, Chrome Android (latest 2 versions)
- **Priority:** HIGH
- **Measurement:** Cross-browser testing; BrowserStack or similar

**NFR-5017: Device Compatibility**
- **Description:** The application MUST function correctly on:
  - Desktop (Windows, macOS, Linux)
  - Tablets (iPad, Android tablets)
  - Mobile phones (iOS 14+, Android 8+)
  - Various screen sizes (320px to 2560px width)
- **Priority:** HIGH
- **Measurement:** Device testing; responsive design testing

### 5.5 Usability Requirements

**NFR-5018: Mobile-First Design**
- **Description:** The application MUST be designed with mobile-first approach:
  - Mobile layouts designed before desktop
  - Touch targets minimum 44x44px
  - Readable text without zooming (minimum 16px base font)
  - Mobile navigation optimized (hamburger menu)
  - Forms optimized for mobile input
- **Priority:** HIGH
- **Measurement:** Mobile usability audit; user testing

**NFR-5019: Loading States**
- **Description:** The application MUST provide clear loading indicators for:
  - Page transitions
  - Chat responses
  - PDF generation
  - Image loading
  - Data fetching
- **Priority:** MEDIUM
- **Measurement:** User experience review; verify indicators present for async operations

**NFR-5020: Error States**
- **Description:** The application MUST provide user-friendly error messages:
  - Clear explanation of what went wrong
  - Suggested actions to resolve
  - Contact option for persistent errors
  - No technical stack traces shown to users
- **Priority:** HIGH
- **Measurement:** Error scenario testing; review error messages for clarity

### 5.6 Internationalization (Future Consideration)

**NFR-5021: i18n Support (Optional)**
- **Description:** The application MAY support internationalization for future multi-language capability:
  - Content structure separates text from code
  - Date/time formatting uses i18n libraries
  - No hardcoded strings in components
- **Priority:** LOW
- **Measurement:** Code review for i18n readiness

---

## 6. Technical Requirements

### 6.1 Platform and Browser Compatibility

**TR-6001: Target Platforms**
- **Desktop Operating Systems:** Windows 10+, macOS 11+, Linux (Ubuntu 20.04+)
- **Mobile Operating Systems:** iOS 14+, Android 8+
- **Browsers:**
  - Chrome/Chromium 90+ (latest 2 versions)
  - Firefox 88+ (latest 2 versions)
  - Safari 14+ (latest 2 versions)
  - Edge 90+ (latest 2 versions)
  - Mobile Safari iOS 14+
  - Chrome Mobile (latest 2 versions)

### 6.2 Technology Stack

**TR-6002: Frontend Framework**
- **Framework:** Next.js 14.x (App Router)
- **Language:** TypeScript 5.x
- **React Version:** React 18.x
- **Rationale:** Next.js provides SSG/ISR for performance, excellent SEO, and built-in optimization

**TR-6003: Styling and UI**
- **CSS Framework:** Tailwind CSS 3.x
- **Component Library:** shadcn/ui (Radix UI + Tailwind)
- **Rationale:** Utility-first CSS for rapid development, shadcn/ui for accessible, customizable components

**TR-6004: Content Management**
- **Blog/Content:** MDX (Markdown + JSX)
- **Content Source:** File-based (MDX files in `/content` directory)
- **Processing:** next-mdx-remote or @next/mdx
- **Code Highlighting:** Prism.js or Shiki

**TR-6005: AI/ML Integration**
- **LLM API:** OpenAI API (GPT-4 or GPT-3.5-turbo) or Anthropic Claude API
- **Embedding Model:** OpenAI text-embedding-3-small or similar
- **Vector Database:** Pinecone, Weaviate, or Supabase Vector (pgvector)
- **Rationale:** Production-ready APIs with good documentation and reliability

**TR-6006: Data Storage**
- **Primary Storage:** File-based (Git-committed) for static content (projects, blog posts, CV)
- **Vector Storage:** Cloud vector database for chat RAG (Pinecone or similar)
- **Configuration:** JSON/YAML files for settings
- **Optional Database:** Vercel Postgres or Supabase for analytics, scanner state (if needed)

**TR-6007: External APIs**
- **GitHub API:** REST API v3 or GraphQL API v4 for repository scanning
- **Authentication:** GitHub Personal Access Token (fine-grained)

**TR-6008: PDF Generation**
- **Library:** react-pdf/renderer or Puppeteer (for HTML-to-PDF)
- **Rationale:** Generate ATS-compatible PDFs from structured data

**TR-6009: Development Tools**
- **Package Manager:** npm or yarn or pnpm
- **Linting:** ESLint with Next.js and TypeScript configs
- **Formatting:** Prettier
- **Git Hooks:** Husky + lint-staged (pre-commit hooks)
- **Testing:**
  - Unit/Integration: Jest + React Testing Library
  - E2E: Playwright or Cypress
  - Type Checking: TypeScript compiler

### 6.3 Deployment Environment

**TR-6010: Hosting Platform**
- **Platform:** Vercel (recommended) or Netlify or Cloudflare Pages
- **Rationale:** Optimized for Next.js, automatic CI/CD, global CDN, edge functions

**TR-6011: CI/CD Pipeline**
- **Triggers:**
  - Automatic deployment on push to `main` branch (production)
  - Preview deployments for pull requests
  - Manual deployment option
- **Build Process:**
  1. Install dependencies
  2. Run linters and type checking
  3. Run unit and integration tests
  4. Build Next.js application (static export or hybrid)
  5. Deploy to hosting platform
- **Environment Variables:** Managed via hosting platform dashboard (Vercel Environment Variables)

**TR-6012: Environment Configuration**
- **Environments:**
  - **Development:** Local development with hot reload
  - **Preview:** Pull request previews for testing
  - **Production:** Live portfolio site
- **Environment Variables Required:**
  - `GITHUB_ACCESS_TOKEN`: GitHub API authentication
  - `OPENAI_API_KEY` or `ANTHROPIC_API_KEY`: LLM API key
  - `VECTOR_DB_API_KEY`: Vector database authentication
  - `VECTOR_DB_URL`: Vector database endpoint
  - `ANALYTICS_ID`: Web analytics tracking ID
  - `NEXT_PUBLIC_SITE_URL`: Public URL of the site

### 6.4 Performance Optimization Techniques

**TR-6013: Static Generation**
- **Approach:** Use Static Site Generation (SSG) for all public pages where possible
- **ISR (Incremental Static Regeneration):** Use for blog posts and projects with revalidation period (e.g., 1 hour)
- **Pages:**
  - Static: Homepage, CV, Experience, individual blog posts, individual projects
  - ISR: Blog listing, project listing (regenerate when new content added)

**TR-6014: Image Optimization**
- **Component:** Next.js Image component (`next/image`)
- **Features:**
  - Automatic format selection (WebP, AVIF)
  - Lazy loading
  - Responsive images with srcset
  - Placeholder blur images
- **Image Storage:** Public folder or cloud storage (Cloudinary, Vercel Blob)

**TR-6015: Code Splitting**
- **Approach:** Automatic code splitting via Next.js
- **Dynamic Imports:** Use `next/dynamic` for heavy components (chat interface, PDF generator)
- **Bundle Analysis:** Regular bundle size monitoring with `@next/bundle-analyzer`

**TR-6016: Caching Strategy**
- **Static Assets:** Cache-Control headers for long-term caching (1 year)
- **HTML Pages:** Cache with revalidation
- **API Routes:** Appropriate cache headers based on data freshness
- **CDN:** Leverage Vercel Edge Network for global caching

### 6.5 API Architecture

**TR-6017: API Routes**
- **Framework:** Next.js API Routes (App Router Route Handlers)
- **Endpoints:**
  - `POST /api/chat`: Handle chat messages, perform RAG retrieval and LLM generation
  - `GET /api/cv/download`: Generate and return PDF CV
  - `POST /api/github/scan`: Trigger GitHub repository scan (authenticated)
  - `POST /api/casestudy/generate`: Trigger case study generation (authenticated)
  - `GET /api/projects`: Return project data (if needed for dynamic features)
- **Authentication:** API routes for admin functions (scan, generate) require authentication token

**TR-6018: Rate Limiting**
- **Implementation:** Middleware or Vercel Edge Functions for rate limiting
- **Storage:** Vercel KV (Redis) or in-memory store for rate limit tracking

**TR-6019: Error Handling**
- **Standard Error Responses:**
  ```json
  {
    "error": "Error message",
    "code": "ERROR_CODE",
    "details": {} // optional
  }
  ```
- **HTTP Status Codes:**
  - 400: Bad Request
  - 401: Unauthorized
  - 429: Too Many Requests
  - 500: Internal Server Error
  - 503: Service Unavailable

### 6.6 Data Models

**TR-6020: Project Data Model**
```typescript
interface Project {
  id: string;
  slug: string;
  title: string;
  summary: string; // Short description for listing
  description: string; // Full description for detail page
  technologies: string[]; // Technology tags
  thumbnail?: string; // Image URL
  repositoryUrl?: string;
  demoUrl?: string;
  featured: boolean; // Featured on homepage
  createdDate: string; // ISO date
  updatedDate: string; // ISO date
  caseStudy?: CaseStudy;
  metadata: {
    aiGenerated: boolean;
    manualOverride: boolean;
    lastScanned?: string; // ISO date
  };
}

interface CaseStudy {
  problemStatement: string;
  approach: string;
  technologies: string[];
  timeline?: string;
  challenges?: string[];
  outcomes?: string[];
  lessonsLearned?: string;
}
```

**TR-6021: Blog Post Data Model**
```typescript
interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  content: string; // MDX content
  publishDate: string; // ISO date
  updatedDate?: string; // ISO date
  tags: string[];
  category: 'devlog' | 'tutorial' | 'learning' | 'article';
  readingTime: number; // minutes
  thumbnail?: string;
  author: string;
  seo: {
    metaDescription: string;
    ogImage?: string;
    keywords: string[];
  };
}
```

**TR-6022: CV Data Model**
```typescript
interface CV {
  personalInfo: {
    name: string;
    title: string;
    email: string;
    location: string;
    linkedin?: string;
    github?: string;
    website?: string;
  };
  summary: string;
  experience: WorkExperience[];
  education: Education[];
  skills: string[];
  certifications?: Certification[];
  awards?: Award[];
}

interface WorkExperience {
  company: string;
  position: string;
  startDate: string;
  endDate?: string; // null for current
  description: string;
  achievements: string[];
  technologies: string[];
}

interface Education {
  institution: string;
  degree: string;
  field: string;
  startDate: string;
  endDate: string;
  gpa?: string;
  honors?: string;
}
```

**TR-6023: Experience Data Models**
```typescript
interface Volunteering {
  organization: string;
  role: string;
  startDate: string;
  endDate?: string;
  description: string;
  impact?: string;
}

interface Teaching {
  course: string;
  institution: string;
  dates: string; // e.g., "Fall 2023"
  topics: string[];
  audienceSize?: number;
  audienceLevel?: string; // e.g., "Intermediate"
  materials?: { title: string; url: string }[];
}

interface Speaking {
  eventName: string;
  eventType: 'conference' | 'meetup' | 'podcast' | 'workshop' | 'panel';
  date: string;
  topic: string;
  resources?: { type: 'slides' | 'video' | 'recording'; url: string }[];
}
```

**TR-6024: Chat Message Data Model**
```typescript
interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string; // ISO date
  sources?: { title: string; url: string }[];
}

interface ChatSession {
  sessionId: string;
  messages: ChatMessage[];
  createdAt: string;
}
```

### 6.7 Third-Party Service Integration

**TR-6025: Required Third-Party Services**
1. **GitHub API:**
   - Purpose: Repository scanning for project data
   - Authentication: Personal Access Token
   - Rate Limits: 5,000 requests/hour (authenticated)

2. **LLM API (OpenAI or Anthropic):**
   - Purpose: Content generation (summaries, case studies, chat)
   - Authentication: API Key
   - Rate Limits: Tier-based (monitor usage)

3. **Vector Database (Pinecone/Weaviate/Supabase):**
   - Purpose: Store embeddings for RAG chat
   - Authentication: API Key
   - Scaling: Based on number of vectors and queries

4. **Web Analytics (Google Analytics or Plausible):**
   - Purpose: Track visitor behavior and metrics
   - Privacy: Comply with GDPR/CCPA

5. **Error Tracking (Sentry - Optional but Recommended):**
   - Purpose: Monitor and debug production errors
   - Integration: Next.js SDK

---

## 7. Design Considerations

### 7.1 UI Design

**DC-7001: Design System**
- **Component Library:** shadcn/ui components as base, customized with brand colors
- **Design Tokens:**
  - Colors: Primary, secondary, accent, neutral shades, success, warning, error
  - Typography: Font families (headings, body), font sizes (scale), line heights, font weights
  - Spacing: Consistent spacing scale (4px base unit)
  - Border radius: Consistent rounding (e.g., 0.5rem, 1rem)
  - Shadows: Elevation system (none, sm, md, lg, xl)
- **Consistency:** Reusable components ensure visual consistency across pages

**DC-7002: Typography**
- **Font Stack:**
  - Headings: System font stack or Google Font (e.g., Inter, Poppins)
  - Body: System font stack or Google Font (e.g., Inter, Open Sans)
  - Code: Monospace (JetBrains Mono, Fira Code, or system monospace)
- **Hierarchy:**
  - h1: Hero headings (2.5rem - 3rem)
  - h2: Section headings (2rem - 2.25rem)
  - h3: Subsection headings (1.5rem - 1.75rem)
  - h4: Component headings (1.25rem - 1.5rem)
  - Body: 1rem (16px minimum for readability)

**DC-7003: Color Palette**
- **Professional Theme:** Clean, modern, professional colors suitable for job search
- **Accessibility:** All color combinations meet WCAG AA contrast requirements (4.5:1 for text)
- **Dark Mode (Optional Future Enhancement):** Consider dark mode palette structure
- **Example Palette Structure:**
  - Primary: Main brand color (buttons, links, highlights)
  - Secondary: Supporting color
  - Neutral: Grays for text, backgrounds, borders
  - Accent: Highlights, CTAs
  - Semantic: Success (green), warning (yellow/orange), error (red)

**DC-7004: Layout Structure**
- **Container:** Max-width container (e.g., 1280px) for readable line lengths
- **Grid System:** Tailwind's grid utilities for responsive layouts
- **Whitespace:** Generous whitespace for clean, uncluttered appearance
- **Sections:** Clear visual separation between sections

**DC-7005: Interactive Elements**
- **Buttons:**
  - Primary button: Solid background, high contrast
  - Secondary button: Outlined or ghost style
  - Minimum size: 44x44px for touch targets
  - States: Default, hover, active, focus, disabled
- **Links:**
  - Underlined or color-differentiated from body text
  - Hover state with color change or underline
- **Forms:**
  - Clear labels above or beside inputs
  - Validation feedback (inline errors, success states)
  - Accessible error messages

**DC-7006: Iconography**
- **Icon Library:** Lucide Icons, Heroicons, or similar
- **Usage:** Icons paired with text labels for clarity
- **Consistency:** Consistent icon style (outline or solid) throughout

### 7.2 UX Design

**DC-7010: Navigation Structure**
- **Primary Navigation:**
  - Home
  - Projects
  - CV
  - Experience
  - Blog
  - Contact
- **Clear Hierarchy:** Most important sections (Projects, CV) easily accessible
- **Mobile Navigation:** Hamburger menu with slide-out or dropdown

**DC-7011: Information Architecture**
```
Home (/)
├── Hero Section (name, title, brief intro)
├── Featured Projects
├── Call-to-Action (View CV, Contact)
└── Recent Blog Posts

Projects (/projects)
├── Filter by Technology
├── Project Grid/List
└── Project Detail (/projects/[slug])
    ├── Case Study
    ├── Gallery
    └── Related Projects

CV (/cv)
├── Online CV Display
└── Download PDF Button

Experience (/experience)
├── Volunteering
├── Teaching
└── Speaking

Blog (/blog)
├── Post Listing (with search/filter)
└── Blog Post (/blog/[slug])
    ├── MDX Content
    └── Related Posts

Contact (/contact) - Optional separate page or footer
```

**DC-7012: User Flows**

**Flow 1: Recruiter Quickly Assesses Candidate**
1. Land on homepage
2. Read brief intro and featured projects
3. Click "View CV"
4. Scan CV sections
5. Click "Download PDF"
6. Exit or explore projects

**Flow 2: Developer Explores Technical Work**
1. Land on homepage
2. Click "Projects"
3. Filter by technology of interest
4. Click on project
5. Read case study
6. View GitHub repo or live demo
7. Return to projects or explore blog

**Flow 3: Visitor Uses Chat for Quick Info**
1. On any page
2. Click chat button
3. Ask question (e.g., "What experience with React?")
4. Receive answer with links
5. Click link to relevant project
6. Explore project

**DC-7013: Responsive Breakpoints**
- **Mobile:** 320px - 767px (1 column layouts, hamburger menu)
- **Tablet:** 768px - 1023px (2 column layouts where appropriate)
- **Desktop:** 1024px+ (3 column grids, full navigation)

**DC-7014: Loading and Feedback**
- **Page Transitions:** Smooth, minimal flash of unstyled content
- **Skeleton Screens:** For loading states (projects, blog posts)
- **Progress Indicators:** Spinner or progress bar for PDF generation, chat responses
- **Success Messages:** Confirmation for successful actions (PDF downloaded, message sent)
- **Error Messages:** Clear, actionable error messages

**DC-7015: Accessibility UX**
- **Keyboard Navigation:** Logical tab order, visible focus indicators
- **Screen Reader:** Proper headings, landmarks, ARIA labels
- **Touch Targets:** Minimum 44x44px on mobile
- **Error Recovery:** Clear guidance on fixing errors

### 7.3 Branding and Style

**DC-7020: Brand Voice (Content Tone)**
- **Professional:** Suitable for job search, credible, competent
- **Approachable:** Not overly formal, friendly, human
- **Technical:** Demonstrates expertise without jargon overload
- **Authentic:** Genuine representation of skills and personality

**DC-7021: Visual Style**
- **Modern:** Clean, contemporary design
- **Minimalist:** Focus on content, not excessive decoration
- **Professional:** Appropriate for showcasing to employers
- **Distinctive:** Unique elements that differentiate (AI chat, auto-generated content)

**DC-7022: Imagery**
- **Project Screenshots:** High-quality, well-framed screenshots
- **Personal Photo (Optional):** Professional headshot on homepage or about section
- **Icons and Graphics:** Simple, consistent style
- **Code Snippets:** Syntax-highlighted, well-formatted

**DC-7023: Animation and Motion**
- **Subtle Animations:** Smooth transitions, hover effects
- **Performance:** No animations that degrade performance
- **Accessibility:** Respect `prefers-reduced-motion` media query
- **Examples:** Fade-in on scroll, button hover states, smooth page transitions

---

## 8. Testing and Quality Assurance

### 8.1 Testing Strategy

**QA-8001: Testing Levels**

1. **Unit Testing:**
   - **Scope:** Individual functions, hooks, utilities
   - **Tools:** Jest, React Testing Library
   - **Coverage Target:** >70% for utility functions and critical logic
   - **Examples:**
     - Utility functions (date formatting, slug generation)
     - Custom React hooks
     - Data transformation functions

2. **Integration Testing:**
   - **Scope:** API routes, data fetching, component integration
   - **Tools:** Jest, React Testing Library, MSW (Mock Service Worker)
   - **Examples:**
     - API route handlers (chat, PDF generation, GitHub scan)
     - RAG retrieval and LLM integration
     - Component integration with data fetching

3. **Component Testing:**
   - **Scope:** UI components in isolation and with interactions
   - **Tools:** React Testing Library, Jest
   - **Examples:**
     - Button states (default, hover, disabled)
     - Form validation and submission
     - Project filter interactions
     - Chat interface message display

4. **End-to-End Testing:**
   - **Scope:** Critical user flows from browser perspective
   - **Tools:** Playwright or Cypress
   - **Examples:**
     - Complete recruiter flow (view projects → view CV → download PDF)
     - Chat interaction flow
     - Project filtering and navigation
     - Mobile responsive testing

5. **Accessibility Testing:**
   - **Scope:** WCAG 2.1 AA compliance verification
   - **Tools:** axe DevTools, WAVE, manual keyboard/screen reader testing
   - **Examples:**
     - Keyboard navigation of entire site
     - Screen reader compatibility (NVDA, JAWS, VoiceOver)
     - Color contrast verification
     - Form accessibility

6. **Performance Testing:**
   - **Scope:** Load times, Core Web Vitals, resource optimization
   - **Tools:** Lighthouse CI, WebPageTest, Vercel Analytics
   - **Examples:**
     - Lighthouse audits in CI pipeline
     - Real User Monitoring (RUM) in production
     - Bundle size monitoring

7. **Cross-Browser Testing:**
   - **Scope:** Verify functionality across target browsers
   - **Tools:** BrowserStack, manual testing
   - **Browsers:** Chrome, Firefox, Safari, Edge (latest 2 versions each)

**QA-8002: Test Environment Setup**
- **Local Development:** Jest + React Testing Library for unit/component tests
- **CI Pipeline:** Automated test runs on every PR and commit to main
- **Staging Environment:** Preview deployments for manual and automated E2E testing
- **Production Monitoring:** Error tracking (Sentry), performance monitoring (Vercel Analytics)

### 8.2 Acceptance Criteria

**QA-8003: Feature Acceptance Criteria**

Each user story MUST meet its defined acceptance criteria before being marked as complete. See Section 3.1 for specific acceptance criteria for each user story.

**General Acceptance Checklist:**
- [ ] Functionality works as specified in requirements
- [ ] All acceptance criteria for related user stories met
- [ ] Unit tests written and passing (where applicable)
- [ ] E2E tests written for critical flows (where applicable)
- [ ] Accessibility requirements met (keyboard, screen reader, WCAG AA)
- [ ] Responsive design verified on mobile, tablet, desktop
- [ ] Cross-browser testing passed
- [ ] Performance meets targets (Lighthouse score, load times)
- [ ] SEO metadata present and correct
- [ ] Error handling implemented and tested
- [ ] Code reviewed and approved
- [ ] Documentation updated

**QA-8004: Definition of Done**

A feature is considered "Done" when:
1. Code is complete and meets requirements
2. Tests are written and passing (unit, integration, E2E as applicable)
3. Code is peer-reviewed and approved
4. Deployed to staging environment
5. Acceptance criteria verified by QA or product owner
6. Documentation is updated
7. No critical or high-priority bugs
8. Performance and accessibility requirements met
9. Merged to main branch
10. Deployed to production

### 8.3 Performance Testing

**QA-8005: Performance Test Scenarios**

1. **Page Load Performance:**
   - **Test:** Measure LCP, FID, CLS, TTI, FCP on homepage, project page, blog post
   - **Tool:** Lighthouse CI in GitHub Actions
   - **Targets:** See NFR-5002
   - **Frequency:** Every deployment

2. **Chat Response Time:**
   - **Test:** Measure response time for various query types
   - **Tool:** Custom performance test script
   - **Target:** <3 seconds for 90th percentile
   - **Frequency:** Weekly

3. **PDF Generation Performance:**
   - **Test:** Measure time to generate and download CV PDF
   - **Tool:** E2E test with timing
   - **Target:** <3 seconds
   - **Frequency:** Every deployment

4. **Load Testing:**
   - **Test:** Simulate 1,000 concurrent users accessing site
   - **Tool:** k6, Artillery, or similar
   - **Targets:** Response times remain within acceptable range, error rate <0.5%
   - **Frequency:** Before major releases

5. **GitHub Scanner Performance:**
   - **Test:** Measure scan time for 50 repositories
   - **Tool:** Timing logs in scanner
   - **Target:** Complete within 10 minutes
   - **Frequency:** Monthly or after scanner changes

### 8.4 Security Testing

**QA-8006: Security Test Procedures**

1. **API Key Security:**
   - Verify no API keys in client-side bundles
   - Verify environment variables used correctly
   - Code review for hardcoded secrets

2. **HTTPS Enforcement:**
   - Test HTTP to HTTPS redirect
   - Verify HSTS header present
   - SSL Labs test for certificate configuration

3. **Content Security Policy:**
   - Verify CSP headers present
   - Test for XSS vulnerabilities (manual testing or automated scanner)

4. **Rate Limiting:**
   - Test exceeding rate limits on chat, API routes, PDF generation
   - Verify 429 Too Many Requests responses

5. **Dependency Security:**
   - Run `npm audit` or `yarn audit` regularly
   - Monitor Dependabot alerts
   - Update vulnerable dependencies promptly

6. **Input Validation:**
   - Test chat with malicious inputs (SQL injection attempts, XSS payloads)
   - Verify proper sanitization and validation

---

## 9. Deployment and Release

### 9.1 Deployment Process

**DEP-9001: Deployment Workflow**

1. **Development:**
   - Developers work on feature branches
   - Local testing and development
   - Commit code with meaningful messages

2. **Pull Request:**
   - Create PR to merge feature branch to `main`
   - Automated checks run:
     - Linting (ESLint)
     - Type checking (TypeScript)
     - Unit and integration tests
     - Build verification
   - Preview deployment created automatically (Vercel/Netlify)
   - Code review by peer

3. **Preview Testing:**
   - Reviewer tests functionality on preview deployment
   - Manual QA checks (visual, functional, responsive)
   - Accessibility spot checks

4. **Merge and Production Deployment:**
   - PR approved and merged to `main`
   - Automatic production deployment triggered
   - Build process:
     - Install dependencies
     - Run tests
     - Build Next.js application
     - Deploy to hosting platform (Vercel)
   - Deployment completes in <5 minutes (typical)

5. **Post-Deployment Verification:**
   - Smoke tests on production URL
   - Verify critical functionality (homepage, CV download, chat)
   - Monitor error tracking and analytics for anomalies

**DEP-9002: Deployment Environments**

| Environment | Branch | URL Pattern | Purpose |
|-------------|--------|-------------|---------|
| **Development** | N/A | localhost:3000 | Local development |
| **Preview** | Feature branches | `<branch>-portfolio.vercel.app` | PR preview and testing |
| **Production** | `main` | `www.yourportfolio.com` | Live public site |

**DEP-9003: Rollback Plan**

If a deployment causes critical issues:

1. **Immediate Rollback (Vercel):**
   - Navigate to Vercel dashboard
   - Select previous successful deployment
   - Click "Promote to Production"
   - Previous version restored within 1-2 minutes

2. **Git Revert:**
   - If rollback via platform unavailable:
     ```bash
     git revert <commit-hash>
     git push origin main
     ```
   - Automatic redeployment triggered

3. **Hotfix Process:**
   - For critical bugs in production:
     - Create hotfix branch from `main`
     - Implement fix
     - Fast-track review and testing
     - Merge and deploy ASAP

**DEP-9004: Deployment Checklist**

Before each production deployment, verify:
- [ ] All tests passing in CI
- [ ] Code reviewed and approved
- [ ] Environment variables configured in production
- [ ] No hardcoded secrets or API keys
- [ ] Database migrations applied (if applicable)
- [ ] Third-party services (LLM API, Vector DB) accessible
- [ ] Analytics and monitoring configured
- [ ] Error tracking (Sentry) configured
- [ ] Rollback plan understood
- [ ] Stakeholder notification (for major releases)

### 9.2 Release Criteria

**DEP-9005: Release Readiness Criteria**

A release to production MUST meet the following criteria:

**Functional Criteria:**
- [ ] All planned features implemented and tested
- [ ] All acceptance criteria met for included user stories
- [ ] Critical bugs resolved (no P0 or P1 bugs)
- [ ] P2 bugs documented and accepted for post-release fix

**Technical Criteria:**
- [ ] Code review completed and approved
- [ ] Test coverage meets minimum threshold (>70% for critical features)
- [ ] E2E tests passing for critical flows
- [ ] Performance tests passing (Lighthouse scores meet targets)
- [ ] Accessibility audit passing (WCAG 2.1 AA compliance)
- [ ] Security checks passing (no critical vulnerabilities)
- [ ] Cross-browser testing completed

**Documentation Criteria:**
- [ ] README updated with any new setup steps
- [ ] API documentation updated (if API changes)
- [ ] User-facing documentation updated (if applicable)
- [ ] Release notes prepared (for major releases)

**Operational Criteria:**
- [ ] Environment variables configured in production
- [ ] Third-party services tested and accessible
- [ ] Monitoring and alerting configured
- [ ] Rollback plan tested or verified

**DEP-9006: Release Types**

1. **Major Release (v1.0.0, v2.0.0):**
   - Significant new features or breaking changes
   - Full regression testing
   - Stakeholder notification
   - Release notes published

2. **Minor Release (v1.1.0, v1.2.0):**
   - New features, no breaking changes
   - Focused regression testing
   - Release notes published

3. **Patch Release (v1.0.1, v1.0.2):**
   - Bug fixes, minor improvements
   - Targeted testing
   - Brief changelog

4. **Hotfix:**
   - Critical bug fix in production
   - Expedited process
   - Immediate deployment after fix verification

### 9.3 Rollback Plan

**DEP-9007: Rollback Triggers**

Initiate rollback if:
- Critical functionality broken (CV download, homepage)
- Security vulnerability introduced
- Performance degradation >50% on key metrics
- Error rate spikes >5%
- Data loss or corruption risk

**DEP-9008: Rollback Procedure**

See DEP-9003 for detailed rollback steps.

**Post-Rollback:**
1. Investigate root cause of issue
2. Document incident in postmortem
3. Implement fix in development environment
4. Thoroughly test fix
5. Redeploy with fix

---

## 10. Maintenance and Support

### 10.1 Support Procedures

**SUP-10001: Issue Reporting**

As a personal portfolio (single owner), support is self-managed:

**Visitor Issues:**
- **Contact Method:** Email link in footer or contact form
- **Response Time:** Best effort (no SLA for personal site)
- **Types of Issues:**
  - Broken links or functionality
  - Accessibility problems
  - Browser compatibility issues
  - Inappropriate generated content (AI errors)

**Owner Self-Support:**
- **Error Monitoring:** Sentry alerts for runtime errors
- **Performance Monitoring:** Vercel Analytics for performance degradation
- **Uptime Monitoring:** Vercel platform monitoring
- **Logs:** Access deployment and function logs via Vercel dashboard

**SUP-10002: Feedback Collection**

- **Analytics:** Monitor user behavior via Google Analytics or Plausible
- **Error Tracking:** Sentry for JavaScript errors and API failures
- **Chat Feedback (Optional):** Add thumbs up/down to chat responses for quality assessment

### 10.2 Maintenance Schedule

**SUP-10003: Regular Maintenance Activities**

| Activity | Frequency | Description |
|----------|-----------|-------------|
| **Dependency Updates** | Quarterly | Update npm packages, review changelogs, test for breaking changes |
| **Security Patches** | As needed | Apply security updates within 1 week of disclosure |
| **Content Updates** | Weekly/Monthly | Add new blog posts, update projects, refresh CV |
| **GitHub Scan Review** | Weekly | Review auto-generated project summaries, approve for publication |
| **Performance Audit** | Monthly | Run Lighthouse audits, review Core Web Vitals, optimize as needed |
| **Accessibility Audit** | Quarterly | Run axe DevTools, manual keyboard/SR testing, fix issues |
| **Backup Verification** | Monthly | Verify Git repository backed up, verify content not lost |
| **Analytics Review** | Monthly | Review traffic, engagement metrics, identify improvements |
| **Link Checking** | Quarterly | Check for broken external links, update or remove |

**SUP-10004: Content Maintenance**

- **Blog Posts:** Add new posts as written (ad-hoc)
- **Projects:** Update via GitHub scanner (weekly) + manual curation
- **CV:** Update as experience changes (ad-hoc, typically quarterly)
- **Experience Sections:** Update as new speaking/teaching engagements occur

**SUP-10005: Technical Debt Management**

- **Code Refactoring:** Allocate time quarterly for technical debt reduction
- **Deprecation Handling:** Monitor for deprecated APIs/packages, plan migrations
- **Performance Optimization:** Address performance regressions promptly
- **Test Coverage:** Gradually increase test coverage for untested areas

### 10.3 Service Level Agreements (SLAs)

**SUP-10006: Self-Imposed SLAs (Best Effort)**

As a personal portfolio, formal SLAs are not applicable, but target availability and response:

| Metric | Target | Notes |
|--------|--------|-------|
| **Uptime** | >99.5% | Dependent on hosting platform (Vercel SLA) |
| **Security Patch Response** | <1 week | Critical vulnerabilities addressed within 7 days |
| **Bug Fix Response** | <2 weeks | Non-critical bugs fixed within 2 weeks of discovery |
| **Content Update Frequency** | Weekly | New content (blog, projects) published at least weekly during active periods |
| **GitHub Scan Execution** | Weekly | Auto-scan runs every week |

**SUP-10007: Planned Downtime**

- **Scheduled Maintenance:** Minimal planned downtime (Vercel handles platform maintenance)
- **Major Updates:** May cause brief downtime (<5 minutes) during deployment
- **Notification:** No formal notification process for personal site; downtime should be transparent to users

---

## 11. Future Considerations

This section outlines potential enhancements and features that are **explicitly out of scope** for the initial release but may be considered for future iterations.

**FUT-11001: Advanced AI Features**
- **AI-Powered Resume Tailoring:** Generate customized versions of CV based on job description input
- **Interview Preparation Chat:** Practice interview questions with AI based on portfolio content
- **Skill Gap Analysis:** AI analyzes current projects vs. desired roles and suggests learning areas

**FUT-11002: Enhanced Interactivity**
- **3D Graphics/Animations:** Interactive 3D visualizations for projects (Three.js, WebGL)
- **Live Coding Demos:** Embedded code playgrounds (CodeSandbox, StackBlitz)
- **Video Introductions:** Personal introduction videos on homepage

**FUT-11003: Advanced Analytics**
- **Heatmaps:** Visual heatmaps of user interactions (Hotjar, Microsoft Clarity)
- **A/B Testing:** Test different layouts, CTAs, content presentations
- **Conversion Funnel Analysis:** Detailed tracking of recruiter journey

**FUT-11004: Content Features**
- **Newsletter Subscription:** Email list for blog updates
- **RSS Feed:** Syndication feed for blog content
- **Comments on Blog Posts:** Community engagement (Disqus, Giscus)
- **Related Posts Algorithm:** ML-based related content recommendations

**FUT-11005: Internationalization**
- **Multi-Language Support:** Translate portfolio content into multiple languages
- **Locale-Specific Content:** Different CV versions for different regions

**FUT-11006: CMS Integration**
- **Headless CMS:** Integrate with Contentful, Sanity, or Strapi for easier content management
- **Admin Dashboard:** Custom admin interface for managing projects, blog posts, CV

**FUT-11007: Expanded AI Training**
- **GitHub Issue/PR Analysis:** Train chat on GitHub issues and PRs for deeper project insights
- **LinkedIn Integration:** Pull and summarize LinkedIn endorsements and recommendations
- **Testimonials Aggregation:** Collect and display testimonials from colleagues

**FUT-11008: Performance Enhancements**
- **Service Worker/PWA:** Progressive Web App with offline support
- **Partial Prerendering:** Next.js partial prerendering for dynamic sections
- **Edge Rendering:** Leverage edge functions for faster global response times

**FUT-11009: Accessibility Enhancements**
- **WCAG 2.1 AAA Compliance:** Exceed AA and achieve AAA level
- **Voice Navigation:** Voice commands for hands-free navigation
- **High Contrast Mode Toggle:** User-selectable high contrast theme

**FUT-11010: Integration Features**
- **Calendar Integration:** Schedule interviews or calls directly from portfolio (Calendly)
- **Live Availability Status:** Show current availability for work
- **Project Status Updates:** Live project status from GitHub (open PRs, recent commits)

---

## 12. Appendix

### 12.1 Glossary

Refer to Section 1.4 for Definitions and Acronyms.

### 12.2 Requirements Traceability Matrix

A traceability matrix mapping requirements to user stories and test cases will be maintained separately in the project repository (e.g., `/docs/traceability-matrix.xlsx`).

**Sample Structure:**

| Requirement ID | Requirement Description | User Story | Test Case ID | Priority | Status |
|----------------|-------------------------|------------|--------------|----------|--------|
| REQ-0001 | SPA Architecture | US-001, US-009 | TC-001 | HIGH | Pending |
| REQ-0200 | Project Grid Display | US-001 | TC-020 | HIGH | Pending |
| REQ-0800 | Chat Interface Display | US-012 | TC-080 | HIGH | Pending |

### 12.3 Assumptions and Dependencies

**Assumptions:**
1. Portfolio owner has a GitHub account with public repositories
2. Portfolio owner has access to LLM API (OpenAI or Anthropic)
3. Portfolio owner has a domain name for the portfolio (or will use Vercel subdomain)
4. Target audience (recruiters, hiring managers) have modern browsers and internet access
5. Content (blog posts, project descriptions) will be authored in English
6. Portfolio owner has basic technical skills to manage deployments and content

**Dependencies:**
1. **GitHub API Availability:** Project scanner depends on GitHub API uptime and rate limits
2. **LLM API Availability:** Chat and content generation depend on LLM provider uptime
3. **Vector Database Availability:** Chat RAG system depends on vector database uptime
4. **Hosting Platform (Vercel):** Site availability depends on Vercel platform reliability
5. **Third-Party Libraries:** Functionality depends on continued maintenance of Next.js, React, and other dependencies
6. **Browser Support:** User experience depends on users having supported browsers

### 12.4 Risks and Mitigation Strategies

| Risk | Likelihood | Impact | Mitigation Strategy |
|------|------------|--------|---------------------|
| **LLM API Cost Overrun** | Medium | High | Implement strict rate limiting; monitor usage; set budget alerts; use caching |
| **AI-Generated Content Inaccuracy** | High | Medium | Require manual review before publication; implement quality checks; allow manual overrides |
| **GitHub API Rate Limit** | Medium | Medium | Cache repository data; implement exponential backoff; use GraphQL for efficient queries |
| **Vector Database Costs** | Medium | Medium | Optimize chunk size and indexing strategy; monitor query volume; consider self-hosted option |
| **Poor Chat Response Quality** | Medium | High | Comprehensive testing; prompt engineering; fallback to generic responses; collect feedback |
| **Performance Degradation** | Low | High | Continuous monitoring; Lighthouse CI in pipeline; optimize images and code splitting |
| **Security Vulnerability** | Low | High | Regular dependency updates; security audits; follow OWASP best practices |
| **Accessibility Compliance Gaps** | Medium | Medium | Automated testing in CI; manual testing with assistive tech; accessibility-first development |
| **Browser Compatibility Issues** | Low | Medium | Cross-browser testing in QA; use widely supported features; graceful degradation |
| **Content Staleness** | Medium | Low | Automated GitHub scanning; reminder system for content updates; last-updated dates |

### 12.5 Open Questions

Questions to be resolved during development:

1. **LLM Provider Selection:** OpenAI (GPT-4) vs. Anthropic (Claude) vs. open-source model?
   - **Considerations:** Cost, quality, latency, terms of service

2. **Vector Database Selection:** Pinecone vs. Weaviate vs. Supabase pgvector?
   - **Considerations:** Cost, ease of setup, performance, scalability

3. **PDF Generation Method:** react-pdf/renderer vs. Puppeteer vs. server-side library?
   - **Considerations:** ATS compatibility, performance, ease of maintenance

4. **Content Storage:** Git-committed files vs. headless CMS vs. database?
   - **Decision:** Start with Git-committed files for simplicity, migrate to CMS if needed

5. **GitHub Scanner Scheduling:** Vercel Cron Jobs vs. GitHub Actions vs. external service?
   - **Considerations:** Reliability, cost, ease of setup

6. **Authentication for Admin Functions:** Simple token-based auth vs. OAuth vs. no auth (trust deployment security)?
   - **Considerations:** Security vs. complexity for single-user application

7. **Analytics Platform:** Google Analytics vs. Plausible vs. Fathom vs. self-hosted?
   - **Considerations:** Privacy, GDPR compliance, cost, features

8. **Error Tracking:** Sentry vs. LogRocket vs. built-in Vercel monitoring?
   - **Considerations:** Features, cost, ease of setup

### 12.6 Document Change Log

| Version | Date | Author | Changes |
|---------|------|--------|---------|
| 1.0 | 2026-01-07 | Requirements Analyst | Initial comprehensive requirements specification |

### 12.7 Approval Signatures

**Portfolio Owner:** ___________________________ Date: ___________

**Technical Lead (if applicable):** ___________________________ Date: ___________

---

## Document Metadata

- **Total Functional Requirements:** 80+ (REQ-0001 through REQ-1003)
- **Total Non-Functional Requirements:** 21 (NFR-5001 through NFR-5021)
- **Total User Stories:** 17 (US-001 through US-017)
- **Total Use Cases:** 3 detailed use cases
- **Document Length:** ~15,000 words
- **Estimated Reading Time:** 60 minutes

---

**End of Requirements Specification Document**
