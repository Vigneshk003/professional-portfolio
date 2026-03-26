# Implementation Plan: Angular Portfolio

## Overview

Build a single-page personal portfolio website using Angular 19+ with standalone components and Tailwind CSS. Implementation proceeds incrementally: project scaffolding → data models → scroll service → individual section components → responsive styling → testing. Each task builds on the previous, ensuring no orphaned code.

## Tasks

- [x] 1. Scaffold Angular project and configure Tailwind CSS
  - [x] 1.1 Generate a new Angular 19+ project with standalone app configuration (no NgModules)
    - Initialize via Angular CLI with `--standalone` flag
    - Verify `app.config.ts` uses `provideRouter` and `provideZoneChangeDetection`
    - Add `scroll-behavior: smooth` to the `html` element in `styles.css`
    - _Requirements: 8.1, 8.4_
  - [x] 1.2 Install and configure Tailwind CSS v3+
    - Install `tailwindcss`, `postcss`, `autoprefixer`
    - Create `tailwind.config.js` with content paths pointing to `src/**/*.{html,ts}`
    - Add Tailwind directives (`@tailwind base; @tailwind components; @tailwind utilities;`) to `styles.css`
    - Configure dark-themed color palette and font family in Tailwind config
    - _Requirements: 7.1, 7.3_

- [x] 2. Create data models and static placeholder data
  - [x] 2.1 Define TypeScript interfaces in `src/app/data/portfolio-data.ts`
    - Create interfaces: `NavLink`, `StatCard`, `HeroData`, `SkillCategory`, `Project`, `ContactLink`, `FooterData`, `PortfolioData`
    - _Requirements: 8.3_
  - [x] 2.2 Populate `PORTFOLIO_DATA` constant with placeholder content
    - 4 nav links (Home, Skills, Projects, Contact)
    - Hero data with name, title, bio, photo URL, and 4 stats
    - 4 skill categories with 5-8 skills each (Frontend Development, Backend and APIs, Testing and Tools, AI and Emerging Tech)
    - 4 projects with title, company, tech tags, description, and 2-3 achievements each
    - 3 contact links (email, LinkedIn, Instagram)
    - Footer data with owner name and social links
    - _Requirements: 1.2, 2.1, 2.5, 3.2, 4.6, 5.1, 6.1, 6.2, 8.3_

- [x] 3. Implement ScrollService
  - [x] 3.1 Create `src/app/services/scroll.service.ts`
    - Injectable service with `providedIn: 'root'`
    - Inject `ViewportScroller`
    - Implement `scrollTo(sectionId: string): void` using `ViewportScroller.scrollToAnchor()`
    - Set scroll offset to account for fixed navbar height
    - Silently no-op if section ID not found
    - _Requirements: 1.3, 8.4_

- [x] 4. Implement NavbarComponent
  - [x] 4.1 Create `src/app/components/navbar/navbar.component.ts` as a standalone component
    - Render logo text and 4 navigation links from `PORTFOLIO_DATA.navLinks`
    - Inject `ScrollService` and call `scrollTo(sectionId)` on link click
    - Implement `isMobileMenuOpen` state toggle for hamburger menu
    - Use `@if` for conditional mobile menu rendering
    - Apply `fixed top-0 w-full z-50` positioning via Tailwind
    - Hide nav links and show hamburger icon below `md:` breakpoint
    - Add `<nav>` landmark with `aria-label="Main navigation"`, `aria-expanded` and `aria-controls` on hamburger button
    - _Requirements: 1.2, 1.3, 1.4, 1.5, 1.6_
  - [ ]\* 4.2 Write property test for navigation link scroll (Property 1)
    - **Property 1: Navigation link click triggers scroll to correct section**
    - Generate arbitrary `NavLink[]` arrays with fast-check, simulate click on each, assert `ScrollService.scrollTo` called with matching `sectionId`
    - **Validates: Requirements 1.3**
  - [ ]\* 4.3 Write property test for hamburger toggle idempotency (Property 2)
    - **Property 2: Hamburger menu toggle is idempotent over two clicks**
    - Generate arbitrary boolean initial states with fast-check, toggle twice, assert state returns to initial value
    - **Validates: Requirements 1.5**
  - [ ]\* 4.4 Write unit tests for NavbarComponent
    - Test logo text and 4 nav links render
    - Test fixed positioning class is present
    - Test hamburger button toggles mobile menu visibility
    - _Requirements: 1.2, 1.4, 1.5, 1.6_

- [x] 5. Checkpoint - Verify navbar and scroll service
  - Ensure all tests pass, ask the user if questions arise.

- [x] 6. Implement HeroComponent
  - [x] 6.1 Create `src/app/components/hero/hero.component.ts` as a standalone component
    - Import `PORTFOLIO_DATA.hero` for profile data
    - Render profile photo (circular with border), name, title, bio paragraph
    - Render two CTA buttons: "View Projects" → `scrollTo('projects')`, "Get in Touch" → `scrollTo('contact')`
    - Render 4 Stats Cards using `@for` loop over `hero.stats`
    - Two-column layout on `md:` (photo left, text right), stacked on mobile
    - Stats grid: horizontal row on desktop, 2×2 on tablet, stacked on mobile
    - _Requirements: 2.1, 2.2, 2.3, 2.4, 2.5, 2.6_
  - [ ]\* 6.2 Write property test for stats card rendering (Property 3)
    - **Property 3: Stats cards render both value and label**
    - Generate arbitrary `StatCard[]` arrays with fast-check, render hero component, assert each card's value and label text appear in DOM
    - **Validates: Requirements 2.5**
  - [ ]\* 6.3 Write unit tests for HeroComponent
    - Test profile photo, name, title, bio render
    - Test 2 CTA buttons with correct labels
    - Test "View Projects" click calls `scrollTo('projects')`
    - Test "Get in Touch" click calls `scrollTo('contact')`
    - _Requirements: 2.1, 2.2, 2.3, 2.4_

- [x] 7. Implement SkillsComponent
  - [x] 7.1 Create `src/app/components/skills/skills.component.ts` as a standalone component
    - Import `PORTFOLIO_DATA.skillCategories`
    - Render "Skills" section heading
    - Render 4 category groups, each with category name and flex-wrap container of skill badges
    - Skill badges styled as pills: `rounded-full bg-slate-700 text-sm px-3 py-1`
    - `md:grid-cols-2` grid for categories, single-column on mobile
    - _Requirements: 3.1, 3.2, 3.3, 3.4, 3.5_
  - [ ]\* 7.2 Write property test for skill badge rendering (Property 4)
    - **Property 4: All skills render as badges within their category**
    - Generate arbitrary `SkillCategory[]` arrays with fast-check, render skills component, assert every skill string appears as a badge element
    - **Validates: Requirements 3.3**
  - [ ]\* 7.3 Write unit tests for SkillsComponent
    - Test "Skills" heading renders
    - Test 4 category names render
    - Test responsive layout classes present
    - _Requirements: 3.1, 3.2, 3.4, 3.5_

- [x] 8. Implement ProjectsComponent
  - [x] 8.1 Create `src/app/components/projects/projects.component.ts` as a standalone component
    - Import `PORTFOLIO_DATA.projects`
    - Render "Projects" section heading
    - Render project cards in `md:grid-cols-2` grid using `@for` loop
    - Each card: title (h3), company name, tech tags (flex-wrap badges), description paragraph, achievement bullet list (`<ul>`)
    - Dark card background with subtle border/shadow, rounded corners, hover elevation effect
    - Single-column on mobile, two-column on `md:`
    - _Requirements: 4.1, 4.2, 4.3, 4.4, 4.5, 4.6_
  - [ ]\* 8.2 Write property test for project card fields (Property 5)
    - **Property 5: Project cards render all required fields**
    - Generate arbitrary `Project[]` arrays with fast-check, render projects component, assert each card contains title, company, tech tags, description, and achievements
    - **Validates: Requirements 4.2, 4.3**
  - [ ]\* 8.3 Write unit tests for ProjectsComponent
    - Test "Projects" heading renders
    - Test minimum 4 project cards render
    - Test responsive layout classes present
    - _Requirements: 4.1, 4.4, 4.5, 4.6_

- [x] 9. Checkpoint - Verify all section components
  - Ensure all tests pass, ask the user if questions arise.

- [x] 10. Implement ContactComponent
  - [x] 10.1 Create `src/app/components/contact/contact.component.ts` as a standalone component
    - Import `PORTFOLIO_DATA.contactHeading`, `contactDescription`, and `contactLinks`
    - Render section heading, descriptive paragraph
    - Render 3 contact links: email (`mailto:` href), LinkedIn (`target="_blank"`), Instagram (`target="_blank"`)
    - External links include `rel="noopener noreferrer"` and visually hidden "opens in new tab" text
    - Icon + text styling with hover color transition
    - _Requirements: 5.1, 5.2, 5.3_
  - [ ]\* 10.2 Write property test for external link attributes (Property 6)
    - **Property 6: External links open in a new browser tab**
    - Generate arbitrary `ContactLink[]` arrays with external URLs using fast-check, render contact component, assert each external link has `target="_blank"` and `rel="noopener noreferrer"`
    - **Validates: Requirements 5.3, 6.3**
  - [ ]\* 10.3 Write unit tests for ContactComponent
    - Test heading, description, and 3 links render
    - Test email link has `mailto:` href
    - _Requirements: 5.1, 5.2_

- [x] 11. Implement FooterComponent
  - [x] 11.1 Create `src/app/components/footer/footer.component.ts` as a standalone component
    - Import `PORTFOLIO_DATA.footer`
    - Render copyright notice with dynamic year (`new Date().getFullYear()`) and owner name
    - Render 3 social icon links (LinkedIn, Instagram, Email)
    - External links have `target="_blank"`, `rel="noopener noreferrer"`, and `aria-label` for icon-only links
    - _Requirements: 6.1, 6.2, 6.3_
  - [ ]\* 11.2 Write unit tests for FooterComponent
    - Test copyright with current year and owner name
    - Test 3 social icon links render
    - Test external links have `target="_blank"` attribute
    - _Requirements: 6.1, 6.2, 6.3_

- [x] 12. Wire AppComponent and compose full layout
  - [x] 12.1 Update `src/app/app.component.ts` to import and compose all section components
    - Import all 6 standalone components (Navbar, Hero, Skills, Projects, Contact, Footer)
    - Compose template: `<app-navbar />`, `<main>` with section components each having `id` attributes (home, skills, projects, contact), `<app-footer />`
    - Apply global dark background and font family via Tailwind classes
    - Add top padding to `<main>` to offset fixed navbar
    - _Requirements: 1.1, 8.2_
  - [ ]\* 12.2 Write unit tests for AppComponent
    - Verify all 6 section components are present in the rendered template
    - Verify each component has `standalone: true`
    - Verify no `HttpClient` injection in any component
    - _Requirements: 1.1, 8.2, 8.3_

- [x] 13. Apply responsive styling and visual polish
  - [x] 13.1 Refine Tailwind styles across all components for responsive behavior
    - Verify single-column layouts below 768px, multi-column at `md:` and above
    - Ensure consistent color palette, font family, and spacing scale
    - Apply visual hierarchy through font size, weight, and color contrast
    - Verify minimum 4.5:1 contrast ratio for body text and 3:1 for large text
    - Test layout renders correctly from 320px to 1920px viewport widths
    - _Requirements: 7.1, 7.2, 7.3, 7.4, 7.5_

- [x] 14. Final checkpoint - Ensure all tests pass
  - Ensure all tests pass, ask the user if questions arise.

## Notes

- Tasks marked with `*` are optional and can be skipped for faster MVP
- Each task references specific requirements for traceability
- Checkpoints ensure incremental validation
- Property tests use fast-check and validate universal correctness properties from the design document
- Unit tests use Jasmine/Karma (Angular CLI default)
- All components are standalone (no NgModules) per Angular 19+ best practices
- Static data in `portfolio-data.ts` eliminates backend dependencies
