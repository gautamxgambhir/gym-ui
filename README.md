<div align="center">
<br />

<pre>
██╗██████╗  ██████╗ ███╗   ██╗
██║██╔══██╗██╔═══██╗████╗  ██║
██║██████╔╝██║   ██║██╔██╗ ██║
██║██╔══██╗██║   ██║██║╚██╗██║
██║██║  ██║╚██████╔╝██║ ╚████║
╚═╝╚═╝  ╚═╝ ╚═════╝ ╚═╝  ╚═══╝
██╗   ██╗ █████╗ ██╗   ██╗██╗  ████████╗
██║   ██║██╔══██╗██║   ██║██║  ╚══██╔══╝
██║   ██║███████║██║   ██║██║     ██║   
╚██╗ ██╔╝██╔══██║██║   ██║██║     ██║   
 ╚████╔╝ ██║  ██║╚██████╔╝███████╗██║   
  ╚═══╝  ╚═╝  ╚═╝ ╚═════╝ ╚══════╝╚═╝  
</pre>

<p><strong>A premium gym website UI — built to show fitness clients exactly what they're getting.</strong></p>

<br />

![Next.js](https://img.shields.io/badge/Next.js-16-black?style=flat-square&logo=nextdotjs)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript)
![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-12-EF0074?style=flat-square&logo=framer)
![GSAP](https://img.shields.io/badge/GSAP-3-88CE02?style=flat-square&logo=greensock)
![License](https://img.shields.io/badge/license-MIT-22c55e?style=flat-square)
![Status](https://img.shields.io/badge/status-live-brightgreen?style=flat-square)

<br />
</div>

---

## What is this?

**gym-website** is a polished, client-facing fitness brand showcase — not a generic template. It's built to present a premium gym experience to prospective members in a way that feels elite and aspirational from the first load.

It features a full single-page layout with animated sections, a tiered membership pricing table, trainer profiles, a before/after transformations gallery, and a contact form. The brand identity, copy, and UX are all dialled in to communicate quality before a single rep is lifted.

Built as a portfolio piece demonstrating production-quality frontend work for the fitness and wellness vertical.

---

## Features

| Feature | Description |
|---|---|
| 🏋️ **Programs Grid** | Six training programs with colour-coded cards and hover reveals |
| 💪 **Trainer Profiles** | Hover-to-reveal bio cards with specialty tags and social links |
| 📊 **Animated Stats** | Counting number animations triggered on scroll entry |
| 🔄 **Transformations** | Masonry before/after gallery with member result callouts |
| 💳 **Membership Pricing** | Three-tier pricing table with highlighted "Most Popular" card |
| 💬 **Testimonials** | Auto-advancing carousel with manual dot and arrow controls |
| 🏛️ **Facility Gallery** | CSS grid photo gallery with zoom-on-hover interactions |
| ❓ **FAQ Accordion** | Sticky heading layout with animated expand/collapse answers |
| 📬 **Contact Form** | Validated form alongside address, phone, email, and hours cards |
| 🌙 **Dark / Light Mode** | System-aware theme toggle, persisted to localStorage |
| ⚡ **Page Loader** | Branded preloader with animated progress bar |
| 📜 **Smooth Scroll** | Lenis-powered inertia scrolling throughout |
| 🔝 **Scroll Progress** | Thin gold progress bar fixed to the top of the viewport |
| 📱 **Fully Responsive** | Animated fullscreen mobile menu, adaptive layouts at all breakpoints |
| 🎞️ **Scroll Animations** | Intersection Observer enter animations on every section |

---

## Tech Stack

```
gym-website/
├── Next.js 16          — App Router, static generation, metadata API
├── React 19            — Latest concurrent features
├── TypeScript 5        — Strict mode throughout
├── Framer Motion 12    — Scroll reveals and transition animations
├── GSAP 3              — High-performance timeline animations
├── Lenis 1.3           — Smooth inertia scrolling
├── Lucide React        — Consistent icon set
└── Tailwind CSS 4      — Utility-first styling foundation
```

---

## Project Structure

```
src/
├── app/
│   ├── layout.tsx              — Root layout, fonts, metadata
│   ├── page.tsx                — Entry point, section composition
│   ├── globals.css             — CSS variables & theme tokens
│   ├── login/
│   │   └── page.tsx            — Member login page
│   └── signup/
│       └── page.tsx            — New member registration page
└── components/
    ├── layout/
    │   ├── Navbar.tsx          — Floating pill nav, mobile menu overlay
    │   └── Footer.tsx          — Links, newsletter form, CTA banner
    ├── sections/
    │   ├── Hero.tsx            — Parallax hero, headline animations, CTAs
    │   ├── Stats.tsx           — Animated counting trust metrics
    │   ├── Programs.tsx        — Six-card training program grid
    │   ├── WhyUs.tsx           — Feature grid with icon cards
    │   ├── Trainers.tsx        — Hover-reveal coach profile cards
    │   ├── Transformations.tsx — Masonry before/after results gallery
    │   ├── Membership.tsx      — Three-tier pricing table
    │   ├── Testimonials.tsx    — Auto-advancing member review carousel
    │   ├── Facility.tsx        — Photo gallery grid
    │   ├── FAQ.tsx             — Sticky-heading accordion FAQ
    │   └── Contact.tsx         — Contact form + info cards
    └── ui/
        ├── LoadingScreen.tsx   — Branded preloader with progress bar
        ├── Marquee.tsx         — Infinite scrolling text ticker
        ├── ScrollProgress.tsx  — Gold top-bar scroll indicator
        ├── SmoothScroll.tsx    — Lenis scroll provider wrapper
        ├── SocialIcons.tsx     — Reusable SVG social icon set
        └── ThemeToggle.tsx     — Dark/light mode switch
```

---

## License

MIT © [Gautam Gambhir](https://github.com/gautamxgambhir)

---

<div align="center">
<sub>Built with ☕ and an obsession for the details.</sub>
<br /><br />
<a href="https://github.com/gautamxgambhir">GitHub</a> ·
<a href="https://twitter.com/gautamxgambhir">Twitter</a> ·
<a href="https://instagram.com/gautamxgambhir">Instagram</a>
</div>
