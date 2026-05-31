# Kumar Sahil Forging Industries

<div align="center">
	<a href="https://kumarsahilforgingindustries.pages.dev/" target="_blank" rel="noopener noreferrer">
		<img src="https://img.shields.io/badge/Status-Live-brightgreen?style=for-the-badge" alt="Status" />
	</a>
	<img src="https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react" alt="React" />
	<img src="https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript" alt="TypeScript" />
	<img src="https://img.shields.io/badge/Vite-5-646CFF?style=for-the-badge&logo=vite" alt="Vite" />
	<a href="https://kumarsahilforgingindustries.pages.dev/" target="_blank" rel="noopener noreferrer">
		<img src="https://img.shields.io/badge/Live%20Demo-Visit%20Site-4CAF50?style=for-the-badge&logo=googlechrome" alt="Live Demo" />
	</a>
	<a href="https://kumarsahilforgingindustries.pages.dev/" target="_blank" rel="noopener noreferrer">
		<img src="https://img.shields.io/badge/Hosted%20on-Cloudflare%20Pages-F38020?style=for-the-badge&logo=cloudflare" alt="Cloudflare Pages" />
	</a>
</div>

A modern marketing and product catalog website for a forged components manufacturer. Built with React, TypeScript, and Vite, and deployed as a fully static website for fast loading, simple maintenance, and reliable hosting.

## Overview

This project serves as the company's public-facing website, providing:

- Product catalog browsing
- Product search and filtering
- Company information
- Contact information
- ISO certification pages
- SEO-friendly static pages
- Sitemap generation for search engines

The application is entirely frontend-based and does not require a backend server or database.

## Tech Stack

| Technology         | Purpose                           |
| ------------------ | --------------------------------- |
| React 19           | User interface                    |
| TypeScript         | Type safety                       |
| Vite               | Development and production builds |
| React Router       | Client-side routing               |
| Zustand            | Catalog state management          |
| React Helmet Async | SEO metadata management           |
| Sitemap            | Automated sitemap generation      |
| Cloudflare Pages   | Hosting and deployment            |

## Features

### Product Catalog

- Browse forged products by category
- Product cards with images and descriptions
- Client-side search
- Category filtering
- Pagination support
- Inventory status indicators

### Performance

- Route-level code splitting
- Lazy-loaded pages
- Optimized image loading
- Static asset delivery
- Lightweight client-side state management

### SEO

- Dynamic page titles
- Meta descriptions
- Open Graph tags
- Twitter Card metadata
- Structured data support (JSON-LD)
- Automatically generated sitemap
- Canonical route management

### User Experience

- Responsive design
- Fast client-side navigation
- Reusable component architecture
- Consistent branding and navigation

## Quick Start

### Prerequisites

- Node.js 18+
- npm

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Starts the development server at:

```text
http://localhost:3000
```

### Production Build

```bash
npm run build
```

Builds the application and generates:

- Production assets
- sitemap.xml

### Preview Production Build

```bash
npm run preview
```

## Available Scripts

| Script            | Description                                  |
| ----------------- | -------------------------------------------- |
| `npm run dev`     | Start development server                     |
| `npm run build`   | Build production assets and generate sitemap |
| `npm run preview` | Preview production build locally             |
| `npm run clean`   | Remove generated build files                 |
| `npm run lint`    | Run TypeScript type checking                 |

## Project Structure

```text
src/
├── main.tsx
├── App.tsx
├── components/
│   ├── Navbar.tsx
│   ├── Footer.tsx
│   ├── OptimizedImage.tsx
│   ├── ProductCard.tsx
│   ├── Pagination.tsx
│   ├── SEO.tsx
│   └── WarningBanner.tsx
├── pages/
│   ├── Home/
│   ├── Products/
│   ├── About/
│   ├── Contact/
│   └── *.tsx
├── config/
│   ├── site-config.ts
│   ├── routes.ts
│   ├── nav-links.ts
│   ├── trust-badges.ts
│   └── ISOCertifications.ts
├── data/
│   ├── products.ts
│   └── imgs/
└── store/
    └── useCatalogStore.ts

scripts/
└── generate-sitemap.ts
```

## Product Data Management

All catalog data is stored locally inside:

```text
src/data/products.ts
```

Each product follows the structure:

```ts
{
  id: string;
  name: string;
  code: string;
  category: string;
  shortDesc: string;
  stockStatus:
    | "in_stock"
    | "low_stock"
    | "lead_time"
    | "custom"
    | "beta";
  stockQty?: number;
  image: string;
}
```

### Adding a New Product

1. Add the product image to:

```text
src/data/imgs/
```

2. Create a new entry in:

```text
src/data/products.ts
```

3. The catalog automatically updates search, filtering, and pagination.

## Architecture

### Routing

Routes are defined once in:

```text
src/config/routes.ts
```

This configuration is reused by:

- React Router
- Sitemap generation

This keeps navigation and SEO routes synchronized.

### State Management

Catalog state is managed using Zustand.

Responsibilities include:

- Search queries
- Filtering
- Pagination
- Product listing state

### Code Splitting

Pages are loaded using:

```tsx
React.lazy();
```

and rendered through:

```tsx
Suspense;
```

This creates separate bundles for each route and reduces initial page load size.

### Image Optimization

`OptimizedImage.tsx` provides:

- Lazy loading by default
- Eager loading for critical content
- Fetch priority control
- Consistent image behavior across the site

### SEO Management

`SEO.tsx` handles:

- Title tags
- Meta descriptions
- Open Graph metadata
- Twitter Card metadata
- Structured data (JSON-LD)

Site-wide defaults are configured in:

```text
src/config/site-config.ts
```

### Sitemap Generation

The sitemap is generated during the build process.

Flow:

```text
routes.ts
     │
generate-sitemap.ts
     │
public/sitemap.xml
```

This ensures all public routes are included automatically.

## Deployment

The project is designed for static hosting and is deployed on Cloudflare Pages.

Typical deployment flow:

```text
GitHub
   │
Cloudflare Pages
   │
Automatic Build
   │
Production Deployment
```
