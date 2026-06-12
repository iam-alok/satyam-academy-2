# Satyam Academy

Premium Vite + React website for Satyam Academy, a computer education, coaching, IT training, and skill development institute in India.

## Features

- Vite + React JSX application.
- Tailwind CSS design system with glassmorphism, neon accents, and responsive layouts.
- Three.js / React Three Fiber animated hero background and ambient dot field.
- Framer Motion, GSAP, Swiper, Lenis, CountUp, and Intersection Observer powered animations.
- IT, government exam, and skill course sections with animated 3D tilt cards.
- Gallery, testimonials carousel, animated counters, premium loading screen, magnetic buttons, and cursor-follow glow.
- Validated contact form that opens WhatsApp with a pre-filled enquiry message.

## Commands

```bash
npm install
npm run dev
npm run build
```

`npm run dev` builds the app and serves the compiled site locally. This project lives in `C:\# aks\codex-satyam`, and the `#` character can break Vite's native development middleware on Windows, so the included dev launcher uses a reliable static server after building.

## Local URL

By default, the app starts at:

```text
http://localhost:5173
```

If that port is busy, the launcher automatically tries the next available port and prints the final URL.

## Main Structure

```text
src/
  components/
  three/
  hooks/
  utils/
  App.jsx
  main.jsx
  index.css
```

## Contact Flow

The enquiry form validates required fields, shows toast notifications, and opens WhatsApp for `+91 7000472701` with all submitted details formatted into the message.
