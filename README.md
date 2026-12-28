# Leeza Nawaz — Portfolio

A warm luxury editorial portfolio built with **Next.js 15 (App Router)**, **React 19**, **TypeScript**, **Tailwind CSS v4**, and custom **WebGL / GLSL shaders**.

**Live Site:** [portfolio-liz-2587.vercel.app](https://portfolio-liz-2587.vercel.app)

---

## Highlights

- **Editorial Masthead Hero (`Hero360.tsx`)** — Monumental `Fraunces` masthead cover paired with cohesive studio still-life photography and smooth scroll parallax. Includes drop-in support for a linear `0° → 360°` scroll-scrubbed canvas frame sequence (`public/hero-frames/`) or a custom `Three.js` / Spline slot (`customSlot`).
- **Interactive WebGL / GLSL Shaders**
  - **Cursor Waves (`CursorWavesCanvas.tsx`)** — Lightweight fragment shader emitting warm espresso and terracotta silk ripples on pointer movement and expanding rings on click/tap.
  - **3D Morphing Sculpture (`SculptedBlob3D.tsx`)** — Real-time raymarched SDF organic bronze/espresso sculpture reacting to cursor tilt and scroll progress.
  - **Burning Paper Transition (`PaperBurnTransition.tsx`)** — Multi-octave FBM noise dissolve shader charring the warm-paper edge into the deep espresso back-cover contact spread as you scroll.
- **Gallery & Index Work Showcase (`WorkShowcase.tsx`)** — Filterable (`All`, `Applied AI`, `Full-Stack`, `Frontend / 3D`) magazine spread with a toggleable **Index** mode featuring a floating spring-driven image preview card, plus a full-bleed slide-over **Case Study Sheet**.
- **Motion & Accessibility** — `Lenis` smooth scrolling synced with `gsap.ticker`, `ScrollTrigger` parallax, `Framer Motion` micro-interactions, custom desktop cursor (`VIEW` / `EXPLORE`), keyboard navigation, and full `prefers-reduced-motion` support.

## Verified Projects

| Project | Context | Links |
| :--- | :--- | :--- |
| **Export Ready** | Final Year Project (2026–Present) | [GitHub](https://github.com/lizzz-dev/EXPORT-READY) |
| **TaqwaLens** | Pak Angels Final Hackathon (2026) | [Live](https://taqwalens.vercel.app/#gateway) · [GitHub](https://github.com/lizzz-dev/taqwalens) |
| **RescueAI** | HEC-NCEAC & PEC Midterm Hackathon (2026) | [Live](https://rescue-ai-mocha.vercel.app) · [GitHub](https://github.com/lizzz-dev/RescueAI) |
| **MindBridge-RAG** | RAG Evaluation Prototype (2026) | [GitHub](https://github.com/lizzz-dev/MindBridge-RAG) |
| **Kroma Roasters** | DataCrumbs Bootcamp Capstone (2026) | [Live](https://kroma-roasters-lizz.lovable.app) · [GitHub](https://github.com/lizzz-dev/kroma-roasters-lizz) |

## Tech Stack

- **Framework:** Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS v4
- **Typography:** `Fraunces`, `Manrope`, `IBM Plex Mono` (`next/font/google`)
- **Motion & Graphics:** WebGL / GLSL, GSAP + ScrollTrigger, Lenis, Framer Motion, Lucide React
- **Deployment:** GitHub (`lizzz-dev/portfolio`) → Vercel

## Design Palette

| Token | Hex | Role |
| :--- | :--- | :--- |
| Paper | `#F5F0E8` | Primary warm canvas |
| Linen | `#EBE3D6` | Secondary surface |
| Espresso | `#211712` | Primary ink & back-cover spread |
| Coffee | `#5A4D44` | Muted body text |
| Rule | `#C9BCAA` / `#DCD1C2` | Hairline dividers |
| Umber | `#6E3B2B` | Restrained single accent |

## Local Development

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # Production build
npm run typecheck
npm run lint
```

### Activating the 360° Scroll Portrait Sequence

Drop naturally sorted WebP/PNG/JPG frames (`frame_0001.webp` … `frame_0120.webp`) into `public/hero-frames/`. The Server Component (`src/app/page.tsx`) discovers them automatically and switches `Hero360.tsx` into pinned linear `0° → 360°` scroll scrubbing. See [`public/hero-frames/README.md`](public/hero-frames/README.md) for recommended specs.

## Author

**Leeza Nawaz** — Full-Stack AI Developer · Sialkot, Pakistan  
[GitHub](https://github.com/lizzz-dev) · [LinkedIn](https://www.linkedin.com/in/leeza-nawaz-a25284406/) · `leezanawaz9@gmail.com`
