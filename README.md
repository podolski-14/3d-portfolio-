# 3D Developer Portfolio — Youness Benabbou

An interactive 3D personal portfolio built with **React + Vite + Three.js**. The entire site lives inside a single WebGL canvas: scroll or click the navbar to fly the camera through a hero scene, project flip-cards, floating skill spheres, a glowing timeline path, and a contact form — all rendered in real-time 3D.

> **Live site:** _add your deployment URL here_
> **Author:** [Youness Benabbou](https://github.com/youness-benabbou) — Full Stack Developer, Taza, Morocco

---

## Tech stack

- **React 18** — UI framework
- **Vite 5** — bundler & dev server
- **Three.js** — WebGL renderer
- **@react-three/fiber** — React renderer for Three.js
- **@react-three/drei** — helpers (Text, Float, Billboard, RoundedBox, OrbitControls)
- **@react-spring/three** — physics-based 3D animations
- **Framer Motion** — DOM overlay animations (navbar, loader)
- **TailwindCSS** — styling for HTML overlays
- **Vanilla JS event store** — Navbar ↔ Canvas bridge for camera navigation

---

## Features

- **Single full-screen WebGL canvas** with a dark `#0A0A0F` background, instanced particle starfield (500 dots), and scroll-driven camera rig.
- **3D Hero** — floating name, rotating subtitle, two orbiting torus rings, particle burst on mount, and floating call-to-action buttons rendered through `<Html>`.
- **Project flip cards** — three free-floating 3D cards with spring-driven 180° Y-axis flip on hover, accent halos, and clickable "View on GitHub" actions.
- **Animated skill spheres** — 9 emissive bobbing spheres in an auto-computed 3×3 grid with checkerboard Z-depth. Hover scales the sphere and reveals a glassy name + percentage panel. Adding new skills automatically re-grids.
- **3D timeline path** — `CatmullRomCurve3` + `TubeGeometry` glowing curve through 5 milestone nodes, with a continuously looping spark particle traveling along the path and hover-revealed milestone detail panels.
- **Contact section** — floating glassmorphism form rendered in 3D space (mailto fallback, no backend needed).
- **Navbar fly-to-section** — clicking any navbar link tweens the camera directly to the corresponding waypoint (`easeInOutCubic` over 1.2 s), then syncs `window.scrollY` so wheel-scroll resumes naturally from the new section.
- **Mobile fallback** — under 768 px width, the canvas is replaced by a clean 2D Tailwind layout so the site stays fast and readable on phones.
- **Loading screen** with animated gradient progress bar.
- **WebGL context-loss recovery** built into the canvas root.

---

## Sections

The scene is laid out vertically in 3D space; each section has a camera waypoint that the scroll position lerps between.

| # | Section   | What's inside |
|---|-----------|----------------|
| 1 | Hero      | 3D name, subtitle, orbiting rings, particle burst |
| 2 | Projects  | 3 flip cards — SRMSTAGE, Darkom Taza, this Portfolio |
| 3 | Skills    | 9 floating spheres (React, TailwindCSS, Laravel, Sanctum, Java, Python, MySQL, MongoDB, Git) |
| 4 | Timeline  | Glowing 3D path with 5 career milestones (2023 → 2025) |
| 5 | Contact   | Glass form floating in 3D space + GitHub & email links |

Color palette:

- Purple `#7F77DD` — primary / frontend
- Teal   `#1D9E75` — backend & languages
- Coral  `#D85A30` — databases & tools
- Pink   `#D4537E` — accent

---

## Run locally

```bash
git clone https://github.com/<your-username>/<repo-name>.git
cd <repo-name>
npm install
npm run dev
```

Dev server runs at `http://localhost:5173/`.

### Other scripts

```bash
npm run build      # production build to dist/
npm run preview    # preview the production build
```

---

## Project structure

```
src/
├── App.jsx                       # Canvas root, scroll rig, mobile gate
├── main.jsx                      # React entry
├── index.css                     # Tailwind + global reset
├── data/portfolio.js             # Identity, projects, skills, timeline, color map
├── state/navStore.js             # Shared store — Navbar → Canvas nav events
├── hooks/useScrollCamera.js      # Camera waypoints + scroll/nav-driven rig
└── components/
    ├── canvas/
    │   ├── ParticlesBackground.jsx
    │   ├── HeroText.jsx
    │   ├── ProjectCards.jsx
    │   ├── SkillSpheres.jsx
    │   ├── TimelinePath.jsx
    │   └── ContactForm.jsx
    └── ui/
        ├── Navbar.jsx
        ├── LoadingScreen.jsx
        └── MobileLayout.jsx
```

---

## License

MIT — feel free to fork and remix.
