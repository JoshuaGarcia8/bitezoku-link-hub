# Bitezoku Link Hub

A small React + Vite link hub for Bitezoku: music, video and social links in one searchable page.

## What it does

- Shows default links for Spotify ("Miénteme"), YouTube (@JoshBite), Instagram (@joshbite.ok) and TikTok (@joshbite.ok).
- Search/filter links by title, URL or tag.
- Add your own links with a title, URL and optional tag.
- Remove links you no longer need, or reset back to the defaults.
- Saves your list in the browser with `localStorage` (key: `bitezoku-links`), so it is still there when you come back.

## Run it locally

```bash
npm install
npm run dev
```

Then open the local URL Vite prints in the terminal.

To build for production:

```bash
npm run build
npm run preview
```

## Tech

- React 19
- Vite 6
- Plain CSS (dark theme, responsive cards)

## How I built this

I work AI-assisted: I design the structure and UI, direct AI coding tools, then review, test and iterate on the result. This project is a small, honest example of that workflow — a real, working app rather than a mockup.
