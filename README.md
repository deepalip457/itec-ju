# ITEC React Website

A responsive multi-page ITEC (Indo Tech Education Centre) website built with React, Vite, React Router, Tailwind CSS, Framer Motion and React Three Fiber.

## Requirements
- Node.js 20.19+ or 22.12+
- npm

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (normally http://localhost:5173).

## Production build

```bash
npm run build
npm run preview
```

The production files are generated in `dist/`.

## Free hosting on GitHub Pages

The project is configured to deploy from the `main` branch with GitHub Actions.
For the first deployment, open the repository's **Settings → Pages** and select
**GitHub Actions** as the build and deployment source. Each push to `main`
publishes the site at:

`https://<your-github-username>.github.io/<repository-name>/`

GitHub Pages hosting requires this repository to be public on the GitHub Free
plan. The app uses hash-based routes so course and contact pages work on a
static host without server-side route rewrites.

## Main routes
- `/#/` — Home
- `/#/about` — About ITEC
- `/#/courses` — searchable and filterable course catalogue
- `/#/courses/:slug` — individual course information
- `/#/contact` — enquiry form that prepares a WhatsApp message

## Important customisation before publishing

1. Open `src/pages/Contact.jsx` and replace `WHATSAPP_NUMBER` with the institute's WhatsApp number in international format (digits only, including country code; for India use 91 followed by the number).
2. Replace the placeholder phone and email in `src/components/Footer.jsx` and `src/pages/Contact.jsx`.
3. Confirm the course list, course duration, descriptions, address and social profile links in `src/data/courses.js`, `src/components/Footer.jsx` and `src/pages/Contact.jsx`.
4. Replace the placeholder social links (`#instagram`, etc.) with the institute's real profile URLs.
5. Add the official ITEC logo and real institute/student photographs if available.
6. Connect a real form backend (for example Formspree, a CRM API or your own backend) if enquiries must be stored. The included form opens WhatsApp; it does not save submissions in a database.

## Project structure

```text
src/
  components/  Shared navigation, footer, 3D scene, course cards and reveal animation
  data/        Course catalogue
  pages/       Home, About, Courses, Course detail and Contact pages
  App.jsx     Routes and shared layout
  main.jsx    React entry point
  index.css   Tailwind directives and custom responsive design system
```

## Notes
- The 3D hero uses WebGL via React Three Fiber. If a device/browser does not support WebGL, the rest of the site still renders, but the 3D scene may be blank.
- This starter uses placeholder contact details. Verify all institute information before launch.
