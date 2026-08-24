# Assets

No real photo/video exist yet, so the site currently uses generative placeholders:

- Hero portrait: an inline SVG "Blueprint" wireframe graphic (`components/BlueprintPortrait.tsx`) instead of a real photo.
- Showreel: a public CC-BY sample clip (Big Buck Bunny) referenced by URL in `components/sections/VideoShowcase.tsx`.

To swap in real media:

1. Drop `headshot.webp` into this folder, then replace `<BlueprintPortrait />` in `components/sections/Hero.tsx` with a `next/image` using `/assets/headshot.webp`.
2. Drop `showreel.mp4` into this folder, then change `VIDEO_SRC` in `components/sections/VideoShowcase.tsx` to `/assets/showreel.mp4`.
