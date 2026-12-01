<div align="center">

# Orthodontic Practice Website

**A single-page site for an orthodontist in Pune: treatments, before/after work, testimonials and contact.**

![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-5-646CFF?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-06B6D4?logo=tailwindcss&logoColor=white)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-11-0055FF?logo=framer&logoColor=white)

</div>

---

## What it is

A client site built for a practising orthodontist. One scrolling page with these sections:

| Section | Component |
|---|---|
| Hero and call to action | `Hero.jsx` |
| About the doctor | `About.jsx` |
| Treatments: metal and ceramic braces, clear aligners, self-ligating brackets, TADs, myofunctional appliances | `Treatments.jsx` |
| Case portfolio | `Portfolio.jsx` |
| Patient testimonials | `Testimonials.jsx` |
| Contact and location | `Contact.jsx` |

Animations use Framer Motion, icons come from `react-icons`, and all styling is Tailwind.

## Run it

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production build in dist/
```

## Layout

```
src/
  App.jsx            page composition
  components/        one component per section, plus Navbar and Footer
  index.css          Tailwind layers and fonts
public/images/       treatment and profile photos
```

Photos and practice details belong to the client and are not licensed for reuse.
