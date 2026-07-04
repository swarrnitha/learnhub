# LearnHub

LearnHub is a modern online learning platform built with React, Vite, and Tailwind CSS. It presents a polished course marketplace experience with a responsive catalog, course detail pages, instructor profiles, testimonials, pricing, FAQs, newsletter signup, contact form, dark mode, and GitHub Pages deployment.

## Live Demo

- GitHub Pages: [https://swarrnitha.github.io/learnhub/](https://swarrnitha.github.io/learnhub/)
- Repository: [https://github.com/swarrnitha/learnhub](https://github.com/swarrnitha/learnhub)

## Screenshots

| Home | Courses |
| --- | --- |
| ![LearnHub home page](screenshots/home.png) | ![LearnHub courses page](screenshots/courses.png) |

| Pricing | Contact |
| --- | --- |
| ![LearnHub pricing section](screenshots/pricing.png) | ![LearnHub contact page](screenshots/contact.png) |

| Dark Mode | Mobile |
| --- | --- |
| ![LearnHub dark mode](screenshots/dark-mode.png) | ![LearnHub mobile layout](screenshots/mobile.png) |

## Features

- Sticky responsive navigation with active route highlighting, mobile menu, and dark mode toggle
- Animated hero section with a clear course discovery call to action
- Searchable and filterable course catalog with category-driven navigation
- Reusable course cards with ratings, pricing, instructor name, duration, and favorite actions
- Course detail pages with outcomes, enrollment summary, lesson count, and access details
- Category, statistics, instructor, testimonial, pricing, FAQ, newsletter, and contact sections
- Accessible form controls, buttons, navigation links, accordions, and scroll-to-top interaction
- Mobile-first responsive layout using Tailwind utility classes
- Atomic Design component structure for scalable frontend development
- GitHub Pages deployment through GitHub Actions
- Netlify-ready configuration with SPA redirects

## Tech Stack

- React 19
- Vite
- JavaScript
- Tailwind CSS
- React Router DOM
- Framer Motion
- Heroicons
- React Icons
- ESLint
- GitHub Pages
- Netlify

## Getting Started

### Prerequisites

- Node.js 22 or later
- npm

### Installation

```bash
git clone https://github.com/swarrnitha/learnhub.git
cd learnhub
npm install
```

### Development

```bash
npm run dev
```

The local development server runs at:

```text
http://localhost:5173
```

### Production Build

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

### Lint

```bash
npm run lint
```

## Project Structure

```text
learnhub/
├── .github/
│   └── workflows/
│       └── deploy.yml
├── screenshots/
│   ├── contact.png
│   ├── courses.png
│   ├── dark-mode.png
│   ├── home.png
│   ├── mobile.png
│   └── pricing.png
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── atoms/
│   │   ├── molecules/
│   │   ├── organisms/
│   │   └── templates/
│   ├── constants/
│   ├── data/
│   ├── hooks/
│   ├── layouts/
│   ├── pages/
│   ├── routes/
│   ├── utils/
│   ├── App.jsx
│   ├── main.jsx
│   └── styles.css
├── eslint.config.js
├── index.html
├── netlify.toml
├── package.json
├── postcss.config.js
├── tailwind.config.js
└── vite.config.js
```

## Architecture

LearnHub follows Atomic Design principles:

- `atoms`: foundational UI elements such as buttons, inputs, headings, badges, avatars, images, ratings, and chips
- `molecules`: composed UI patterns such as search bars, course cards, instructor cards, pricing cards, FAQ items, social links, and contact info
- `organisms`: full page sections such as navbar, hero, featured courses, categories, statistics, testimonials, pricing, newsletter, contact, and footer
- `templates`: layout composition shared across routed pages
- `pages`: route-level screens for Home, Courses, Course Details, About, Contact, and Not Found

## Deployment

### GitHub Pages

This project includes a GitHub Actions workflow at `.github/workflows/deploy.yml`.

On every push to `main`, the workflow:

1. Installs dependencies with `npm ci`.
2. Builds the app with the GitHub Pages base path.
3. Copies `index.html` to `404.html` for single-page app fallback routing.
4. Publishes the `dist` directory to GitHub Pages.

The deployed site is available at:

[https://swarrnitha.github.io/learnhub/](https://swarrnitha.github.io/learnhub/)

### Netlify

The repository also includes `netlify.toml` for Netlify deployment.

Use these settings:

- Build command: `npm run build`
- Publish directory: `dist`

The Netlify configuration includes a redirect rule so client-side routes resolve correctly.

## Git Workflow

```bash
git add .
git commit -m "Improve README documentation and add screenshots"
git push
```

## License

No license file has been added yet.
