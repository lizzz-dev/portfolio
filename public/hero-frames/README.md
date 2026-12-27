# Hero 360° Frame Sequence

Drop optimized WebP (or PNG/JPG) frames into this directory to activate the true 360° scroll-scrubbed canvas sequence in `Hero360.tsx`.

- **Recommended naming:** `frame_0001.webp` through `frame_0120.webp` (sorted naturally by filename)
- **Recommended specs:** 90–144 frames, transparent or `#F5F0E8` warm-paper background, WebP quality 78–82, max width 1280px–1600px
- **Behavior:** The Server Component (`src/app/page.tsx`) detects files in this folder automatically at build/request time. When empty, `Hero360` renders the minimal orthographic editorial drafting-plate fallback with zero 404 requests.

To swap in a Three.js / React Three Fiber `.glb` or Spline scene instead, pass the `customSlot` prop to `<Hero360 />` in `src/components/PortfolioClient.tsx`.
