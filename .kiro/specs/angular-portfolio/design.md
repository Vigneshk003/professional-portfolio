# Design Document: Angular Portfolio

## Overview

This design describes a single-page personal portfolio website built with Angular 19+ and Tailwind CSS. The application uses standalone Angular components for each major section, static placeholder data, and smooth-scroll navigation. The layout follows a classic top-to-bottom structure: fixed navigation bar, hero section, skills section, projects section, contact section, and footer. The design prioritizes a professional, polished aesthetic with strong visual hierarchy, responsive behavior from 320px to 1920px, and accessibility-compliant color contrast.

The reference design (https://portfolio.jpdev.workers.dev/) informs the visual direction: dark-themed backgrounds, clean sans-serif typography, generous whitespace, subtle card elevations, and accent color highlights for interactive elements.

## Architecture

The application is a standard Angular 19+ SPA bootstrapped with the Angular CLI. It uses:

- **Standalone components** for each section (no NgModules)
- **Tailwind CSS v3+** for utility-first styling (configured via `tailwind.config.js`)
- **Angular Router** with fragment navigation for smooth scrolling between sections
- **Static data files** (TypeScript constants) for all placeholder content
- **No backend or external API calls** in the first iteration

### High-Level Architecture

```mermaid
graph TD
    A[AppComponent] --> B[NavbarComponent]
    A --> C[HeroComponent]
    A --> D[SkillsComponent]
    A --> E[ProjectsComponent]
    A --> F[ContactComponent]
    A --> G[FooterComponent]

    H[portfolio-data.ts] --> C
    H --> D
    H --> E
    H --> F
    H --> G

    style A fill:#1e293b,stroke:#38bdf8,color:#f8fafc
    style B fill:#334155,stroke:#38bdf8,color:#f8fafc
    style C fill:#334155,stroke:#38bdf8,color:#f8fafc
    style D fill:#334155,stroke:#38bdf8,color:#f8fafc
    style E fill:#334155,stroke:#38bdf8,color:#f8fafc
    style F fill:#334155,stroke:#38bdf8,color:#f8fafc
    style G fill:#334155,stroke:#38bdf8,color:#f8fafc
    style H fill:#0f172a,stroke:#a78bfa,color:#f8fafc
```

### Scrolling Strategy

Smooth scrolling is implemented via `ViewportScroller.scrollToAnchor()` combined with CSS `scroll-behavior: smooth` on the `html` element. Each section has an `id` attribute matching the navigation link fragment. The navbar links use `(click)` handlers that call a shared scroll service method rather than Angular Router fragment navigation, keeping the URL clean and avoiding full route changes.

### Responsive Breakpoints

| Breakpoint | Tailwind Prefix        | Behavior                                                  |
| ---------- | ---------------------- | --------------------------------------------------------- |
| < 768px    | default (mobile-first) | Single-column layouts, hamburger menu, stacked hero       |
| ≥ 768px    | `md:`                  | Two-column grids, horizontal nav links, side-by-side hero |
| ≥ 1024px   | `lg:`                  | Wider content containers, larger typography               |
| ≥ 1280px   | `xl:`                  | Max-width container centering, optimal reading width      |

## Components and Interfaces

### 1. AppComponent (Root)

- **Selector:** `app-root`
- **Responsibility:** Composes all section components in vertical order. Applies global layout styles (dark background, font family).
- **Template structure:**
  ```html
  <app-navbar />
  <main>
    <app-hero id="home" />
    <app-skills id="skills" />
    <app-projects id="projects" />
    <app-contact id="contact" />
  </main>
  <app-footer />
  ```

### 2. NavbarComponent

- **Selector:** `app-navbar`
- **Inputs:** None (reads section IDs from static config)
- **State:**
  - `isMobileMenuOpen: boolean` — toggles mobile dropdown visibility
- **Behavior:**
  - Renders logo text and nav links (Home, Skills, Projects, Contact)
  - On link click: calls `scrollToSection(sectionId: string)` using `ViewportScroller`
  - On hamburger click: toggles `isMobileMenuOpen`
  - Fixed positioning via Tailwind `fixed top-0 w-full z-50`
  - Mobile menu uses `@if` conditional rendering with Tailwind transition classes
- **Accessibility:** Nav links use `<nav>` landmark, `aria-label="Main navigation"`, hamburger button has `aria-expanded` and `aria-controls`

### 3. HeroComponent

- **Selector:** `app-hero`
- **Inputs:** None (imports data from `portfolio-data.ts`)
- **Displays:**
  - Profile photo (circular, bordered), name, professional title, bio paragraph
  - Two CTA buttons: "View Projects" → scrolls to `#projects`, "Get in Touch" → scrolls to `#contact`
  - Four Stats Cards in a horizontal row (grid on desktop, 2×2 on tablet, stacked on mobile)
- **Stats Card sub-template:** Inline `@for` loop rendering each stat as a card with value + label
- **Layout:** Two-column on `md:` (photo left, text right), single-column stacked on mobile

### 4. SkillsComponent

- **Selector:** `app-skills`
- **Inputs:** None (imports data from `portfolio-data.ts`)
- **Displays:**
  - Section heading "Skills"
  - Four category groups, each with a category name and a flex-wrap container of Skill Badges
- **Skill Badge:** Rendered as `<span>` with Tailwind classes for pill/tag styling (rounded-full, bg-slate-700, text-sm, px-3 py-1)
- **Layout:** `md:grid-cols-2` grid for categories, single-column on mobile

### 5. ProjectsComponent

- **Selector:** `app-projects`
- **Inputs:** None (imports data from `portfolio-data.ts`)
- **Displays:**
  - Section heading "Projects"
  - Project Cards in a `md:grid-cols-2` grid
- **Project Card sub-template:** Each card contains:
  - Project title (h3), company name (subtitle), tech tags (flex-wrap badges), description paragraph, achievement bullet list (`<ul>`)
- **Card styling:** Dark card background, subtle border or shadow, rounded corners, hover elevation effect
- **Layout:** Two-column grid on `md:`, single-column on mobile

### 6. ContactComponent

- **Selector:** `app-contact`
- **Inputs:** None (imports data from `portfolio-data.ts`)
- **Displays:**
  - Section heading, descriptive paragraph
  - Contact links: email (`mailto:` href), LinkedIn (external, `target="_blank"`), Instagram (external, `target="_blank"`)
- **Link styling:** Icon + text, hover color transition
- **Accessibility:** External links include `rel="noopener noreferrer"` and visually hidden text indicating "opens in new tab"

### 7. FooterComponent

- **Selector:** `app-footer`
- **Inputs:** None (imports data from `portfolio-data.ts`)
- **Displays:**
  - Copyright notice with dynamic year (`new Date().getFullYear()`) and owner name
  - Social icon links (LinkedIn, Instagram, Email)
- **Accessibility:** Links include `aria-label` for icon-only links

### 8. ScrollService

- **Type:** Injectable service (`providedIn: 'root'`)
- **Methods:**
  - `scrollTo(sectionId: string): void` — uses `ViewportScroller.scrollToAnchor(sectionId)` with an offset for the fixed navbar height
- **Usage:** Injected into NavbarComponent, HeroComponent for CTA button clicks

## Data Models

All data is defined as TypeScript interfaces and exported as constants from `src/app/data/portfolio-data.ts`. No backend or API calls are needed.

### Interfaces

```typescript
export interface NavLink {
  label: string; // Display text (e.g., "Home", "Skills")
  sectionId: string; // Target section ID for scrolling (e.g., "home", "skills")
}

export interface StatCard {
  value: string; // Metric value (e.g., "8+", "50+")
  label: string; // Descriptive label (e.g., "Years Experience", "Projects Delivered")
}

export interface HeroData {
  name: string;
  title: string;
  bio: string;
  photoUrl: string; // Path to profile photo asset
  stats: StatCard[];
}

export interface SkillCategory {
  name: string; // Category name (e.g., "Frontend Development")
  skills: string[]; // List of skill names
}

export interface Project {
  title: string;
  company: string;
  techTags: string[];
  description: string;
  achievements: string[];
}

export interface ContactLink {
  type: "email" | "linkedin" | "instagram";
  label: string;
  url: string; // mailto: for email, https:// for social
  icon: string; // Icon identifier or SVG path
}

export interface FooterData {
  ownerName: string;
  socialLinks: ContactLink[];
}

export interface PortfolioData {
  navLinks: NavLink[];
  hero: HeroData;
  skillCategories: SkillCategory[];
  projects: Project[];
  contactHeading: string;
  contactDescription: string;
  contactLinks: ContactLink[];
  footer: FooterData;
}
```

### Placeholder Data Structure

The `PORTFOLIO_DATA` constant implements `PortfolioData` with:

- **navLinks:** 4 entries (Home, Skills, Projects, Contact)
- **hero.stats:** 4 StatCard entries with placeholder metrics
- **skillCategories:** 4 categories with 5-8 skills each:
  - Frontend Development: Angular, TypeScript, JavaScript, HTML5, CSS3, Tailwind CSS, RxJS, NgRx
  - Backend and APIs: Node.js, Express, Python, REST APIs, GraphQL
  - Testing and Tools: Jest, Cypress, Git, Docker, CI/CD, Webpack
  - AI and Emerging Tech: OpenAI API, LangChain, Prompt Engineering, RAG, Vector DBs
- **projects:** 4 Project entries with placeholder titles, companies, tech tags, descriptions, and 2-3 achievements each
- **contactLinks:** 3 entries (email, LinkedIn, Instagram)
- **footer.socialLinks:** 3 entries matching contactLinks

### File Structure

```
src/
├── app/
│   ├── components/
│   │   ├── navbar/
│   │   │   └── navbar.component.ts      # Standalone component (template + styles inline or co-located)
│   │   ├── hero/
│   │   │   └── hero.component.ts
│   │   ├── skills/
│   │   │   └── skills.component.ts
│   │   ├── projects/
│   │   │   └── projects.component.ts
│   │   ├── contact/
│   │   │   └── contact.component.ts
│   │   └── footer/
│   │       └── footer.component.ts
│   ├── services/
│   │   └── scroll.service.ts
│   ├── data/
│   │   └── portfolio-data.ts            # Interfaces + PORTFOLIO_DATA constant
│   ├── app.component.ts
│   └── app.config.ts
├── assets/
│   └── images/
│       └── profile.jpg                  # Placeholder profile photo
├── styles.css                           # Tailwind directives (@tailwind base, components, utilities)
└── index.html
```

## Correctness Properties

_A property is a characteristic or behavior that should hold true across all valid executions of a system — essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees._

### Property 1: Navigation link click triggers scroll to correct section

_For any_ navigation link in the nav links data, clicking that link should invoke the scroll service with the `sectionId` matching that link's target section.

**Validates: Requirements 1.3**

### Property 2: Hamburger menu toggle is idempotent over two clicks

_For any_ initial state of the mobile menu (open or closed), clicking the hamburger button twice should return the menu to its original visibility state.

**Validates: Requirements 1.5**

### Property 3: Stats cards render both value and label

_For any_ array of `StatCard` data, the hero component should render exactly one card per stat entry, and each rendered card should contain both the stat's `value` text and its `label` text.

**Validates: Requirements 2.5**

### Property 4: All skills render as badges within their category

_For any_ array of `SkillCategory` data, every skill string within each category should appear as a badge element in the rendered output under its parent category group.

**Validates: Requirements 3.3**

### Property 5: Project cards render all required fields

_For any_ array of `Project` data, the projects component should render exactly one card per project, and each card should contain the project's title, company name, all technology tags, description text, and all achievement items.

**Validates: Requirements 4.2, 4.3**

### Property 6: External links open in a new browser tab

_For any_ contact or social media link with an external URL (non-mailto), the rendered anchor element should have `target="_blank"` and `rel="noopener noreferrer"` attributes.

**Validates: Requirements 5.3, 6.3**

## Error Handling

Since this is a static single-page application with no backend calls or user input forms, error scenarios are minimal. The following defensive measures apply:

| Scenario                                    | Handling                                                                                                                    |
| ------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------- |
| Missing profile photo asset                 | Use a CSS fallback background color on the image container; add `alt` text describing the missing photo                     |
| Empty data arrays (skills, projects, stats) | Components use `@if` guards to hide sections with no data rather than rendering empty containers                            |
| Scroll target section not found             | `ScrollService.scrollTo()` silently no-ops if `document.getElementById(sectionId)` returns null                             |
| Invalid external link URL                   | Links are static constants validated at build time; no runtime URL construction                                             |
| JavaScript disabled                         | Tailwind CSS provides base styling; navigation links degrade to standard anchor behavior with `href="#sectionId"` fallbacks |

## Testing Strategy

### Testing Framework

- **Unit / Component tests:** Jasmine + Karma (Angular CLI default) or Jest (if configured)
- **Property-based tests:** [fast-check](https://github.com/dubzzz/fast-check) — the standard PBT library for TypeScript/JavaScript
- **E2E tests (optional, future):** Playwright or Cypress for visual regression

### Unit Tests

Unit tests cover specific examples, edge cases, and structural checks:

- **AppComponent:** Verify all 6 section components are present in the template (Req 1.1)
- **NavbarComponent:** Verify logo text and 4 nav links render (Req 1.2); verify fixed positioning class (Req 1.6); verify hamburger button visible at mobile viewport (Req 1.4)
- **HeroComponent:** Verify profile photo, name, title, bio render (Req 2.1); verify 2 CTA buttons with correct labels (Req 2.2); verify "View Projects" click calls scrollTo('projects') (Req 2.3); verify "Get in Touch" click calls scrollTo('contact') (Req 2.4)
- **SkillsComponent:** Verify "Skills" heading (Req 3.1); verify 4 category names (Req 3.2); verify responsive layout classes (Req 3.4, 3.5)
- **ProjectsComponent:** Verify "Projects" heading (Req 4.1); verify minimum 4 project cards (Req 4.6); verify responsive layout classes (Req 4.4, 4.5)
- **ContactComponent:** Verify heading, description, 3 links (Req 5.1); verify email link has `mailto:` href (Req 5.2)
- **FooterComponent:** Verify copyright with current year and owner name (Req 6.1); verify 3 social icon links (Req 6.2)
- **Standalone check:** Verify each component has `standalone: true` (Req 8.2)
- **No HTTP dependency:** Verify no `HttpClient` injection in any component (Req 8.3)

### Property-Based Tests

Each property test uses fast-check with a minimum of 100 iterations. Each test is tagged with a comment referencing the design property.

- **Property 1 test:** Generate arbitrary `NavLink[]` arrays. For each link, simulate a click and assert `ScrollService.scrollTo` is called with the matching `sectionId`.
  - Tag: `Feature: angular-portfolio, Property 1: Navigation link click triggers scroll to correct section`

- **Property 2 test:** Generate arbitrary boolean initial states for `isMobileMenuOpen`. Toggle twice and assert the state returns to the initial value.
  - Tag: `Feature: angular-portfolio, Property 2: Hamburger menu toggle is idempotent over two clicks`

- **Property 3 test:** Generate arbitrary `StatCard[]` arrays (with random value/label strings). Render the hero component and assert each card's value and label text appear in the DOM.
  - Tag: `Feature: angular-portfolio, Property 3: Stats cards render both value and label`

- **Property 4 test:** Generate arbitrary `SkillCategory[]` arrays (with random category names and skill strings). Render the skills component and assert every skill string appears as a badge element.
  - Tag: `Feature: angular-portfolio, Property 4: All skills render as badges within their category`

- **Property 5 test:** Generate arbitrary `Project[]` arrays (with random titles, companies, tech tags, descriptions, achievements). Render the projects component and assert each card contains all fields.
  - Tag: `Feature: angular-portfolio, Property 5: Project cards render all required fields`

- **Property 6 test:** Generate arbitrary `ContactLink[]` arrays with external URLs. Render the contact/footer components and assert each external link anchor has `target="_blank"` and `rel="noopener noreferrer"`.
  - Tag: `Feature: angular-portfolio, Property 6: External links open in a new browser tab`
