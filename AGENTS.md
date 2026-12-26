# Build a Complete Multi-Page Personal Portfolio Website

Build a **production-quality, fully responsive, multi-page personal portfolio website** for a modern software developer.

This must be a **real multi-page application**, not a single-page landing page disguised as a portfolio. Every major section must have its own route, page layout, content hierarchy, and responsive behavior.

The overall visual direction should feel like a combination of a **premium editorial website + modern developer portfolio + Linear/Vercel-style product design**: extremely clean, restrained, intentional, and polished.

Do not over-design the interface. The attractiveness should come from **typography, spacing, layout, hierarchy, subtle animation, and excellent interaction design**, rather than gradients, oversized illustrations, excessive cards, or decorative graphics.

---

# 1. PRIMARY DESIGN DIRECTION

## Visual Identity

Use an ultra-minimalist aesthetic with:

* Large amounts of whitespace
* Strong typography hierarchy
* Clean geometric layouts
* Sharp alignment
* Subtle borders
* Restrained use of shadows
* Small-radius or near-zero-radius containers where appropriate
* Monochromatic foundation
* One restrained accent color
* Subtle hover and entrance animations
* Editorial-style composition
* Excellent visual rhythm

The website should immediately feel:

**Professional → Technical → Premium → Minimal → Personal**

Avoid making it look like:

* A generic Bootstrap portfolio
* A template marketplace website
* A SaaS dashboard
* A Dribbble-style overly decorative concept
* A page filled with cards
* A page filled with gradients
* A page filled with huge unnecessary illustrations

---

# 2. COLOR SYSTEM

Create a complete color system supporting both light and dark themes.

## Light Mode

Foundation:

* Background: warm white / off-white
* Surface: slightly contrasting white
* Primary text: almost black
* Secondary text: muted gray
* Borders: extremely subtle gray
* Accent: one restrained brand color

## Dark Mode

Foundation:

* Background: near-black / deep charcoal
* Surface: slightly elevated charcoal
* Primary text: off-white
* Secondary text: muted gray
* Borders: subtle dark gray
* Accent: same brand color adjusted for dark mode

The theme must not simply invert colors.

Carefully tune:

* Contrast
* Borders
* Hover states
* Inputs
* Buttons
* Code blocks
* Cards
* Navigation
* Focus rings

Theme switching should be smooth and should not cause layout shifts.

Persist the selected theme.

Respect the user's system preference on first visit.

---

# 3. TYPOGRAPHY

Use a modern professional typeface such as:

* Geist
* Inter
* Plus Jakarta Sans
* Manrope

Use typography rather than decorative UI to establish hierarchy.

Create a clear typographic scale:

* Display
* H1
* H2
* H3
* Body
* Small
* Metadata
* Labels

The hero heading should be visually dominant without occupying the entire screen.

Body text should remain highly readable with controlled line length.

Use different font weights strategically rather than relying on excessive font sizes.

---

# 4. GLOBAL SITE ARCHITECTURE

Build the following routes:

```text
/
 /projects
 /projects/[slug]
 /experience
 /skills
 /blogs
 /blogs/[slug]
 /contact
```

Optional utility pages:

```text
/404
```

The navigation must route to these actual pages.

Do NOT place all portfolio content on the homepage.

The homepage should act as a **high-quality introduction and overview**, while dedicated pages contain the complete information.

---

# 5. GLOBAL HEADER

Create a persistent sticky header.

Desktop:

```text
[Name / Logo]                 Intro Projects Experience Skills Blogs Contact   [Theme]
```

Characteristics:

* Sticky
* Slight backdrop blur
* Extremely subtle bottom border
* Compact height
* Smooth background transition
* Active route indication
* Smooth hover states
* Theme toggle
* No oversized navigation

The active page should have a subtle visual indicator.

Do not use loud pills or giant highlighted navigation items.

## Mobile Navigation

On mobile:

* Replace navigation links with a clean menu button
* Animate menu opening/closing
* Full-height or elegantly contained mobile navigation
* Show all routes
* Include theme toggle
* Clearly display the current page
* Prevent background scrolling while the menu is open
* Close the menu after navigation

The mobile navigation must feel intentionally designed rather than simply hiding desktop links.

---

# 6. HOMEPAGE / INTRO

Route:

```text
/
```

The homepage should be a powerful introduction, not an enormous information dump.

## Hero

Create a refined hero section containing:

Small eyebrow:

```text
Software Developer · Kathmandu, Nepal
```

Main heading:

```text
Hi, I'm [Name].
```

Supporting statement:

```text
I build fast, thoughtful, and scalable digital experiences with modern web technologies.
```

Use a large but controlled headline.

Do not use cliché giant gradient text.

## Primary Actions

Primary:

```text
View My Work →
```

Secondary:

```text
Get in Touch
```

The buttons should be understated and premium.

---

# 7. HOMEPAGE CONTENT SECTIONS

After the hero, include carefully designed preview sections.

## Featured Projects

Display 3–4 selected projects.

Use large editorial-style project previews rather than making every item a tiny card.

Each project should include:

* Project image
* Project number
* Title
* Short description
* Technology
* Category
* View Project link

Example:

```text
01
Project Name

Short project description explaining the problem,
solution, and technical direction.

Next.js · TypeScript · PostgreSQL

View Project →
```

Provide a link to:

```text
/projects
```

---

## Experience Preview

Display the most recent 2–3 positions.

Example:

```text
2026 — Present
Jr. Developer
Company Name

Short description of responsibilities and impact.
```

Provide:

```text
View Full Experience →
```

---

## Skills Preview

Show a carefully selected subset of technologies.

Do not turn this into a giant wall of badges.

Use grouped typography:

```text
Frontend
React · Next.js · TypeScript · Tailwind · Angular

Backend
Node.js · Go · .NET · REST APIs

Data
PostgreSQL · MongoDB · Redis

Tools
Git · Docker · AWS · CI/CD
```

Link to the dedicated Skills page.

---

## Latest Articles

Show 2–3 recent blog posts.

Use a premium editorial list.

Each item should include:

* Date
* Category
* Title
* Read time
* Arrow

Example:

```text
SEP 28, 2026 · 7 MIN READ

Building Better React Applications

A short excerpt explaining what the article covers.

Read article →
```

---

## Contact CTA

End the homepage with a large but minimalist CTA.

Example:

```text
Have an interesting project?

Let's build something useful.

Get in touch →
```

The CTA should visually conclude the homepage without looking like a SaaS conversion section.

---

# 8. PROJECTS PAGE

Route:

```text
/projects
```

Create a dedicated projects archive.

Header:

```text
Selected Work
```

Supporting text:

```text
A collection of projects I've built, contributed to,
and explored across frontend, backend, and full-stack development.
```

## Project Layout

Do not use an identical card grid for every project.

Use a visually interesting responsive editorial layout.

Possible structure:

```text
Featured Project
────────────────────────────────

Large image
Project title
Description
Stack
Links
```

Then:

```text
Project 02
Project 03
Project 04
Project 05
```

Alternate layouts where appropriate.

Each project must support:

* Image
* Title
* Description
* Tech stack
* Year
* Category
* Status
* GitHub link
* Live demo link
* Details link

---

# 9. PROJECT DETAIL PAGE

Route:

```text
/projects/[slug]
```

Each project should have its own detailed page.

Structure:

```text
← Back to Projects

Project Name

Short project introduction

[Large Project Image]

Overview

Problem

Approach

Implementation

Technical Architecture

Challenges

Results / Outcome

Technology Stack

[GitHub] [Live Demo]

Next Project →
```

This page should feel like a **case study**, not simply a larger project card.

Use large typography, generous spacing, image galleries, and clear content hierarchy.

---

# 10. EXPERIENCE PAGE

Route:

```text
/experience
```

Create a highly polished career timeline.

Each position should include:

* Job title
* Company
* Location
* Employment period
* Employment type
* Technologies
* Responsibilities
* Achievements

Use a timeline or editorial list.

Example:

```text
2026 — Present

Jr. Developer
Company Name
Kathmandu, Nepal

• Built ...
• Improved ...
• Integrated ...
• Collaborated ...

React · Next.js · TypeScript
```

Make the timeline responsive.

On mobile, eliminate unnecessary decorative timeline complexity.

---

# 11. SKILLS PAGE

Route:

```text
/skills
```

Create a dedicated technical capabilities page.

Organize skills into clear groups:

```text
Frontend
Backend
Databases
DevOps
Cloud
Testing
Tools
Currently Learning
```

Avoid excessive pill badges.

Use:

* Typography
* Small labels
* Minimal icons
* Skill levels only when meaningful

Do not invent arbitrary percentages such as:

```text
React 95%
```

unless explicitly provided.

Include a section called:

```text
Currently Exploring
```

for technologies being learned.

---

# 12. BLOG PAGE

Route:

```text
/blogs
```

Design this like a premium technical publication.

Header:

```text
Writing
```

Then show articles using an editorial layout.

Each article preview should contain:

* Category
* Title
* Excerpt
* Published date
* Reading time
* Tags
* Arrow

Add subtle hover behavior where the title or arrow moves slightly.

Include filtering or category navigation if useful.

Example categories:

```text
React
Next.js
Frontend
Backend
Architecture
Developer Journey
```

---

# 13. BLOG DETAIL PAGE

Route:

```text
/blogs/[slug]
```

Create a dedicated article reading experience.

Include:

* Article title
* Subtitle
* Author
* Published date
* Reading time
* Cover image
* Table of contents when appropriate
* Article body
* Headings
* Code blocks
* Inline code
* Quotes
* Images
* Related posts
* Previous / next article navigation

The article width should be optimized for reading rather than stretching across the entire desktop screen.

Code blocks should feel polished and work correctly in both themes.

---

# 14. CONTACT PAGE

Route:

```text
/contact
```

Design the contact page as a premium editorial contact experience.

Desktop layout:

```text
Let's Work Together        Contact Form
```

Left side:

```text
Have an idea, project,
or opportunity?

I'd love to hear about it.

Email
email@example.com

Social links
GitHub
LinkedIn
X
```

Right side:

```text
Name
Email
Message

Send Message →
```

Inputs should have:

* Clear labels
* Excellent spacing
* Focus states
* Keyboard navigation
* Validation states
* Error states
* Success state
* Loading state

Do not rely solely on placeholder text.

The form should feel functional rather than decorative.

---

# 15. FOOTER

Create a minimal footer shared across every page.

Include:

```text
[Name]

Built with modern web technologies.

GitHub
LinkedIn
X

© 2026 [Name]
```

Also include subtle navigation links where appropriate.

Keep it visually light.

---

# 16. MICRO-INTERACTIONS

Animations should be subtle and intentional.

Use:

* Fade-up page entrances
* Small hover translations
* Underline animations
* Arrow movement
* Image scaling on project hover
* Navigation transitions
* Theme transition
* Mobile menu animation
* Button interaction feedback

Avoid:

* Excessive parallax
* Bouncing elements
* Large rotating animations
* Constant floating animations
* Distracting background particles
* Scroll hijacking

Animations must never interfere with usability.

Respect:

```text
prefers-reduced-motion
```

---

# 17. PAGE TRANSITIONS

Create smooth transitions when navigating between pages.

Transitions should feel:

* Fast
* Subtle
* Premium

Never create an animation that makes navigation feel slow.

---

# 18. RESPONSIVE DESIGN

The website must be fully responsive across:

```text
320px
375px
425px
768px
1024px
1280px
1440px
1920px
2560px
3840px
```

Design mobile-first.

Do not simply shrink the desktop layout.

Specifically optimize:

### Mobile

* Typography
* Navigation
* Hero composition
* Project layouts
* Timeline
* Forms
* Article reading
* Touch targets

### Tablet

Use intermediate layouts instead of forcing either mobile or desktop.

### Desktop

Take advantage of whitespace and wider compositions.

### 4K

Prevent content from becoming excessively stretched.

Use sensible maximum content widths.

---

# 19. COMPONENT ARCHITECTURE

The implementation must be modular.

Create reusable components such as:

```text
Navbar
MobileMenu
ThemeToggle
Footer
Container
SectionHeader
Button
LinkArrow
ProjectCard
FeaturedProject
ExperienceItem
SkillGroup
ArticleCard
ArticleHeader
ContactForm
SocialLinks
PageTransition
```

Do not duplicate identical UI across pages.

Use shared layout components.

---

# 20. DATA-DRIVEN CONTENT

Do not hardcode repeated project, experience, or article markup inside every page.

Create structured data models.

Example:

```ts
Project
Experience
SkillGroup
BlogPost
SocialLink
```

Render UI from those data structures.

This should make it easy to add:

* New projects
* New jobs
* New blog posts
* New skills

without modifying the layout components.

---

# 21. ACCESSIBILITY

Implement proper accessibility throughout the application.

Include:

* Semantic HTML
* Proper heading hierarchy
* Keyboard navigation
* Visible focus states
* Accessible buttons
* Accessible form labels
* Appropriate ARIA attributes
* Screen-reader-friendly navigation
* Sufficient color contrast
* Reduced-motion support
* Descriptive image alt text

Do not sacrifice accessibility for aesthetics.

---

# 22. INTERACTION STATES

Every interactive component should include complete states.

Buttons:

```text
Default
Hover
Active
Focus
Disabled
Loading
```

Inputs:

```text
Default
Focus
Filled
Error
Disabled
Success
```

Navigation:

```text
Default
Hover
Active
Mobile Open
```

Cards:

```text
Default
Hover
Focus
```

Do not generate components that only look good in the default state.

---

# 23. EMPTY / ERROR / LOADING STATES

Include realistic UI states where necessary.

Examples:

```text
No projects available
No articles available
Blog loading
Contact form submitting
Contact form success
Contact form error
404 page
```

These states should use the same visual language as the rest of the portfolio.

---

# 24. 404 PAGE

Create a custom minimalist 404 page.

Example concept:

```text
404

This page doesn't exist.

← Back Home
```

Keep it elegant rather than humorous or overly animated.

---

# 25. IMAGE DIRECTION

Use project screenshots, website previews, or abstract placeholders where appropriate.

Images should:

* Have consistent aspect ratios
* Use subtle borders
* Avoid excessive rounded corners
* Support dark/light environments
* Lazy-load when appropriate
* Maintain proper object-fit behavior

Do not fill the website with generic stock photography.

For placeholders, create neutral abstract UI compositions rather than random stock photos.

---

# 26. ICONOGRAPHY

Use one consistent icon library.

Recommended:

```text
Lucide
```

Icons should be small and functional.

Do not use icons merely for decoration.

Maintain consistent stroke width and sizing.

---

# 27. TECHNICAL IMPLEMENTATION

Prefer a modern stack such as:

```text
Next.js
React
TypeScript
Tailwind CSS
shadcn/ui
Lucide
```

Use the framework's routing system properly.

The application should contain actual routes rather than simulating pages by swapping sections on one page.

Use reusable layout and component architecture.

Avoid unnecessary dependencies.

Avoid:

```text
any
unknown
massive component files
duplicated markup
hardcoded repeated content
```

Use strong TypeScript types throughout.

---

# 28. CODE QUALITY

The generated application should be:

* Componentized
* Maintainable
* Type-safe
* Responsive
* Accessible
* Easy to extend
* Production-oriented

Keep components focused.

Do not put the entire website into:

```text
page.tsx
```

Do not generate one massive component containing every page.

Use appropriate folders such as:

```text
app/
components/
data/
lib/
types/
public/
```

Adjust the structure naturally to the selected framework.

---

# 29. PERFORMANCE

Prioritize performance from the beginning.

Use:

* Optimized images
* Lazy loading
* Proper code splitting
* Minimal client-side JavaScript
* Server rendering where appropriate
* Avoid unnecessary effects
* Avoid unnecessary state
* Avoid unnecessary dependencies

Do not add animations that significantly impact performance.

---

# 30. SEO

IMPORTANT:

Do **not** implement SEO configuration yet.

Do not add:

* Metadata configuration
* Meta descriptions
* Open Graph metadata
* Twitter cards
* Sitemap
* Robots configuration
* Structured data
* SEO helper libraries

SEO will be implemented separately later.

Keep the page structure semantic so SEO can easily be added later.

---

# 31. CONTENT

Use realistic developer portfolio content rather than generic lorem ipsum.

Create believable example content for:

* Projects
* Experience
* Skills
* Blog posts
* Contact information

However, clearly structure the data so all personal information can easily be replaced.

Do not invent certifications, employment history, clients, or achievements that imply real-world facts.

Use placeholders where necessary:

```text
[Name]
[Email]
[Company]
[Project]
```

---

# 32. HOMEPAGE VISUAL HIERARCHY

The final homepage should roughly feel like:

```text
────────────────────────────────

Navigation

────────────────────────────────


Small Eyebrow

Hi, I'm [Name].

Short developer introduction.

[View Work] [Get in Touch]


Featured Work

Large project
Project
Project


Experience Preview

Recent Experience


Technical Skills

Frontend · Backend · Tools


Latest Writing

Article
Article
Article


Let's build something useful.

Get in touch →


Footer

────────────────────────────────
```

Do not make every section look like a collection of boxed cards.

Allow sections to breathe.

---

# 33. DESIGN DETAILS THAT MATTER

Pay special attention to:

* 8px spacing rhythm
* Consistent vertical spacing
* Maximum content width
* Line height
* Text measure
* Alignment
* Border opacity
* Focus states
* Button proportions
* Icon sizing
* Image ratios
* Mobile spacing
* Section transitions

The design should look polished even when no images are present.

---

# 34. ANTI-PATTERNS TO AVOID

Do NOT generate:

* One giant homepage containing everything
* Generic template-like sections
* Excessive rounded cards
* Excessive glassmorphism
* Huge gradients
* Neon colors
* Excessive shadows
* Giant animated backgrounds
* Random blobs
* Stock photography
* Fake testimonials
* Fake statistics
* Fake client logos
* Fake achievements
* Arbitrary skill percentages
* Excessive badges
* Inconsistent spacing
* Poor mobile layouts
* Tiny unreadable text
* Navigation that does not actually route
* Placeholder UI that looks unfinished

---

# 35. IMPORTANT GENERATION REQUIREMENT

This is a **complete portfolio application**, not a visual concept.

The generated result must include:

1. Multiple actual routes
2. Shared global navigation
3. Shared footer
4. Dedicated project pages
5. Dedicated blog pages
6. Responsive layouts
7. Dark/light themes
8. Reusable components
9. Structured data
10. Interactive states
11. Accessibility
12. Mobile navigation
13. Custom 404 page
14. Realistic placeholder content
15. Production-quality visual polish

Do not stop after creating the homepage.

Build the **entire website architecture and all primary pages**.

Every navigation item must lead to a real page.

Every project card should lead to a project detail page.

Every blog preview should lead to an article page.

The final result should feel like a **complete personal portfolio product**, not a single static landing page.

---

# FINAL DESIGN TARGET

The finished website should feel like:

> **A senior designer created a minimalist editorial portfolio for a modern software engineer.**

It should be:

**Minimal without being empty.
Professional without being corporate.
Technical without being visually boring.
Modern without following short-lived design trends.
Animated without being distracting.
Personal without being gimmicky.**

Prioritize **layout, typography, spacing, responsiveness, usability, and interaction quality** above decorative elements.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
