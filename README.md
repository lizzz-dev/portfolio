<div align="center">

  <a href="https://portfolio-liz-2587.vercel.app">
    <img src="./docs/assets/masthead.svg" alt="Leeza Nawaz — Full-Stack AI Developer Portfolio" width="100%" />
  </a>

  <br />
  <br />

  <a href="https://portfolio-liz-2587.vercel.app"><img src="https://img.shields.io/badge/LIVE_SITE-portfolio--liz--2587.vercel.app-211712?style=flat-square&labelColor=6E3B2B" alt="Live Site" /></a>
  <a href="https://github.com/lizzz-dev/portfolio/actions/workflows/ci.yml"><img src="https://img.shields.io/github/actions/workflow/status/lizzz-dev/portfolio/ci.yml?branch=main&style=flat-square&label=CI&color=211712&labelColor=EBE3D6" alt="CI Status" /></a>
  <img src="https://img.shields.io/badge/Next.js-15-211712?style=flat-square&labelColor=EBE3D6" alt="Next.js 15" />
  <img src="https://img.shields.io/badge/React-19-211712?style=flat-square&labelColor=EBE3D6" alt="React 19" />
  <img src="https://img.shields.io/badge/TypeScript-5.8-211712?style=flat-square&labelColor=EBE3D6" alt="TypeScript" />
  <img src="https://img.shields.io/badge/WebGL-GLSL_Shaders-6E3B2B?style=flat-square&labelColor=EBE3D6" alt="WebGL GLSL Shaders" />
  <a href="./LICENSE"><img src="https://img.shields.io/badge/License-MIT-5A4D44?style=flat-square&labelColor=EBE3D6" alt="MIT License" /></a>

  <br />
  <br />

  <p>
    <a href="https://portfolio-liz-2587.vercel.app"><strong>Live Portfolio</strong></a>
    &nbsp;·&nbsp;
    <a href="#interactive-shaders">Shaders</a>
    &nbsp;·&nbsp;
    <a href="#selected-work">Selected Work</a>
    &nbsp;·&nbsp;
    <a href="#architecture">Architecture</a>
    &nbsp;·&nbsp;
    <a href="#local-development">Run Locally</a>
  </p>

</div>

---

## Editorial Preview

Cohesive studio still-life art direction across the hero masthead and five case studies — flat warm-paper canvas (`#F5F0E8`), sharp `0px` editorial framing, and zero neon or dark-mode clichés.

<table>
  <tr>
    <td width="33%" align="center">
      <img src="./public/images/hero-sculpture.jpg" alt="Hero sculptural still life" width="100%" /><br />
      <sub><strong>Cover</strong> · Hero Still Life</sub>
    </td>
    <td width="33%" align="center">
      <img src="./public/images/project-rescueai.jpg" alt="RescueAI topographic relief visual" width="100%" /><br />
      <sub><strong>RescueAI</strong> · Topographic Study</sub>
    </td>
    <td width="33%" align="center">
      <img src="./public/images/project-kroma.jpg" alt="Kroma Roasters specialty coffee visual" width="100%" /><br />
      <sub><strong>Kroma Roasters</strong> · Roast Study</sub>
    </td>
  </tr>
</table>

---

## Interactive Shaders

All three GPU-accelerated effects are written in pure lightweight **WebGL / GLSL** (zero extra 3D bundle weight, auto-paused offscreen via `IntersectionObserver`, and disabled cleanly under `prefers-reduced-motion`):

| Effect | Component | What It Does |
| :--- | :--- | :--- |
| **Cursor Ripple Waves** | [`CursorWavesCanvas.tsx`](./src/components/CursorWavesCanvas.tsx) | Fragment shader emitting warm espresso/terracotta silk ripples on pointer movement and expanding waves on click/tap. |
| **3D Morphing Sculpture** | [`SculptedBlob3D.tsx`](./src/components/SculptedBlob3D.tsx) | Real-time raymarched SDF organic bronze/espresso sculpture breathing smoothly and reacting to cursor tilt and scroll progress. |
| **Burning Paper Transition** | [`PaperBurnTransition.tsx`](./src/components/PaperBurnTransition.tsx) | Multi-octave FBM noise dissolve charring the warm paper section edge into the deep espresso back-cover spread as you scroll. |

---

## Selected Work

| # | Project | Context | Stack | Links |
| :---: | :--- | :--- | :--- | :--- |
| **I** | **Export Ready** | Final Year Project (`2026–Present`) | `TypeScript · React · Decision Support · RAG` | [GitHub](https://github.com/lizzz-dev/EXPORT-READY) |
| **II** | **TaqwaLens** | Pak Angels Final Hackathon (`2026`) | `Next.js 14 · FastAPI · Groq LPU · Gemini Flash` | [Live](https://taqwalens.vercel.app/#gateway) · [GitHub](https://github.com/lizzz-dev/taqwalens) |
| **III** | **RescueAI** | HEC-NCEAC & PEC Midterm (`2026`) | `Python · FastAPI · React · Docker · Multi-Agent` | [Live](https://rescue-ai-mocha.vercel.app) · [GitHub](https://github.com/lizzz-dev/RescueAI) |
| **IV** | **MindBridge-RAG** | RAG Evaluation Prototype (`2026`) | `Python · LangChain · Gemini API · Streamlit · Pandas` | [GitHub](https://github.com/lizzz-dev/MindBridge-RAG) |
| **V** | **Kroma Roasters** | DataCrumbs Capstone (`2026`) | `React · TypeScript · Three.js · Framer Motion` | [Live](https://kroma-roasters-lizz.lovable.app) · [GitHub](https://github.com/lizzz-dev/kroma-roasters-lizz) |

---

## Design System

<img src="./docs/assets/palette.svg" alt="Warm Editorial Color Palette" width="100%" />

- **Display:** `Fraunces` (upright serif, editorial masthead & project titles)
- **Body / UI:** `Manrope` (crisp sans)
- **Metadata:** `IBM Plex Mono` (tabular indices, dates, stack metadata)
- **Motion:** `Lenis` smooth scroll synced with `gsap.ticker`, `ScrollTrigger` parallax, `Framer Motion` transitions, custom desktop cursor (`VIEW` / `EXPLORE`)

---

## Architecture

```text
leeza-portfolio/
├── .github/
│   ├── ISSUE_TEMPLATE/         # Structured bug & enhancement templates
│   ├── workflows/ci.yml        # Automated typecheck, lint & production build
│   └── pull_request_template.md
├── docs/assets/                # Editorial README banner & palette SVG assets
├── public/
│   ├── hero-frames/            # Drop 360° WebP frames here to activate scroll scrubber
│   └── images/                 # Studio editorial photography (hero + 5 projects)
└── src/
    ├── app/                    # Next.js 15 App Router layout, page, globals, icon
    ├── components/
    │   ├── CursorWavesCanvas.tsx
    │   ├── SculptedBlob3D.tsx
    │   ├── PaperBurnTransition.tsx
    │   ├── Hero360.tsx         # Masthead cover + modular 360° canvas slot
    │   ├── WorkShowcase.tsx    # Gallery spread + floating-preview Index mode
    │   ├── CaseStudySheet.tsx  # Slide-over monograph drawer
    │   └── ...                 # Preloader, Navbar, About, Stack, Credentials, Contact, Footer
    ├── data/portfolio.ts       # Single source of truth for verified content
    └── lib/heroFrames.ts       # Server-side auto-discovery for public/hero-frames/
```

---

## Local Development

```bash
git clone https://github.com/lizzz-dev/portfolio.git
cd portfolio
npm install

npm run dev        # Start dev server (http://localhost:3000)
npm run typecheck  # TypeScript strict verification
npm run lint       # ESLint check
npm run build      # Optimized production build
```

### Activating the 360° Scroll Frame Sequence

Drop naturally sorted WebP/PNG/JPG frames (`frame_0001.webp` … `frame_0120.webp`) into `public/hero-frames/`. `src/app/page.tsx` detects them automatically and switches `Hero360.tsx` into pinned linear `0° → 360°` scroll scrubbing. See [`public/hero-frames/README.md`](./public/hero-frames/README.md) for recommended specs.

---

<div align="center">

  **Leeza Nawaz** · Full-Stack AI Developer · Sialkot, Pakistan

  [Portfolio](https://portfolio-liz-2587.vercel.app)
  &nbsp;·&nbsp;
  [GitHub](https://github.com/lizzz-dev)
  &nbsp;·&nbsp;
  [LinkedIn](https://www.linkedin.com/in/leeza-nawaz-a25284406/)
  &nbsp;·&nbsp;
  [leezanawaz9@gmail.com](mailto:leezanawaz9@gmail.com)

  <sub>MIT © 2026 Leeza Nawaz</sub>

</div>
