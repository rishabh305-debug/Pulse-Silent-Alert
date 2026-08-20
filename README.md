# Pulse

Turning silence into a signal.

Pulse detects early signs of student disengagement, sends personalized 2-minute recaps, tracks recovery, and gives teachers weekly reports so no student silently falls behind.

Built for EduHack Karnataka 2026 (Digital Learning theme) by Rishabh Gupta.

## Live demo
https://pulse-eduhack.netlify.app

## Running locally
This is a pre-bundled static site, no build step required:

```
python3 -m http.server 8000
```

Then open http://localhost:8000

## Source
- `App.jsx` — the full React source (student view + teacher dashboard)
- `entry.jsx` — mounts the app to #root
- `icons.jsx` — local SVG icon components (no external icon library needed)
- `bundle.js` — the compiled, bundled output of App.jsx + entry.jsx (built with esbuild)
- `index.html` — entry point, loads bundle.js and tailwind.css
- `tailwind.css` — compiled Tailwind CSS (Tailwind CLI, config in `tailwind.config.js`)

To rebuild `bundle.js` after editing `App.jsx`, use esbuild:
```
esbuild entry.jsx --bundle --outfile=bundle.js --loader:.jsx=jsx --jsx=automatic --format=iife --minify
```
