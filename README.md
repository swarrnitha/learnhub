# LearnHub - Online Learning Platform

LearnHub is a production-ready React learning platform inspired by Udemy and Coursera. It includes a responsive catalog, course detail pages, instructor profiles, testimonials, pricing, FAQ, newsletter signup, contact form, dark mode, smooth animations, and a Netlify-ready deployment setup.

## Features

- Sticky responsive navbar with active routes, mobile menu, and dark mode
- Animated hero section with CTA and learning illustration
- Searchable and filterable course catalog
- Course cards with ratings, pricing, instructor, duration, and favorites
- Course details pages with outcomes and enrollment panel
- Categories, statistics, why choose us, instructors, testimonials, pricing, FAQ, newsletter, and contact sections
- Scroll-to-top button, loading spinner, and custom 404 page
- Atomic Design architecture with atoms, molecules, organisms, templates, pages, routes, hooks, utils, constants, and data
- Mobile-first Tailwind CSS styling with responsive layouts, gradients, glassmorphism, shadows, hover effects, and accessible controls

## Technologies Used

- React 19
- Vite
- JavaScript
- Tailwind CSS
- React Router DOM
- Framer Motion
- Heroicons
- React Icons
- ESLint
- Netlify

## Installation

```bash
npm install
npm run dev
```

The development server starts at `http://localhost:5173`.

## Build

```bash
npm run build
npm run preview
```

## Folder Structure

```text
learnhub/
  index.html
  package.json
  vite.config.js
  tailwind.config.js
  postcss.config.js
  eslint.config.js
  netlify.toml
  src/
    App.jsx
    main.jsx
    styles.css
    assets/
      hero-illustration.svg
    components/
      atoms/
      molecules/
      organisms/
      templates/
    constants/
    data/
    hooks/
    layouts/
    pages/
    routes/
    utils/
```

## Screenshots

Add screenshots after deployment:

- Home page
- Course catalog
- Course detail page
- Mobile navigation
- Dark mode

## Deployment Guide

### Netlify

1. Push the repository to GitHub.
2. Create a new Netlify site from the GitHub repository.
3. Use `npm run build` as the build command.
4. Use `dist` as the publish directory.
5. `netlify.toml` already includes SPA redirects.

### GitHub

```bash
git init
git add .
git commit -m "Initial Commit"
git branch -M main
git remote add origin <repository-url>
git push -u origin main
```
