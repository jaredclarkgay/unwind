# UNWIND

A dreamy, interactive landing page for mixing visual and audio content.

## Getting Started

1. Open the project folder in VS Code
2. Use the Live Server extension (recommended) or just open `index.html` in your browser
3. Drag & drop media files onto the tracks

## Features

- **Visual Track**: Drop any video file (mp4, webm, etc.)
- **Audio 1 & 2**: Layer two audio tracks (mp3, wav, m4a, etc.)
- **Interactive Letters**: Click to cycle through 3 colors (cream → teal → coral)
- **Navigation Hints**: Placeholder for future expansion (games, photos, articles, music zones)

## File Structure

```
unwind-project/
├── index.html          # Main HTML
├── css/
│   └── styles.css      # All styles
├── js/
│   └── main.js         # All JavaScript
├── assets/             # Place any static assets here
└── README.md
```

## How It Works

- Files are loaded as blob URLs (in-memory, ephemeral)
- Nothing is uploaded anywhere — files stay in your browser
- When you close the tab, everything is cleared

## Future Ideas

- Build out the navigation zones (Games, Photos, Articles, Music)
- Add volume sliders for audio tracks
- Save/load mix configurations
- Add more visual effects and transitions

## Tech

- Vanilla HTML/CSS/JS (no build step required)
- Google Fonts (Space Grotesk)
