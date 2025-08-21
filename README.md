# Todo App

A minimal, modern Todo application built with vanilla HTML, CSS, and JavaScript. It stores tasks locally in your browser and supports filtering by All, Active, and Completed.

## Features
- Add, complete, and delete todos
- Filter by **All**, **Active**, **Completed**
- Clear completed items
- Persistent storage via `localStorage`
- Accessible, responsive UI with light/dark support (via `prefers-color-scheme`)

## Project Spec (Short)
- **Goal**: Provide a simple, fast todo manager with no backend
- **Pages**: Single page (`index.html`)
- **State**: `localStorage` keys `todoapp.todos.v1` and `todoapp.filter.v1`
- **Core interactions**:
  - Create todo via input or add button
  - Toggle complete via checkbox
  - Delete todo via button
  - Filter by All/Active/Completed
  - Clear all completed

## Tech Stack
- HTML5
- CSS3 (custom properties, responsive layout)
- Vanilla JavaScript (no frameworks)

## Getting Started
1. Clone or download this repository
2. Open `index.html` in your browser

Optionally, use a local server (recommended for consistent file serving):

```bash
# Python 3
python -m http.server 5173
# or Node (serve must be installed: npm i -g serve)
serve -l 5173
```

Then visit `http://localhost:5173`.

## Deployment
### GitHub Pages
1. Commit and push this project to a GitHub repository
2. Enable GitHub Pages in Settings → Pages → Source: `main` → `/ (root)`
3. After a minute, access the site at the provided URL

### Netlify
1. Go to [Netlify](https://www.netlify.com/) and click "Add new site" → "Deploy manually"
2. Drag-and-drop the project folder, or connect your repo
3. Netlify will deploy instantly since this is a static site

### Vercel
1. Go to [Vercel](https://vercel.com/) and click "New Project"
2. Import your Git repository
3. Use default settings; deploy. Vercel hosts static sites with zero config

## Accessibility Notes
- Buttons have `aria-label`s where needed
- Filters use `aria-pressed` to indicate state
- Live region (`aria-live="polite"`) updates task list for assistive tech

## License
MIT 