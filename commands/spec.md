This prompt is designed for a high-end coding agent (like **Cursor, Windsurf, or GitHub Copilot Workspace**). It translates the PRD into specific technical instructions, file structures, and logic patterns.

***

# Prompt for Coding Agent: Enterprise Portfolio Implementation

**Role:** Act as an expert Senior Frontend Engineer and UI/UX Designer specializing in Next.js, Tailwind CSS, and Framer Motion.

**Objective:** Build a high-performance, cinematic landing page for "John Doe," a Senior Game Developer with 10 years of Unreal Engine experience. The site must be enterprise-grade, conversion-focused, and optimized for Vercel.

**Tech Stack:**
- **Framework:** Next.js 14+ (App Router)
- **Styling:** Tailwind CSS
- **Animations:** Framer Motion (for scroll-linked effects)
- **Components:** Shadcn/UI (Button, Card, Input)
- **Icons:** Lucide React
- **Testing:** Playwright
- **Deployment:** Vercel

---

### 1. Visual Design System (Reference: `style.png` logic)
- **Theme:** Strict Dark Mode.
- **Palette:** 
  - Background: `#050505` (Pure Dark)
  - Secondary: `#111111` (Cards/Sections)
  - Accent: `#3b82f6` (Unreal Blue) or `#00ff88` (Cyber Green)
  - Text: `#FFFFFF` (Headings), `#A1A1AA` (Body)
- **Typography:** 
  - Headings: Inter or Geist Sans (Bold)
  - UI/Technical: JetBrains Mono or Geist Mono
- **Style:** Minimalist enterprise, subtle glassmorphism, high-quality borders (1px solid white/10%).

---

### 2. File & Directory Structure
Create a standard Next.js App Router structure:
- `/components/sections/` (Hero, Services, VideoShowcase, Contact, Footer)
- `/components/ui/` (Shadcn primitives)
- `/hooks/` (use-scroll-animation.ts)
- `/public/assets/` (Placeholder for headshot.webp, showreel.mp4)
- `/tests/` (e2e/landing.spec.ts)

---

### 3. Component Specifications

#### A. Hero Section (`/sections/Hero.tsx`)
- **Layout:** 2-column split or centered with high-impact typography.
- **Content:**
  - H1: "Engineering High-Fidelity Worlds."
  - Sub-H2: "Senior Unreal Engine Developer with 10 years of expertise in Game Development and Enterprise Simulation."
  - CTA 1: "Get a Technical Consultation" (Primary - Blue)
  - CTA 2: "View Portfolio" (Secondary - Outline)
- **Image:** Integrate a high-res portrait of John Doe using `next/image`. Apply a subtle "Unreal Engine" style glow behind the image.

#### B. Services Grid (`/sections/Services.tsx`)
- **Layout:** 2-column grid for Enterprise offers.
- **Card 1 (Game Development):** Title, list of tech (C++, Blueprint, Optimization), icon.
- **Card 2 (Consulting):** Title, list of tech (Architecture Audits, Pipeline Engineering, Training), icon.
- **Animation:** Staggered fade-in on scroll.

#### C. Scroll-Activated Video Showcase (`/sections/VideoShowcase.tsx`)
- **Logic:** Use Framer Motion's `useScroll` and `useTransform`.
- **Behavior:** 
  - Initial state: Video container is 80% width, slightly blurred, 0.5 opacity.
  - On Scroll: As user enters section, video scales to 100% width, opacity to 1, and blur to 0.
  - Video Tag: `muted`, `loop`, `playsinline`, `autoPlay`.
- **Video Source:** Use a placeholder URL from a CDN for now.

#### D. Conversion/Contact Section (`/sections/Contact.tsx`)
- **Content:** "Ready to scale your next project?"
- **Action:** Primary button triggers `mailto:test@test.com`. 
- **Utility:** Add a "Copy Email" button that copies the address to the clipboard with a Toast notification.

---

### 4. Technical Logic Requirements
1.  **SEO:** Implement `Metadata` object in `layout.tsx` with OpenGraph tags and a clean title: "John Doe | Senior Unreal Engine Developer".
2.  **Performance:** All images must use `next/image` with priority for Hero. Use `loading="lazy"` for lower sections.
3.  **Smooth Scroll:** Implement CSS `scroll-behavior: smooth`.

---

### 5. Testing Suite (Playwright)
Create `tests/e2e/landing.spec.ts` to validate:
- **Load State:** Check if H1 is visible on load.
- **Responsive:** Verify that the Services grid switches to 1-column on mobile (< 768px).
- **CTA:** Ensure `mailto:test@test.com` exists in the href of the main CTA.
- **Video Logic:** Test that the video element is present in the DOM and has the `muted` attribute.
- **Accessibility:** Run a basic `axe-core` accessibility scan via Playwright to ensure contrast and aria-labels.

---

### 6. Implementation Instructions
1.  Initialize Next.js with Tailwind and Lucide.
2.  Setup the Theme in `globals.css` and `tailwind.config.ts`.
3.  Build the layout shell with a Sticky Navigation.
4.  Implement the Hero and Services sections first.
5.  Develop the Framer Motion "Scroll-to-Scale" video component.
6.  Add the Contact section and Footer.
7.  Write and run the Playwright tests to confirm all requirements are met.

**Begin by scaffolding the directory structure and the Tailwind configuration.**