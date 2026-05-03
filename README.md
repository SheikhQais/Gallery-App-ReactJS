# Gallery App ReactJS

A lightweight React image gallery built with Vite that fetches photos from the Picsum Photos API and displays them in a simple paginated grid.

## Demo
- Fetches image data from `https://picsum.photos/v2/list`
- Displays each photo with the author name
- Opens the original image in a new tab when clicked
- Supports pagination with Prev / Next controls

## Features
- React + Vite setup
- Axios API requests
- Client-side pagination
- Image card layout with author attribution
- Clean development scripts and build pipeline

## Installation

```bash
npm install
```

## Run locally

```bash
npm run dev
```

Then open the local Vite server URL shown in your terminal.

## Build for production

```bash
npm run build
```

## Project structure

- `src/App.jsx` — main gallery and pagination logic
- `src/components/Cards.jsx` — image card component
- `src/main.jsx` — React entry point
- `src/App.css` — application styling
- `public/` — static assets and favicon
- `index.html` — application shell and document metadata

## Notes

- The app uses the Picsum Photos public API for sample images.
- You can extend this project with search, filters, lazy loading, or custom styling.

## License

This project is licensed under the MIT License.
