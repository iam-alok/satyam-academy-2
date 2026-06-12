# Satyam Academy Implementation Plan

## Objective

Build a production-ready Vite + React website for Satyam Academy with cinematic sections, 3D ambience, premium glassmorphism styling, responsive layouts, smooth scrolling, animated course cards, WhatsApp enquiry flow, and a verified production build.

## Architecture

- Use Vite with React JSX as the application shell.
- Keep every major page band as an isolated component under `src/components`.
- Keep reusable Three.js scenes under `src/three`.
- Keep scroll helpers under `src/hooks`.
- Keep WhatsApp URL generation under `src/utils`.
- Use Tailwind for layout primitives and custom CSS for advanced effects, hover choreography, particles, loaders, parallax, forms, and responsive polish.

## Visual Direction

- Dark deep-space base with electric blue, violet, and gold accents.
- Glass cards, luminous outlines, cursor-follow glow, cinematic section transitions, and layered parallax.
- Each section receives a distinct layout rhythm so the page feels like a premium guided journey rather than repeated blocks.
- Respect reduced-motion preferences by disabling heavy animation and smooth scroll where requested.

## Implementation Steps

1. Create the Vite config, Tailwind config, package scripts, app entry files, and required folder tree.
2. Install React, Vite, Three.js, React Three Fiber, Drei, GSAP, Framer Motion, Lenis, Swiper, React Scroll, Type Animation, CountUp, Intersection Observer, Hot Toast, Tailwind, PostCSS, and Autoprefixer.
3. Implement global styling, design tokens, animation keyframes, responsive rules, glass utilities, and scrollbar polish.
4. Build Three.js background components for starfields, floating shapes, and subtle feature-section particles.
5. Build all requested page sections in order with responsive behavior, section-specific animations, course data, testimonials, gallery, stats, and contact form.
6. Add WhatsApp enquiry message creation with validation and toast notifications.
7. Run `npm run build` to verify production compilation.
8. Start `npm run dev` and provide the local URL for review.
