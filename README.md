# Learnify

A front-end demo of an online course platform, built with React and Tailwind CSS.

**Live demo:** https://learnify-pied-rho.vercel.app/

![Courses page with two active filters](docs/screenshots/courses.png)

![Home page](docs/screenshots/home.png)

## Features

- Category, level, price and search filters that combine, respond instantly and stay in the URL
- Filter drawer on small screens
- Course details page for every course
- Light and dark mode
- Responsive layout
- Loading, error (with retry) and empty (with clear filters) states
- Respects the reduced motion setting

The courses, instructors, reviews and numbers are sample data in `public/data`. There is no backend, so the sign-in and sign-up forms don't send or store anything.

## Built with

React 19, React Router 7, Tailwind CSS 4, Vite, deployed on Vercel.

## Run it locally

```bash
npm install
npm run dev
```

In development, `src/services/apiClient.js` adds a one-second delay so loading states are easy to see. The production build has no delay.
