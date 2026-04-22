# Kumar Sahil Forging Industries Website

A modern React + Vite website for Kumar Sahil Forging Industries, focused on showcasing precision-forged industrial components, company capabilities, and contact pathways for engineering inquiries.

## Tech Stack

- React 19
- TypeScript
- Vite
- Tailwind CSS
- React Router

## Performance Optimizations Implemented

- Route-level code splitting with `React.lazy` and `Suspense`
- Optimized image loading via reusable `OptimizedImage` component
- Native lazy-loading for non-critical images (`loading="lazy"`)
- High-priority eager loading for above-the-fold hero images
- Async image decoding (`decoding="async"`) for smoother rendering
- Catalog rerender reduction using `React.memo` on card/grid/pagination components
- Deferred search filtering with `useDeferredValue` to avoid UI lag while typing
- Paginated rendering so only current page product cards are rendered

## Getting Started

### Prerequisites

- Node.js 18+
- npm

### Install

```bash
npm install
```

### Run Development Server

```bash
npm run dev
```

### Build for Production

```bash
npm run build
```

### Type Check

```bash
npm run lint
```

## Project Structure

```text
src/
	components/
	pages/
	data/
	config/
	assets/
```

## Author

- Name: Kumar Sahil
- GitHub: https://github.com/krsahil8825
- Email: krsahil8825@gmail.com
