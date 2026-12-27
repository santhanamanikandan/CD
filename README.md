# CD — Frontend Website & Simple Reviews

A clean, responsive, frontend-only website built with plain **HTML**, **CSS**, and **JavaScript**. It displays a single-page showcase and an interactive review section stored directly in the browser via `localStorage` (no backend or build step required).

## Project Structure

```text
.
├── index.html             # Semantic page layout and review form
├── styles.css             # Warm editorial design system & responsive CSS
├── app.js                 # Review submission, filtering, sorting & localStorage
├── assets/
│   ├── hero-showcase.jpg  # Hero visual
│   └── studio-detail.jpg  # Detail section visual
└── README.md
```

## Features

- Responsive single-page layout (`Overview`, `Details`, `Reviews`)
- Live average rating summary and 1–5 star distribution bars
- Interactive, keyboard-accessible star rating picker
- Add reviews with inline validation and `localStorage` persistence
- Filter reviews by rating (`All`, `5 stars`, `4 stars`, `3 & under`)
- Sort by newest, highest rated, lowest rated, or most helpful
- Mark reviews helpful and remove user-added reviews
- One-click option to restore sample demo reviews

## Running Locally

Open `index.html` directly in your browser, or run any lightweight static server:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Deployment

Since the site is 100% static frontend files, you can deploy it directly with **GitHub Pages** from the `main` branch root (`/`).
