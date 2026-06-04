# Scroll Animation Best Practices for Next.js

1. DOM Architecture: The HTML5 <video> element must be wrapped in a container set to `position: fixed; top: 0; left: 0; width: 100vw; height: 100vh; z-index: -1;`. This locks the canvas behind all copy layers.
2. Interactivity Settings: The video tag must contain: `playsInline`, `muted`, `loop`, `preload="auto"`, and an explicit ID like `explr9-3d-video`.
3. High-Performance Frame Sync: Implement a `requestAnimationFrame` loop combined with linear interpolation (lerp) inside a React `useEffect` to map `window.scrollY` directly to `video.currentTime`. 
   - Formula: `targetTime = video.duration * (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight))`
   - Interpolation: `video.currentTime += (targetTime - video.currentTime) * 0.1` (ensures 60fps buttery smooth performance).
4. Contrast Overlays: Apply modern dark glassmorphism style variants to all overlapping retail sections, text cards, and checkout buttons using `backdrop-filter: blur(16px); background: rgba(13, 15, 18, 0.7); border: 1px solid rgba(255, 255, 255, 0.1);` to maintain flawless text legibility.
