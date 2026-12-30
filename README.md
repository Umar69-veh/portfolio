# Umar Saleem — Developer Portfolio

A premium, animated developer portfolio built with React, Vite, Tailwind CSS, and Framer Motion.

## Tech Stack
- React 18 + Vite
- Tailwind CSS
- Framer Motion
- Lucide React Icons

## Getting Started

```bash
npm install
npm run dev
```

Open http://localhost:5173 in your browser.

## Build for Production

```bash
npm run build
npm run preview
```

The production build is output to the `dist/` folder — deploy it directly to Vercel, Netlify, or GitHub Pages.

## Project Structure

```
src/
  components/     Reusable section & UI components
  data/data.js    All editable content (profile, projects, skills, etc.)
  hooks/          Custom hooks (typewriter effect)
  App.jsx         Page assembly
  index.css       Tailwind + design tokens
public/
  images/profile.jpg   Hero photo
```

## Customizing Content

Everything text-based (name, bio, projects, skills, testimonials, services,
experience, contact info) lives in `src/data/data.js`. Edit that one file to
update the entire site — no need to touch component code.

## Replacing the Profile Photo

Replace `public/images/profile.jpg` with your own image (recommended: square,
at least 800×800px, optimized/compressed for web).

## Deploying

**Vercel**
```bash
npm i -g vercel
vercel
```

**Netlify**
- Build command: `npm run build`
- Publish directory: `dist`

## Notes
- The contact form is currently front-end only (shows a success state on submit).
  Connect it to a backend or a service like Formspree/EmailJS to actually send emails.
- Colors, fonts, and animation tokens are defined in `tailwind.config.js` and `src/index.css`.
# portfolio
