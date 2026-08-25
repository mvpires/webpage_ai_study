# Assets

No real photo/video exist yet, so the site currently uses generative placeholders:

- Hero background: an animated `MeshGradient`/`PulsingBorder` shader (`@paper-design/shaders-react`) in `components/sections/Hero.tsx` instead of a hero photo/video. `components/BlueprintPortrait.tsx` (inline SVG wireframe graphic) is no longer wired into the hero but is kept in case a portrait treatment is reintroduced elsewhere (e.g. an About or Contact section).
- Showreel: a public CC-BY sample clip (Big Buck Bunny) referenced by URL in `components/sections/VideoShowcase.tsx`.

To swap in real media:

1. If/when a portrait is reintroduced, drop `headshot.webp` into this folder and render it with `next/image` using `/assets/headshot.webp` (see `components/BlueprintPortrait.tsx` for the layout it replaces).
2. Drop `showreel.mp4` into this folder, then change `VIDEO_SRC` in `components/sections/VideoShowcase.tsx` to `/assets/showreel.mp4`.
